from pathlib import Path
import shutil

from PIL import Image, ImageDraw, ImageFont
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_AUTO_SHAPE_TYPE
from pptx.enum.text import MSO_AUTO_SIZE, PP_ALIGN
from pptx.util import Inches, Pt


OUT_PATH = Path("deliverables/CampusOS_Hackathon_Pitch.pptx")
ALT_OUT_PATH = Path("deliverables/CampusOS_Hackathon_Pitch_Improved.pptx")
ASSET_DIR = Path("deliverables/pitch_assets")
TEAM_LINE = "Aakib Siddiki | Md Nehal Anwar | Asif Ali | Mubashir Nawaz"

COLORS = {
    "navy": "0B1020",
    "navy_2": "11182D",
    "paper": "F8FAFC",
    "panel": "FFFFFF",
    "white": "FFFFFF",
    "panel_soft": "EEF2FF",
    "border": "D9E2EC",
    "text": "0F172A",
    "muted": "64748B",
    "muted_light": "CBD5E1",
    "accent": "6366F1",
    "accent_2": "818CF8",
    "success": "22C55E",
    "warning": "F59E0B",
    "danger": "EF4444",
    "cyan": "06B6D4",
    "sidebar": "111827",
    "surface": "F1F5F9",
}

FONT_REGULAR_CANDIDATES = [
    "/System/Library/Fonts/Supplemental/Arial.ttf",
    "/System/Library/Fonts/Supplemental/Helvetica.ttc",
]
FONT_BOLD_CANDIDATES = [
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/System/Library/Fonts/Supplemental/Helvetica.ttc",
]


def rgb(hex_code: str) -> RGBColor:
    hex_code = COLORS[hex_code] if hex_code in COLORS else hex_code
    return RGBColor(int(hex_code[0:2], 16), int(hex_code[2:4], 16), int(hex_code[4:6], 16))


def pil_rgb(name: str):
    value = COLORS[name] if name in COLORS else name
    return tuple(int(value[i:i + 2], 16) for i in (0, 2, 4))


def get_font(size: int, bold: bool = False):
    candidates = FONT_BOLD_CANDIDATES if bold else FONT_REGULAR_CANDIDATES
    for candidate in candidates:
        path = Path(candidate)
        if path.exists():
            return ImageFont.truetype(str(path), size=size)
    return ImageFont.load_default()


def set_bg(slide, color: str) -> None:
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = rgb(color)


def add_rect(slide, left, top, width, height, fill, line=None, radius=True, transparency=0.0):
    shape_type = MSO_AUTO_SHAPE_TYPE.ROUNDED_RECTANGLE if radius else MSO_AUTO_SHAPE_TYPE.RECTANGLE
    shape = slide.shapes.add_shape(shape_type, left, top, width, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = rgb(fill)
    shape.fill.transparency = transparency
    shape.line.color.rgb = rgb(line or fill)
    shape.line.width = Pt(1)
    return shape


def add_circle(slide, left, top, size, fill, transparency=0.0):
    shape = slide.shapes.add_shape(MSO_AUTO_SHAPE_TYPE.OVAL, left, top, size, size)
    shape.fill.solid()
    shape.fill.fore_color.rgb = rgb(fill)
    shape.fill.transparency = transparency
    shape.line.fill.background()
    return shape


def add_textbox(
    slide,
    left,
    top,
    width,
    height,
    text,
    size=24,
    color="text",
    bold=False,
    font="Aptos",
    align=PP_ALIGN.LEFT,
    margin=0.08,
):
    box = slide.shapes.add_textbox(left, top, width, height)
    tf = box.text_frame
    tf.clear()
    tf.word_wrap = True
    tf.auto_size = MSO_AUTO_SIZE.TEXT_TO_FIT_SHAPE
    tf.margin_left = Inches(margin)
    tf.margin_right = Inches(margin)
    tf.margin_top = Inches(margin)
    tf.margin_bottom = Inches(margin)
    p = tf.paragraphs[0]
    p.text = text
    p.alignment = align
    run = p.runs[0]
    run.font.name = font
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = rgb(COLORS[color] if color in COLORS else color)
    return box


def add_bullets(slide, left, top, width, height, items, size=16, color="text", spacing=9):
    box = slide.shapes.add_textbox(left, top, width, height)
    tf = box.text_frame
    tf.clear()
    tf.word_wrap = True
    tf.margin_left = Inches(0.08)
    tf.margin_right = Inches(0.08)
    tf.margin_top = Inches(0.04)
    tf.margin_bottom = Inches(0.04)

    for idx, item in enumerate(items):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.text = item
        p.bullet = True
        p.level = 0
        p.space_after = Pt(spacing)
        run = p.runs[0]
        run.font.name = "Aptos"
        run.font.size = Pt(size)
        run.font.color.rgb = rgb(COLORS[color] if color in COLORS else color)
    return box


def add_title(slide, title, subtitle=None, dark=False):
    title_color = "white" if dark else "text"
    muted_color = "muted_light" if dark else "muted"
    add_textbox(slide, Inches(0.7), Inches(0.45), Inches(7.5), Inches(0.7), title, size=28, color=title_color, bold=True)
    if subtitle:
        add_textbox(slide, Inches(0.72), Inches(0.95), Inches(7.6), Inches(0.45), subtitle, size=13, color=muted_color)


def add_footer(slide, text, dark=False):
    add_textbox(
        slide,
        Inches(0.6),
        Inches(7.0),
        Inches(12.0),
        Inches(0.22),
        text,
        size=9,
        color="muted_light" if dark else "muted",
    )


def add_pill(slide, left, top, text, fill, text_color):
    width = max(1.35, min(2.0 + len(text) * 0.045, 3.0))
    add_rect(slide, left, top, Inches(width), Inches(0.38), fill, fill)
    add_textbox(slide, left + Inches(0.02), top + Inches(0.015), Inches(width - 0.04), Inches(0.24), text, size=11, color=text_color, bold=True, align=PP_ALIGN.CENTER, margin=0.0)


def add_feature_card(slide, left, top, width, height, title, body, fill, title_color, body_color, line=None):
    add_rect(slide, left, top, width, height, fill, line or fill)
    add_textbox(slide, left + Inches(0.12), top + Inches(0.12), width - Inches(0.24), Inches(0.34), title, size=16, color=title_color, bold=True)
    add_textbox(slide, left + Inches(0.12), top + Inches(0.46), width - Inches(0.24), height - Inches(0.58), body, size=12, color=body_color)


def draw_rounded(draw: ImageDraw.ImageDraw, xy, fill, radius=20, outline=None, width=1):
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline, width=width)


def draw_pill(draw, x, y, w, h, text, fill, text_fill, font, radius=16):
    draw.rounded_rectangle((x, y, x + w, y + h), radius=radius, fill=fill)
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text((x + (w - tw) / 2, y + (h - th) / 2 - 1), text, font=font, fill=text_fill)


def create_base_mockup(title: str, subtitle: str):
    img = Image.new("RGB", (1200, 720), pil_rgb("paper"))
    draw = ImageDraw.Draw(img)
    font_h1 = get_font(36, bold=True)
    font_h2 = get_font(20, bold=False)
    font_small = get_font(18, bold=False)
    font_side = get_font(20, bold=True)

    draw.rectangle((0, 0, 220, 720), fill=pil_rgb("sidebar"))
    draw.rounded_rectangle((40, 36, 180, 92), radius=20, fill=pil_rgb("navy_2"))
    draw.text((60, 54), "CampusOS", font=font_side, fill=pil_rgb("white"))
    sidebar_items = ["Home", "Attendance", "Directory", "Complaints", "Events", "Chat"]
    y = 150
    for item in sidebar_items:
        fill = pil_rgb("accent") if item == title else pil_rgb("navy_2")
        draw.rounded_rectangle((28, y, 192, y + 46), radius=14, fill=fill)
        draw.text((48, y + 11), item, font=font_small, fill=pil_rgb("white"))
        y += 62

    draw.rectangle((220, 0, 1200, 110), fill=pil_rgb("panel"))
    draw.line((220, 110, 1200, 110), fill=pil_rgb("border"), width=2)
    draw.text((270, 28), title, font=font_h1, fill=pil_rgb("text"))
    draw.text((272, 72), subtitle, font=font_h2, fill=pil_rgb("muted"))
    return img, draw


def create_attendance_mock(path: Path) -> None:
    img, draw = create_base_mockup("Attendance", "Track your attendance across all subjects")
    font_big = get_font(48, bold=True)
    font_med = get_font(22, bold=True)
    font_small = get_font(18, bold=False)

    draw_rounded(draw, (280, 150, 650, 560), pil_rgb("panel"), outline=pil_rgb("border"), width=2)
    center = (465, 355)
    draw.ellipse((350, 240, 580, 470), outline=pil_rgb("surface"), width=20)
    draw.arc((350, 240, 580, 470), start=-90, end=198, fill=pil_rgb("success"), width=20)
    draw.text((422, 317), "78%", font=font_big, fill=pil_rgb("text"))
    draw.text((407, 378), "Overall", font=font_small, fill=pil_rgb("muted"))

    draw_rounded(draw, (690, 150, 1110, 245), pil_rgb("panel"), outline=pil_rgb("border"), width=2)
    draw.text((718, 176), "Shortage alert", font=font_med, fill=pil_rgb("danger"))
    draw.text((718, 212), "DBMS at 72% - need 2 more classes", font=font_small, fill=pil_rgb("muted"))

    rows = [
        ("Operating Systems", "85%", "success"),
        ("DBMS", "72%", "danger"),
        ("Computer Networks", "79%", "warning"),
    ]
    y = 280
    for name, pct, tone in rows:
        draw_rounded(draw, (690, y, 1110, y + 88), pil_rgb("panel"), outline=pil_rgb("border"), width=2)
        draw.text((718, y + 18), name, font=font_med, fill=pil_rgb("text"))
        draw.text((1008, y + 18), pct, font=font_med, fill=pil_rgb(tone))
        draw.rounded_rectangle((718, y + 54, 1082, y + 68), radius=7, fill=pil_rgb("surface"))
        width = {"85%": 300, "72%": 255, "79%": 281}[pct]
        draw.rounded_rectangle((718, y + 54, 718 + width, y + 68), radius=7, fill=pil_rgb(tone))
        y += 106

    img.save(path)


def create_complaints_mock(path: Path) -> None:
    img, draw = create_base_mockup("Complaints", "Submit and track anonymous complaints")
    font_med = get_font(22, bold=True)
    font_small = get_font(18, bold=False)
    font_tag = get_font(16, bold=True)

    draw_rounded(draw, (278, 150, 604, 560), pil_rgb("panel"), outline=pil_rgb("border"), width=2)
    draw.text((304, 178), "New complaint", font=font_med, fill=pil_rgb("text"))
    draw_rounded(draw, (304, 224, 578, 278), pil_rgb("surface"), outline=pil_rgb("border"), width=1)
    draw.text((324, 242), "Category: WiFi", font=font_small, fill=pil_rgb("muted"))
    draw_rounded(draw, (304, 296, 578, 390), pil_rgb("surface"), outline=pil_rgb("border"), width=1)
    draw.text((324, 318), "Hostel block C WiFi is unusable", font=font_small, fill=pil_rgb("text"))
    draw.text((324, 350), "Auto-routed to IT Department", font=font_small, fill=pil_rgb("muted"))
    draw.rounded_rectangle((304, 420, 470, 462), radius=14, fill=pil_rgb("accent"))
    draw.text((352, 431), "Submit anonymously", font=font_tag, fill=pil_rgb("white"))

    cards = [
        ("Pending", "Water leakage in Sapphire Hostel", "warning"),
        ("In Progress", "WiFi complaint routed to IT", "accent"),
        ("Resolved", "Mess hygiene issue fixed", "success"),
    ]
    y = 150
    for label, body, tone in cards:
        draw_rounded(draw, (640, y, 1114, y + 116), pil_rgb("panel"), outline=pil_rgb("border"), width=2)
        draw_pill(draw, 664, y + 18, 124, 32, label, pil_rgb(tone), pil_rgb("white"), font_tag)
        draw.text((664, y + 64), body, font=font_med, fill=pil_rgb("text"))
        draw.text((664, y + 92), "Student identity hidden from reviewers", font=font_small, fill=pil_rgb("muted"))
        y += 136

    img.save(path)


def create_events_mock(path: Path) -> None:
    img, draw = create_base_mockup("Events", "Discover and register for upcoming campus events")
    font_med = get_font(22, bold=True)
    font_small = get_font(18, bold=False)
    font_tag = get_font(16, bold=True)

    events = [
        ("22 APR", "TechFest 2026 Hackathon", "47/100 registered", "Register", "accent"),
        ("24 APR", "AI in Healthcare Lecture", "189/300 registered", "Registered", "success"),
        ("27 APR", "Cloud Computing Workshop", "42/60 registered", "Register", "warning"),
    ]
    y = 150
    for day, title, meta, cta, tone in events:
        draw_rounded(draw, (280, y, 1120, y + 140), pil_rgb("panel"), outline=pil_rgb("border"), width=2)
        draw.rounded_rectangle((310, y + 26, 408, y + 108), radius=18, fill=pil_rgb(tone))
        draw.text((335, y + 52), day, font=font_med, fill=pil_rgb("white"))
        draw.text((440, y + 34), title, font=font_med, fill=pil_rgb("text"))
        draw.text((440, y + 72), meta, font=font_small, fill=pil_rgb("muted"))
        draw.rounded_rectangle((930, y + 48, 1088, y + 90), radius=16, fill=pil_rgb(tone))
        draw.text((972, y + 60), cta, font=font_tag, fill=pil_rgb("white"))
        y += 162

    img.save(path)


def create_chat_mock(path: Path) -> None:
    img, draw = create_base_mockup("Chat", "CampusOS assistant for campus questions")
    font_med = get_font(22, bold=True)
    font_small = get_font(18, bold=False)
    font_tag = get_font(16, bold=True)

    draw_rounded(draw, (310, 168, 1090, 540), pil_rgb("panel"), outline=pil_rgb("border"), width=2)
    draw.text((340, 198), "CampusOS Assistant", font=font_med, fill=pil_rgb("text"))
    draw.text((340, 232), "Ask me about mess, events, WiFi, library, or buses", font=font_small, fill=pil_rgb("muted"))

    draw_rounded(draw, (342, 290, 620, 350), pil_rgb("surface"), outline=None, width=0)
    draw.text((362, 310), "What is today's mess menu?", font=font_small, fill=pil_rgb("text"))

    draw_rounded(draw, (640, 366, 1058, 494), pil_rgb("panel_soft"), outline=None, width=0)
    draw.text((664, 388), "Lunch: rice, sambar, paneer, roti", font=font_small, fill=pil_rgb("text"))
    draw.text((664, 422), "Upcoming event: Hackathon in Main Auditorium", font=font_small, fill=pil_rgb("text"))
    draw.text((664, 456), "You can register from the Events page", font=font_small, fill=pil_rgb("muted"))

    chip_texts = ["Library hours", "Mess menu", "Upcoming events", "WiFi help"]
    x = 342
    for chip in chip_texts:
        draw.rounded_rectangle((x, 520, x + 150, 558), radius=16, fill=pil_rgb("surface"))
        draw.text((x + 18, 532), chip, font=font_tag, fill=pil_rgb("accent"))
        x += 170

    img.save(path)


def create_admin_mock(path: Path) -> None:
    img, draw = create_base_mockup("Admin Console", "Monitor students, complaints, events, and attendance")
    font_big = get_font(34, bold=True)
    font_med = get_font(22, bold=True)
    font_small = get_font(18, bold=False)

    stats = [
        ("1240", "Students", "accent"),
        ("12", "Pending complaints", "warning"),
        ("6", "Upcoming events", "success"),
        ("9", "Open lost items", "danger"),
    ]
    x = 278
    for value, label, tone in stats:
        draw_rounded(draw, (x, 150, x + 190, 258), pil_rgb("panel"), outline=pil_rgb("border"), width=2)
        draw.text((x + 24, 178), value, font=font_big, fill=pil_rgb(tone))
        draw.text((x + 24, 220), label, font=font_small, fill=pil_rgb("muted"))
        x += 208

    draw_rounded(draw, (278, 292, 1120, 560), pil_rgb("panel"), outline=pil_rgb("border"), width=2)
    draw.text((306, 322), "Complaint queue", font=font_med, fill=pil_rgb("text"))
    rows = [
        ("WiFi in Hostel C is slow", "In Progress", "accent"),
        ("Chair broken in LHC 301", "Pending", "warning"),
        ("Mess hygiene complaint", "Resolved", "success"),
    ]
    y = 372
    for subject, status, tone in rows:
        draw.line((306, y, 1092, y), fill=pil_rgb("border"), width=1)
        draw.text((320, y + 18), subject, font=font_small, fill=pil_rgb("text"))
        draw_pill(draw, 900, y + 10, 160, 34, status, pil_rgb(tone), pil_rgb("white"), get_font(16, bold=True))
        y += 62

    img.save(path)


def ensure_assets() -> dict[str, Path]:
    ASSET_DIR.mkdir(parents=True, exist_ok=True)
    assets = {
        "attendance": ASSET_DIR / "attendance_mock.png",
        "complaints": ASSET_DIR / "complaints_mock.png",
        "events": ASSET_DIR / "events_mock.png",
        "chat": ASSET_DIR / "chat_mock.png",
        "admin": ASSET_DIR / "admin_mock.png",
    }
    create_attendance_mock(assets["attendance"])
    create_complaints_mock(assets["complaints"])
    create_events_mock(assets["events"])
    create_chat_mock(assets["chat"])
    create_admin_mock(assets["admin"])
    return assets


def build_cover(slide, assets):
    set_bg(slide, COLORS["navy"])
    add_circle(slide, Inches(9.8), Inches(-0.7), Inches(3.2), COLORS["accent"], transparency=0.78)
    add_circle(slide, Inches(10.9), Inches(0.35), Inches(1.8), COLORS["cyan"], transparency=0.82)
    add_circle(slide, Inches(-0.5), Inches(5.75), Inches(2.0), COLORS["success"], transparency=0.88)

    add_textbox(slide, Inches(0.75), Inches(0.65), Inches(2.1), Inches(0.25), "HACKATHON PITCH", size=11, color="accent_2", bold=True)
    add_textbox(slide, Inches(0.75), Inches(1.05), Inches(5.8), Inches(0.7), "CampusOS", size=31, color="white", bold=True)
    add_textbox(slide, Inches(0.78), Inches(1.72), Inches(6.2), Inches(0.55), "Smart campus super-app for connected student life and campus operations", size=19, color="muted_light")
    add_textbox(slide, Inches(0.78), Inches(2.35), Inches(6.4), Inches(0.58), "A hackathon project that brings attendance, complaints, events, mess, directory, and campus help into one role-based product.", size=14, color="muted_light")
    add_textbox(slide, Inches(0.78), Inches(3.1), Inches(6.8), Inches(0.32), TEAM_LINE, size=13, color="white", bold=True)

    add_pill(slide, Inches(0.78), Inches(3.72), "Student dashboard", COLORS["accent"], "white")
    add_pill(slide, Inches(2.58), Inches(3.72), "Admin console", COLORS["success"], "white")
    add_pill(slide, Inches(4.22), Inches(3.72), "Campus assistant", COLORS["warning"], "navy")

    picture1 = slide.shapes.add_picture(str(assets["attendance"]), Inches(7.45), Inches(1.0), width=Inches(2.55))
    picture1.rotation = -7
    picture2 = slide.shapes.add_picture(str(assets["complaints"]), Inches(9.45), Inches(1.45), width=Inches(2.55))
    picture2.rotation = 6
    picture3 = slide.shapes.add_picture(str(assets["admin"]), Inches(8.45), Inches(3.55), width=Inches(3.4))
    picture3.rotation = -2

    add_rect(slide, Inches(0.78), Inches(4.5), Inches(6.3), Inches(1.3), COLORS["navy_2"], COLORS["navy_2"])
    add_textbox(slide, Inches(1.0), Inches(4.78), Inches(5.9), Inches(0.6), "Why it stands out: CampusOS is a two-sided product. Students get daily utility, and admins get a real action loop on the same platform.", size=15, color="white")
    add_footer(slide, "CampusOS | Improved hackathon deck | April 2026", dark=True)


def build_problem(slide):
    set_bg(slide, COLORS["paper"])
    add_title(slide, "Problem Statement", "Campus tools are fragmented, repetitive, and rarely designed as one coherent experience.")

    cards = [
        (
            Inches(0.75),
            "Fragmented student life",
            "Students jump between portals, notice boards, and chats just to manage daily campus tasks.",
            "accent",
        ),
        (
            Inches(4.45),
            "Slow issue resolution",
            "Complaints are often informal, hard to route, and even harder to track back to resolution.",
            "warning",
        ),
        (
            Inches(8.15),
            "No shared operational layer",
            "Admins need better visibility into attendance, events, and recurring campus problems.",
            "success",
        ),
    ]
    for x, title, body, tone in cards:
        add_feature_card(slide, x, Inches(1.8), Inches(3.4), Inches(3.6), title, body, COLORS["panel"], "text", "muted", COLORS["border"])
        add_circle(slide, x + Inches(0.2), Inches(2.1), Inches(0.32), COLORS[tone])

    add_rect(slide, Inches(1.35), Inches(5.8), Inches(10.6), Inches(0.65), COLORS["accent"], COLORS["accent"])
    add_textbox(
        slide,
        Inches(1.55),
        Inches(5.98),
        Inches(10.2),
        Inches(0.22),
        "Core thesis: campus life should feel like one product, not a patchwork of disconnected utilities.",
        size=15,
        color="white",
        bold=True,
        align=PP_ALIGN.CENTER,
    )
    add_footer(slide, "Problem framing", dark=False)


def build_solution(slide):
    set_bg(slide, COLORS["navy"])
    add_title(slide, "What is CampusOS?", "A role-based platform that closes the loop between student actions and admin operations.", dark=True)

    add_feature_card(slide, Inches(0.82), Inches(1.75), Inches(3.45), Inches(1.55), "Student App", "Attendance, mess, events, complaints, lost and found, directory, and chat in one dashboard.", COLORS["accent"], "white", "white")
    add_feature_card(slide, Inches(4.95), Inches(1.75), Inches(3.45), Inches(1.55), "Admin Console", "Complaint review, event creation, attendance marking, and high-signal dashboard stats.", COLORS["success"], "white", "white")
    add_feature_card(slide, Inches(9.08), Inches(1.75), Inches(3.45), Inches(1.55), "Campus Assistant", "Prototype helper for mess, events, WiFi, library, transport, and everyday campus questions.", COLORS["warning"], "navy", "navy")

    add_rect(slide, Inches(0.95), Inches(3.75), Inches(11.7), Inches(2.05), COLORS["white"], COLORS["white"])
    add_textbox(slide, Inches(1.2), Inches(4.05), Inches(6.0), Inches(0.5), "Why this product model works", size=22, color="text", bold=True)
    add_bullets(
        slide,
        Inches(1.15),
        Inches(4.55),
        Inches(5.7),
        Inches(1.1),
        [
            "Students get speed and visibility for recurring tasks",
            "Admins get better routing, tracking, and follow-through",
            "One app creates a cleaner data and action loop over time",
        ],
        size=14,
        color="muted",
        spacing=7,
    )

    stats = [("3", "supported roles"), ("7+", "core student services"), ("1", "integration-ready layer")]
    x = Inches(8.0)
    for value, label in stats:
        add_rect(slide, x, Inches(4.15), Inches(1.2), Inches(1.25), COLORS["navy_2"], COLORS["navy_2"])
        add_textbox(slide, x + Inches(0.1), Inches(4.32), Inches(1.0), Inches(0.32), value, size=26, color="white", bold=True, align=PP_ALIGN.CENTER)
        add_textbox(slide, x + Inches(0.05), Inches(4.8), Inches(1.1), Inches(0.28), label, size=11, color="muted_light", align=PP_ALIGN.CENTER)
        x += Inches(1.4)
    add_footer(slide, "Solution overview", dark=True)


def build_tech(slide):
    set_bg(slide, COLORS["paper"])
    add_title(slide, "Technologies Used", "We borrowed the other deck's strong hackathon pattern here: a dedicated stack slide with crisp reasons.")

    cards = [
        ("Next.js 16", "App-router frontend, static generation, and clean route-based separation for student and admin experiences."),
        ("React 19", "Fast interactive UI for dashboard modules, filters, forms, and role-specific flows."),
        ("Tailwind CSS", "Responsive styling system with light and dark themes for mobile and desktop layouts."),
        ("TypeScript", "Safer data models for attendance, complaints, events, chat, and user roles."),
        ("LocalStorage prototype", "Hackathon-friendly persistence for demo speed without needing backend setup on day one."),
        ("API adapter layer", "A clean bridge that can swap mock data for real college APIs later without rewriting the UI."),
    ]
    x_positions = [Inches(0.75), Inches(4.45), Inches(8.15)]
    y_positions = [Inches(1.65), Inches(4.05)]
    index = 0
    tones = ["accent", "success", "warning", "cyan", "danger", "navy"]
    for row, y in enumerate(y_positions):
        for col, x in enumerate(x_positions):
            tone = tones[index]
            add_feature_card(slide, x, y, Inches(3.35), Inches(2.0), cards[index][0], cards[index][1], COLORS["panel"], "text", "muted", COLORS["border"])
            add_circle(slide, x + Inches(0.18), y + Inches(0.22), Inches(0.28), COLORS[tone])
            index += 1
    add_footer(slide, "Technology stack", dark=False)


def build_process(slide):
    set_bg(slide, COLORS["navy"])
    add_title(slide, "Working Process", "The deck we analyzed used a strong process slide, so we rebuilt ours around a simple product loop.", dark=True)

    steps = [
        ("1", "Login", "Role-based access sends users to student or admin workflows."),
        ("2", "Use CampusOS", "Students track attendance, mess, events, complaints, and support."),
        ("3", "Store and route", "Actions persist in the prototype store and route by category or module."),
        ("4", "Admin action", "Admins review complaints, create events, and mark attendance."),
        ("5", "Updated visibility", "Students instantly see status changes and new operational updates."),
    ]
    x = Inches(0.75)
    for index, (number, title, body) in enumerate(steps):
        add_rect(slide, x, Inches(2.2), Inches(2.2), Inches(2.9), COLORS["white"], COLORS["white"])
        add_circle(slide, x + Inches(0.72), Inches(2.42), Inches(0.72), ["accent", "success", "warning", "danger", "cyan"][index])
        add_textbox(slide, x + Inches(0.72), Inches(2.53), Inches(0.72), Inches(0.26), number, size=20, color="white", bold=True, align=PP_ALIGN.CENTER, margin=0.0)
        add_textbox(slide, x + Inches(0.18), Inches(3.35), Inches(1.84), Inches(0.3), title, size=16, color="text", bold=True, align=PP_ALIGN.CENTER)
        add_textbox(slide, x + Inches(0.16), Inches(3.75), Inches(1.88), Inches(0.9), body, size=11, color="muted", align=PP_ALIGN.CENTER)
        if index < len(steps) - 1:
            add_rect(slide, x + Inches(2.24), Inches(3.48), Inches(0.25), Inches(0.08), COLORS["muted_light"], COLORS["muted_light"], radius=False)
        x += Inches(2.45)

    add_rect(slide, Inches(1.25), Inches(5.85), Inches(10.8), Inches(0.58), COLORS["navy_2"], COLORS["navy_2"])
    add_textbox(
        slide,
        Inches(1.45),
        Inches(6.01),
        Inches(10.4),
        Inches(0.24),
        "Student action -> platform routing -> admin response -> student visibility",
        size=15,
        color="muted_light",
        bold=True,
        align=PP_ALIGN.CENTER,
    )
    add_footer(slide, "Product workflow", dark=True)


def build_product_visuals(slide, assets):
    set_bg(slide, COLORS["paper"])
    add_title(slide, "Product in Action", "This is where we improve most: less text, more product visuals, just like the stronger deck.")

    cards = [
        ("Attendance alerts", "Shortage math and subject-wise tracking", assets["attendance"]),
        ("Anonymous complaints", "Auto-routing and status visibility", assets["complaints"]),
        ("Event registration", "Capacity-aware campus event flow", assets["events"]),
        ("Campus assistant", "Quick answers for daily student questions", assets["chat"]),
    ]
    positions = [
        (Inches(0.75), Inches(1.65)),
        (Inches(6.65), Inches(1.65)),
        (Inches(0.75), Inches(4.0)),
        (Inches(6.65), Inches(4.0)),
    ]
    for (title, body, path), (x, y) in zip(cards, positions):
        add_rect(slide, x, y, Inches(5.1), Inches(2.0), COLORS["panel"], COLORS["border"])
        slide.shapes.add_picture(str(path), x + Inches(0.12), y + Inches(0.12), width=Inches(2.38))
        add_textbox(slide, x + Inches(2.62), y + Inches(0.28), Inches(2.2), Inches(0.3), title, size=16, color="text", bold=True)
        add_textbox(slide, x + Inches(2.62), y + Inches(0.62), Inches(2.18), Inches(0.7), body, size=12, color="muted")
        add_pill(slide, x + Inches(2.62), y + Inches(1.34), "Live demo ready", COLORS["accent"], "white")
    add_footer(slide, "Visual product walkthrough", dark=False)


def build_results(slide):
    set_bg(slide, COLORS["navy"])
    add_title(slide, "Results and Key Features", "We do not have deployment metrics yet, so this slide focuses on working product outcomes and differentiators.", dark=True)

    metrics = [
        ("3", "supported roles", "student, admin, faculty-compatible flow"),
        ("7+", "student services", "attendance, mess, events, complaints, lost and found, directory, chat"),
        ("2-sided", "platform model", "student utility plus admin operations"),
        ("1", "adapter layer", "built to swap mock data for real college APIs"),
    ]
    x = Inches(0.82)
    for value, label, sub in metrics:
        add_rect(slide, x, Inches(1.9), Inches(2.85), Inches(1.7), COLORS["white"], COLORS["white"])
        add_textbox(slide, x + Inches(0.1), Inches(2.15), Inches(2.65), Inches(0.34), value, size=26, color="text", bold=True, align=PP_ALIGN.CENTER)
        add_textbox(slide, x + Inches(0.1), Inches(2.55), Inches(2.65), Inches(0.22), label, size=13, color="accent", bold=True, align=PP_ALIGN.CENTER)
        add_textbox(slide, x + Inches(0.18), Inches(2.92), Inches(2.45), Inches(0.35), sub, size=10, color="muted", align=PP_ALIGN.CENTER)
        x += Inches(3.02)

    add_feature_card(slide, Inches(0.82), Inches(4.2), Inches(5.65), Inches(1.6), "What judges will feel in the demo", "The value is immediate because the app ties together frequent campus tasks that students actually repeat every day.", COLORS["navy_2"], "accent_2", "muted_light")
    add_feature_card(slide, Inches(6.95), Inches(4.2), Inches(5.35), Inches(1.6), "What makes it more than a UI demo", "The complaint loop, event handling, and adapter layer show a product path toward a real campus pilot instead of a one-screen prototype.", COLORS["navy_2"], "accent_2", "muted_light")
    add_footer(slide, "Outcomes and differentiators", dark=True)


def build_roadmap(slide):
    set_bg(slide, COLORS["paper"])
    add_title(slide, "Prototype Today, Pilot Tomorrow", "This slide keeps the honesty of the previous version, but presents it more cleanly.")

    add_feature_card(slide, Inches(0.78), Inches(1.75), Inches(5.75), Inches(3.6), "Already working now", "Role-based login and routing\nStudent dashboard modules for attendance, mess, events, complaints, lost and found, directory, and chat\nAdmin workflows for complaints, events, and attendance\nResponsive UI with theme support\nSeeded demo data with browser persistence", COLORS["panel"], "text", "muted", COLORS["border"])
    add_feature_card(slide, Inches(6.8), Inches(1.75), Inches(5.75), Inches(3.6), "Next step after the hackathon", "Real authentication and backend persistence\nImage uploads for lost and found\nPush notifications and admin ownership rules\nLLM-backed assistant on top of verified campus data\nCampus-level pilot deployment through student affairs or hostel operations", COLORS["panel"], "text", "muted", COLORS["border"])

    add_rect(slide, Inches(1.0), Inches(5.75), Inches(11.3), Inches(0.62), COLORS["warning"], COLORS["warning"])
    add_textbox(
        slide,
        Inches(1.2),
        Inches(5.92),
        Inches(10.9),
        Inches(0.22),
        "Honest note: the chatbot is rule-based today, and the data layer is still a prototype store plus mock data.",
        size=14,
        color="navy",
        bold=True,
        align=PP_ALIGN.CENTER,
    )
    add_footer(slide, "Roadmap and realism", dark=False)


def build_close(slide, assets):
    set_bg(slide, COLORS["navy"])
    add_circle(slide, Inches(9.7), Inches(-0.55), Inches(3.15), COLORS["accent"], transparency=0.82)
    add_circle(slide, Inches(-0.55), Inches(5.7), Inches(2.05), COLORS["success"], transparency=0.9)

    add_textbox(slide, Inches(0.82), Inches(1.0), Inches(1.9), Inches(0.25), "Closing", size=12, color="accent_2", bold=True)
    add_textbox(slide, Inches(0.82), Inches(1.35), Inches(6.8), Inches(0.75), "CampusOS turns fragmented campus workflows into one coherent product experience.", size=26, color="white", bold=True)
    add_textbox(slide, Inches(0.85), Inches(2.3), Inches(6.5), Inches(0.6), "Built as a working prototype, designed as a pilot-ready platform.", size=17, color="muted_light")
    add_textbox(slide, Inches(0.85), Inches(3.0), Inches(6.6), Inches(0.32), TEAM_LINE, size=13, color="white", bold=True)

    add_rect(slide, Inches(0.85), Inches(3.65), Inches(3.7), Inches(1.12), COLORS["white"], COLORS["white"])
    add_textbox(slide, Inches(1.06), Inches(3.9), Inches(3.3), Inches(0.22), "Student demo: CS22B1045 / demo1234", size=14, color="text", bold=True)
    add_textbox(slide, Inches(1.06), Inches(4.23), Inches(3.3), Inches(0.18), "Admin demo: admin / admin1234", size=13, color="muted")

    add_rect(slide, Inches(4.9), Inches(3.65), Inches(3.0), Inches(1.12), COLORS["accent"], COLORS["accent"])
    add_textbox(slide, Inches(5.1), Inches(3.92), Inches(2.6), Inches(0.2), "Ask from judges", size=15, color="white", bold=True, align=PP_ALIGN.CENTER)
    add_textbox(slide, Inches(5.1), Inches(4.24), Inches(2.6), Inches(0.2), "Back a campus pilot.", size=13, color="white", align=PP_ALIGN.CENTER)

    slide.shapes.add_picture(str(assets["admin"]), Inches(8.4), Inches(2.0), width=Inches(3.6))
    add_footer(slide, "CampusOS | Final slide", dark=True)


def main() -> None:
    assets = ensure_assets()
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    builders = [
        lambda slide: build_cover(slide, assets),
        build_problem,
        build_solution,
        build_tech,
        build_process,
        lambda slide: build_product_visuals(slide, assets),
        build_results,
        build_roadmap,
        lambda slide: build_close(slide, assets),
    ]

    for builder in builders:
        slide = prs.slides.add_slide(prs.slide_layouts[6])
        builder(slide)

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    prs.save(str(OUT_PATH))
    shutil.copyfile(OUT_PATH, ALT_OUT_PATH)
    print(f"Saved presentation to {OUT_PATH}")
    print(f"Saved presentation copy to {ALT_OUT_PATH}")


if __name__ == "__main__":
    main()

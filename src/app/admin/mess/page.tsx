'use client';

import { useState } from 'react';
import { MOCK_MESS_MENU } from '@/lib/mock-data';
import { getDayName } from '@/lib/utils';
import { MessMenu } from '@/lib/types';

const MEAL_EMOJI: Record<string, string> = {
  breakfast: '\u{1F305}',
  lunch: '\u{1F37D}\uFE0F',
  snacks: '\u{1F36A}',
  dinner: '\u{1F319}',
};

const MEAL_ORDER: MessMenu['mealType'][] = ['breakfast', 'lunch', 'snacks', 'dinner'];
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0]; // Mon-Sun

export default function AdminMessPage() {
  const [menu, setMenu] = useState<MessMenu[]>([...MOCK_MESS_MENU]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const startEdit = (meal: MessMenu) => {
    setEditingId(meal.id);
    setEditValue(meal.items.join(', '));
  };

  const saveEdit = (id: string) => {
    setMenu((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, items: editValue.split(',').map((s) => s.trim()).filter(Boolean) }
          : m
      )
    );
    setEditingId(null);
    setEditValue('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Mess Menu Editor</h1>
        <p className="text-text-dim mt-1">
          Manage weekly mess menu items
        </p>
        <p className="text-xs text-warning mt-2 bg-warning/10 inline-block px-3 py-1 rounded-full">
          (Demo: changes reset on reload)
        </p>
      </div>

      {/* Menu by Day */}
      <div className="space-y-6">
        {DAY_ORDER.map((dayOfWeek) => {
          const dayMeals = MEAL_ORDER.map(
            (mt) => menu.find((m) => m.dayOfWeek === dayOfWeek && m.mealType === mt)!
          ).filter(Boolean);

          return (
            <section
              key={dayOfWeek}
              className="bg-bg-secondary border border-border rounded-xl overflow-hidden"
            >
              <div className="px-5 py-3 border-b border-border bg-bg-tertiary">
                <h2 className="font-semibold text-text">{getDayName(dayOfWeek)}</h2>
              </div>
              <div className="divide-y divide-border">
                {dayMeals.map((meal) => {
                  const isEditing = editingId === meal.id;

                  return (
                    <div key={meal.id} className="px-5 py-3 flex flex-col sm:flex-row sm:items-start gap-3">
                      <div className="flex items-center gap-2 sm:w-28 shrink-0">
                        <span className="text-base">{MEAL_EMOJI[meal.mealType]}</span>
                        <span className="text-sm font-medium text-text capitalize">
                          {meal.mealType}
                        </span>
                      </div>

                      {isEditing ? (
                        <div className="flex-1 space-y-2">
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="w-full bg-panel border border-border rounded-lg px-3 py-2 text-sm text-text outline-none focus:border-accent transition"
                            placeholder="Comma-separated items"
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => saveEdit(meal.id)}
                              className="px-3 py-1.5 text-xs font-medium bg-accent text-white rounded-lg hover:opacity-90 transition"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="px-3 py-1.5 text-xs font-medium bg-bg-tertiary text-text-dim border border-border rounded-lg hover:text-text transition"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex-1 flex items-start justify-between gap-3">
                          <p className="text-sm text-text-dim leading-relaxed">
                            {meal.items.join(', ')}
                          </p>
                          <button
                            onClick={() => startEdit(meal)}
                            className="shrink-0 text-text-muted hover:text-accent transition p-1"
                            title="Edit"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

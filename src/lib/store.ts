'use client';

import { useSyncExternalStore } from 'react';
import { User, LostFoundItem, FoodRating, Complaint, CampusEvent, ChatMessage, AttendanceRecord } from './types';
import { MOCK_USERS, MOCK_LOST_FOUND, MOCK_FOOD_RATINGS, MOCK_COMPLAINTS, MOCK_EVENTS, MOCK_ATTENDANCE } from './mock-data';
import { generateId } from './utils';

const STORAGE_KEYS = {
  user: 'campusos_user',
  lostFound: 'campusos_lost_found',
  ratings: 'campusos_ratings',
  complaints: 'campusos_complaints',
  events: 'campusos_events',
  chat: 'campusos_chat',
  attendance: 'campusos_attendance',
} as const;

const STORE_CHANGE_EVENT = 'campusos:store-change';
const EMPTY_CHAT_MESSAGES: ChatMessage[] = [];
const STORAGE_CACHE = new Map<StorageKey, { raw: string | null; value: unknown }>();

type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

function getItem<T>(key: StorageKey, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  let raw: string | null = null;

  try {
    raw = localStorage.getItem(key);

    const cached = STORAGE_CACHE.get(key);
    if (cached && cached.raw === raw) {
      return cached.value as T;
    }

    const value = raw ? (JSON.parse(raw) as T) : fallback;
    STORAGE_CACHE.set(key, { raw, value });
    return value;
  } catch {
    STORAGE_CACHE.set(key, { raw, value: fallback });
    return fallback;
  }
}

function emitStoreChange(key: StorageKey): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(STORE_CHANGE_EVENT, { detail: { key } }));
}

function setItem<T>(key: StorageKey, value: T): void {
  if (typeof window === 'undefined') return;
  const raw = JSON.stringify(value);
  localStorage.setItem(key, raw);
  STORAGE_CACHE.set(key, { raw, value });
  emitStoreChange(key);
}

function removeItem(key: StorageKey): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(key);
  STORAGE_CACHE.delete(key);
  emitStoreChange(key);
}

function subscribeToStorageKey(key: StorageKey, callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const handleChange = (event: Event) => {
    if (event instanceof StorageEvent) {
      if (!event.key || event.key === key) {
        callback();
      }
      return;
    }

    const customEvent = event as CustomEvent<{ key?: StorageKey }>;
    if (!customEvent.detail?.key || customEvent.detail.key === key) {
      callback();
    }
  };

  window.addEventListener('storage', handleChange);
  window.addEventListener(STORE_CHANGE_EVENT, handleChange as EventListener);

  return () => {
    window.removeEventListener('storage', handleChange);
    window.removeEventListener(STORE_CHANGE_EVENT, handleChange as EventListener);
  };
}

function useStorageValue<T>(
  key: StorageKey,
  getSnapshot: () => T,
  getServerSnapshot: () => T
): T {
  return useSyncExternalStore(
    (callback) => subscribeToStorageKey(key, callback),
    getSnapshot,
    getServerSnapshot
  );
}

// Auth
export function login(rollNumber: string, password: string): User | null {
  const user = MOCK_USERS.find(
    (u) => u.rollNumber === rollNumber && u.password === password
  );
  if (user) {
    const safeUser = { ...user, password: '' };
    setItem(STORAGE_KEYS.user, safeUser);
    return safeUser;
  }
  return null;
}

export function getLoggedInUser(): User | null {
  return getItem<User | null>(STORAGE_KEYS.user, null);
}

export function logout(): void {
  removeItem(STORAGE_KEYS.user);
}

// Lost & Found
export function getLostFound(): LostFoundItem[] {
  return getItem(STORAGE_KEYS.lostFound, MOCK_LOST_FOUND);
}

export function addLostFoundItem(item: Omit<LostFoundItem, 'id' | 'createdAt' | 'status'>): LostFoundItem {
  const items = getLostFound();
  const newItem: LostFoundItem = {
    ...item,
    id: generateId(),
    status: 'open',
    createdAt: new Date().toISOString(),
  };
  items.unshift(newItem);
  setItem(STORAGE_KEYS.lostFound, items);
  return newItem;
}

export function resolveLostFoundItem(id: string): void {
  const items = getLostFound();
  const idx = items.findIndex((i) => i.id === id);
  if (idx !== -1) {
    items[idx].status = 'resolved';
    setItem(STORAGE_KEYS.lostFound, items);
  }
}

export function removeLostFoundItem(id: string): void {
  const items = getLostFound();
  setItem(STORAGE_KEYS.lostFound, items.filter((i) => i.id !== id));
}

// Food Ratings
export function getFoodRatings(): FoodRating[] {
  return getItem(STORAGE_KEYS.ratings, MOCK_FOOD_RATINGS);
}

export function addFoodRating(rating: Omit<FoodRating, 'id'>): FoodRating {
  const ratings = getFoodRatings();
  const existing = ratings.findIndex(
    (r) => r.mealDate === rating.mealDate && r.mealType === rating.mealType && r.ratedBy === rating.ratedBy
  );
  const newRating: FoodRating = { ...rating, id: existing >= 0 ? ratings[existing].id : generateId() };
  if (existing >= 0) {
    ratings[existing] = newRating;
  } else {
    ratings.push(newRating);
  }
  setItem(STORAGE_KEYS.ratings, ratings);
  return newRating;
}

// Complaints
export function getComplaints(): Complaint[] {
  return getItem(STORAGE_KEYS.complaints, MOCK_COMPLAINTS);
}

export function addComplaint(complaint: Omit<Complaint, 'id' | 'createdAt' | 'status'>): Complaint {
  const complaints = getComplaints();
  const newComplaint: Complaint = {
    ...complaint,
    id: generateId(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  complaints.unshift(newComplaint);
  setItem(STORAGE_KEYS.complaints, complaints);
  return newComplaint;
}

export function updateComplaintStatus(id: string, status: Complaint['status'], response?: string): void {
  const complaints = getComplaints();
  const idx = complaints.findIndex((c) => c.id === id);
  if (idx !== -1) {
    complaints[idx].status = status;
    if (response) complaints[idx].adminResponse = response;
    if (status === 'resolved') complaints[idx].resolvedAt = new Date().toISOString();
    setItem(STORAGE_KEYS.complaints, complaints);
  }
}

// Events
export function getEvents(): CampusEvent[] {
  return getItem(STORAGE_KEYS.events, MOCK_EVENTS);
}

export function registerForEvent(eventId: string, studentId: string): void {
  const events = getEvents();
  const idx = events.findIndex((e) => e.id === eventId);
  if (idx !== -1 && !events[idx].registeredStudents.includes(studentId)) {
    events[idx].registeredStudents.push(studentId);
    events[idx].registeredCount++;
    setItem(STORAGE_KEYS.events, events);
  }
}

export function unregisterFromEvent(eventId: string, studentId: string): void {
  const events = getEvents();
  const idx = events.findIndex((e) => e.id === eventId);
  if (idx !== -1) {
    events[idx].registeredStudents = events[idx].registeredStudents.filter((s) => s !== studentId);
    events[idx].registeredCount = Math.max(0, events[idx].registeredCount - 1);
    setItem(STORAGE_KEYS.events, events);
  }
}

export function addEvent(event: Omit<CampusEvent, 'id' | 'createdAt' | 'registeredCount' | 'registeredStudents'>): CampusEvent {
  const events = getEvents();
  const newEvent: CampusEvent = {
    ...event,
    id: generateId(),
    registeredCount: 0,
    registeredStudents: [],
    createdAt: new Date().toISOString(),
  };
  events.unshift(newEvent);
  setItem(STORAGE_KEYS.events, events);
  return newEvent;
}

// Chat
export function getChatMessages(): ChatMessage[] {
  return getItem(STORAGE_KEYS.chat, []);
}

export function addChatMessage(msg: Omit<ChatMessage, 'id' | 'createdAt'>): ChatMessage {
  const messages = getChatMessages();
  const newMsg: ChatMessage = {
    ...msg,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  messages.push(newMsg);
  setItem(STORAGE_KEYS.chat, messages);
  return newMsg;
}

export function clearChat(): void {
  setItem(STORAGE_KEYS.chat, []);
}

// Attendance
export function getAttendanceRecords(): AttendanceRecord[] {
  return getItem(STORAGE_KEYS.attendance, MOCK_ATTENDANCE);
}

export function markAttendance(records: { studentId: string; subjectId: string; date: string; status: 'present' | 'absent' }[]): void {
  const allRecords = getAttendanceRecords();
  records.forEach((r) => {
    const existing = allRecords.findIndex(
      (a) => a.studentId === r.studentId && a.subjectId === r.subjectId && a.date === r.date
    );
    const record: AttendanceRecord = { ...r, id: existing >= 0 ? allRecords[existing].id : generateId() };
    if (existing >= 0) {
      allRecords[existing] = record;
    } else {
      allRecords.push(record);
    }
  });
  setItem(STORAGE_KEYS.attendance, allRecords);
}

export function useLoggedInUser(): User | null {
  return useStorageValue(STORAGE_KEYS.user, getLoggedInUser, () => null);
}

export function useLostFound(): LostFoundItem[] {
  return useStorageValue(STORAGE_KEYS.lostFound, getLostFound, () => MOCK_LOST_FOUND);
}

export function useFoodRatings(): FoodRating[] {
  return useStorageValue(STORAGE_KEYS.ratings, getFoodRatings, () => MOCK_FOOD_RATINGS);
}

export function useComplaints(): Complaint[] {
  return useStorageValue(STORAGE_KEYS.complaints, getComplaints, () => MOCK_COMPLAINTS);
}

export function useEvents(): CampusEvent[] {
  return useStorageValue(STORAGE_KEYS.events, getEvents, () => MOCK_EVENTS);
}

export function useChatMessages(): ChatMessage[] {
  return useStorageValue(STORAGE_KEYS.chat, getChatMessages, () => EMPTY_CHAT_MESSAGES);
}

export function useAttendanceRecords(): AttendanceRecord[] {
  return useStorageValue(STORAGE_KEYS.attendance, getAttendanceRecords, () => MOCK_ATTENDANCE);
}

// Reset
export function resetAllData(): void {
  if (typeof window === 'undefined') return;
  Object.values(STORAGE_KEYS).forEach((key) => {
    if (key !== STORAGE_KEYS.user) removeItem(key);
  });
}

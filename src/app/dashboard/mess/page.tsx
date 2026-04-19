'use client';

import { useEffect, useState, useCallback } from 'react';
import { MOCK_MESS_MENU } from '@/lib/mock-data';
import { getFoodRatings, addFoodRating, getLoggedInUser } from '@/lib/store';
import { getDayName, getCurrentMealType } from '@/lib/utils';
import { MessMenu, FoodRating } from '@/lib/types';

const MEAL_EMOJI: Record<string, string> = {
  breakfast: '\u{1F305}',
  lunch: '\u{1F37D}\uFE0F',
  snacks: '\u{1F36A}',
  dinner: '\u{1F319}',
};

const MEAL_ORDER: MessMenu['mealType'][] = ['breakfast', 'lunch', 'snacks', 'dinner'];
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0]; // Mon-Sun

function StarRating({
  rating,
  onRate,
  interactive = false,
}: {
  rating: number;
  onRate?: (r: number) => void;
  interactive?: boolean;
}) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => onRate?.(star)}
          onMouseEnter={() => interactive && setHover(star)}
          onMouseLeave={() => interactive && setHover(0)}
          className={`text-lg ${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}`}
        >
          <span className={(hover || rating) >= star ? 'text-warning' : 'text-text-muted'}>
            {'\u2605'}
          </span>
        </button>
      ))}
    </div>
  );
}

export default function MessMenuPage() {
  const [ratings, setRatings] = useState<FoodRating[]>([]);
  const [userId, setUserId] = useState<string>('');
  const [userRating, setUserRating] = useState<number>(0);

  const today = new Date().getDay();
  const todayStr = new Date().toISOString().split('T')[0];
  const currentMeal = getCurrentMealType();

  useEffect(() => {
    const user = getLoggedInUser();
    if (user) setUserId(user.id);
    const r = getFoodRatings();
    setRatings(r);

    if (user) {
      const existing = r.find(
        (fr) => fr.mealDate === todayStr && fr.mealType === currentMeal && fr.ratedBy === user.id
      );
      if (existing) setUserRating(existing.rating);
    }
  }, [todayStr, currentMeal]);

  const getTodayMeals = useCallback((): MessMenu[] => {
    return MEAL_ORDER.map(
      (mt) => MOCK_MESS_MENU.find((m) => m.dayOfWeek === today && m.mealType === mt)!
    ).filter(Boolean);
  }, [today]);

  const getMealRatings = useCallback(
    (mealType: string) => {
      const mealRatings = ratings.filter(
        (r) => r.mealDate === todayStr && r.mealType === mealType
      );
      if (mealRatings.length === 0) return { avg: 0, count: 0 };
      const avg = mealRatings.reduce((s, r) => s + r.rating, 0) / mealRatings.length;
      return { avg: Math.round(avg * 10) / 10, count: mealRatings.length };
    },
    [ratings, todayStr]
  );

  const handleRate = (star: number) => {
    if (!userId) return;
    addFoodRating({
      mealDate: todayStr,
      mealType: currentMeal,
      rating: star,
      ratedBy: userId,
    });
    setUserRating(star);
    setRatings(getFoodRatings());
  };

  const todayMeals = getTodayMeals();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Mess Menu</h1>
        <p className="text-text-dim mt-1">
          {getDayName(today)} &mdash; {todayStr}
        </p>
      </div>

      {/* Today's Menu */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-text">Today&apos;s Menu</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {todayMeals.map((meal) => {
            const isCurrent = meal.mealType === currentMeal;
            const { avg, count } = getMealRatings(meal.mealType);
            return (
              <div
                key={meal.id}
                className={`rounded-xl border p-4 space-y-3 transition ${
                  isCurrent
                    ? 'bg-accent/5 border-accent shadow-[0_0_15px_rgba(var(--accent-rgb,99,102,241),0.15)]'
                    : 'bg-bg-secondary border-border'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{MEAL_EMOJI[meal.mealType]}</span>
                  <h3 className="font-semibold text-text capitalize">{meal.mealType}</h3>
                  {isCurrent && (
                    <span className="ml-auto text-[10px] font-bold uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                      Now
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-dim leading-relaxed">
                  {meal.items.join(', ')}
                </p>
                {count > 0 ? (
                  <div className="flex items-center gap-2 pt-1">
                    <StarRating rating={Math.round(avg)} />
                    <span className="text-xs text-text-muted">
                      {avg}/5 ({count} {count === 1 ? 'rating' : 'ratings'})
                    </span>
                  </div>
                ) : (
                  <p className="text-xs text-text-muted pt-1">No ratings yet</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Rate Current Meal */}
      <section className="bg-bg-secondary border border-border rounded-xl p-5 space-y-3">
        <h2 className="text-lg font-semibold text-text">
          Rate This Meal &mdash;{' '}
          <span className="capitalize text-accent">{currentMeal}</span>
        </h2>
        {userRating > 0 ? (
          <div className="flex items-center gap-3">
            <StarRating rating={userRating} interactive onRate={handleRate} />
            <span className="text-sm text-text-dim">
              You rated {userRating}/5 &mdash; click to change
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <StarRating rating={0} interactive onRate={handleRate} />
            <span className="text-sm text-text-muted">Click a star to rate</span>
          </div>
        )}
      </section>

      {/* Weekly Menu */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-text">Weekly Menu</h2>
        <div className="overflow-x-auto -mx-4 px-4">
          <table className="w-full min-w-[700px] border-collapse">
            <thead>
              <tr>
                <th className="text-left text-xs font-medium text-text-muted uppercase tracking-wider p-2 border-b border-border w-24">
                  Meal
                </th>
                {DAY_ORDER.map((d) => (
                  <th
                    key={d}
                    className={`text-left text-xs font-medium uppercase tracking-wider p-2 border-b border-border ${
                      d === today ? 'text-accent' : 'text-text-muted'
                    }`}
                  >
                    {getDayName(d).slice(0, 3)}
                    {d === today && (
                      <span className="ml-1 inline-block w-1.5 h-1.5 rounded-full bg-accent" />
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MEAL_ORDER.map((mealType) => (
                <tr key={mealType}>
                  <td className="p-2 border-b border-border text-sm font-medium text-text capitalize">
                    {MEAL_EMOJI[mealType]} {mealType}
                  </td>
                  {DAY_ORDER.map((d) => {
                    const menu = MOCK_MESS_MENU.find(
                      (m) => m.dayOfWeek === d && m.mealType === mealType
                    );
                    return (
                      <td
                        key={d}
                        className={`p-2 border-b border-border text-xs text-text-dim leading-relaxed ${
                          d === today ? 'bg-accent/5' : ''
                        }`}
                      >
                        {menu ? menu.items.join(', ') : '-'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

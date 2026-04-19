'use client';

import { useEffect, useState } from 'react';
import { getLostFound, removeLostFoundItem } from '@/lib/store';
import { timeAgo } from '@/lib/utils';
import { LostFoundItem } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';

export default function AdminLostFoundPage() {
  const [items, setItems] = useState<LostFoundItem[]>([]);

  useEffect(() => {
    setItems(getLostFound());
  }, []);

  const openItems = items.filter((i) => i.status === 'open');
  const resolvedItems = items.filter((i) => i.status === 'resolved');

  const handleRemove = (id: string) => {
    removeLostFoundItem(id);
    setItems(getLostFound());
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Lost &amp; Found Moderation</h1>
        <p className="text-text-dim mt-1">Review and moderate lost &amp; found reports</p>
      </div>

      {/* Stats */}
      <div className="flex gap-4">
        <div className="bg-bg-secondary border border-border rounded-xl px-5 py-4 flex-1 max-w-[200px]">
          <p className="text-xs text-text-muted uppercase tracking-wider font-medium">Open</p>
          <p className="text-2xl font-bold text-warning mt-1">{openItems.length}</p>
        </div>
        <div className="bg-bg-secondary border border-border rounded-xl px-5 py-4 flex-1 max-w-[200px]">
          <p className="text-xs text-text-muted uppercase tracking-wider font-medium">Resolved</p>
          <p className="text-2xl font-bold text-success mt-1">{resolvedItems.length}</p>
        </div>
      </div>

      {/* Card Grid */}
      {items.length === 0 ? (
        <div className="bg-bg-secondary border border-border rounded-xl p-12 text-center">
          <p className="text-text-muted">No items reported</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => {
            const isResolved = item.status === 'resolved';

            return (
              <div
                key={item.id}
                className={`bg-bg-secondary border border-border rounded-xl p-4 space-y-3 transition ${
                  isResolved ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant={item.type === 'lost' ? 'red' : 'green'}>
                    {item.type.toUpperCase()}
                  </Badge>
                  {isResolved && <Badge variant="gray">Resolved</Badge>}
                  <Badge variant="blue">{item.status === 'open' ? 'Open' : 'Closed'}</Badge>
                </div>

                <h3 className="font-semibold text-text">{item.title}</h3>

                <p className="text-sm text-text-dim line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center gap-1.5 text-text-muted text-xs">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{item.location}</span>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-border">
                  <div className="text-xs text-text-muted">
                    <span className="text-text-dim">{item.postedByName}</span>{' '}
                    &middot; {timeAgo(item.createdAt)}
                  </div>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-danger hover:underline"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                    </svg>
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

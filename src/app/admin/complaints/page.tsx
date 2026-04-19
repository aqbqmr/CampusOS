'use client';

import { useEffect, useState } from 'react';
import { getComplaints, updateComplaintStatus, getLoggedInUser } from '@/lib/store';
import { formatDate, COMPLAINT_ROUTING } from '@/lib/utils';
import { Complaint, ComplaintCategory } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';

const ALL_CATEGORIES: ComplaintCategory[] = [
  'hostel', 'mess', 'academics', 'infrastructure', 'ragging', 'wifi', 'transport', 'other',
];

const ALL_STATUSES: Complaint['status'][] = ['pending', 'in_progress', 'resolved', 'dismissed'];

const CATEGORY_LABELS: Record<string, string> = {
  hostel: 'Hostel',
  mess: 'Mess',
  academics: 'Academics',
  infrastructure: 'Infrastructure',
  ragging: 'Ragging',
  wifi: 'WiFi',
  transport: 'Transport',
  other: 'Other',
};

const STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  resolved: 'Resolved',
  dismissed: 'Dismissed',
};

const STATUS_BADGE: Record<string, { label: string; variant: 'yellow' | 'blue' | 'green' | 'red' }> = {
  pending: { label: 'Pending', variant: 'yellow' },
  in_progress: { label: 'In Progress', variant: 'blue' },
  resolved: { label: 'Resolved', variant: 'green' },
  dismissed: { label: 'Dismissed', variant: 'red' },
};

const CATEGORY_BADGE_VARIANT: Record<string, 'green' | 'red' | 'yellow' | 'blue' | 'gray'> = {
  hostel: 'blue',
  mess: 'yellow',
  academics: 'green',
  infrastructure: 'gray',
  ragging: 'red',
  wifi: 'blue',
  transport: 'gray',
  other: 'gray',
};

export default function AdminComplaintsPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<ComplaintCategory | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<Complaint['status'] | 'all'>('all');
  const [respondingId, setRespondingId] = useState<string | null>(null);
  const [responseText, setResponseText] = useState('');
  const [responseStatus, setResponseStatus] = useState<Complaint['status']>('pending');

  useEffect(() => {
    setComplaints(getComplaints());
  }, []);

  const filtered = complaints.filter((c) => {
    if (categoryFilter !== 'all' && c.category !== categoryFilter) return false;
    if (statusFilter !== 'all' && c.status !== statusFilter) return false;
    return true;
  });

  function handleOpenRespond(complaint: Complaint) {
    setRespondingId(complaint.id);
    setResponseText(complaint.adminResponse || '');
    setResponseStatus(complaint.status);
  }

  function handleSaveResponse(id: string) {
    updateComplaintStatus(id, responseStatus, responseText.trim() || undefined);
    setComplaints(getComplaints());
    setRespondingId(null);
    setResponseText('');
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Manage Complaints</h1>
        <p className="text-text-dim mt-1">Review and respond to anonymous student complaints</p>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap gap-3">
        {/* Category filter */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-text-dim">Category:</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as ComplaintCategory | 'all')}
            className="px-3 py-1.5 bg-bg-secondary border border-border rounded-lg text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
          >
            <option value="all">All Categories</option>
            {ALL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{CATEGORY_LABELS[cat]}</option>
            ))}
          </select>
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-text-dim">Status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as Complaint['status'] | 'all')}
            className="px-3 py-1.5 bg-bg-secondary border border-border rounded-lg text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
          >
            <option value="all">All Statuses</option>
            {ALL_STATUSES.map((s) => (
              <option key={s} value={s}>{STATUS_LABELS[s]}</option>
            ))}
          </select>
        </div>

        <span className="text-xs text-text-muted self-center ml-auto">
          {filtered.length} complaint{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Complaints list */}
      <div className="space-y-4">
        {filtered.length === 0 && (
          <div className="text-center py-16 text-text-muted bg-bg-secondary border border-border rounded-xl">
            No complaints match the selected filters.
          </div>
        )}

        {filtered.map((complaint) => {
          const statusInfo = STATUS_BADGE[complaint.status];
          const isResponding = respondingId === complaint.id;

          return (
            <div
              key={complaint.id}
              className="bg-bg-secondary border border-border rounded-xl p-4 md:p-5 space-y-3"
            >
              {/* Header: badges + date */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant={CATEGORY_BADGE_VARIANT[complaint.category] || 'gray'}>
                    {CATEGORY_LABELS[complaint.category]}
                  </Badge>
                  <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                </div>
                <span className="text-xs text-text-muted whitespace-nowrap">{formatDate(complaint.createdAt)}</span>
              </div>

              {/* Routed department */}
              <div className="flex items-center gap-1.5 text-xs text-text-muted">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
                Routed to: {complaint.departmentRouted}
              </div>

              {/* Subject + description */}
              <h3 className="text-sm font-semibold text-text">{complaint.subject}</h3>
              <p className="text-sm text-text-dim">{complaint.description}</p>

              {/* Existing admin response */}
              {complaint.adminResponse && !isResponding && (
                <div className="bg-bg-tertiary border border-border rounded-lg p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-accent">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                    </svg>
                    Admin Response
                  </div>
                  <p className="text-sm text-text-dim">{complaint.adminResponse}</p>
                </div>
              )}

              {/* Respond section (inline) */}
              {isResponding ? (
                <div className="border-t border-border pt-3 space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-text mb-1">Response</label>
                    <textarea
                      value={responseText}
                      onChange={(e) => setResponseText(e.target.value)}
                      placeholder="Type your response to this complaint..."
                      rows={3}
                      className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-1">Update Status</label>
                    <select
                      value={responseStatus}
                      onChange={(e) => setResponseStatus(e.target.value as Complaint['status'])}
                      className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                    >
                      {ALL_STATUSES.map((s) => (
                        <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSaveResponse(complaint.id)}
                      className="px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:opacity-90 transition"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setRespondingId(null)}
                      className="px-4 py-2 bg-bg-tertiary text-text-dim border border-border rounded-lg text-sm font-medium hover:text-text transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="pt-1">
                  <button
                    onClick={() => handleOpenRespond(complaint)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-bg-tertiary border border-border rounded-lg text-sm text-text-dim hover:text-text hover:border-accent/30 transition"
                  >
                    {/* Reply icon */}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                    </svg>
                    Respond
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

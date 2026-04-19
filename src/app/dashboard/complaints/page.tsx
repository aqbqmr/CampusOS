'use client';

import { useEffect, useState } from 'react';
import { getComplaints, addComplaint, getLoggedInUser } from '@/lib/store';
import { formatDate, COMPLAINT_ROUTING } from '@/lib/utils';
import { Complaint, ComplaintCategory } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';

const CATEGORIES: ComplaintCategory[] = [
  'hostel', 'mess', 'academics', 'infrastructure', 'ragging', 'wifi', 'transport', 'other',
];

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

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [userId, setUserId] = useState('');
  const [form, setForm] = useState({
    category: 'hostel' as ComplaintCategory,
    subject: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const user = getLoggedInUser();
    if (user) setUserId(user.id);
    setComplaints(getComplaints());
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.subject.trim() || !form.description.trim() || !userId) return;

    setSubmitting(true);
    addComplaint({
      category: form.category,
      subject: form.subject.trim(),
      description: form.description.trim(),
      departmentRouted: COMPLAINT_ROUTING[form.category],
      submittedBy: userId,
    });
    setComplaints(getComplaints());
    setForm({ category: 'hostel', subject: '', description: '' });
    setSubmitting(false);
  }

  const myComplaints = complaints.filter((c) => c.submittedBy === userId);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Complaint Box</h1>
        <p className="text-text-dim mt-1">Submit and track your anonymous complaints</p>
      </div>

      {/* Submit form */}
      <div className="bg-bg-secondary border border-border rounded-xl p-5 space-y-4">
        <h2 className="text-lg font-semibold text-text">Submit a Complaint</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-text mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as ComplaintCategory })}
              className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-sm font-medium text-text mb-1">Subject</label>
            <input
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Brief subject of your complaint"
              required
              className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-text mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe your complaint in detail..."
              rows={4}
              required
              className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
            />
          </div>

          {/* Privacy banner */}
          <div className="flex items-start gap-3 p-3 bg-accent/10 border border-accent/20 rounded-lg">
            {/* Shield / lock icon */}
            <svg className="flex-shrink-0 mt-0.5 text-accent" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <p className="text-sm text-accent">
              Your identity will <strong>NOT</strong> be shared with anyone. All complaints are reviewed anonymously.
            </p>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 bg-accent text-white rounded-lg text-sm font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Submit Complaint'}
          </button>
        </form>
      </div>

      {/* Your Complaints */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-text">Your Complaints</h2>

        {myComplaints.length === 0 && (
          <div className="text-center py-12 text-text-muted bg-bg-secondary border border-border rounded-xl">
            You haven&apos;t submitted any complaints yet.
          </div>
        )}

        {myComplaints.map((complaint) => {
          const statusInfo = STATUS_BADGE[complaint.status];
          return (
            <div
              key={complaint.id}
              className="bg-bg-secondary border border-border rounded-xl p-4 md:p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant={CATEGORY_BADGE_VARIANT[complaint.category] || 'gray'}>
                    {CATEGORY_LABELS[complaint.category]}
                  </Badge>
                  <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                </div>
                <span className="text-xs text-text-muted whitespace-nowrap">{formatDate(complaint.createdAt)}</span>
              </div>

              <h3 className="text-sm font-semibold text-text">{complaint.subject}</h3>
              <p className="text-sm text-text-dim">{complaint.description}</p>

              {/* Routed department */}
              <div className="flex items-center gap-1.5 text-xs text-text-muted">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
                Routed to: {complaint.departmentRouted}
              </div>

              {/* Admin response */}
              {complaint.adminResponse && (
                <div className="mt-2 bg-bg-tertiary border border-border rounded-lg p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-accent">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                    </svg>
                    Admin Response
                  </div>
                  <p className="text-sm text-text-dim">{complaint.adminResponse}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

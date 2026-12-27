import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  Mail,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useStaffStore } from './staffStore';
import { EnquiryPriority, EnquiryStatus } from './staffTypes';

type StatusFilter = 'all' | EnquiryStatus;

const STATUS_BADGE: Record<EnquiryStatus, { label: string; cls: string }> = {
  new: {
    label: 'New',
    cls: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
  },
  'in-progress': {
    label: 'In Progress',
    cls: 'bg-sky-500/15 text-sky-400 border border-sky-500/30',
  },
  resolved: {
    label: 'Resolved',
    cls: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  },
};

export function StaffEnquiriesView() {
  const {
    data,
    updateEnquiryStatus,
    updateEnquiryNote,
    addEnquiry,
    deleteEnquiry,
    exportEnquiriesCsv,
  } = useStaffStore();

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(
    data.enquiries[0]?.id ?? null
  );
  const [noteDraft, setNoteDraft] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newForm, setNewForm] = useState({
    visitorName: '',
    visitorEmail: '',
    topic: 'Boutique Stays',
    subject: '',
    message: '',
    priority: 'normal' as EnquiryPriority,
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.enquiries.filter((e) => {
      if (statusFilter !== 'all' && e.status !== statusFilter) return false;
      if (!q) return true;
      return (
        e.visitorName.toLowerCase().includes(q) ||
        e.subject.toLowerCase().includes(q) ||
        e.topic.toLowerCase().includes(q) ||
        e.visitorEmail.toLowerCase().includes(q)
      );
    });
  }, [data.enquiries, statusFilter, query]);

  const selected = useMemo(
    () => data.enquiries.find((e) => e.id === selectedId) ?? filtered[0] ?? null,
    [data.enquiries, selectedId, filtered]
  );

  React.useEffect(() => {
    if (selected) {
      setNoteDraft(selected.staffNote);
    }
  }, [selected?.id]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.visitorName.trim() || !newForm.subject.trim()) return;
    addEnquiry({
      visitorName: newForm.visitorName.trim(),
      visitorEmail: newForm.visitorEmail.trim() || 'walk-in@gallecompass.lk',
      topic: newForm.topic,
      subject: newForm.subject.trim(),
      message: newForm.message.trim(),
      status: 'new',
      priority: newForm.priority,
      staffNote: '',
    });
    setNewForm({
      visitorName: '',
      visitorEmail: '',
      topic: 'Boutique Stays',
      subject: '',
      message: '',
      priority: 'normal',
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Visitor Enquiries</h1>
          <p className="text-sm text-on-surface-variant">
            Track guest requests, walk-in questions, and concierge follow-ups.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={exportEnquiriesCsv}
            className="inline-flex items-center gap-2 rounded-xl border border-outline bg-surface-card px-4 py-2.5 text-sm font-medium text-on-surface transition hover:border-primary/50 hover:bg-surface-container cursor-pointer"
          >
            <Download className="h-4 w-4 text-primary" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition hover:bg-primary-hover cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Log Enquiry
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-outline-variant bg-surface-card p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', 'new', 'in-progress', 'resolved'] as StatusFilter[]).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold capitalize transition cursor-pointer ${
                statusFilter === st
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              {st === 'all' ? 'All' : STATUS_BADGE[st].label}
            </button>
          ))}
        </div>
        <div className="relative min-w-[240px] flex-1 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search visitor or subject..."
            className="w-full rounded-xl border border-outline-variant bg-surface py-2 pl-9 pr-3 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Split Master-Detail */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-5">
          {filtered.map((item) => {
            const isActive = selected?.id === item.id;
            const badge = STATUS_BADGE[item.status];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`w-full rounded-2xl border p-4 text-left transition cursor-pointer ${
                  isActive
                    ? 'border-primary bg-surface-container'
                    : 'border-outline-variant bg-surface-card hover:border-outline'
                }`}
              >
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-primary">{item.topic}</span>
                  <div className="flex items-center gap-1.5">
                    {item.priority === 'urgent' && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-error/15 px-2 py-0.5 text-[11px] font-semibold text-error">
                        <AlertCircle className="h-3 w-3" />
                        Urgent
                      </span>
                    )}
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.cls}`}>
                      {badge.label}
                    </span>
                  </div>
                </div>
                <div className="font-semibold text-on-surface line-clamp-1">{item.subject}</div>
                <div className="mt-1 flex items-center justify-between text-xs text-on-surface-variant">
                  <span>{item.visitorName}</span>
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="rounded-2xl border border-outline-variant bg-surface-card p-8 text-center text-sm text-on-surface-variant">
              No enquiries found.
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          {selected ? (
            <div className="rounded-2xl border border-outline-variant bg-surface-card p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-outline-variant pb-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {selected.topic}
                  </div>
                  <h2 className="mt-1 text-xl font-bold text-on-surface">{selected.subject}</h2>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-on-surface-variant">
                    <span className="font-medium text-on-surface">{selected.visitorName}</span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5" />
                      {selected.visitorEmail}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteEnquiry(selected.id)}
                  title="Delete enquiry"
                  className="rounded-lg border border-outline-variant p-2 text-on-surface-variant hover:border-error/50 hover:text-error cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="rounded-xl bg-surface-container-low p-4 text-sm leading-relaxed text-on-surface">
                {selected.message || 'No additional message details provided.'}
              </div>

              {/* Status Controls */}
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Workflow Status
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => updateEnquiryStatus(selected.id, 'new')}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      selected.status === 'new'
                        ? 'bg-amber-500 text-slate-950'
                        : 'border border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <AlertCircle className="h-3.5 w-3.5" />
                    New
                  </button>
                  <button
                    type="button"
                    onClick={() => updateEnquiryStatus(selected.id, 'in-progress')}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      selected.status === 'in-progress'
                        ? 'bg-sky-500 text-slate-950'
                        : 'border border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    In Progress
                  </button>
                  <button
                    type="button"
                    onClick={() => updateEnquiryStatus(selected.id, 'resolved')}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      selected.status === 'resolved'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'border border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Resolved
                  </button>
                </div>
              </div>

              {/* Staff Notes */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Internal Staff Note
                </label>
                <textarea
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Record follow-up actions, pricing quoted, or concierge confirmation..."
                  className="w-full rounded-xl border border-outline bg-surface p-3 text-sm text-on-surface focus:border-primary focus:outline-none"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => updateEnquiryNote(selected.id, noteDraft)}
                    className="rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-on-primary hover:bg-primary-hover cursor-pointer"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-outline-variant bg-surface-card p-12 text-center text-sm text-on-surface-variant">
              Select an enquiry from the list to view details.
            </div>
          )}
        </div>
      </div>

      {/* Log New Enquiry Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-outline bg-surface-card p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-on-surface">Log Visitor Enquiry</h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Visitor Name *
                  </label>
                  <input
                    required
                    value={newForm.visitorName}
                    onChange={(e) => setNewForm({ ...newForm, visitorName: e.target.value })}
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Email / Contact
                  </label>
                  <input
                    value={newForm.visitorEmail}
                    onChange={(e) => setNewForm({ ...newForm, visitorEmail: e.target.value })}
                    placeholder="guest@example.com"
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Topic
                  </label>
                  <select
                    value={newForm.topic}
                    onChange={(e) => setNewForm({ ...newForm, topic: e.target.value })}
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  >
                    <option>Boutique Stays</option>
                    <option>Guided Heritage Walk</option>
                    <option>Dining &amp; Dietary</option>
                    <option>Coastal Transfers</option>
                    <option>General Enquiry</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                    Priority
                  </label>
                  <select
                    value={newForm.priority}
                    onChange={(e) =>
                      setNewForm({ ...newForm, priority: e.target.value as EnquiryPriority })
                    }
                    className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                  >
                    <option value="normal">Normal</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                  Subject *
                </label>
                <input
                  required
                  value={newForm.subject}
                  onChange={(e) => setNewForm({ ...newForm, subject: e.target.value })}
                  className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                  Details
                </label>
                <textarea
                  rows={3}
                  value={newForm.message}
                  onChange={(e) => setNewForm({ ...newForm, message: e.target.value })}
                  className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl border border-outline px-4 py-2 text-sm font-medium text-on-surface cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-on-primary cursor-pointer"
                >
                  Save Enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

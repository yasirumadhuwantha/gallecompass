import React, { useState } from 'react';
import {
  AlertCircle,
  CheckSquare,
  Compass,
  Hotel,
  Mail,
  Plus,
  Route,
  Square,
  Trash2,
  Utensils,
} from 'lucide-react';
import { useStaffStore } from './staffStore';
import { StaffSection, StaffTask } from './staffTypes';

interface StaffDashboardViewProps {
  onNavigate: (section: StaffSection) => void;
}

export function StaffDashboardView({ onNavigate }: StaffDashboardViewProps) {
  const { data, toggleTask, addTask, deleteTask } = useStaffStore();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCat, setNewTaskCat] = useState<StaffTask['category']>('operations');

  const staysCount = data.listings.filter((l) => l.category === 'stays').length;
  const attractionsCount = data.listings.filter((l) => l.category === 'attractions').length;
  const diningCount = data.listings.filter((l) => l.category === 'dining').length;
  const openEnquiries = data.enquiries.filter((e) => e.status !== 'resolved');
  const urgentCount = openEnquiries.filter((e) => e.priority === 'urgent').length;

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask(newTaskTitle, newTaskCat);
    setNewTaskTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-outline-variant bg-surface-card p-6">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">
            Management Operations
          </div>
          <h1 className="mt-1 text-2xl font-bold text-on-surface">
            Welcome, {data.staffName}
          </h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Manage Galle Compass listings, curated routes, and guest enquiries from your Windows desktop.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('listings')}
            className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition hover:bg-primary-hover cursor-pointer"
          >
            Manage Places
          </button>
          <button
            type="button"
            onClick={() => onNavigate('enquiries')}
            className="rounded-xl border border-outline bg-surface px-4 py-2.5 text-sm font-semibold text-on-surface transition hover:border-primary/50 cursor-pointer"
          >
            Open Enquiries ({openEnquiries.length})
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate('listings')}
          className="rounded-2xl border border-outline-variant bg-surface-card p-5 text-left transition hover:border-primary/50 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
              Total Places
            </span>
            <Compass className="h-5 w-5 text-primary" />
          </div>
          <div className="mt-2 text-3xl font-bold text-on-surface">{data.listings.length}</div>
          <div className="mt-1 text-xs text-on-surface-variant">
            {staysCount} Stays • {attractionsCount} Attractions • {diningCount} Dining
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('enquiries')}
          className="rounded-2xl border border-outline-variant bg-surface-card p-5 text-left transition hover:border-primary/50 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
              Open Enquiries
            </span>
            <Mail className="h-5 w-5 text-amber-400" />
          </div>
          <div className="mt-2 text-3xl font-bold text-on-surface">{openEnquiries.length}</div>
          <div className="mt-1 text-xs text-on-surface-variant">
            {urgentCount > 0 ? `${urgentCount} urgent follow-up needed` : 'All caught up'}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('itineraries')}
          className="rounded-2xl border border-outline-variant bg-surface-card p-5 text-left transition hover:border-primary/50 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
              Curated Routes
            </span>
            <Route className="h-5 w-5 text-sky-400" />
          </div>
          <div className="mt-2 text-3xl font-bold text-on-surface">{data.itineraries.length}</div>
          <div className="mt-1 text-xs text-on-surface-variant">
            Featured Galle walking &amp; coastal routes
          </div>
        </button>

        <div className="rounded-2xl border border-outline-variant bg-surface-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
              Featured on Home
            </span>
            <Hotel className="h-5 w-5 text-emerald-400" />
          </div>
          <div className="mt-2 text-3xl font-bold text-on-surface">
            {data.listings.filter((l) => l.featuredOnHome).length}
          </div>
          <div className="mt-1 text-xs text-on-surface-variant">
            Highlighted across visitor landing cards
          </div>
        </div>
      </div>

      {/* Bottom Grid: Recent Enquiries + Staff Desk Checklist */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Recent Enquiries */}
        <div className="rounded-2xl border border-outline-variant bg-surface-card p-5 lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-on-surface">Priority Visitor Enquiries</h2>
            <button
              type="button"
              onClick={() => onNavigate('enquiries')}
              className="text-xs font-semibold text-primary hover:underline cursor-pointer"
            >
              View all →
            </button>
          </div>
          <div className="space-y-2.5">
            {data.enquiries.slice(0, 4).map((enq) => (
              <div
                key={enq.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-outline-variant bg-surface-container-low p-3.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {enq.priority === 'urgent' && (
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-error" />
                    )}
                    <span className="truncate text-sm font-semibold text-on-surface">
                      {enq.subject}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs text-on-surface-variant">
                    {enq.visitorName} • {enq.topic}
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-surface-container px-2.5 py-1 text-[11px] font-semibold capitalize text-on-surface">
                  {enq.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Staff Checklist */}
        <div className="rounded-2xl border border-outline-variant bg-surface-card p-5 lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-on-surface">Staff Desk Checklist</h2>
            <span className="text-xs text-on-surface-variant">
              {data.tasks.filter((t) => t.done).length}/{data.tasks.length} done
            </span>
          </div>

          <form onSubmit={handleAddTask} className="flex gap-2">
            <input
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="Add a staff task..."
              className="flex-1 rounded-xl border border-outline-variant bg-surface px-3 py-2 text-xs text-on-surface focus:border-primary focus:outline-none"
            />
            <select
              value={newTaskCat}
              onChange={(e) => setNewTaskCat(e.target.value as StaffTask['category'])}
              className="rounded-xl border border-outline-variant bg-surface px-2 py-2 text-xs text-on-surface"
            >
              <option value="operations">Ops</option>
              <option value="listing">Listing</option>
              <option value="enquiry">Enquiry</option>
            </select>
            <button
              type="submit"
              className="rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-on-primary cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
          </form>

          <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
            {data.tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-outline-variant bg-surface-container-low px-3 py-2.5"
              >
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-left cursor-pointer"
                >
                  {task.done ? (
                    <CheckSquare className="h-4 w-4 shrink-0 text-primary" />
                  ) : (
                    <Square className="h-4 w-4 shrink-0 text-on-surface-variant" />
                  )}
                  <span
                    className={`truncate text-xs font-medium ${
                      task.done ? 'line-through text-on-surface-variant' : 'text-on-surface'
                    }`}
                  >
                    {task.title}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  className="text-on-surface-variant hover:text-error cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Quick Breakdown */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-2xl border border-outline-variant bg-surface-card p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <Hotel className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-on-surface">{staysCount} Boutique Stays</div>
            <div className="text-xs text-on-surface-variant">Fort mansions &amp; coastal villas</div>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-outline-variant bg-surface-card p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-on-surface">{attractionsCount} Attractions</div>
            <div className="text-xs text-on-surface-variant">UNESCO Fort, beaches &amp; viewpoints</div>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-outline-variant bg-surface-card p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
            <Utensils className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-on-surface">{diningCount} Dining Spots</div>
            <div className="text-xs text-on-surface-variant">Sri Lankan kitchens &amp; street food</div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import {
  Download,
  FileSpreadsheet,
  FolderOpen,
  RotateCcw,
  Save,
  Upload,
} from 'lucide-react';
import { useStaffStore } from './staffStore';

export function StaffSettingsView() {
  const {
    data,
    isDesktopApp,
    appInfo,
    setStaffName,
    exportBackupJson,
    importBackupJson,
    exportListingsCsv,
    exportEnquiriesCsv,
    resetToSeedData,
    showToast,
  } = useStaffStore();

  const [nameInput, setNameInput] = useState(data.staffName);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    setStaffName(nameInput.trim());
    showToast('Staff desk profile updated');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-on-surface">Backup &amp; Desktop Settings</h1>
        <p className="text-sm text-on-surface-variant">
          Single-staff local Windows workspace configuration, backups, and Excel exports.
        </p>
      </div>

      {/* Staff Profile */}
      <form
        onSubmit={handleSaveName}
        className="rounded-2xl border border-outline-variant bg-surface-card p-6 space-y-4"
      >
        <h2 className="text-base font-bold text-on-surface">Staff Desk Profile</h2>
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[240px]">
            <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
              Desk / Staff Name
            </label>
            <input
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full rounded-xl border border-outline bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary hover:bg-primary-hover cursor-pointer"
          >
            <Save className="h-4 w-4" />
            Save Name
          </button>
        </div>
      </form>

      {/* Local Storage Info */}
      <div className="rounded-2xl border border-outline-variant bg-surface-card p-6 space-y-3">
        <div className="flex items-center gap-2">
          <FolderOpen className="h-5 w-5 text-primary" />
          <h2 className="text-base font-bold text-on-surface">Windows Local Storage</h2>
        </div>
        <p className="text-xs text-on-surface-variant">
          All edits auto-save immediately to your local machine—no internet connection required.
        </p>
        <div className="rounded-xl bg-surface-container-low p-3 text-xs font-mono text-on-surface break-all">
          {isDesktopApp && appInfo
            ? appInfo.dataFilePath
            : 'Browser preview mode (localStorage fallback). Launch in Electron for native Windows file storage.'}
        </div>
        <div className="text-xs text-on-surface-variant">
          Last saved: {new Date(data.lastSavedAt).toLocaleString()}
        </div>
      </div>

      {/* Backups & CSV Exports */}
      <div className="rounded-2xl border border-outline-variant bg-surface-card p-6 space-y-4">
        <h2 className="text-base font-bold text-on-surface">Backups &amp; Excel Reports</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={exportBackupJson}
            className="flex items-center gap-3 rounded-xl border border-outline bg-surface p-3.5 text-left transition hover:border-primary/50 cursor-pointer"
          >
            <Download className="h-5 w-5 text-primary shrink-0" />
            <div>
              <div className="text-sm font-semibold text-on-surface">Export Full Backup (.json)</div>
              <div className="text-xs text-on-surface-variant">Save all places, routes &amp; enquiries</div>
            </div>
          </button>

          <button
            type="button"
            onClick={importBackupJson}
            className="flex items-center gap-3 rounded-xl border border-outline bg-surface p-3.5 text-left transition hover:border-primary/50 cursor-pointer"
          >
            <Upload className="h-5 w-5 text-sky-400 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-on-surface">Restore Backup (.json)</div>
              <div className="text-xs text-on-surface-variant">Load from a previously saved file</div>
            </div>
          </button>

          <button
            type="button"
            onClick={exportListingsCsv}
            className="flex items-center gap-3 rounded-xl border border-outline bg-surface p-3.5 text-left transition hover:border-primary/50 cursor-pointer"
          >
            <FileSpreadsheet className="h-5 w-5 text-emerald-400 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-on-surface">Export Places CSV</div>
              <div className="text-xs text-on-surface-variant">Open directly in Microsoft Excel</div>
            </div>
          </button>

          <button
            type="button"
            onClick={exportEnquiriesCsv}
            className="flex items-center gap-3 rounded-xl border border-outline bg-surface p-3.5 text-left transition hover:border-primary/50 cursor-pointer"
          >
            <FileSpreadsheet className="h-5 w-5 text-amber-400 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-on-surface">Export Enquiries CSV</div>
              <div className="text-xs text-on-surface-variant">Visitor log &amp; staff notes</div>
            </div>
          </button>
        </div>
      </div>

      {/* Reset */}
      <div className="rounded-2xl border border-error/30 bg-surface-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-on-surface">Reset Workspace Data</h2>
          <p className="text-xs text-on-surface-variant">
            Restore the original 20 Galle Compass listings, routes, and sample enquiries.
          </p>
        </div>
        {confirmReset ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-xl border border-outline px-3 py-2 text-xs font-medium text-on-surface cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                resetToSeedData();
                setConfirmReset(false);
              }}
              className="rounded-xl bg-error px-4 py-2 text-xs font-semibold text-on-error cursor-pointer"
            >
              Confirm Reset
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-error/50 px-4 py-2 text-xs font-semibold text-error hover:bg-error/10 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Reset to Defaults
          </button>
        )}
      </div>
    </div>
  );
}

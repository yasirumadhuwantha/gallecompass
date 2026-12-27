export interface ElectronAppInfo {
  appVersion: string;
  userDataPath: string;
  dataFilePath: string;
  platform: string;
}

export interface ElectronAPI {
  isDesktop: boolean;
  getAppInfo: () => Promise<ElectronAppInfo>;
  loadData: () => Promise<unknown | null>;
  saveData: (payload: unknown) => Promise<{ ok: boolean; savedAt: string; filePath: string }>;
  exportJson: (payload: unknown) => Promise<{ canceled: boolean; filePath?: string }>;
  importJson: () => Promise<{ canceled: boolean; filePath?: string; data?: unknown }>;
  exportCsv: (
    filename: string,
    csvContent: string
  ) => Promise<{ canceled: boolean; filePath?: string }>;
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
  }
}

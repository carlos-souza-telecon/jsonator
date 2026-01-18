import React from 'react';
import { 
  FileJson, 
  Trash2, 
  Upload, 
  Download, 
  Sun, 
  Moon, 
  Network,
  LayoutDashboard
} from 'lucide-react';

interface HeaderProps {
  onFormat: () => void;
  onRearrange: () => void;
  onClear: () => void;
  onUpload: () => void;
  onDownload: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({
  onFormat,
  onRearrange,
  onClear,
  onUpload,
  onDownload,
  theme,
  toggleTheme,
}) => {
  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between px-6 z-30 shadow-sm transition-colors duration-300">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-xl shadow-indigo-200 dark:shadow-indigo-900/20 shadow-lg">
          <Network className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white leading-tight tracking-tight">
            JSON<span className="text-indigo-600 dark:text-indigo-400">ator</span>
          </h1>
          <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] -mt-0.5">
            Visual Editor
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors">
          <button
            onClick={onFormat}
            className="group relative flex items-center gap-2 px-4 py-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 hover:text-indigo-600 dark:hover:text-indigo-400 hover:shadow-sm rounded-lg transition-all"
          >
            <FileJson className="w-4 h-4" />
            Format
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              Prettify JSON code
            </span>
          </button>
          <div className="w-px h-4 bg-slate-200 dark:bg-slate-700 mx-1" />
          <button
            onClick={onRearrange}
            className="group relative flex items-center gap-2 px-4 py-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 hover:text-indigo-600 dark:hover:text-indigo-400 hover:shadow-sm rounded-lg transition-all"
          >
            <LayoutDashboard className="w-4 h-4" />
            Organize
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              Auto-layout diagram
            </span>
          </button>
          <div className="w-px h-4 bg-slate-200 dark:bg-slate-700 mx-1" />
          <button
            onClick={onClear}
            className="group relative flex items-center gap-2 px-4 py-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 hover:text-red-600 dark:hover:text-red-400 hover:shadow-sm rounded-lg transition-all"
          >
            <Trash2 className="w-4 h-4" />
            Clear
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              Reset to empty object
            </span>
          </button>
        </div>

        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />

        <div className="flex items-center gap-2">
          <button
            onClick={onUpload}
            className="group relative flex items-center gap-2 px-3 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
          >
            <Upload className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Import</span>
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              Upload .json file
            </span>
          </button>
          <button
            onClick={onDownload}
            className="group relative flex items-center gap-2 px-3 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
          >
            <Download className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Export</span>
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              Download as .json
            </span>
          </button>
        </div>

        <button
          onClick={toggleTheme}
          className="ml-2 p-2.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-xl transition-all border border-slate-200/60 dark:border-slate-700"
          title="Toggle Theme"
        >
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};

export default Header;

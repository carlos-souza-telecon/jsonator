import { useState, useMemo, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import DiagramCanvas from './components/DiagramCanvas';
import { parseJsonToReactFlow } from './utils/jsonParser';
import { Code, AlignLeft, Zap } from 'lucide-react';

const DEFAULT_JSON = {
  project: {
    name: "Jsonator",
    version: "1.0.0",
    description: "A powerful JSON visualizer that turns complex structures into clear, interactive diagrams.",
    tags: ["React", "TypeScript", "Tailwind", "ReactFlow"]
  },
  capabilities: [
    {
      name: "Visualization",
      status: "Active",
      details: "Convert JSON objects into hierarchical node-link diagrams."
    },
    {
      name: "Editing",
      status: "Integrated",
      details: "Full Monaco Editor integration with auto-format and minification."
    },
    {
      name: "Themes",
      status: "Complete",
      details: "Supports both Light and Dark modes with smooth transitions."
    }
  ],
  stats: {
    performance: "High",
    responsiveness: true,
    nodes: 12
  },
  links: [
    "https://github.com/example/jsonator",
    "https://lucide.dev"
  ]
};

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarWidth, setSidebarWidth] = useState(450);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [jsonValue, setJsonValue] = useState<string>(JSON.stringify(DEFAULT_JSON, null, 2));
  const [debouncedJsonValue, setDebouncedJsonValue] = useState<string>(jsonValue);
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [rearrangeTrigger, setRearrangeTrigger] = useState(0);

  // Debounce JSON value for diagram updates
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedJsonValue(jsonValue);
      try {
        JSON.parse(jsonValue);
        setJsonError(null);
      } catch (err) {
        setJsonError(err instanceof Error ? err.message : String(err));
      }
    }, 500);

    return () => clearTimeout(handler);
  }, [jsonValue]);

  const diagramData = useMemo(() => {
    try {
      const parsed = JSON.parse(debouncedJsonValue);
      return parseJsonToReactFlow(parsed);
    } catch {
      return { nodes: [], edges: [] };
    }
  }, [debouncedJsonValue]);

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(jsonValue);
      setJsonValue(JSON.stringify(parsed, null, 2));
    } catch {
      // Error already shown in status bar
    }
  };

  const handleMinify = () => {
    try {
      const parsed = JSON.parse(jsonValue);
      setJsonValue(JSON.stringify(parsed));
    } catch {
      // Error already shown in status bar
    }
  };

  const handleClear = () => setJsonValue('{}');
  
  const handleRearrange = () => setRearrangeTrigger(prev => prev + 1);

  const handleJsonUpload = (content: string) => {
    try {
      JSON.parse(content);
      setJsonValue(content);
    } catch {
      alert('Invalid JSON file');
    }
  };

  const handleUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (ev: Event) => {
      const target = ev.target as HTMLInputElement;
      const file = target.files?.[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        handleJsonUpload(content);
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleDownload = () => {
    const blob = new Blob([jsonValue], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <div className={`h-screen flex flex-col overflow-hidden font-sans text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-950 transition-colors duration-300 ${theme === 'dark' ? 'dark' : ''}`}>
      <Header 
        onFormat={handleFormat}
        onRearrange={handleRearrange}
        onClear={handleClear}
        onUpload={handleUpload}
        onDownload={handleDownload}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <main className="flex-1 flex overflow-hidden">
        <Sidebar 
          isOpen={sidebarOpen} 
          setIsOpen={setSidebarOpen}
          width={sidebarWidth}
          setWidth={setSidebarWidth}
        >
          <div className="h-full flex flex-col bg-white dark:bg-slate-900">
            <div className="flex-1 relative">
              <Editor
                height="100%"
                defaultLanguage="json"
                value={jsonValue}
                onChange={(value) => setJsonValue(value || '')}
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 16 },
                  theme: theme === 'dark' ? 'vs-dark' : 'vs-light',
                  formatOnPaste: true,
                  formatOnType: true,
                  fontFamily: 'JetBrains Mono, Menlo, Monaco, Consolas, monospace',
                }}
              />
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700/50 p-2 flex flex-col gap-2">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleFormat}
                    className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-bold text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white dark:hover:bg-slate-800 rounded transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                    title="Prettify JSON"
                  >
                    <AlignLeft className="w-3 h-3" />
                    PRETTIFY
                  </button>
                  <button
                    onClick={handleMinify}
                    className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-bold text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white dark:hover:bg-slate-800 rounded transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                    title="Minify JSON"
                  >
                    <Zap className="w-3 h-3" />
                    MINIFY
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    UTF-8
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    <Code className="w-3 h-3" />
                    JSON
                  </span>
                </div>
              </div>
              
              {jsonError && (
                <div className="px-2 py-1.5 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded text-[11px] text-red-600 dark:text-red-400 font-medium flex items-start gap-2 animate-in fade-in slide-in-from-bottom-1">
                  <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                  <span className="break-all">{jsonError}</span>
                </div>
              )}
            </div>
          </div>
        </Sidebar>

        <DiagramCanvas 
          initialNodes={diagramData.nodes} 
          initialEdges={diagramData.edges} 
          onUpload={handleJsonUpload}
          theme={theme}
          rearrangeTrigger={rearrangeTrigger}
        />
      </main>
    </div>
  );
}

export default App;


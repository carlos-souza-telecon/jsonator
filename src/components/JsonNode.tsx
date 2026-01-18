import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';

const JsonNode = ({ data }: NodeProps) => {
  const properties = data.properties || {};
  const hasProperties = Object.keys(properties).length > 0;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg dark:shadow-black/20 border border-slate-200 dark:border-slate-800 min-w-[200px] overflow-hidden font-sans transition-all duration-300">
      <Handle type="target" position={Position.Left} className="!w-3 !h-3 !bg-slate-300 dark:!bg-slate-600 border-2 border-white dark:border-slate-900" />
      
      <div className="bg-slate-50 dark:bg-slate-800/50 px-4 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{data.label}</span>
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700" />
          <div className="w-1.5 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700" />
        </div>
      </div>

      <div className="p-0">
        <table className="w-full text-left border-collapse">
          <tbody>
            {hasProperties ? (
              Object.entries(properties).map(([key, value], index) => (
                <tr key={key} className={index % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/50 dark:bg-slate-800/30'}>
                  <td className="px-4 py-2 text-[12px] font-semibold text-indigo-600 dark:text-indigo-400 border-r border-slate-100 dark:border-slate-800 align-top">
                    {key}
                  </td>
                  <td className="px-4 py-2 text-[12px] text-slate-600 dark:text-slate-300 font-mono break-all max-w-[200px] align-top">
                    {value === null ? (
                      <span className="text-slate-400 dark:text-slate-500 italic font-sans text-[11px]">null</span>
                    ) : typeof value === 'boolean' ? (
                      <span className={value ? 'text-emerald-500 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400'}>{String(value)}</span>
                    ) : typeof value === 'number' ? (
                      <span className="text-amber-600 dark:text-amber-400">{value}</span>
                    ) : (
                      String(value)
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-4 py-4 text-[11px] text-slate-400 dark:text-slate-500 italic text-center" colSpan={2}>
                  Empty object
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Handle type="source" position={Position.Right} className="!w-3 !h-3 !bg-indigo-400 dark:!bg-indigo-500 border-2 border-white dark:border-slate-900" />
    </div>
  );
};

export default memo(JsonNode);

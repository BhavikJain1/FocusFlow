import React, { useContext, useMemo } from 'react';
import { TaskContext } from '../../context/TaskContext';
import { generateInsights } from '../../utils/analytics';

const Insights = () => {
  const { tasks } = useContext(TaskContext);

  const insights = useMemo(() => generateInsights(tasks), [tasks]);

  if (insights.length === 0) return null;

  return (
    <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 shadow-lg mb-6">
      <div className="flex items-center gap-2 mb-4">
        <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        <h2 className="text-xl font-semibold text-white">AI Insights</h2>
      </div>
      
      <div className="space-y-3">
        {insights.map((insight, index) => {
          let bgClass, borderClass, textClass, iconClass;
          
          switch (insight.type) {
            case 'warning':
              bgClass = 'bg-amber-950/30';
              borderClass = 'border-amber-900/50';
              textClass = 'text-amber-200';
              iconClass = 'text-amber-400';
              break;
            case 'danger':
              bgClass = 'bg-red-950/30';
              borderClass = 'border-red-900/50';
              textClass = 'text-red-200';
              iconClass = 'text-red-400';
              break;
            case 'success':
              bgClass = 'bg-emerald-950/30';
              borderClass = 'border-emerald-900/50';
              textClass = 'text-emerald-200';
              iconClass = 'text-emerald-400';
              break;
            default:
              bgClass = 'bg-blue-950/30';
              borderClass = 'border-blue-900/50';
              textClass = 'text-blue-200';
              iconClass = 'text-blue-400';
          }

          return (
            <div key={index} className={`flex items-start gap-3 p-3 rounded-lg border ${bgClass} ${borderClass}`}>
              <div className={`mt-0.5 ${iconClass}`}>
                {insight.type === 'danger' && (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {insight.type === 'warning' && (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                )}
                {insight.type === 'success' && (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {insight.type === 'info' && (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>
              <p className={`text-sm ${textClass}`}>{insight.message}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Insights;

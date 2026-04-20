import React, { useContext } from 'react';
import { TaskContext } from '../../context/TaskContext';

const SummaryCards = () => {
  const { tasks } = useContext(TaskContext);

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-gradient-to-br from-blue-900/50 to-slate-900 border border-blue-900/50 rounded-xl p-6 shadow-lg">
        <h3 className="text-blue-400 text-sm font-medium mb-1">Total Tasks</h3>
        <p className="text-3xl font-bold text-white">{total}</p>
      </div>
      
      <div className="bg-gradient-to-br from-amber-900/50 to-slate-900 border border-amber-900/50 rounded-xl p-6 shadow-lg">
        <h3 className="text-amber-400 text-sm font-medium mb-1">Pending Tasks</h3>
        <p className="text-3xl font-bold text-white">{pending}</p>
      </div>

      <div className="bg-gradient-to-br from-emerald-900/50 to-slate-900 border border-emerald-900/50 rounded-xl p-6 shadow-lg">
        <h3 className="text-emerald-400 text-sm font-medium mb-1">Completed Tasks</h3>
        <p className="text-3xl font-bold text-white">{completed}</p>
      </div>
    </div>
  );
};

export default SummaryCards;

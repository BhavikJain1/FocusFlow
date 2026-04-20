import React, { useContext } from 'react';
import { TaskContext } from '../../context/TaskContext';

const TaskItem = ({ task }) => {
  const { toggleComplete, deleteTask } = useContext(TaskContext);

  const isOverdue = !task.completed && task.deadline && new Date(task.deadline) < new Date();

  return (
    <div className={`p-4 rounded-xl border transition-all ${
      task.completed 
        ? 'bg-slate-900/50 border-emerald-900/50 opacity-75' 
        : isOverdue 
          ? 'bg-red-950/20 border-red-900/50' 
          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
    }`}>
      <div className="flex items-start gap-4">
        <button
          onClick={() => toggleComplete(task.id)}
          className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            task.completed
              ? 'bg-emerald-500 border-emerald-500'
              : 'border-slate-500 hover:border-blue-400'
          }`}
        >
          {task.completed && (
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
        
        <div className="flex-1 min-w-0">
          <h3 className={`text-lg font-medium truncate ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
            {task.title}
          </h3>
          
          <div className="mt-2 flex flex-wrap gap-2 text-xs">
            <span className={`px-2 py-1 rounded-full bg-slate-800 ${task.type === 'coding' ? 'text-blue-400' : 'text-purple-400'}`}>
              {task.type}
            </span>
            <span className="px-2 py-1 rounded-full bg-slate-800 text-slate-300">
              {task.subject}
            </span>
            <span className={`px-2 py-1 rounded-full bg-slate-800 ${
              task.priority === 'high' ? 'text-rose-400' : task.priority === 'medium' ? 'text-amber-400' : 'text-emerald-400'
            }`}>
              {task.priority}
            </span>
            {task.deadline && (
              <span className={`px-2 py-1 rounded-full ${isOverdue ? 'bg-red-900/50 text-red-400' : 'bg-slate-800 text-slate-300'}`}>
                Due: {new Date(task.deadline).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => deleteTask(task.id)}
          className="text-slate-500 hover:text-red-400 transition-colors p-2"
          aria-label="Delete task"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskItem;

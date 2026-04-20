import React, { createContext, useState, useEffect, useCallback } from 'react';
import { taskService } from '../services/taskService';
import { useAuth } from '../hooks/useAuth';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const { user } = useAuth();

  const fetchTasks = useCallback(async () => {
    if (user) {
      const userTasks = await taskService.getTasks(user.id);
      setTasks(userTasks);
    } else {
      setTasks([]);
    }
  }, [user]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (taskData) => {
    if (!user) return;
    const newTask = await taskService.addTask({ ...taskData, userId: user.id });
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = async (taskData) => {
    const updated = await taskService.updateTask(taskData);
    setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
  };

  const deleteTask = async (taskId) => {
    await taskService.deleteTask(taskId);
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const toggleComplete = async (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      const updated = await taskService.updateTask({ ...task, completed: !task.completed });
      setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
    }
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, toggleComplete, refreshTasks: fetchTasks }}>
      {children}
    </TaskContext.Provider>
  );
};

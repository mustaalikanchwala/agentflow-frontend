import { useState, useCallback } from 'react';
import api from '../services/api';
import type { Task, TaskStatus, TaskPriority } from '../types';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async (filters?: { status?: string; priority?: string }) => {
    setLoading(true);
    setError(null);
    try {
      const params: any = {};
      if (filters?.status && filters.status !== 'all') {
        params.status = filters.status;
      }
      if (filters?.priority && filters.priority !== 'all') {
        params.priority = filters.priority;
      }

      const response = await api.get('/tasks', { params });
      // The backend returns { data: Task[], meta: { total, page, limit } }
      // If it returns an array directly, fallback to response.data
      const data = response.data?.data || (Array.isArray(response.data) ? response.data : []);
      setTasks(data);
    } catch (err: any) {
      console.error('Error fetching tasks:', err);
      setError(err.response?.data?.message || 'Could not retrieve tasks from database.');
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = async (title: string, description: string, status: TaskStatus, priority: TaskPriority) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/tasks', { title, description, status, priority });
      const newTask = response.data?.data || response.data;
      setTasks((prev) => [newTask, ...prev]);
    } catch (err: any) {
      console.error('Error creating task:', err);
      const msg = err.response?.data?.message || 'Could not submit new task to server.';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.patch(`/tasks/${id}`, updates);
      const updatedTask = response.data?.data || response.data;
      setTasks((prev) => prev.map((t) => (t.id === id ? updatedTask : t)));
    } catch (err: any) {
      console.error('Error updating task:', err);
      const msg = err.response?.data?.message || 'Could not save updates to database.';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err: any) {
      console.error('Error deleting task:', err);
      const msg = err.response?.data?.message || 'Could not remove task from server.';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    setError,
  };
};

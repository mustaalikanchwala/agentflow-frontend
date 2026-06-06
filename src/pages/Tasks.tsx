import React, { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, AlertOctagon } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import type { Task, TaskStatus, TaskPriority } from '../types';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';

export const Tasks: React.FC = () => {
  const { tasks, loading, error, fetchTasks, createTask, updateTask, deleteTask } = useTasks();

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('pending');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [validationError, setValidationError] = useState('');

  // Fetch tasks on mount or when active filter updates
  useEffect(() => {
    fetchTasks({ status: activeFilter });
  }, [activeFilter, fetchTasks]);

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setTitle('');
    setDescription('');
    setStatus('pending');
    setPriority('medium');
    setValidationError('');
    setModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
    setStatus(task.status);
    setPriority(task.priority);
    setValidationError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!title.trim() || !description.trim()) {
      setValidationError('Title and description are required fields.');
      return;
    }

    try {
      if (editingTask) {
        await updateTask(editingTask.id, { title, description, status, priority });
      } else {
        await createTask(title, description, status, priority);
      }
      setModalOpen(false);
    } catch (err: any) {
      setValidationError(err.message || 'Action failed.');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('ARE YOU SURE YOU WANT TO DELETE THIS TASK?')) {
      try {
        await deleteTask(id);
      } catch (err) {
        // Error state handled in hook
      }
    }
  };

  // Status mappings for filter buttons
  const filtersList = [
    { label: 'All', value: 'all', activeClass: 'bg-bauhaus-black text-white' },
    { label: 'Pending', value: 'pending', activeClass: 'bg-bauhaus-yellow text-bauhaus-black' },
    { label: 'In Progress', value: 'in_progress', activeClass: 'bg-bauhaus-blue text-white' },
    { label: 'Completed', value: 'completed', activeClass: 'bg-bauhaus-black text-white' },
    { label: 'Failed', value: 'failed', activeClass: 'bg-bauhaus-red text-white' },
  ];

  // Priority indicator border color
  const priorityColor = {
    low: 'border-l-bauhaus-black',
    medium: 'border-l-bauhaus-blue',
    high: 'border-l-bauhaus-red',
  };

  return (
    <div className="flex flex-col min-h-screen bg-bauhaus-white pb-12 select-none">
      
      {/* Page Header Bar */}
      <div className="bg-bauhaus-white border-b-4 border-bauhaus-black px-6 py-6 flex items-center justify-between shrink-0">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-bauhaus-black/60 block mb-0.5">
            Operational
          </span>
          <h1 className="text-3xl font-black uppercase tracking-tighter text-bauhaus-black leading-none">
            Task Management
          </h1>
        </div>
        <Button variant="primary" onClick={handleOpenCreateModal} className="flex items-center gap-2 border-2">
          <Plus className="w-5 h-5 stroke-[3]" />
          <span>New Task</span>
        </Button>
      </div>

      {/* Main Container */}
      <div className="p-6 max-w-7xl w-full mx-auto flex flex-col gap-6">

        {/* Server Connection Error Alert */}
        {error && (
          <div className="bg-bauhaus-red text-white border-4 border-bauhaus-black p-5 shadow-hard-sm animate-in fade-in duration-200">
            <div className="flex items-start gap-3">
              <AlertOctagon className="w-6 h-6 shrink-0 stroke-[3]" />
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest block mb-0.5">
                  Server Error
                </h3>
                <p className="text-xs font-bold uppercase tracking-wide">
                  {error}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 border-2 border-bauhaus-black bg-white p-3 shadow-hard-sm">
          {filtersList.map((f) => {
            const isActive = activeFilter === f.value;
            return (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-4 py-2 border-2 border-bauhaus-black rounded-none text-xs font-bold uppercase tracking-widest transition-all duration-150 active:translate-y-[1px] ${
                  isActive ? f.activeClass : 'bg-white text-bauhaus-black hover:bg-bauhaus-muted'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Tasks List */}
        {loading && tasks.length === 0 ? (
          <div className="text-center py-12 font-black uppercase tracking-widest text-bauhaus-black/40 animate-pulse">
            Retrieving Task Registry...
          </div>
        ) : tasks.length === 0 ? (
          <Card hoverEffect={false} cornerShape="circle" cornerColor="yellow" className="text-center py-16 border-4">
            <h3 className="text-2xl font-black uppercase tracking-tighter text-bauhaus-black mb-2">
              No Tasks Found
            </h3>
            <p className="text-sm font-bold text-bauhaus-black/60 uppercase tracking-widest max-w-md mx-auto mb-6">
              Create a new task manually or write an AI prompt in the Agent terminal.
            </p>
            <Button variant="outline" onClick={handleOpenCreateModal}>
              Initialize First Task
            </Button>
          </Card>
        ) : (
          <div className="flex flex-col gap-4">
            {tasks.map((task) => (
              <Card 
                key={task.id} 
                hoverEffect={true} 
                cornerShape="none"
                className={`p-0 border-4 border-bauhaus-black shadow-hard-md bg-white hover:-translate-y-0.5 relative overflow-hidden`}
              >
                <div className={`flex flex-col sm:flex-row sm:items-center justify-between border-l-8 ${priorityColor[task.priority]} min-h-[80px] p-5 gap-4`}>
                  
                  {/* Task details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold text-base uppercase text-bauhaus-black truncate tracking-wide">
                        {task.title}
                      </h3>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 uppercase border border-bauhaus-black/30 text-bauhaus-black/60">
                        {task.priority}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-bauhaus-black/70 line-clamp-2">
                      {task.description}
                    </p>
                  </div>

                  {/* Badges and actions */}
                  <div className="flex items-center gap-4 shrink-0 justify-between sm:justify-end">
                    <Badge status={task.status} />

                    <div className="flex items-center gap-2">
                      {/* Edit */}
                      <button
                        onClick={() => handleOpenEditModal(task)}
                        className="bg-white border border-bauhaus-black hover:bg-bauhaus-muted p-2 focus:outline-none transition-colors"
                        title="Edit Task"
                      >
                        <Edit3 className="w-4 h-4 stroke-[2.5]" />
                      </button>
                      {/* Delete */}
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="bg-bauhaus-red text-white border border-bauhaus-black hover:bg-[#b01818] p-2 focus:outline-none transition-colors"
                        title="Delete Task"
                      >
                        <Trash2 className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    </div>
                  </div>

                </div>
              </Card>
            ))}
          </div>
        )}

      </div>

      {/* Modal Dialog */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingTask ? 'Modify Task Properties' : 'Register New Task'}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {validationError && (
            <div className="bg-bauhaus-red text-white border-2 border-bauhaus-black p-3 text-xs font-bold uppercase tracking-wider mb-2">
              Error: {validationError}
            </div>
          )}

          <Input
            label="Task Title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Run Database Migration Script"
            maxLength={100}
          />

          <div className="flex flex-col mb-2">
            <label className="text-xs font-bold uppercase tracking-widest mb-2 text-bauhaus-black block">
              Task Description
            </label>
            <textarea
              className="w-full border-2 border-bauhaus-black rounded-none px-4 py-3 font-medium text-base bg-white focus:outline-none focus:border-bauhaus-blue focus:shadow-[3px_3px_0px_0px_#1040C0] transition-all duration-150 min-h-[100px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide a summary explaining operations..."
              maxLength={500}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-2">
            <div className="flex flex-col">
              <label className="text-xs font-bold uppercase tracking-widest mb-2 text-bauhaus-black block">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full border-2 border-bauhaus-black rounded-none px-3 py-3 font-bold uppercase tracking-wide text-xs bg-white focus:outline-none focus:border-bauhaus-blue transition-colors duration-150"
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-xs font-bold uppercase tracking-widest mb-2 text-bauhaus-black block">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full border-2 border-bauhaus-black rounded-none px-3 py-3 font-bold uppercase tracking-wide text-xs bg-white focus:outline-none focus:border-bauhaus-blue transition-colors duration-150"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <Button type="submit" variant="primary" className="py-4 mt-2">
            {editingTask ? 'Commit Updates' : 'Publish Task'}
          </Button>

        </form>
      </Modal>

    </div>
  );
};

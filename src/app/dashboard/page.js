'use client';

import { useState } from 'react';

export default function DashboardPage() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Menyusun Project Charter & Scope', status: 'Done', pic: 'Fawaz' },
    { id: 2, title: 'Membuat Work Breakdown Structure (WBS)', status: 'In Progress', pic: 'Tim' },
    { id: 3, title: 'Menyusun Gantt Chart & Risk Register', status: 'To Do', pic: 'Tim' },
  ]);
  const [newTask, setNewTask] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), title: newTask.trim(), status: 'To Do', pic: 'Anggota Tim' },
    ]);
    setNewTask('');
  };

  const updateStatus = (id, nextStatus) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status: nextStatus } : t)));
  };

  const columns = ['To Do', 'In Progress', 'Done'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard Tugas Proyek</h1>
          <p className="text-sm text-slate-500">Tambah tugas baru dan ubah status progresnya.</p>
        </div>

        <form onSubmit={addTask} className="flex gap-2">
          <input
            type="text"
            placeholder="Nama tugas baru..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm w-64 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
          >
            + Tambah
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((col) => (
          <div key={col} className="bg-slate-100 rounded-xl p-4 border border-slate-200">
            <h2 className="font-bold text-slate-700 mb-4 flex justify-between items-center">
              <span>{col}</span>
              <span className="bg-slate-200 text-slate-600 text-xs px-2 py-0.5 rounded-full">
                {tasks.filter((t) => t.status === col).length}
              </span>
            </h2>

            <div className="space-y-3">
              {tasks
                .filter((t) => t.status === col)
                .map((task) => (
                  <div key={task.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                    <p className="font-medium text-slate-800 text-sm mb-2">{task.title}</p>
                    <div className="flex justify-between items-center text-xs text-slate-500">
                      <span>PIC: {task.pic}</span>
                      <select
                        value={task.status}
                        onChange={(e) => updateStatus(task.id, e.target.value)}
                        className="border border-slate-200 rounded px-1.5 py-0.5 text-slate-700 bg-slate-50"
                      >
                        <option value="To Do">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                      </select>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
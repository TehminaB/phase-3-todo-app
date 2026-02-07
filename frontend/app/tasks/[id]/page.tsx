'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { TaskResponse } from '@/types/task';
import TaskForm from '@/components/TaskForm';
import { listTasks } from '@/lib/api';
import { clientAuth } from '@/lib/client-auth';
import Link from 'next/link';

export default function TaskEditPage() {
  const params = useParams();
  const router = useRouter();
  const taskId = parseInt(params.id as string);
  const [task, setTask] = useState<TaskResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadTask = async () => {
      try {
        const session = await clientAuth.getSession();
        if (!session || !session.user) {
          setError('You must be logged in to edit tasks');
          setLoading(false);
          return;
        }

        const userId = session.user.id;
        const result = await listTasks(userId);

        if (!result.success || !result.data) {
          setError(result.error || 'Failed to load tasks');
          setLoading(false);
          return;
        }

        // Find the specific task by ID
        const foundTask = result.data.tasks?.find((t: TaskResponse) => t.id === taskId);
        if (!foundTask) {
          setError('Task not found');
          setLoading(false);
          return;
        }

        setTask(foundTask);
      } catch (err) {
        setError('An unexpected error occurred');
        console.error('Error loading task:', err);
      } finally {
        setLoading(false);
      }
    };

    if (taskId) {
      loadTask();
    }
  }, [taskId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-sky-50/50 relative overflow-hidden py-8">
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <div className="bg-white/50 backdrop-blur-xl rounded-2xl border border-sky-100 p-8 shadow-sm">
            <div className="animate-pulse flex flex-col items-center justify-center py-12">
              <div className="h-8 bg-sky-200 rounded w-1/3 mb-6"></div>
              <div className="h-4 bg-sky-100 rounded w-1/4 mb-8"></div>
              <div className="h-12 bg-sky-200 rounded w-3/4 mb-6"></div>
              <div className="h-32 bg-sky-200 rounded w-full"></div>
              <div className="mt-8 text-sky-500">Loading task details...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-sky-50/50 relative overflow-hidden py-8">
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <div className="bg-white/50 backdrop-blur-xl rounded-2xl border border-sky-100 p-8 shadow-sm">
            <div className="rounded-2xl bg-red-50 border border-red-200 p-6 backdrop-blur-xl mb-8">
              <div className="flex items-center">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mr-3">
                  <svg className="w-3 h-3 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-red-600">{error}</div>
              </div>
            </div>
            <button
              onClick={() => router.push('/tasks')}
              className="inline-flex items-center px-5 py-2.5 border border-sky-200 text-sm font-medium rounded-xl text-sky-600 bg-white hover:bg-sky-50 hover:border-sky-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all duration-300"
            >
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Tasks
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-sky-50/50 relative overflow-hidden py-8">
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <div className="bg-white/50 backdrop-blur-xl rounded-2xl border border-sky-100 p-8 text-center py-16 shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sky-100 border border-sky-200 mb-6">
              <svg
                className="h-10 w-10 text-sky-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Task not found</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-8">
              The task you're looking for doesn't exist or may have been deleted.
            </p>
            <button
              onClick={() => router.push('/tasks')}
              className="inline-flex items-center px-5 py-2.5 border border-sky-200 text-sm font-medium rounded-xl text-sky-600 bg-white hover:bg-sky-50 hover:border-sky-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all duration-300"
            >
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Tasks
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-50/50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="relative min-h-screen">
        <header className="bg-white/80 backdrop-blur-xl border-b border-sky-100 sticky top-0 z-10 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
              Edit Task
            </h1>
            <nav className="flex items-center space-x-2 bg-gray-100 rounded-full p-1">
              <Link
                href="/"
                className="text-gray-600 hover:text-gray-900 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-white"
              >
                Home
              </Link>
              <Link
                href="/tasks"
                className="text-gray-600 hover:text-gray-900 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-white"
              >
                My Tasks
              </Link>
            </nav>
          </div>
        </header>

        <main className="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-extrabold mb-4 text-gray-900">
              Edit Task
            </h1>
            <p className="text-sky-600 text-xl font-semibold mb-2">
              Modify your task details
            </p>
            <p className="text-gray-600 max-w-2xl mx-auto mt-4">
              Update the details of your task below. Make sure to save your changes when you're done.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <TaskForm
              initialData={{
                id: task.id,
                title: task.title,
                description: task.description || '',
                completed: task.completed
              }}
              isEdit={true}
            />
          </div>
        </main>

        <footer className="bg-white/80 backdrop-blur-xl border-t border-sky-100 mt-12">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm text-gray-500">
              © {new Date().getFullYear()} TaskFlow. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
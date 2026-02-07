import { serverAuth } from '@/lib/server-auth';
import { redirect } from 'next/navigation';
import TaskForm from '@/components/TaskForm';
import Link from 'next/link';
import { cookies } from 'next/headers';

// Server action for signing out
async function signOut() {
  'use server';

  // Delete the access token cookie
  const cookieStore = await cookies();
  cookieStore.delete('access_token');

  // Redirect to home page after sign out
  redirect('/');
}

export default async function NewTaskPage() {
  // For server components, we can't access localStorage, so we'll render the page
  // and let the client components handle authentication
  // The TaskForm component will handle authentication on the client side
  return (
    <div className="min-h-screen bg-sky-50/50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="relative min-h-screen">
        <header className="bg-white/80 backdrop-blur-xl border-b border-sky-100 sticky top-0 z-10 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
              Create New Task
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
              <form action={signOut} className="inline">
                <button
                  type="submit"
                  className="text-gray-600 hover:text-gray-900 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-white"
                >
                  Sign out
                </button>
              </form>
            </nav>
          </div>
        </header>

        <main className="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-8 text-center">
            <h2 className="text-4xl font-extrabold mb-4 text-gray-900">
              Create a New Task
            </h2>
            <p className="text-sky-600 text-xl font-semibold mb-2">
              Add a new item to your productivity workflow
            </p>
            <p className="text-gray-600 max-w-2xl mx-auto mt-4">
              Fill in the details below to create a new task. Make sure to provide a clear title and description for better organization.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <TaskForm />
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
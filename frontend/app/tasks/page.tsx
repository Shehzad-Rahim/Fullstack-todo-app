"use client";

import { useSession, signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useTasks } from "@/hooks/use-tasks";
import { TaskList } from "@/components/tasks/task-list";
import { TaskForm } from "@/components/tasks/task-form";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function TasksPage() {
  const router = useRouter();
  const { data: session, isPending: isSessionPending } = useSession();

  // Enable task fetching only when we have a session
  const isAuthenticated = !!session?.user;
  const { tasks, isLoading, error, refetch } = useTasks(isAuthenticated);

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  // Show loading while checking session
  if (isSessionPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // This shouldn't happen due to middleware, but handle it anyway
  if (!session?.user) {
    router.replace("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 hidden sm:block">
                {session.user.email}
              </span>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                Sign out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Task creation form */}
        <TaskForm onTaskCreated={refetch} />

        {/* Task list */}
        <TaskList
          tasks={tasks}
          isLoading={isLoading}
          error={error}
          onRefresh={refetch}
        />
      </main>
    </div>
  );
}

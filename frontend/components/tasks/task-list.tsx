"use client";

import type { Task } from "@/types/task";
import { TaskItem } from "./task-item";
import { EmptyState } from "./empty-state";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { ErrorMessage } from "@/components/ui/error-message";

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  onRefresh: () => Promise<void>;
}

export function TaskList({
  tasks,
  isLoading,
  error,
  onRefresh,
}: TaskListProps) {
  if (isLoading) {
    return (
      <div className="py-12">
        <LoadingSpinner size="lg" className="mx-auto" />
        <p className="text-center text-gray-500 mt-4">Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRefresh} />;
  }

  if (tasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={onRefresh}
        />
      ))}
    </div>
  );
}

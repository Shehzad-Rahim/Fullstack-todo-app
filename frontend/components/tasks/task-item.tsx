"use client";

import { useState } from "react";
import type { Task } from "@/types/task";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { tasksApi } from "@/lib/tasks";
import { getErrorMessage, validateTitle } from "@/lib/errors";

interface TaskItemProps {
  task: Task;
  onUpdate: () => Promise<void>;
}

export function TaskItem({ task, onUpdate }: TaskItemProps) {
  const [isToggling, setIsToggling] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleToggle = async () => {
    setIsToggling(true);
    setError(null);
    try {
      await tasksApi.toggleComplete(task.id);
      await onUpdate();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsToggling(false);
    }
  };

  const handleEdit = () => {
    setEditValue(task.title);
    setIsEditing(true);
    setError(null);
  };

  const handleCancelEdit = () => {
    setEditValue(task.title);
    setIsEditing(false);
    setError(null);
  };

  const handleSaveEdit = async () => {
    const trimmedValue = editValue.trim();
    const validationError = validateTitle(trimmedValue);
    if (validationError) {
      setError(validationError);
      return;
    }

    if (trimmedValue === task.title) {
      setIsEditing(false);
      return;
    }

    setIsSaving(true);
    setError(null);
    try {
      await tasksApi.update(task.id, { title: trimmedValue });
      await onUpdate();
      setIsEditing(false);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSaveEdit();
    } else if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    setError(null);
    try {
      await tasksApi.delete(task.id);
      await onUpdate();
    } catch (err) {
      setError(getErrorMessage(err));
      setShowDeleteConfirm(false);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div
      className={`group flex items-center gap-3 p-4 bg-white border rounded-lg hover:shadow-sm transition-shadow ${
        task.is_completed ? "opacity-60" : ""
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={handleToggle}
        disabled={isToggling || isEditing}
        className="flex-shrink-0 w-6 h-6 rounded border-2 border-gray-300 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center min-w-[44px] min-h-[44px] -m-2"
        aria-label={task.is_completed ? "Mark as incomplete" : "Mark as complete"}
      >
        {isToggling ? (
          <LoadingSpinner size="sm" />
        ) : task.is_completed ? (
          <svg
            className="w-4 h-4 text-blue-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        ) : null}
      </button>

      {/* Title / Edit Input */}
      <div className="flex-grow min-w-0">
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={() => {
              // Small delay to allow button clicks to register
              setTimeout(() => {
                if (!isSaving) handleCancelEdit();
              }, 150);
            }}
            className="w-full px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
            disabled={isSaving}
          />
        ) : (
          <span
            className={`block truncate ${
              task.is_completed ? "line-through text-gray-500" : "text-gray-900"
            }`}
            title={task.title}
          >
            {task.title}
          </span>
        )}
        {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
      </div>

      {/* Actions */}
      <div className="flex-shrink-0 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        {showDeleteConfirm ? (
          <>
            <span className="text-sm text-gray-600 mr-2">Delete?</span>
            <Button
              variant="danger"
              size="sm"
              onClick={handleDelete}
              isLoading={isDeleting}
              disabled={isDeleting}
            >
              Yes
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDeleteConfirm(false)}
              disabled={isDeleting}
            >
              No
            </Button>
          </>
        ) : isEditing ? (
          <>
            <Button
              variant="primary"
              size="sm"
              onClick={handleSaveEdit}
              isLoading={isSaving}
              disabled={isSaving}
            >
              Save
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCancelEdit}
              disabled={isSaving}
            >
              Cancel
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleEdit}
              aria-label="Edit task"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDeleteConfirm(true)}
              aria-label="Delete task"
            >
              <svg
                className="w-4 h-4 text-red-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

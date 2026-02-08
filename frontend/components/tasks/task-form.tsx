"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { tasksApi } from "@/lib/tasks";
import { getErrorMessage, validateTitle, MAX_TITLE_LENGTH } from "@/lib/errors";

interface TaskFormProps {
  onTaskCreated: () => Promise<void>;
}

export function TaskForm({ onTaskCreated }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const validationError = validateTitle(trimmedTitle);

    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await tasksApi.create({ title: trimmedTitle });
      setTitle("");
      await onTaskCreated();
    } catch (err) {
      console.error("[TaskForm] Create task failed:", err);
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <div className="flex-grow">
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError(null);
            }}
            placeholder="What needs to be done?"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isSubmitting}
            maxLength={MAX_TITLE_LENGTH}
            aria-label="New task title"
          />
          {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
        </div>
        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting}
          disabled={isSubmitting || !title.trim()}
        >
          Add Task
        </Button>
      </div>
      <p className="text-xs text-gray-400 mt-1 text-right">
        {title.length}/{MAX_TITLE_LENGTH}
      </p>
    </form>
  );
}

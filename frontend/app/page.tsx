"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function HomePage() {
  const router = useRouter();
  const { data: session, isPending, error } = useSession();

  useEffect(() => {
    // Redirect authenticated users to tasks
    if (!isPending && !error && session?.user) {
      router.replace("/tasks");
    }
  }, [session, isPending, error, router]);

  // Show loading while checking auth state (but not if there's an error)
  if (isPending && !error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Show landing page for unauthenticated users (or on auth error)
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow text-center">
        <h1 className="text-3xl font-bold">Todo App</h1>
        <p className="text-gray-600">
          A fullstack todo application with secure authentication.
        </p>

        {error && (
          <div className="text-sm text-amber-600 bg-amber-50 p-3 rounded">
            Authentication service is temporarily unavailable. You can still
            sign in.
          </div>
        )}

        <div className="space-y-4">
          <Link
            href="/login"
            className="block w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Sign in
          </Link>

          <Link
            href="/signup"
            className="block w-full rounded border border-blue-600 px-4 py-2 text-blue-600 hover:bg-blue-50"
          >
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
}

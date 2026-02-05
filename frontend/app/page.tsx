import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow text-center">
        <h1 className="text-3xl font-bold">Todo App</h1>
        <p className="text-gray-600">
          A fullstack todo application with secure authentication.
        </p>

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

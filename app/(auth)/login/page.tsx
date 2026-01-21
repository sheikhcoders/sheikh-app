export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input type="email" className="w-full p-2 border rounded" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium">Password</label>
            <input type="password" className="w-full p-2 border rounded" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full bg-primary-600 text-white p-2 rounded hover:bg-primary-500">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

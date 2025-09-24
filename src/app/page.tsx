export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 flex flex-col items-center justify-center text-white text-center">
      <h1 className="text-6xl font-extrabold mb-4">Modern Website ✨</h1>
      <p className="text-lg max-w-xl mb-6">
        A beautiful gradient background with smooth styling.
      </p>
      <div className="flex gap-4">
        <a href="/about" className="px-6 py-2 bg-white text-indigo-600 rounded-lg">
          About
        </a>
        <a href="/contact" className="px-6 py-2 bg-white text-purple-600 rounded-lg">
          Contact
        </a>
      </div>
    </main>
  );
}

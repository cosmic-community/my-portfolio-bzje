import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl mb-6">🔍</div>
        <h1 className="text-5xl font-bold mb-4">
          <span className="gradient-text">404</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8">This page doesn't exist.</p>
        <Link
          href="/"
          className="inline-block px-6 py-3 gradient-bg text-white font-semibold rounded-full hover:opacity-90 transition-opacity"
        >
          Back Home
        </Link>
      </div>
    </div>
  );
}
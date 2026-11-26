import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-3 sm:px-6 py-8">
        <div className="p-8 font-mono space-y-4 max-w-lg mx-auto text-center">
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-base-content">
            Page unavailable
          </h1>
          <p className="text-xs text-base-content/80">
            The wiki could not find the page you requested.
          </p>
          <Link
            to="/"
            className="btn btn-sm btn-primary rounded-none border-2 border-black font-mono font-bold uppercase tracking-wider brutal-shadow-xs brutal-btn mt-4 inline-block"
          >
            Return to the wiki
          </Link>
        </div>
      </main>
    </div>
  );
}

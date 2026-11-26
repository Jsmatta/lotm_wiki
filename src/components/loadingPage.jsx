export default function LoadingPage({ fullScreen = false, message = "Loading the wiki…" }) {
  const containerClasses = fullScreen
    ? "fixed inset-0 z-[100] bg-base-300"
    : "min-h-[50vh]";

  return (
    <div
      className={`${containerClasses} grid place-content-center gap-4 p-4 text-center`}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      {/* //kept one spinner so loading doesn't rely on pulsing indicators */}
      <span aria-hidden="true" className="loading loading-spinner loading-md mx-auto text-primary motion-reduce:animate-none"></span>
      <p className="font-mono text-sm">{message}</p>
    </div>
  );
}

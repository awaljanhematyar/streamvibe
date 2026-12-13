// Shared loading and error states for pages that fetch from the TVMaze API.

export function Loading({ message = "Loading shows from TVMaze…" }) {
  return (
    <div className="status-message" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status-message status-message-error" role="alert">
      <p className="empty-state-title">Something went wrong</p>
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="browse-button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

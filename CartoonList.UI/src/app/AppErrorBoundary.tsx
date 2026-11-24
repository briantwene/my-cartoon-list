import { useRouteError } from "react-router";

function AppErrorBoundary() {
  const error = useRouteError();

  console.error("Route Error", error);
  return (
    <div className="mx-auto max-w-lg p-8 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p>We couldn't load the application. Please try again.</p>
      <button
        className="btn btn-primary mt-4"
        onClick={() => window.location.reload()}
      >
        Retry
      </button>
    </div>
  );
}

export default AppErrorBoundary;

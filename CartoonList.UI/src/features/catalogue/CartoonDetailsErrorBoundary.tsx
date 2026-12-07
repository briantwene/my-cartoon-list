import { isRouteErrorResponse, Link, useRouteError } from "react-router";

function CartoonDetailsErrorBoundary() {
  const error = useRouteError();

  return (
    <div>
      <h1>Unable to load cartoon</h1>
      {isRouteErrorResponse(error) ? (
        <p>{error.data.message ?? "Something went wrong."}</p>
      ) : (
        <p>Something unexpected happened</p>
      )}

      <Link to="/search">Back to catalogue</Link>
    </div>
  );
}

export default CartoonDetailsErrorBoundary;

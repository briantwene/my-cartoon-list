import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { AlertCircle } from "lucide-react";
import PageContainer from "../../components/PageContainer";

function CartoonDetailsErrorBoundary() {
  const error = useRouteError();

  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <PageContainer>
      <section className="flex flex-col items-center gap-4 py-16 text-center">
        <AlertCircle size={40} className="text-error" aria-hidden="true" />

        <h1 className="text-2xl font-bold">
          {isNotFound ? "Cartoon not found" : "Unable to load cartoon"}
        </h1>

        <p className="text-base-content/70">
          {isNotFound
            ? "We couldn't find the cartoon you're looking for."
            : "Something went wrong while loading this cartoon. Please try again."}
        </p>

        <Link to="/search" className="btn btn-primary">
          Back to catalogue
        </Link>
      </section>
    </PageContainer>
  );
}

export default CartoonDetailsErrorBoundary;

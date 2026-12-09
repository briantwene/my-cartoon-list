import { Link } from "react-router";
import { AlertCircle } from "lucide-react";
import PageContainer from "../../components/PageContainer";

function CatalogueErrorBoundary() {
  return (
    <PageContainer>
      <section className="flex flex-col items-center gap-4 py-16 text-center">
        <AlertCircle size={40} className="text-error" aria-hidden="true" />

        <h1 className="text-2xl font-bold">Unable to load catalogue</h1>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Try again
          </button>
          <Link to="/" className="btn btn-ghost">
            Go home
          </Link>
        </div>
      </section>
    </PageContainer>
  );
}

export default CatalogueErrorBoundary;

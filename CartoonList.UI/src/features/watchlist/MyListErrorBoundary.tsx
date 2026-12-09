import { Link } from "react-router";
import { AlertCircle } from "lucide-react";
import PageContainer from "../../components/PageContainer";

function MyListErrorBoundary() {
  return (
    <PageContainer>
      <section className="flex flex-col items-center gap-4 py-16 text-center">
        <AlertCircle size={40} className="text-error" aria-hidden="true" />

        <h1 className="text-2xl font-bold">Unable to load My List</h1>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Try again
          </button>
          <Link to="/search" className="btn btn-ghost">
            Browse catalogue
          </Link>
        </div>
      </section>
    </PageContainer>
  );
}

export default MyListErrorBoundary;

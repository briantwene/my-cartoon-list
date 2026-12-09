import {
  Form,
  useLoaderData,
  useLocation,
  useNavigation,
  useSearchParams
} from "react-router";
import type { Cartoon } from "./catalogue.types";
import CartoonCard from "./components/CartoonCard";
import { Search } from "lucide-react";
import PageContainer from "../../components/PageContainer";

function CataloguePage() {
  const cartoons: Cartoon[] = useLoaderData();
  const [searchParams] = useSearchParams();

  const location = useLocation();
  const navigation = useNavigation();

  const isSearching =
    navigation.state === "loading" &&
    navigation.location?.pathname === location.pathname;
  const title = searchParams.get("title") ?? "";

  const hasCartoons = cartoons.length > 0;

  return (
    <PageContainer>
      <section className="flex flex-col gap-4">
        <h1 className="text-2xl">Search</h1>
        <Form className="flex items-center gap-4" method="get">
          <label htmlFor="cartoon-search" className="sr-only">
            Search cartoons by title
          </label>

          <label className="input focus-within:input-primary">
            <Search size={18} className="opacity-60" aria-hidden="true" />

            <input
              key={title}
              id="cartoon-search"
              name="title"
              type="search"
              placeholder="Search cartoons..."
              defaultValue={title}
            />
          </label>

          <button
            type="submit"
            disabled={isSearching}
            className="btn btn-primary"
          >
            {isSearching ? "Searching..." : "Search"}
          </button>
        </Form>
      </section>

      <p role="status" className="text-base-content/70">
        {isSearching && (
          <>
            Searching…
            {hasCartoons && " Showing previous results."}
          </>
        )}
      </p>
      {!hasCartoons && !isSearching && (
        <section>
          <p>No cartoons found.</p>
        </section>
      )}
      {hasCartoons && (
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {cartoons.map((cartoon) => (
            <CartoonCard key={cartoon.id} cartoon={cartoon} />
          ))}
        </section>
      )}
    </PageContainer>
  );
}

export default CataloguePage;

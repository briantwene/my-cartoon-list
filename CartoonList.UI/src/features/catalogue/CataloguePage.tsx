import {
  Form,
  useLoaderData,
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
  const navigation = useNavigation();

  const isLoading = navigation.state === "loading";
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

          <div className="flex items-center gap-2 border border-brand-elevated rounded-md bg-brand-surface focus-within:border-brand-primary px-2 py-2">
            <Search size={18} className="text-brand-muted" aria-hidden="true" />

            <input
              key={title}
              id="cartoon-search"
              name="title"
              type="search"
              placeholder="Search cartoons..."
              defaultValue={title}
              className="outline-none bg-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="rounded-md bg-brand-primary px-4 py-2 font-medium text-white hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary disabled:cursor-wait disabled:opacity-60"
          >
            {isLoading ? "Searching..." : "Search"}
          </button>
        </Form>
      </section>

      {isLoading && <p>Loading.....</p>}

      {!hasCartoons ? (
        <section>
          <p>No cartoons found.</p>
        </section>
      ) : (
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

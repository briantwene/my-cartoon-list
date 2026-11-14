import { Form, useLoaderData, useSearchParams } from "react-router";
import type { Cartoon } from "./types";
import CartoonCard from "./components/CartoonCard";
import { Search } from "lucide-react";

function CataloguePage() {
  const cartoons: Cartoon[] = useLoaderData();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title") ?? "";

  const hasCartoons = cartoons.length > 0;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col mt-8 gap-8">
      <section className="flex flex-col gap-4">
        <h1 className="text-2xl">Search</h1>
        <Form className="flex items-center gap-4" method="get">
          <label htmlFor="cartoon-search" className="sr-only">
            Search cartoons by title
          </label>

          <div className="flex items-center gap-2 rounded-xl bg-brand-surface px-4 py-2">
            <Search size={18} aria-hidden="true" />

            <input
              id="cartoon-search"
              name="title"
              type="search"
              placeholder="Search cartoons..."
              defaultValue={title}
            />
          </div>

          <button type="submit">Search</button>
        </Form>
      </section>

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
    </div>
  );
}

export default CataloguePage;

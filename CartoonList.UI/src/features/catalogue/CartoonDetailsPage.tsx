import PageContainer from "../../components/PageContainer";
import PosterPlaceholder from "../../components/PosterPlaceholder";
import type { loadCurrentUser } from "../auth/authLoaders";
import type {
  addItemAction,
  updateItemAction
} from "../watchlist/watchlistActions";
import type { cartoonDetailsLoader } from "./catalogueLoaders";
import {
  useLoaderData,
  useFetcher,
  useParams,
  useRouteLoaderData,
  Link
} from "react-router";
import WatchStatusSelect from "./components/WatchStatusSelect";
import { useEffect } from "react";
import { toast } from "sonner";

function CartoonDetailsPage() {
  const { cartoon, watchlistItem } =
    useLoaderData<typeof cartoonDetailsLoader>();
  const user = useRouteLoaderData<typeof loadCurrentUser>("root");
  const params = useParams();
  const addFetcher = useFetcher<typeof addItemAction>();
  const updateFetcher = useFetcher<typeof updateItemAction>();

  useEffect(() => {
    if (addFetcher.state === "idle" && addFetcher.data?.success) {
      toast.success(`Added ${cartoon.name} to your list.`);
      updateFetcher.reset();
    }

    if (updateFetcher.state === "idle" && updateFetcher.data?.success) {
      toast.success(`Updated ${cartoon.name} in your list.`);
      updateFetcher.reset();
    }
  }, [
    addFetcher.state,
    addFetcher.data,
    updateFetcher.data,
    updateFetcher.state,
    cartoon.name,
    updateFetcher.reset,
    addFetcher.reset,
    updateFetcher
  ]);

  return (
    <PageContainer>
      {/* Header */}
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">{cartoon.name}</h1>
        <p className="text-base-content/70">{cartoon.year}</p>
      </header>
      <div className="flex flex-col gap-8 md:flex-row">
        <aside className="w-full shrink-0 md:w-52 flex flex-col">
          {/* Left panel */}

          <div className="aspect-3/4 w-full max-w-52 self-center overflow-hidden rounded-md">
            {cartoon.posterUrl === null ? (
              <PosterPlaceholder />
            ) : (
              <img
                className="object-cover h-full w-full"
                src={cartoon.posterUrl}
                alt={`${cartoon.name} poster`}
              />
            )}
          </div>

          <div className="mt-4">
            {!user && (
              <Link to="/login" className="btn btn-primary w-full">
                Log in to add to My List
              </Link>
            )}
            {user && watchlistItem && (
              <updateFetcher.Form
                key={`${cartoon.id}-${watchlistItem.status}`}
                method="patch"
                action={`/my-list/${params?.cartoonId}/update`}
              >
                <fieldset className="fieldset mb-2">
                  <label htmlFor="status" className="label">
                    Update status
                  </label>
                  <WatchStatusSelect defaultValue={watchlistItem.status} />
                </fieldset>
                <button
                  type="submit"
                  disabled={updateFetcher.state != "idle"}
                  className="btn btn-primary w-full"
                >
                  {updateFetcher.state !== "idle" ? "Updating..." : "Update"}
                </button>
                {updateFetcher.data?.success === false &&
                  updateFetcher.data.errorType === "submission" && (
                    <p className="text-error text-sm">
                      {updateFetcher.data.submissionError}
                    </p>
                  )}
                {updateFetcher.data?.success === false &&
                  updateFetcher.data.errorType === "validation" && (
                    <p className="text-error text-sm">
                      {updateFetcher.data.fieldErrors.status}
                    </p>
                  )}
              </updateFetcher.Form>
            )}
            {user && !watchlistItem && (
              <addFetcher.Form
                method="POST"
                action={`/catalogue/${params?.cartoonId}/add`}
              >
                <fieldset className="fieldset mb-2">
                  <label htmlFor="status" className="label">
                    Add to list
                  </label>
                  <WatchStatusSelect />
                </fieldset>
                <button
                  type="submit"
                  disabled={
                    addFetcher.state !== "idle" ||
                    addFetcher.data?.success === true
                  }
                  className="btn btn-primary w-full"
                >
                  {addFetcher.state !== "idle" ? "Adding..." : "Add to My List"}
                </button>
                {addFetcher.data?.success === false && (
                  <p className="text-error text-sm">{addFetcher.data.submissionError}</p>
                )}
              </addFetcher.Form>
            )}
          </div>
        </aside>
        {/* Right panel - ratings description - tabbed items later */}
        <section className="min-w-0 flex-1 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold">Synopsis</h2>
            <p>{cartoon.description}</p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold">Information</h2>
            <p>Year: {cartoon.year}</p>
            <p>Network: {cartoon.network}</p>
          </div>
        </section>
      </div>
    </PageContainer>
  );
}

export default CartoonDetailsPage;

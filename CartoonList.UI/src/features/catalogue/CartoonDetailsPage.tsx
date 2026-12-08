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

function CartoonDetailsPage() {
  const { cartoon, watchlistItem } =
    useLoaderData<typeof cartoonDetailsLoader>();
  const user = useRouteLoaderData<typeof loadCurrentUser>("root");
  const params = useParams();
  const addFetcher = useFetcher<typeof addItemAction>();
  const updateFetcher = useFetcher<typeof updateItemAction>();

  return (
    <PageContainer>
      {/* Header */}
      <header>
        <h1 className="text-3xl font-bold">{cartoon.name}</h1>
        <p className="text-base-content/70">{cartoon.year}</p>
      </header>
      <div className="flex flex-col gap-8 md:flex-row">
        <aside className="w-full shrink-0 md:w-52 flex flex-col">
          {/* Left panel */}

          <div className="aspect-2/3 w-full max-w-52 self-center">
            {cartoon.posterUrl === null ? (
              <PosterPlaceholder />
            ) : (
              <img
                className="object-cover h-full w-full"
                src={cartoon.posterUrl}
                alt={`{cartoon.name} poster`}
              />
            )}
          </div>

          <div className="mt-4">
            {!user && (
              <Link to="/login" className="btn btn-primary">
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
                    <p className="text-error">
                      {updateFetcher.data.submissionError}
                    </p>
                  )}
                {updateFetcher.data?.success === false &&
                  updateFetcher.data.errorType === "validation" && (
                    <p className="text-error">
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
                  <p>{addFetcher.data.submissionError}</p>
                )}
                {addFetcher.data?.success === true && (
                  <p className="text-success">Added to My List!</p>
                )}
              </addFetcher.Form>
            )}
          </div>
        </aside>
        {/* Right panel - ratings description - tabbed items later */}
        <section className="min-w-0 flex-1 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h4 className="text-xl font-bold">Synopsis</h4>
            <p>{cartoon.description}</p>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="text-xl font-bold">Information</h4>
            <p>Year: {cartoon.year}</p>
            <p>Network: {cartoon.network}</p>
          </div>
        </section>
      </div>
    </PageContainer>
  );
}

export default CartoonDetailsPage;

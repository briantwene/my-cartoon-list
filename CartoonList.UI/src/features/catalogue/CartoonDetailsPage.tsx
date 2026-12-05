import PageContainer from "../../components/PageContainer";
import PosterPlaceholder from "../../components/PosterPlaceholder";
import type { loadCurrentUser } from "../auth/authLoaders";
import type {
  addItemAction,
  updateItemAction
} from "../watchlist/watchlistActions";
import { watchStatusLabels } from "../watchlist/WatchStatusLabels";
import type { cartoonDetailsLoader } from "./catalogueLoaders";
import {
  useLoaderData,
  useFetcher,
  useParams,
  useRouteLoaderData,
  Link
} from "react-router";

function CartoonDetailsPage() {
  const { cartoon, watchlistItem } =
    useLoaderData<typeof cartoonDetailsLoader>();
  const user = useRouteLoaderData<typeof loadCurrentUser>("root");
  const params = useParams();
  const addFetcher = useFetcher<typeof addItemAction>();
  const updateFetcher = useFetcher<typeof updateItemAction>();

  return (
    <PageContainer>
      <section>
        {/* Header */}
        <h1>
          {cartoon.name} - {cartoon.year}
        </h1>
      </section>
      <section>
        <div>
          {/* Left panel */}
          <div>
            {cartoon.posterUrl === null ? (
              <PosterPlaceholder />
            ) : (
              <img src={cartoon.posterUrl} alt="" />
            )}
          </div>
          <div>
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
                <fieldset>
                  <label htmlFor="status">Update status</label>
                  <select
                    name="status"
                    id="status"
                    defaultValue={watchlistItem.status}
                  >
                    {Object.entries(watchStatusLabels).map(
                      ([status, label]) => (
                        <option key={status} value={status}>
                          {label}
                        </option>
                      )
                    )}
                  </select>
                </fieldset>
                <button type="submit" disabled={updateFetcher.state != "idle"}>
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
                <fieldset>
                  <label htmlFor="status">Add to list</label>
                  <select name="status" id="status">
                    {Object.entries(watchStatusLabels).map(
                      ([status, label]) => (
                        <option key={status} value={status}>
                          {label}
                        </option>
                      )
                    )}
                  </select>
                </fieldset>
                <button
                  type="submit"
                  disabled={
                    addFetcher.state !== "idle" ||
                    addFetcher.data?.success === true
                  }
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
        </div>
        {/* Right panel - ratings description - tabbed items later */}
        <div>{cartoon.description}</div>
      </section>
    </PageContainer>
  );
}

export default CartoonDetailsPage;

import PageContainer from "../../components/PageContainer";
import PosterPlaceholder from "../../components/PosterPlaceholder";
import type { addItemAction } from "../watchlist/watchlistActions";
import { watchStatusLabels } from "../watchlist/WatchStatusLabels";
import type { cartoonDetailsLoader } from "./catalogueLoaders";
import { useLoaderData, useFetcher, useParams } from "react-router";

function CartoonDetailsPage() {
  const cartoon = useLoaderData<typeof cartoonDetailsLoader>();
  const params = useParams();

  const addFetcher = useFetcher<typeof addItemAction>();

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
            <addFetcher.Form
              method="POST"
              action={`/catalogue/${params?.cartoonId}/add`}
            >
              <fieldset>
                <label htmlFor="watch-status">Add to list</label>
                <select name="watchStatus" id="watch-status">
                  {Object.entries(watchStatusLabels).map(([status, label]) => (
                    <option key={status} value={status}>
                      {label}
                    </option>
                  ))}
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
          </div>
        </div>
        {/* Right panel - ratings description - tabbed items later */}
        <div>{cartoon.description}</div>
      </section>
    </PageContainer>
  );
}

export default CartoonDetailsPage;

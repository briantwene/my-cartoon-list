import { data, type LoaderFunctionArgs } from "react-router";

import { ApiError } from "../../utils/ApiError";
import { getCartoons, getCartoon } from "./catalogueApi";
import { getWatchlistItem } from "../watchlist/watchlistApi";

export async function catalogueLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const title = url.searchParams.get("title") ?? undefined;
  return getCartoons(title);
}

export async function cartoonDetailsLoader({ params }: LoaderFunctionArgs) {
  const cartoonId = Number(params.cartoonId);

  if (!Number.isInteger(cartoonId) || cartoonId <= 0) {
    throw data({ message: "Invalid cartoon ID" }, { status: 400 });
  }

  const watchlistPromise = getWatchlistItem(cartoonId).catch((error) => {
    if (
      error instanceof ApiError &&
      (error.status === 401 || error.status === 404)
    ) {
      return null;
    }

    throw error;
  });

  try {
    const [cartoon, watchlistItem] = await Promise.all([
      getCartoon(cartoonId),
      watchlistPromise
    ]);

    return { cartoon, watchlistItem: watchlistItem };
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      throw data({ message: "Cartoon not found." }, { status: 404 });
    }

    throw error;
  }
}

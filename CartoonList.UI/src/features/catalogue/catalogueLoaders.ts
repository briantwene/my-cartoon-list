import { data, type LoaderFunctionArgs } from "react-router";

import { ApiError } from "../../utils/ApiError";
import { getCartoons, getCartoon } from "./CatalogueApi";

export async function catalogueLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const title = url.searchParams.get("title") ?? undefined;
  return getCartoons(title);
}

export async function cartoonDetailsLoader({ params }: LoaderFunctionArgs) {
  const cartoonId = Number(params.cartoonId);

  // valdiate this id is it a number if not then reject?
  if (!Number.isInteger(cartoonId) || cartoonId <= 0) {
    throw data({ message: "Invalid cartoon ID" }, { status: 400 });
  }

  try {
    return await getCartoon(cartoonId);
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 404) {
        throw data({ message: "Cartoon not found." }, { status: error.status });
      }
    }

    throw error;
  }
}

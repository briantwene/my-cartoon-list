import { ApiError } from "../../utils/ApiError";
import { createAntiForgeryToken } from "../auth/authApi";
import type {
  UpdateWatchlistRequest,
  WatchlistItem,
  WatchStatus
} from "./watchlist.types";

export async function getWatchlist(): Promise<WatchlistItem[]> {
  const url = new URL("http://localhost:5068/api/watchlist");

  const request = new Request(url, { credentials: "include" });

  const response = await fetch(request);

  if (!response.ok) {
    throw new ApiError(response.status);
  }

  const results: WatchlistItem[] = await response.json();

  return results;
}

export async function getWatchlistItem(
  cartoonId: number
): Promise<WatchlistItem> {
  const url = new URL(`http://localhost:5068/api/watchlist/${cartoonId}`);

  const request = new Request(url, { credentials: "include" });

  const response = await fetch(request);

  if (!response.ok) {
    const errorMessage = await response.text();
    throw new ApiError(response.status, errorMessage);
  }

  const result: WatchlistItem = await response.json();
  return result;
}

export async function updateWatchlistItem(
  cartoonId: number,
  payload: UpdateWatchlistRequest
): Promise<WatchlistItem> {
  const url = new URL(`http://localhost:5068/api/watchlist/${cartoonId}`);

  const xsrfToken = await createAntiForgeryToken();
  const headers = new Headers();
  headers.append("X-XSRF-TOKEN", xsrfToken);
  headers.append("Content-Type", "application/json");

  const request = new Request(url, {
    method: "PATCH",
    credentials: "include",
    body: JSON.stringify(payload),
    headers
  });

  const response = await fetch(request);

  if (!response.ok) {
    const errorMessage: string = await response.text();
    throw new ApiError(response.status, errorMessage);
  }

  const result: WatchlistItem = await response.json();

  return result;
}

export async function deleteWatchlistItem(cartoonId: number): Promise<void> {
  const url = new URL(`http://localhost:5068/api/watchlist/${cartoonId}`);

  const xsrfToken = await createAntiForgeryToken();
  const headers = new Headers();
  headers.append("X-XSRF-TOKEN", xsrfToken);
  headers.append("Content-Type", "application/json");

  const request = new Request(url, {
    method: "DELETE",
    credentials: "include",
    headers
  });

  const response = await fetch(request);

  if (!response.ok) {
    const errorMessage: string = await response.text();
    throw new ApiError(response.status, errorMessage);
  }
}

export async function addWatchlistItem(
  cartoonId: number,
  watchStatus: WatchStatus
) {
  const url = new URL(`http://localhost:5068/api/watchlist/`);
  const xsrfToken = await createAntiForgeryToken();
  const headers = new Headers();
  headers.append("X-XSRF-TOKEN", xsrfToken);
  headers.append("Content-Type", "application/json");

  const request = new Request(url, {
    method: "POST",
    credentials: "include",
    headers,
    body: JSON.stringify({
      cartoonId,
      status: watchStatus
    })
  });

  const response = await fetch(request);

  if (!response.ok) {
    const errorMessage: string = await response.text();
    throw new ApiError(response.status, errorMessage);
  }
}

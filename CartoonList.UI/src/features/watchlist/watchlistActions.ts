import { data, type ActionFunctionArgs } from "react-router";
import type {
  WatchStatus,
  UpdateWatchlistRequest,
  WatchlistItem
} from "./watchlist.types";
import { watchStatusLabels } from "./WatchStatusLabels";
import { ApiError } from "../../utils/ApiError";
import {
  addWatchlistItem,
  deleteWatchlistItem,
  updateWatchlistItem
} from "./watchlistApi";

function isWatchStatus(value: string): value is WatchStatus {
  return Object.hasOwn(watchStatusLabels, value);
}

type UpdateItemFieldErrors = Partial<
  Record<"status" | "rating" | "nostalgiaRating" | "notes", string>
>;

type UpdateItemActionResult =
  | { success: true; item: WatchlistItem }
  | {
      success: false;
      errorType: "validation";
      fieldErrors: UpdateItemFieldErrors;
    }
  | {
      success: false;
      errorType: "submission";
      submissionError: string;
    };

type DeleteItemActionResult =
  | { success: true }
  | { success: false; errorType: "submission"; submissionError: string };

type AddItemActionResult =
  | {
      success: true;
    }
  | { success: false; submissionError: string };

const isValidRating = (value: number | null) =>
  value === null || (Number.isInteger(value) && value >= 1 && value <= 10);

export async function updateItemAction({
  request,
  params
}: ActionFunctionArgs) {
  const cartoonId = Number(params.cartoonId);
  const formData = await request.formData();

  const statusValue = formData.get("status");
  const ratingValue = formData.get("rating");
  const nostalgiaRatingValue = formData.get("nostalgiaRating");
  const notesValue = formData.get("notes");

  if (!Number.isInteger(cartoonId) || cartoonId <= 0) {
    return data(
      {
        success: false,
        errorType: "submission",
        submissionError: "Invalid cartoon ID."
      } satisfies UpdateItemActionResult,
      { status: 400 }
    );
  }

  const status =
    typeof statusValue === "string" && isWatchStatus(statusValue)
      ? statusValue
      : null;

  // Parse optional ratings
  const rating =
    typeof ratingValue === "string" && ratingValue.trim() !== ""
      ? Number(ratingValue)
      : null;

  const nostalgiaRating =
    typeof nostalgiaRatingValue === "string" &&
    nostalgiaRatingValue.trim() !== ""
      ? Number(nostalgiaRatingValue)
      : null;

  // Validate ratings

  const fieldErrors: UpdateItemFieldErrors = {};

  if (status === null) {
    fieldErrors.status = "Invalid watch status.";
  }

  if (!isValidRating(rating)) {
    fieldErrors.rating = "Rating must be between 1 and 10.";
  }

  if (!isValidRating(nostalgiaRating)) {
    fieldErrors.nostalgiaRating = "Nostalgia rating must be between 1 and 10.";
  }
  if (notesValue !== null && typeof notesValue !== "string") {
    fieldErrors.notes = "Invalid notes.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return data(
      {
        success: false,
        errorType: "validation",
        fieldErrors
      } satisfies UpdateItemActionResult,
      { status: 400 }
    );
  }

  const notes = notesValue === "" ? null : (notesValue?.toString() ?? null);

  // Construct API payload
  const payload: UpdateWatchlistRequest = {
    status,
    rating,
    nostalgiaRating,
    notes
  };

  try {
    const item = await updateWatchlistItem(cartoonId, payload);

    return data({
      success: true,
      item
    } satisfies UpdateItemActionResult);
  } catch (error) {
    if (error instanceof ApiError) {
      return data(
        {
          success: false,
          errorType: "submission",
          submissionError: error.message
        } satisfies UpdateItemActionResult,
        { status: error.status }
      );
    }

    // Unexpected errors go to the route ErrorBoundary
    throw error;
  }
}

export async function deleteItemAction({ params }: ActionFunctionArgs) {
  const cartoonId = Number(params.cartoonId);

  if (!Number.isInteger(cartoonId) || cartoonId <= 0) {
    return data(
      {
        success: false,
        errorType: "submission",
        submissionError: "Invalid cartoon ID."
      } satisfies DeleteItemActionResult,
      { status: 400 }
    );
  }

  try {
    await deleteWatchlistItem(cartoonId);

    return data({ success: true } satisfies DeleteItemActionResult);
  } catch (error) {
    if (error instanceof ApiError) {
      return data(
        {
          success: false,
          errorType: "submission",
          submissionError: error.message
        },
        { status: error.status }
      );
    }

    throw error;
  }
}

export async function addItemAction({ request, params }: ActionFunctionArgs) {
  const cartoonId = Number(params.cartoonId);
  const formData = await request.formData();

  const status = formData.get("status");

  const watchStatus =
    typeof status === "string" && isWatchStatus(status) ? status : null;

  if (!Number.isInteger(cartoonId) || cartoonId <= 0) {
    return data(
      {
        success: false,
        submissionError: "Invalid cartoon ID."
      } satisfies AddItemActionResult,
      { status: 400 }
    );
  }

  if (watchStatus === null) {
    return data(
      {
        success: false,
        submissionError: "Invalid status"
      } satisfies AddItemActionResult,
      { status: 400 }
    );
  }

  try {
    await addWatchlistItem(cartoonId, watchStatus);
    return data({ success: true } satisfies AddItemActionResult);
  } catch (error) {
    if (error instanceof ApiError) {
      return data(
        {
          success: false,
          submissionError: error.message
        } satisfies AddItemActionResult,
        { status: error.status }
      );
    }

    throw error;
  }
}

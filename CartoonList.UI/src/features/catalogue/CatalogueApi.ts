import { ApiError } from "../../utils/ApiError";
import type { Cartoon } from "./catalogue.types";

export async function getCartoons(title?: string): Promise<Cartoon[]> {
  const url = new URL("http://localhost:5068/api/cartoons");

  if (title != undefined) {
    url.searchParams.set("title", title);
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  const result: Cartoon[] = await response.json();
  console.log(result);

  return result;
}

// get cartoon details

export async function getCartoon(cartoonId: number): Promise<Cartoon> {
  const url = new URL(`http://localhost:5068/api/cartoons/${cartoonId}`);
  const response = await fetch(url);

  if (!response.ok) {
    const errorMessage = await response.text();
    throw new ApiError(response.status, errorMessage);
  }

  return await response.json();
}

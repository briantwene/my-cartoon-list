import type { Cartoon } from "./types";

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

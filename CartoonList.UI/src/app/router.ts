import { createBrowserRouter } from "react-router";
import MainLayout from "./MainLayout";
import CataloguePage from "../features/catalogue/CataloguePage";
import Home from "./Home";
import MyListPage from "../features/watchlist/MyListPage";
import { getCartoons } from "../features/catalogue/CatalogueApi";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      {
        path: "search",
        Component: CataloguePage,
        loader: async ({ request }) => {
          const url = new URL(request.url);
          const title = url.searchParams.get("title") ?? undefined;
          return getCartoons(title);
        }
      },
      { path: "my-list", Component: MyListPage }
    ]
  }
]);

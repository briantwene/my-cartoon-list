import { createBrowserRouter, redirect } from "react-router";
import MainLayout from "./MainLayout";
import CataloguePage from "../features/catalogue/CataloguePage";
import Home from "./Home";
import MyListPage from "../features/watchlist/MyListPage";
import LoginPage from "../features/auth/LoginPage";
import {
  loginAction,
  logoutAction,
  registerAction
} from "../features/auth/authActions";
import { getCurrentUser } from "../features/auth/authApi";
import RegisterPage from "../features/auth/RegisterPage";
import AppErrorBoundary from "./AppErrorBoundary";
import { myListLoader } from "../features/watchlist/watchlistLoaders";
import MyListErrorBoundary from "../features/watchlist/MyListErrorBoundary";
import {
  addItemAction,
  deleteItemAction,
  updateItemAction
} from "../features/watchlist/watchlistActions";
import {
  cartoonDetailsLoader,
  catalogueLoader
} from "../features/catalogue/catalogueLoaders";
import CartoonDetailsPage from "../features/catalogue/CartoonDetailsPage";
import CartoonDetailsErrorBoundary from "../features/catalogue/CartoonDetailsErrorBoundary";
import CatalogueErrorBoundary from "../features/catalogue/CatalogueErrorBoundary";
import { loadCurrentUser } from "../features/auth/authLoaders";

export const router = createBrowserRouter([
  {
    id: "root",
    path: "/",
    Component: MainLayout,
    ErrorBoundary: AppErrorBoundary,
    loader: loadCurrentUser,
    children: [
      { index: true, Component: Home },
      {
        path: "search",
        Component: CataloguePage,
        loader: catalogueLoader,
        ErrorBoundary: CatalogueErrorBoundary
      },
      {
        path: "catalogue/:cartoonId",
        Component: CartoonDetailsPage,
        loader: cartoonDetailsLoader,
        ErrorBoundary: CartoonDetailsErrorBoundary
      },
      { path: "catalogue/:cartoonId/add", action: addItemAction },
      {
        path: "my-list",
        Component: MyListPage,
        loader: myListLoader,
        ErrorBoundary: MyListErrorBoundary
      },
      { path: "my-list/:cartoonId/update", action: updateItemAction },
      { path: "my-list/:cartoonId/delete", action: deleteItemAction },
      {
        path: "login",
        Component: LoginPage,
        loader: async () => {
          const user = await getCurrentUser();

          if (user) {
            return redirect("/");
          }
          return null;
        },
        action: loginAction
      },
      { path: "register", Component: RegisterPage, action: registerAction },
      {
        path: "logout",
        action: logoutAction,
        loader: () => redirect("/")
      }
    ]
  }
]);

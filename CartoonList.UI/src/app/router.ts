import { createBrowserRouter, redirect } from "react-router";
import MainLayout from "./MainLayout";
import CataloguePage from "../features/catalogue/CataloguePage";
import Home from "./Home";
import MyListPage from "../features/watchlist/MyListPage";
import { getCartoons } from "../features/catalogue/CatalogueApi";
import LoginPage from "../features/auth/LoginPage";
import { loginAction, logoutAction, registerAction } from "../features/auth/authActions";
import { protectedLoader } from "./ProtectedLoader";
import { getCurrentUser } from "../features/auth/authApi";
import RegisterPage from "../features/auth/RegisterPage";
import AppErrorBoundary from "./AppErrorBoundary";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    ErrorBoundary: AppErrorBoundary,
    loader: async () => {

      const user = await getCurrentUser();

      return user;
    },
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
      { path: "my-list", Component: MyListPage, loader: protectedLoader },
      {
        path: "login",
        Component: LoginPage,
        loader: async () => {
          const user = await getCurrentUser()

          if (user) {
            throw redirect("/");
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
    ],
  }
]);

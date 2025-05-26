import { lazy } from "react";
import type {PublicRoute, PrivateRoute} from "./modals";

// Layouts
const PublicLayout = lazy(() => import("../layout/PublicLayout"));
const PrivateLayout = lazy(() => import("../layout/PrivateLayout"));

// Pages
const LoginPage = lazy(() => import("../pages/Login"));
const HomePage = lazy(() => import("../pages/Home"));
const FavBooksPage = lazy(() => import("../pages/FavBooks"));
const PageNotFoundPage = lazy(() => import("../pages/PageNotFound"));
const AddBookPage = lazy(() => import("../pages/AddBook"));

export const publicRoutes: PublicRoute[] = [
  {
    path: "/login",
    element: LoginPage,
    layout: PublicLayout,
  },
  {
    path: "/404",
    element: PageNotFoundPage,
    layout: PublicLayout,
  },
];

export const privateRoutes: PrivateRoute[] = [
  {
    path: "/home",
    element: HomePage,
    layout: PrivateLayout,
    roles: ["user", "admin"],
  },
  {
    path: "/add-book",
    element: AddBookPage,
    layout: PrivateLayout,
    roles: ["user", "admin"],
  },
  {
    path: "/favorite-books",
    element: FavBooksPage,
    layout: PrivateLayout,
    roles: ["user", "admin"],
  },
];
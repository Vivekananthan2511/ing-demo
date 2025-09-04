import { lazy } from "react";
import type {PublicRoute, PrivateRoute} from "./modals";

// Layouts
const PublicLayout = lazy(() => import("../layout/PublicLayout"));
const PrivateLayout = lazy(() => import("../layout/PrivateLayout"));

// Pages
const HomePage = lazy(() => import("../pages/Home"));
const PlanPage = lazy(() => import("../pages/Plans"));
const PageNotFoundPage = lazy(() => import("../pages/PageNotFound"));


export const publicRoutes: PublicRoute[] = [
  {
    path: "/404",
    element: PageNotFoundPage,
    layout: PublicLayout,
  },
  {
    path: "/",
    element: HomePage,
    layout: PublicLayout,
  },
  {
    path: "/recomended-plans/:item",
    element: PlanPage,
    layout: PublicLayout,
  }
];

export const privateRoutes: PrivateRoute[] = [
];
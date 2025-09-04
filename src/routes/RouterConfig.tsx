import { useRoutes, Navigate } from "react-router-dom";
import { publicRoutes, privateRoutes } from "./routes";
import { Suspense, createElement, type ReactElement } from "react";
import type { PrivateRoute, PublicRoute } from "./modals";
import Loader from "../components/Loader";

const checkAccess = (route: PrivateRoute): boolean => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  return !!token && !!route.roles?.includes(role || "");
};

const withSuspense = (page: () => ReactElement) => (
  <Suspense
    fallback={
      <Loader size={100} thickness={2} fullScreen={true} message="Loading..." />
    }
  >
    {createElement(page)}
  </Suspense>
);

export const RouterConfig = () => {
  const routes = [
    ...publicRoutes.map((route: PublicRoute) => ({
      path: route.path,
      element: withSuspense(route.layout),
      children: [
        {
          index: true,
          element: withSuspense(route.element),
        },
      ],
    })),
    // ...privateRoutes.map((route: PrivateRoute) => {
    //   const hasAccess = checkAccess(route);
    //   return {
    //     path: route.path,
    //     element: hasAccess ? (
    //       withSuspense(route.layout)
    //     ) : (
    //       <Navigate to="/404" replace />
    //     ),
    //     children: hasAccess
    //       ? [{ index: true, element: withSuspense(route.element) }]
    //       : [],
    //   };
    // }),
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ];

  return useRoutes(routes);
};

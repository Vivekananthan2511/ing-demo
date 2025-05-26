import type { ReactElement  } from "react";

export interface PublicRoute {
  path: string;
  element: ReactElement | any;
  layout: ReactElement | any;
}

export interface PrivateRoute extends PublicRoute{
    roles: string[];
}

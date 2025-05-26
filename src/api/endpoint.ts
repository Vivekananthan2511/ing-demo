import type { EndPoints } from "./modals";

export const END_POINTS: EndPoints = {
  LOGIN: {
    url: "/auth",
    method: "get",
  },
  GET_BOOKS: {
     url: "/books",
     method: "get",
  },
   ADD_BOOK: {
     url: "/books",
     method: "post",
  },
  EDIT_BOOK: {
     url: "/books",
     method: "put",
  },
  FAV_BOOKS: {
    url:"/favBooks",
    method: "get",
  }
};
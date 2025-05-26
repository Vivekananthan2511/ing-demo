import type { BookType } from "../../utils/modals";

export interface DashboardState {
  books: BookType[];
  loading: boolean;
  error: string | null;
}
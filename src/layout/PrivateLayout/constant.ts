import {
  BookmarkAddedTwoToneIcon,
  BookmarkAddTwoToneIcon,
  ImportContactsTwoToneIcon,
} from "../../assets";
import type { NavItem } from "./modal";

export const drawerWidth: number = 240;
export const miniDrawerWidth: number = 60;
export const MOBILE_BREAKPOINT_WIDTH = 899;

export const navItems: NavItem[] = [
  {
    text: "Dashboard",
    icon: ImportContactsTwoToneIcon,
    path: "/home",
  },
  {
    text: "Add Book",
    icon: BookmarkAddTwoToneIcon,
    path: "/add-book",
  },
  {
    text: "Favorite",
    icon: BookmarkAddedTwoToneIcon,
    path: "/favorite-books",
  },
];

import {
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
} from "@mui/material";
import {
  drawerWidth,
  miniDrawerWidth,
  MOBILE_BREAKPOINT_WIDTH,
  navItems,
} from "../constant";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const CommonSideBar = ({ open }: { open: boolean }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(
    window.innerWidth < MOBILE_BREAKPOINT_WIDTH
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT_WIDTH);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'permanent'}
      open={open}
      sx={{
        width: isMobile ? drawerWidth : (open ? drawerWidth : miniDrawerWidth),
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: isMobile ? drawerWidth : (open ? drawerWidth : miniDrawerWidth),
          overflowX: 'hidden',
          transition: 'width 0.3s',
          boxSizing: 'border-box',
        },
      }}
    >
      <Toolbar />
      <Divider />
      <List className="mt-5">
        {navItems.map((item, index) => (
          <Tooltip title={item.text} arrow placement="left">
            <ListItem
              className={"cursor-pointer"}
              key={index}
              onClick={() => navigate(item.path)}
              sx={{
                background:
                  location.pathname === item.path ? "#34aadc33" : "#fff",
              }}
            >
              <ListItemIcon>{item.icon && <item.icon />}</ListItemIcon>
              {open && <ListItemText primary={item.text} />}
            </ListItem>
          </Tooltip>
        ))}
      </List>
    </Drawer>
  );
};

export default CommonSideBar;

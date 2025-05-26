import { AppBar, Box, IconButton, Toolbar, Typography } from "@mui/material";
import type { CommonHeaderProps } from "../modal";
import { LogoutIcon, MenuIcon } from "../../../assets";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../store";
import { logout } from "../../../redux/auth/authSlice";

const CommonHeader = ({ handleChange }: CommonHeaderProps) => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  
  const handleLogout = () => {
    dispatch(logout())
    navigate('/login');
  }
  
  return (
    <AppBar
      position="fixed"
      sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
    >
      <Box className="flex items-center justify-between">
        <Toolbar>
        <IconButton
          color="inherit"
          edge="start"
          onClick={handleChange}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>
        <Typography variant="h6">HCL Library</Typography>
      </Toolbar>
      <LogoutIcon className="text-[#fff] !mr-4 cursor-pointer" onClick={()=>handleLogout()}/>
      </Box>
    </AppBar>
  );
};

export default CommonHeader;

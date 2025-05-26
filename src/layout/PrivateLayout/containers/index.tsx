import React, { useEffect, useState } from "react";
import {Box} from "@mui/material";
import CommonHeader from "../components/CommonHeader";
import CommonSideBar from "../components/CommonSideBar";
import { MOBILE_BREAKPOINT_WIDTH } from "../constant";

const DashboardLayout = ({children}:any) => {

  const [open, setOpen] = useState<boolean>(false);
  const toggleDrawer = () => { setOpen(!open); };

  return (
    <Box>
      <CommonHeader handleChange={toggleDrawer}/>
      <CommonSideBar open={open}/>
      <Box sx={{ flexGrow: 1, pl: {xs:2, md: 10}, pr:2, pt:{xs: 5, md: 10}, pb:3 }}>
        {children}
      </Box>
    </Box>
  );
};

export default DashboardLayout;

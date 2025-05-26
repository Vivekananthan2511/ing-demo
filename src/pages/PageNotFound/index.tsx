import { Grid, Typography } from "@mui/material"
import { useEffect } from "react";
import { isAuthenticated } from "../../utils/utils";
import { useNavigate } from "react-router-dom";

const PageNotFound = () => {
    const navigate = useNavigate();
    const isLogin:boolean = isAuthenticated();
    useEffect(()=>{
        if(!isLogin)
            navigate('/login')
    },[])
    return(
        <Grid container alignItems={"center"} justifyContent={"center"} className={"min-h-screen max-h-screen overflow-hiden"}>
            {isLogin && <Grid size={{xs:12, md:6}} className={"text-center"}>
                <Typography 
                    sx={{fontSize: {xs:16, md:22}, fontFamily: "cursive"}} 
                    className={"font-semibold text-[#555]"}>
                        Page Not Found
                </Typography>
                <Typography 
                    sx={{fontSize: {xs:40, md:80}, fontFamily: "cursive"}} 
                    className={"font-extrabold text-[#999] font-"}>
                        404
                </Typography>
            </Grid>}
        </Grid>
    )
}

export default PageNotFound;
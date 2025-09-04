import { Box, Grid, Typography } from "@mui/material"
import { useNavigate } from "react-router-dom";

const Header = () => {
    const navigate = useNavigate()
    return(
        <Grid container>
            <Grid size={{xs:12}}>
                <Box className={'p-4.5 flex items-center justify-between gap-5'} sx={{boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px"}}>
                    {/* <img onClick={()=> navigate('/')} src="/ingLogo.png" alt="not available" className="h-[2rem] cursor-pointer"/> */}
                    <Typography onClick={()=> navigate('/')} className="!text-[20px] !font-black !text-[#000066]">
                        Budget 
                        <span className="!text-[#ff6600] ml-1">Buddy</span>
                    </Typography>
                </Box>
            </Grid>
        </Grid>
    )
}

export default Header;
import { Box, Grid } from "@mui/material";
import Calculator from "./components/Calculator";
import ChatWidget from "./components/ChatWidget";

const Home = () => {
  return (
    <Grid container className={'p-4'}>
      <Grid size={{xs: 12}}>
        <Box className="bg-[#ff6600] p-5 border-rounded rounded-[10px] min-h-[calc(100vh-100px)]">
          <Calculator/>
        </Box>
        <ChatWidget/>
      </Grid>
    </Grid>
  );
};

export default Home;

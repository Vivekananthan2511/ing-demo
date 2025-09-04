import { Box, Grid } from "@mui/material";
import CategoryPlans from "./components/PlansList";
import { useParams } from "react-router-dom";
import type { plansList } from "./constant";

const Plans = () => {
  const { item } = useParams<{ item:  keyof typeof plansList.categories }>();
  return (
    <Grid container className={'p-4'}>
      <Grid size={{xs: 12}}>
        <CategoryPlans category={item}/>
      </Grid>
    </Grid>
  );
};

export default Plans;
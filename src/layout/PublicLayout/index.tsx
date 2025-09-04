import { Outlet } from 'react-router-dom';
import { Grid } from '@mui/material';
import Header from './components/Header';

const PublicLayout = () => {
    return (
        <Grid container>
            <Grid size={{ xs: 12 }}>
                <Header/>
                <Outlet/>
            </Grid>
        </Grid>
    );
};

export default PublicLayout;
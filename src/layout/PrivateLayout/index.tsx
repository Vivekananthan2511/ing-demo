import { Outlet } from 'react-router-dom';
import { Grid } from '@mui/material';
import DashboardLayout from './containers';

const PrivateLayout = () => {
    return (
        <Grid container>
            <Grid size={{ xs: 12 }}>
                <DashboardLayout>
                    <Outlet />
                </DashboardLayout>
            </Grid>
        </Grid>
    );
};

export default PrivateLayout;
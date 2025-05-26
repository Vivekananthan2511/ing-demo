import { Outlet } from 'react-router-dom';
import { Grid } from '@mui/material';

const PublicLayout = () => {
    return (
        <Grid container>
            <Grid size={{ xs: 12 }}>
                <Outlet />
            </Grid>
        </Grid>
    );
};

export default PublicLayout;
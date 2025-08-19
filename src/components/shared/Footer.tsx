import { AppBar, Toolbar, Typography, Box } from '@mui/material';

export const Footer = () => {
    return (
        <AppBar position="static" color="default" elevation={1} sx={{ bottom: 0, top: 'auto' }}>
            <Toolbar>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                        © {new Date().getFullYear()} K.D.G. Logistics. All rights reserved.
                    </Typography>
                </Box>
            </Toolbar>
        </AppBar>
    );
};
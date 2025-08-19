import { AppBar, Toolbar, Typography, Box } from '@mui/material';

export const Header = () => {
    return (
        <AppBar position="static" color="default" elevation={1} sx={{ top: 0, bottom: 'auto' }}>
            <Toolbar>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography variant="h6" color="text.secondary">
                        🏭 Krystal Distribution Group (PROG-6)
                    </Typography>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

// src/components/shared/LastUpdated.tsx
import { Typography, Box } from '@mui/material';
import { useEffect, useState } from 'react';

export const LastUpdated = () => {
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Box sx={{ mt: 2 }}>
            <Typography variant="caption" color="text.secondary">
                Last updated: {time}
            </Typography>
        </Box>
    );
};
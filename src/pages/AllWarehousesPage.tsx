import {useEffect, useState} from 'react';
import {
    Box,
    Typography,
    Button,
    List,
    ListItem,
    ListItemText,
    Divider,
    Chip,
    IconButton,
} from '@mui/material';
import type { Warehouse } from '../types/Warehouse';
import { WarehouseDataTable } from '../components/ui/WarehouseDataTable';
import { DashboardLayout } from '../components/layouts/DashboardLayout';
import { useWarehouses } from '../hooks/useWarehouses';
import { LoadingSpinner } from '../components/shared/LoadingSpinner';
import { Close as CloseIcon } from '@mui/icons-material';
import {formatDate, formatTime} from "../utils/formatTime.ts";

const activityTypeColors: Record<string, { bg: string; color: string }> = {
    INCOMING: { bg: '#e8f5e8', color: '#2e7d32' },
    OUTGOING: { bg: '#ffebee', color: '#c62828' },
};

export const AllWarehousesPage = () => {
    const { data: warehouses = [], isLoading } = useWarehouses();
    const [selectedWarehouse, setSelectedWarehouse] = useState<Warehouse | null>(null);
    const [lastUpdated, setLastUpdated] = useState<string>('');

    useEffect(() => {
        const interval = setInterval(() => {
            setLastUpdated(new Date().toISOString());
        }, 10000); // Update every 10 seconds
        return () => clearInterval(interval);
    }, []);

    const handleRowClick = (warehouse: Warehouse) => {
        setSelectedWarehouse(warehouse);
    };

    const handleClosePanel = () => {
        setSelectedWarehouse(null);
    };

    if (isLoading) return <LoadingSpinner />;

    return (
        <DashboardLayout>
            <Box sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h5">All Warehouses</Typography>
                    <Button variant="outlined" onClick={() => window.history.back()}>
                        Back
                    </Button>
                </Box>

                <Box>
                    <WarehouseDataTable
                        data={warehouses}
                        onRowClick={handleRowClick}
                        selectedWarehouse={selectedWarehouse}
                    />
                </Box>
            </Box>

            {/* Backdrop for the side panel */}
            <Box
                onClick={handleClosePanel}
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    bgcolor: 'rgba(0,0,0,0.5)',
                    zIndex: 1200, // Z-index to cover the main content
                    opacity: selectedWarehouse ? 1 : 0,
                    visibility: selectedWarehouse ? 'visible' : 'hidden',
                    transition: 'opacity 0.3s ease-in-out',
                }}
            />

            {/* The Custom Activity Panel */}
            <Box
                sx={{
                    position: 'fixed',
                    top: 0,
                    right: 0,
                    bottom: 0,
                    width: { xs: '100%', sm: 400 },
                    bgcolor: 'grey.50',
                    boxShadow: 3,
                    p: 3,
                    zIndex: 1300,
                    transform: selectedWarehouse ? 'translateX(0)' : 'translateX(100%)',
                    transition: 'transform 0.3s ease-in-out',
                    overflowY: 'auto',
                }}
            >
                {selectedWarehouse && (
                    <Box>
                        {/* Panel Header */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                            <Typography variant="h6">
                                Warehouse {selectedWarehouse.warehouseNumber}
                            </Typography>
                            <IconButton onClick={handleClosePanel} size="small">
                                <CloseIcon />
                            </IconButton>
                        </Box>

                        <Typography variant="subtitle1" gutterBottom>
                            Raw Material: {selectedWarehouse.rawMaterial}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            Current Capacity: {selectedWarehouse.currentCapacity.toLocaleString()} kg
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            Last Update: {formatDate(selectedWarehouse.lastUpdate)} at{' '}
                            {formatTime(selectedWarehouse.lastUpdate)}
                        </Typography>

                        <Divider sx={{ my: 2 }} />

                        <Typography variant="h6" gutterBottom>
                            Activities
                        </Typography>
                        <List>
                            {selectedWarehouse.activities.length === 0 ? (
                                <Typography color="text.secondary" sx={{ fontStyle: 'italic' }}>No activities recorded.</Typography>
                            ) : (
                                selectedWarehouse.activities.map((act) => (
                                    <Box key={act.id}>
                                        <ListItem
                                            secondaryAction={
                                                <Chip
                                                    label={act.activityType}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor:
                                                        activityTypeColors[act.activityType]?.bg,
                                                        color: activityTypeColors[act.activityType]?.color,
                                                        fontWeight: 'bold',
                                                    }}
                                                />
                                            }
                                        >
                                            <ListItemText
                                                primary={`${act.weight.toLocaleString()} kg`}
                                                secondary={`${formatDate(act.date)} at ${formatTime(act.date)}`}
                                            />
                                        </ListItem>
                                        <Divider />
                                    </Box>
                                ))
                            )}
                        </List>
                    </Box>
                )}
            </Box>
            {/* Last Updated */}
            <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
                Last updated: {lastUpdated || new Date().toLocaleTimeString()}
            </Typography>
        </DashboardLayout>
    );
};
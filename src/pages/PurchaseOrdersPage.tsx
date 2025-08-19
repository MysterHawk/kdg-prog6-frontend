// src/pages/PurchaseOrdersPage.tsx
import {useEffect, useState} from 'react';
import {
    Box,
    Typography,
    Button,
    List,
    ListItem,
    ListItemText,
    Divider,
    IconButton, Chip,
} from '@mui/material';
import { DashboardLayout } from '../components/layouts/DashboardLayout';
import { PurchaseOrderDataTable } from '../components/ui/PurchaseOrderDataTable';
import { usePurchaseOrders } from '../hooks/usePurchaseOrders';
import { LoadingSpinner } from '../components/shared/LoadingSpinner';
import { Close as CloseIcon } from '@mui/icons-material';
import { formatDate, formatTime } from '../utils/formatTime';
import type { PurchaseOrderStatus } from '../types/PurchaseOrderStatus';

export const PurchaseOrdersPage = () => {
    const { data: purchaseOrders = [], isLoading } = usePurchaseOrders();
    const [selectedPO, setSelectedPO] = useState<PurchaseOrderStatus | null>(null);
    const [lastUpdated, setLastUpdated] = useState<string>('');

    useEffect(() => {
        const interval = setInterval(() => {
            setLastUpdated(new Date().toISOString());
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    const handleRowClick = (po: PurchaseOrderStatus) => {
        setSelectedPO(po);
    };

    const handleClosePanel = () => {
        setSelectedPO(null);
    };

    if (isLoading) return <LoadingSpinner />;

    return (
        <DashboardLayout>
            <Box sx={{ p: 3 }}>
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mb: 3,
                    }}
                >
                    <Typography variant="h5">Purchase Order Status</Typography>
                    <Button variant="outlined" onClick={() => window.history.back()}>
                        Back
                    </Button>
                </Box>

                <PurchaseOrderDataTable
                    data={purchaseOrders}
                    onRowClick={handleRowClick}
                    selectedPO={selectedPO}
                />
            </Box>

            {/* Backdrop */}
            <Box
                onClick={handleClosePanel}
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    bgcolor: 'rgba(0,0,0,0.5)',
                    zIndex: 1200,
                    opacity: selectedPO ? 1 : 0,
                    visibility: selectedPO ? 'visible' : 'hidden',
                    transition: 'opacity 0.3s ease-in-out',
                }}
            />

            {/* Side Panel */}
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
                    transform: selectedPO ? 'translateX(0)' : 'translateX(100%)',
                    transition: 'transform 0.3s ease-in-out',
                    overflowY: 'auto',
                }}
            >
                {selectedPO && (
                    <Box>
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                mb: 2,
                            }}
                        >
                            <Typography variant="h6">Purchase Order</Typography>
                            <IconButton onClick={handleClosePanel} size="small">
                                <CloseIcon />
                            </IconButton>
                        </Box>

                        <Typography variant="subtitle1" gutterBottom>
                            {selectedPO.poNumber}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            Buyer: {selectedPO.buyerName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            Customer #: {selectedPO.customerNumber}
                        </Typography>

                        <Divider sx={{ my: 2 }} />

                        <Typography variant="h6" gutterBottom>
                            Quantities
                        </Typography>
                        <List>
                            <ListItem>
                                <ListItemText
                                    primary="Total Quantity"
                                    secondary={`${selectedPO.totalQuantity.toLocaleString()} kg`}
                                />
                            </ListItem>
                            <Divider />
                            <ListItem>
                                <ListItemText
                                    primary="Fulfilled Quantity"
                                    secondary={`${selectedPO.fulfilledQuantity.toLocaleString()} kg`}
                                />
                            </ListItem>
                            <Divider />
                            <ListItem
                                secondaryAction={
                                    <Chip
                                        label={
                                            selectedPO.fulfilledAt &&
                                            selectedPO.totalQuantity === selectedPO.fulfilledQuantity
                                                ? 'COMPLETED'
                                                : 'ONGOING'
                                        }
                                        size="small"
                                        color={
                                            selectedPO.fulfilledAt &&
                                            selectedPO.totalQuantity === selectedPO.fulfilledQuantity
                                                ? 'success'
                                                : 'warning'
                                        }
                                    />
                                }
                            >
                                <ListItemText
                                    primary="Status"
                                    secondary={
                                        selectedPO.fulfilledAt
                                            ? `Fulfilled on ${formatDate(
                                                selectedPO.fulfilledAt
                                            )} at ${formatTime(selectedPO.fulfilledAt)}`
                                            : 'Not yet fulfilled'
                                    }
                                />
                            </ListItem>
                        </List>

                        <Divider sx={{ my: 2 }} />

                        <Typography variant="h6" gutterBottom>
                            Timeline
                        </Typography>
                        <List>
                            <ListItem>
                                <ListItemText
                                    primary="Created"
                                    secondary={`${formatDate(selectedPO.createdAt)} at ${formatTime(
                                        selectedPO.createdAt
                                    )}`}
                                />
                            </ListItem>
                            <Divider />
                            <ListItem>
                                <ListItemText
                                    primary="Fulfilled At"
                                    secondary={
                                        selectedPO.fulfilledAt
                                            ? `${formatDate(selectedPO.fulfilledAt)} at ${formatTime(
                                                selectedPO.fulfilledAt
                                            )}`
                                            : 'Pending'
                                    }
                                />
                            </ListItem>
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
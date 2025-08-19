// src/pages/PurchaseOrdersPage.tsx
import {useState} from 'react';
import {
    Box,
    Typography,
    Button,
    List,
    ListItem,
    ListItemText,
    Divider,
    Chip,
} from '@mui/material';
import {Layout} from '../components/layouts/Layout.tsx';
import {PurchaseOrderDataTable} from '../components/ui/PurchaseOrderDataTable';
import {usePurchaseOrders} from '../hooks/usePurchaseOrders';
import {LoadingSpinner} from '../components/shared/LoadingSpinner';
import {SidePanel} from '../components/shared/SidePanel';
import {LastUpdated} from '../components/shared/LastUpdated';
import {formatDate, formatTime} from '../utils/formatTime';
import type {PurchaseOrderStatus} from '../types/PurchaseOrderStatus';

export const PurchaseOrdersPage = () => {
    const {data: purchaseOrders = [], isLoading} = usePurchaseOrders();
    const [selectedPO, setSelectedPO] = useState<PurchaseOrderStatus | null>(null);

    const handleRowClick = (po: PurchaseOrderStatus) => {
        setSelectedPO(po);
    };

    const handleClosePanel = () => {
        setSelectedPO(null);
    };

    if (isLoading) return <LoadingSpinner/>;

    return (
        <Layout title="Purchase Orders">
            <Box sx={{p: 3}}>
                <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3}}>
                    <Typography variant="h5">Updated in real time, click on the row for details.</Typography>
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

            <SidePanel
                open={!!selectedPO}
                onClose={handleClosePanel}
                title="Purchase Order"
            >
                {selectedPO && (
                    <>
                        <Typography variant="subtitle1" gutterBottom>
                            {selectedPO.poNumber}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            Buyer: {selectedPO.buyerName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            Customer #: {selectedPO.customerNumber}
                        </Typography>
                        <Divider sx={{my: 2}}/>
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
                            <Divider/>
                            <ListItem>
                                <ListItemText
                                    primary="Fulfilled Quantity"
                                    secondary={`${selectedPO.fulfilledQuantity.toLocaleString()} kg`}
                                />
                            </ListItem>
                            <Divider/>
                            <ListItem
                                secondaryAction={
                                    <Chip
                                        label={
                                            selectedPO.fulfilledAt && selectedPO.totalQuantity === selectedPO.fulfilledQuantity
                                                ? 'COMPLETED'
                                                : 'ONGOING'
                                        }
                                        size="small"
                                        color={
                                            selectedPO.fulfilledAt && selectedPO.totalQuantity === selectedPO.fulfilledQuantity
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
                                            ? `Fulfilled on ${formatDate(selectedPO.fulfilledAt)} at ${formatTime(selectedPO.fulfilledAt)}`
                                            : 'Not yet fulfilled'
                                    }
                                />
                            </ListItem>
                        </List>
                        <Divider sx={{my: 2}}/>
                        <Typography variant="h6" gutterBottom>
                            Timeline
                        </Typography>
                        <List>
                            <ListItem>
                                <ListItemText
                                    primary="Created"
                                    secondary={`${formatDate(selectedPO.createdAt)} at ${formatTime(selectedPO.createdAt)}`}
                                />
                            </ListItem>
                            <Divider/>
                            <ListItem>
                                <ListItemText
                                    primary="Fulfilled At"
                                    secondary={
                                        selectedPO.fulfilledAt
                                            ? `${formatDate(selectedPO.fulfilledAt)} at ${formatTime(selectedPO.fulfilledAt)}`
                                            : 'Pending'
                                    }
                                />
                            </ListItem>
                        </List>
                    </>
                )}
            </SidePanel>

            <LastUpdated/>
        </Layout>
    );
};
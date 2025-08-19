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
import type {Warehouse} from '../types/Warehouse';
import {WarehouseDataTable} from '../components/ui/WarehouseDataTable';
import {Layout} from '../components/layouts/Layout.tsx';
import {useWarehouses} from '../hooks/useWarehouses';
import {LoadingSpinner} from '../components/shared/LoadingSpinner';
import {SidePanel} from '../components/shared/SidePanel';
import {LastUpdated} from '../components/shared/LastUpdated';
import {formatDate, formatTime} from '../utils/formatTime';

const activityTypeColors: Record<string, { bg: string; color: string }> = {
    INCOMING: {bg: '#e8f5e8', color: '#2e7d32'},
    OUTGOING: {bg: '#ffebee', color: '#c62828'},
};

export const AllWarehousesPage = () => {
    const {data: warehouses = [], isLoading} = useWarehouses();
    const [selectedWarehouse, setSelectedWarehouse] = useState<Warehouse | null>(null);

    const handleRowClick = (warehouse: Warehouse) => {
        setSelectedWarehouse(warehouse);
    };

    const handleClosePanel = () => {
        setSelectedWarehouse(null);
    };

    if (isLoading) return <LoadingSpinner/>;

    return (
        <Layout title="All Warehouses">
            <Box sx={{p: 3}}>
                <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3}}>
                    <Typography variant="h5">Updated in real time, click on the row for details.</Typography>
                    <Button variant="outlined" onClick={() => window.history.back()}>
                        Back
                    </Button>
                </Box>
                <WarehouseDataTable
                    data={warehouses}
                    onRowClick={handleRowClick}
                    selectedWarehouse={selectedWarehouse}
                />
            </Box>

            <SidePanel
                open={!!selectedWarehouse}
                onClose={handleClosePanel}
                title={`Warehouse ${selectedWarehouse?.warehouseNumber}`}
            >
                {selectedWarehouse && (
                    <>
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
                        <Divider sx={{my: 2}}/>
                        <Typography variant="h6" gutterBottom>
                            Activities
                        </Typography>
                        <List>
                            {selectedWarehouse.activities.length === 0 ? (
                                <Typography color="text.secondary" sx={{fontStyle: 'italic'}}>
                                    No activities recorded.
                                </Typography>
                            ) : (
                                selectedWarehouse.activities.map((act) => (
                                    <Box key={act.id}>
                                        <ListItem
                                            secondaryAction={
                                                <Chip
                                                    label={act.activityType}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: activityTypeColors[act.activityType]?.bg,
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
                                        <Divider/>
                                    </Box>
                                ))
                            )}
                        </List>
                    </>
                )}
            </SidePanel>

            <LastUpdated/>
        </Layout>
    );
};
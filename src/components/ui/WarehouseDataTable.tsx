// src/components/ui/WarehouseDataTable.tsx
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    Chip,
    Box,
    LinearProgress,
} from '@mui/material';
import type { Warehouse } from '../../types/Warehouse';
import { formatDate, formatTime } from '../../utils/formatTime';

export interface WarehouseDataTableProps {
    data: Warehouse[];
    onRowClick: (warehouse: Warehouse) => void;
    selectedWarehouse?: Warehouse | null; // ✅ Now properly included
}

const MAX_CAPACITY = 500000; // Maximum warehouse capacity in kg

export const WarehouseDataTable = ({ data, onRowClick, selectedWarehouse }: WarehouseDataTableProps) => {
    if (!data.length) {
        return (
            <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
                No warehouses found.
            </Typography>
        );
    }
    return (
        <TableContainer
            component={Paper}
            elevation={3}
            sx={{
                width: '100%',
                maxHeight: 'calc(100vh - 200px)',
                overflow: 'auto',
                borderRadius: 2,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
        >
            <Table stickyHeader aria-label="warehouses table">
                <TableHead>
                    <TableRow>
                        <TableCell sx={{ fontWeight: 'bold' }}>Warehouse #</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Raw Material</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Capacity Usage</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Last Update</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Activity Count</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.map((warehouse) => {
                        const percentage = Math.min((warehouse.currentCapacity / MAX_CAPACITY) * 100, 100);
                        const isCritical = warehouse.currentCapacity / MAX_CAPACITY > 0.9;
                        const isHigh = warehouse.currentCapacity / MAX_CAPACITY > 0.7;
                        return (
                            <TableRow
                                key={warehouse.warehouseNumber}
                                onClick={() => onRowClick(warehouse)}
                                sx={{
                                    cursor: 'pointer',
                                    backgroundColor:
                                        selectedWarehouse?.warehouseNumber === warehouse.warehouseNumber
                                            ? 'action.selected'
                                            : 'inherit',
                                    '&:hover': { backgroundColor: 'action.hover' },
                                }}
                            >
                                <TableCell>{warehouse.warehouseNumber}</TableCell>
                                <TableCell>{warehouse.rawMaterial}</TableCell>
                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Box sx={{ width: '100%', mr: 1 }}>
                                            <LinearProgress
                                                variant="determinate"
                                                value={percentage}
                                                sx={{
                                                    height: 10,
                                                    borderRadius: 5,
                                                    backgroundColor: isCritical
                                                        ? '#ffebee'
                                                        : isHigh
                                                            ? '#fff3e0'
                                                            : '#e8f5e8',
                                                    '& .MuiLinearProgress-bar': {
                                                        backgroundColor: isCritical
                                                            ? '#c62828'
                                                            : isHigh
                                                                ? '#f57c00'
                                                                : '#2e7d32',
                                                        borderRadius: 5,
                                                    },
                                                }}
                                            />
                                        </Box>
                                        <Typography variant="body2" color="text.secondary">
                                            {Math.round(percentage)}%
                                        </Typography>
                                    </Box>
                                    <Typography variant="caption" color="text.secondary">
                                        {warehouse.currentCapacity.toLocaleString()} / {MAX_CAPACITY.toLocaleString()} kg
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    {formatDate(warehouse.lastUpdate)}<br />
                                    <small>{formatTime(warehouse.lastUpdate)}</small>
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={warehouse.activities.length}
                                        size="small"
                                        color={warehouse.activities.length > 0 ? 'primary' : 'default'}
                                    />
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
};
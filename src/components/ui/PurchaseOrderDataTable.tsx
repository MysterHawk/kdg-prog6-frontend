// src/components/ui/PurchaseOrderDataTable.tsx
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
} from '@mui/material';
import { formatDate, formatTime } from '../../utils/formatTime';
import type { PurchaseOrderStatus } from '../../types/PurchaseOrderStatus';

interface PurchaseOrderDataTableProps {
    data: PurchaseOrderStatus[];
    onRowClick?: (po: PurchaseOrderStatus) => void;
    selectedPO?: PurchaseOrderStatus | null;
}

const getStatusLabel = (po: PurchaseOrderStatus): { label: string; color: 'success' | 'warning' | 'default' } => {
    if (po.fulfilledAt && po.totalQuantity === po.fulfilledQuantity) {
        return { label: 'COMPLETED', color: 'success' };
    }
    return { label: 'ONGOING', color: 'warning' };
};

export const PurchaseOrderDataTable = ({
                                           data,
                                           onRowClick,
                                           selectedPO,
                                       }: PurchaseOrderDataTableProps) => {
    if (!data.length) {
        return (
            <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
                No purchase orders found.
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
            <Table stickyHeader aria-label="purchase orders table">
                <TableHead>
                    <TableRow>
                        <TableCell sx={{ fontWeight: 'bold' }}>PO Number</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Buyer</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Total Qty</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Fulfilled Qty</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Created</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Fulfilled At</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.map((po) => {
                        const status = getStatusLabel(po);
                        return (
                            <TableRow
                                key={po.purchaseOrderId}
                                onClick={() => onRowClick?.(po)}
                                sx={{
                                    cursor: 'pointer',
                                    backgroundColor:
                                        selectedPO?.purchaseOrderId === po.purchaseOrderId
                                            ? 'action.selected'  // Highlight selected row
                                            : 'inherit',
                                    '&:hover': { backgroundColor: 'action.hover' },
                                }}
                            >
                                <TableCell>{po.poNumber}</TableCell>
                                <TableCell>{po.buyerName}</TableCell>
                                <TableCell>{po.totalQuantity.toLocaleString()} kg</TableCell>
                                <TableCell>{po.fulfilledQuantity.toLocaleString()} kg</TableCell>
                                <TableCell>
                                    <Chip label={status.label} size="small" color={status.color} />
                                </TableCell>
                                <TableCell>
                                    {formatDate(po.createdAt)}<br />
                                    <small>{formatTime(po.createdAt)}</small>
                                </TableCell>
                                <TableCell>
                                    {po.fulfilledAt ? (
                                        <>
                                            {formatDate(po.fulfilledAt)}<br />
                                            <small>{formatTime(po.fulfilledAt)}</small>
                                        </>
                                    ) : (
                                        '-'
                                    )}
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
};
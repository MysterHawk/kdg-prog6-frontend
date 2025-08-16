// src/components/ui/DataTable.tsx
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
} from '@mui/material';
import { formatDate, formatDuration, formatTime } from '../../utils/formatTime';
import { StatusBadge } from './StatusBadge';
import type { AppointmentStatus } from '../../types/appointmentStatus.ts';

interface DataTableProps {
    data: AppointmentStatus[];
    onRowClick: (id: string) => void;
}

export const DataTable = ({ data, onRowClick }: DataTableProps) => {
    if (!data.length)
        return (
            <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
                No appointments found.
            </Typography>
        );

    return (
        <TableContainer
            component={Paper}
            elevation={3}
            sx={{
                width: '100%',
                maxHeight: 'calc(100vh - 200px)', // Limit height, enable vertical scroll
                overflow: 'auto',
                borderRadius: 2,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
        >
            <Table stickyHeader aria-label="appointments table">
                <TableHead>
                    <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', minWidth: 120 }}>License Plate</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', minWidth: 120 }}>Raw Material</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', minWidth: 140 }}>Planned Arrival</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', minWidth: 120 }}>Actual Arrival</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', minWidth: 100 }}>Deviation</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', minWidth: 100 }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', minWidth: 100 }}>Bridge In</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', minWidth: 120 }}>Exit Time</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.map((item) => (
                        <TableRow
                            key={item.app.appointmentId.id}
                            onClick={() => onRowClick(item.app.appointmentId.id)}
                            sx={{
                                cursor: 'pointer',
                                '&:hover': { backgroundColor: 'action.hover' },
                            }}
                        >
                            <TableCell>{item.app.licensePlate.licensePlate}</TableCell>
                            <TableCell>{item.app.rawMaterial}</TableCell>
                            <TableCell>
                                {formatDate(item.app.plannedArrival)}<br />
                                <small>{formatTime(item.app.plannedArrival)}</small>
                            </TableCell>
                            <TableCell>{formatTime(item.app.actualArrival) || '-'}</TableCell>
                            <TableCell>{formatDuration(item.amount)}</TableCell>
                            <TableCell>
                                <StatusBadge status={item.status} />
                            </TableCell>
                            <TableCell>{item.app.bridgeNumberIn || '-'}</TableCell>
                            <TableCell>{formatTime(item.app.exitTime) || '-'}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};
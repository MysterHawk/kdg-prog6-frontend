import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    Box,
    IconButton,
    List,
    ListItem,
    ListItemText,
    Divider,
} from '@mui/material';
import { formatDate, formatDuration, formatTime } from '../../utils/formatTime';
import { StatusBadge } from './StatusBadge';
import type { AppointmentStatus } from '../../types/appointmentStatus.ts';
import { Close as CloseIcon } from '@mui/icons-material';
import {Link} from "react-router-dom";

interface DataTableProps {
    data: AppointmentStatus[];
    onRowClick: (id: string) => void;
    selectedAppointment?: AppointmentStatus | null;
}

export const DataTable = ({ data, onRowClick, selectedAppointment }: DataTableProps) => {
    if (!data.length)
        return (
            <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
                No appointments found.
            </Typography>
        );
    return (
        <>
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

            {/* Backdrop for the side panel */}
            <Box
                onClick={() => onRowClick('')}
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    bgcolor: 'rgba(0,0,0,0.5)',
                    zIndex: 1200,
                    opacity: selectedAppointment ? 1 : 0,
                    visibility: selectedAppointment ? 'visible' : 'hidden',
                    transition: 'opacity 0.3s ease-in-out',
                }}
            />

            {/* The Appointment Details Panel */}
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
                    transform: selectedAppointment ? 'translateX(0)' : 'translateX(100%)',
                    transition: 'transform 0.3s ease-in-out',
                    overflowY: 'auto',
                }}
            >
                {selectedAppointment && (
                    <Box>
                        {/* Panel Header */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                            <Typography variant="h6">
                                Appointment Details
                            </Typography>
                            <IconButton onClick={() => onRowClick('')} size="small">
                                <CloseIcon />
                            </IconButton>
                        </Box>
                        <Typography variant="subtitle1" gutterBottom>
                            ID:{" "}
                            <Link to={`/appointment/${selectedAppointment.app.appointmentId.id}`}>
                                {selectedAppointment.app.appointmentId.id}
                            </Link>
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            License Plate: {selectedAppointment.app.licensePlate.licensePlate}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            Raw Material: {selectedAppointment.app.rawMaterial}
                        </Typography>
                        <Divider sx={{ my: 2 }} />
                        <Typography variant="h6" gutterBottom>
                            Schedule
                        </Typography>
                        <List>
                            <ListItem>
                                <ListItemText
                                    primary="Planned Arrival"
                                    secondary={`${formatDate(selectedAppointment.app.plannedArrival)} at ${formatTime(selectedAppointment.app.plannedArrival)}`}
                                />
                            </ListItem>
                            <Divider />
                            <ListItem>
                                <ListItemText
                                    primary="Actual Arrival"
                                    secondary={formatTime(selectedAppointment.app.actualArrival) || 'Not arrived'}
                                />
                            </ListItem>
                            <Divider />
                            <ListItem>
                                <ListItemText
                                    primary="Exit Time"
                                    secondary={formatTime(selectedAppointment.app.exitTime) || 'Not exited'}
                                />
                            </ListItem>
                            <Divider />
                            <ListItem
                                secondaryAction={
                                    <StatusBadge status={selectedAppointment.status} />
                                }
                            >
                                <ListItemText
                                    primary="Status"
                                    secondary={`Deviation: ${formatDuration(selectedAppointment.amount)}`}
                                />
                            </ListItem>
                            <Divider />
                            <ListItem>
                                <ListItemText
                                    primary="Bridge In"
                                    secondary={selectedAppointment.app.bridgeNumberIn || '-'}
                                />
                            </ListItem>
                            <Divider />
                            <ListItem>
                                <ListItemText
                                    primary="Bridge Out"
                                    secondary={selectedAppointment.app.bridgeNumberOut || '-'}
                                />
                            </ListItem>
                        </List>
                    </Box>
                )}
            </Box>
        </>
    );
};
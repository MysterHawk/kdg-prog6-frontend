import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import { DashboardPage } from './pages/DashboardPage';
import { AppointmentDetailPage } from './pages/AppointmentDetailPage';
import {CreateAppointmentPage} from "./pages/CreateAppointmentPage.tsx";
import { AllWarehousesPage } from './pages/AllWarehousesPage';
import { PurchaseOrdersPage } from './pages/PurchaseOrdersPage';

const queryClient = new QueryClient();

const theme = createTheme({
    palette: {
        mode: 'light',
    },
});

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <QueryClientProvider client={queryClient}>
                <Router>
                    <Routes>
                        <Route path="/" element={<DashboardPage />} />
                        <Route path="/appointment/:id" element={<AppointmentDetailPage />} />
                        <Route path="/appointments/new" element={<CreateAppointmentPage />} />
                        <Route path="/all-warehouses" element={<AllWarehousesPage />} />
                        <Route path="/purchase-orders" element={<PurchaseOrdersPage />} />
                    </Routes>
                </Router>
            </QueryClientProvider>
        </ThemeProvider>
    );
}

export default App;
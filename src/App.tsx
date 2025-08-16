import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import { DashboardPage } from './pages/DashboardPage';
import { AppointmentDetailPage } from './pages/AppointmentDetailPage';
import {CreateAppointmentPage} from "./pages/CreateAppointmentPage.tsx";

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
                    </Routes>
                </Router>
            </QueryClientProvider>
        </ThemeProvider>
    );
}

export default App;
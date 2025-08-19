// src/components/layouts/Layout.tsx
import { Box, Container, Typography } from '@mui/material';
import { Header } from "../shared/Header.tsx";
import { Footer } from "../shared/Footer.tsx";

interface LayoutProps {
    children: React.ReactNode;
    title?: string;
}

export const Layout = ({ children, title }: LayoutProps) => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100vh',
                width: '100%',
                backgroundColor: 'background.default',
            }}
        >
            {/* Header */}
            <Header />

            {/* Main Content - Now properly centered */}
            <Container
                component="main"
                maxWidth="lg" // This controls the max width
                sx={{
                    flex: 1, // Pushes footer down
                    py: { xs: 2, sm: 3, md: 4 }, // Responsive vertical padding
                    px: { xs: 2, sm: 3 }, // Horizontal padding
                    mx: 'auto', // Ensure centering
                    width: '100%', // Take full width up to maxWidth
                }}
            >
                {/* Page Title */}
                {title && (
                    <Typography
                        variant="h4"
                        component="h1"
                        gutterBottom
                        sx={{
                            mb: 3,
                            fontWeight: 600,
                            color: 'text.primary'
                        }}
                    >
                        {title}
                    </Typography>
                )}

                {children}
            </Container>

            {/* Footer */}
            <Footer />
        </Box>
    );
};
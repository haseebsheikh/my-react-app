import React from 'react';
import { Outlet } from 'react-router-dom';
import { Container, CssBaseline, ThemeProvider } from '@mui/material';
import Navbar from './Navbar';
import { theme } from '../utils/theme';

const Layout = () => {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Navbar />
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Outlet />
            </Container>
        </ThemeProvider>
    );
};

export default Layout;

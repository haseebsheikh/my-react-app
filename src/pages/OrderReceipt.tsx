
import React from 'react';
import {
    Paper,
    Typography,
    Box,
    Divider,
    List,
    ListItem,
    ListItemText,
    Container,
} from '@mui/material';
import { MOCK_ORDER } from '../services/mockData';
import { useParams } from 'react-router-dom';

interface OrderItem {
    name: string;
    quantity: number;
    price: number;
}

interface OrderReceiptProps {
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    city: string;
    zipCode: string;
    items: OrderItem[];
    subTotal: number;
    total: number;
    createdAt: string;
}

const OrderReceipt = ({
    firstName,
    lastName,
    email,
    address,
    city,
    zipCode,
    items,
    subTotal,
    total,
    createdAt,
}: OrderReceiptProps = MOCK_ORDER) => {
    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
                <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Order Receipt
                </Typography>
                <Typography variant="body2" align="center" color="text.secondary" gutterBottom>
                    Order Date: {new Date(createdAt).toLocaleDateString()}
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" gutterBottom>Customer Information</Typography>
                    <Typography variant="body1">{firstName} {lastName}</Typography>
                    <Typography variant="body2" color="text.secondary">{email}</Typography>
                </Box>

                <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" gutterBottom>Shipping Address</Typography>
                    <Typography variant="body1">{address}</Typography>
                    <Typography variant="body1">{city}, {zipCode}</Typography>
                </Box>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom>Order Summary</Typography>
                <List disablePadding>
                    {items.map((item, index) => (
                        <ListItem key={index} sx={{ py: 1, px: 0 }}>
                            <ListItemText
                                primary={item.name}
                                secondary={`Quantity: ${item.quantity}`}
                            />
                            <Typography variant="body1">
                                ${(item.price * item.quantity).toFixed(2)}
                            </Typography>
                        </ListItem>
                    ))}
                </List>

                <Divider sx={{ my: 3 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body1">Subtotal</Typography>
                    <Typography variant="body1">${subTotal.toFixed(2)}</Typography>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Total</Typography>
                    <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold' }}>
                        ${total.toFixed(2)}
                    </Typography>
                </Box>
            </Paper>
            ```
        </Container>
    );
};

export default OrderReceipt;

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { FormControlLabel, Radio, RadioGroup } from '@mui/material';

const schema = z.object({
    firstName: z.string().min(2, 'First name is required'),
    lastName: z.string().min(2, 'Last name is required'),
    email: z.string().email('Invalid email address'),
    address: z.string().min(5, 'Address is required'),
    city: z.string().min(2, 'City is required'),
    zip: z.string().min(5, 'Zip code is required'),
});

type FormData = z.infer<typeof schema>;

const Checkout = () => {
    const { cart, subtotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [success, setSuccess] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('cash');
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            address: '',
            city: '',
            zip: '',
        },
    });

    const onSubmit = (data: FormData) => {
        console.log('Order submitted:', { ...data, cart, total: subtotal });
        // store order in local storage
        localStorage.setItem('order', JSON.stringify({ ...data, tracking_code: "ABCD", cart, total: subtotal }));
        setSuccess(true);
        clearCart();
        // Simulate delay before redirecting
        setTimeout(() => {
            navigate('/order-receipt/5');
        }, 3000);
    };

    if (cart.length === 0 && !success) {
        return (
            <Box textAlign="center">
                <Typography>Your cart is empty. Cannot proceed to checkout.</Typography>
                <Button onClick={() => navigate('/')}>Go Back</Button>
            </Box>
        );
    }

    if (success) {
        return (
            <Box textAlign="center" mt={4}>
                <Alert severity="success" sx={{ mb: 2 }}>
                    Order placed successfully!
                </Alert>
                <Typography>Redirecting to home...</Typography>
            </Box>
        );
    }

    return (
        <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 8 }}>
                <Typography variant="h5" gutterBottom>
                    Shipping Address
                </Typography>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Controller
                                name="firstName"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="First Name"
                                        fullWidth
                                        error={!!errors.firstName}
                                        helperText={errors.firstName?.message}
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Controller
                                name="lastName"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Last Name"
                                        fullWidth
                                        error={!!errors.lastName}
                                        helperText={errors.lastName?.message}
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                            <Controller
                                name="email"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Email"
                                        fullWidth
                                        error={!!errors.email}
                                        helperText={errors.email?.message}
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                            <Controller
                                name="address"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Address"
                                        fullWidth
                                        error={!!errors.address}
                                        helperText={errors.address?.message}
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Controller
                                name="city"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="City"
                                        fullWidth
                                        error={!!errors.city}
                                        helperText={errors.city?.message}
                                    />
                                )}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Controller
                                name="zip"
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Zip / Postal Code"
                                        fullWidth
                                        error={!!errors.zip}
                                        helperText={errors.zip?.message}
                                    />
                                )}
                            />
                        </Grid>
                        {/* radio buttons for payment method */}
                        <Grid size={{ xs: 12 }}>
                            <RadioGroup
                                name="paymentMethod"
                                value={paymentMethod}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            >
                                <FormControlLabel value="cash" control={<Radio />} label="Cash On Delivery" />
                                {/* <FormControlLabel value="card" control={<Radio />} label="Credit Card" /> */}
                            </RadioGroup>
                            <Button type="submit" variant="contained" size="large" fullWidth>
                                Place Order (${subtotal.toFixed(2)})
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <Paper sx={{ p: 2 }}>
                    <Typography variant="h6" gutterBottom>
                        Order Summary
                    </Typography>
                    {cart.map((item) => (
                        <Box key={item.id} display="flex" justifyContent="space-between" mb={1}>
                            <Typography variant="body2">
                                {item.quantity} x {item.title}
                            </Typography>
                            <Typography variant="body2">
                                ${(item.price * item.quantity).toFixed(2)}
                            </Typography>
                        </Box>
                    ))}
                    <Box mt={2} pt={2} borderTop={1} borderColor="divider">
                        <Typography variant="h6" textAlign="right">
                            Total: ${subtotal.toFixed(2)}
                        </Typography>
                    </Box>
                </Paper>
            </Grid>
        </Grid>
    );
};

export default Checkout;

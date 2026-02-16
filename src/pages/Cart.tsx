import React from 'react';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { useCart } from '../context/CartContext';
import { Link as RouterLink } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();

    if (cart.length === 0) {
        return (
            <Box textAlign="center" mt={4}>
                <Typography variant="h5" gutterBottom>
                    Your cart is empty
                </Typography>
                <Button variant="contained" component={RouterLink} to="/">
                    Go Shopping
                </Button>
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h4" gutterBottom>
                Shopping Cart
            </Typography>
            <List>
                {cart.map((item) => (
                    <Paper key={item.id} elevation={1} sx={{ mb: 2 }}>
                        <ListItem
                            secondaryAction={
                                <IconButton
                                    edge="end"
                                    aria-label="delete"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    <DeleteIcon />
                                </IconButton>
                            }
                        >
                            <Box
                                component="img"
                                src={item.image}
                                alt={item.title}
                                sx={{ width: 60, height: 60, objectFit: 'contain', mr: 2 }}
                            />
                            <ListItemText
                                primary={item.title}
                                secondary={`$${item.price}`}
                                sx={{ width: '40%' }}
                            />
                            <Box display="flex" alignItems="center">
                                <IconButton
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    disabled={item.quantity <= 1}
                                >
                                    <RemoveIcon />
                                </IconButton>
                                <Typography sx={{ mx: 2 }}>{item.quantity}</Typography>
                                <IconButton
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                >
                                    <AddIcon />
                                </IconButton>
                            </Box>
                            <Typography variant="body1" sx={{ ml: 4, minWidth: 80, textAlign: 'right' }}>
                                ${(item.price * item.quantity).toFixed(2)}
                            </Typography>
                        </ListItem>
                    </Paper>
                ))}
            </List>
            <Box display="flex" justifyContent="space-between" alignItems="center" mt={4}>
                <Button variant="outlined" color="error" onClick={clearCart}>
                    Clear Cart
                </Button>
                <Box textAlign="right">
                    <Typography variant="h5" gutterBottom>
                        Subtotal: ${subtotal.toFixed(2)}
                    </Typography>
                    <Button
                        variant="contained"
                        size="large"
                        component={RouterLink}
                        to="/checkout"
                    >
                        Proceed to Checkout
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};

export default Cart;

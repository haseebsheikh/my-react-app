import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Product } from '../types';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Rating from '@mui/material/Rating';

const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | undefined>(undefined);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const { showNotification } = useNotification(); // Added
    const navigate = useNavigate();

    // Added handleAddToCart function
    const handleAddToCart = () => {
        if (product) {
            addToCart(product);
            showNotification('Item added to cart');
        }
    };

    useEffect(() => {
        const fetchProduct = async () => {
            if (id) {
                try {
                    const data = await getProductById(parseInt(id));
                    setProduct(data);
                } catch (error) {
                    console.error('Failed to fetch product', error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Skeleton variant="rectangular" height={400} />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Skeleton height={40} width="80%" />
                    <Skeleton height={20} width="40%" />
                    <Skeleton height={100} />
                </Grid>
            </Grid>
        );
    }

    if (!product) {
        return <Typography>Product not found</Typography>;
    }

    return (
        <Box sx={{ flexGrow: 1, p: 2 }}>
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 6 }} display="flex" justifyContent="center">
                    <Box
                        component="img"
                        sx={{
                            height: 400,
                            maxWidth: '100%',
                            objectFit: 'contain',
                        }}
                        alt={product.title}
                        src={product.image}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Typography variant="h4" component="h1" gutterBottom>
                        {product.title}
                    </Typography>
                    <Typography variant="h5" color="secondary" gutterBottom>
                        ${product.price}
                    </Typography>
                    <Box display="flex" alignItems="center" mb={2}>
                        <Rating value={product.rating.rate} readOnly precision={0.1} />
                        <Typography variant="body2" color="text.secondary" ml={1}>
                            ({product.rating.count} reviews)
                        </Typography>
                    </Box>
                    <Typography variant="body1" paragraph>
                        {product.description}
                    </Typography>
                    <Button
                        variant="contained"
                        size="large"
                        onClick={handleAddToCart}
                        sx={{ mt: 2 }}
                    >
                        Add to Cart
                    </Button>
                    <Button
                        variant="outlined"
                        size="large"
                        onClick={() => navigate(-1)}
                        sx={{ mt: 2, ml: 2 }}
                    >
                        Back
                    </Button>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ProductDetail;

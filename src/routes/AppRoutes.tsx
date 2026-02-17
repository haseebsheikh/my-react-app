import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import ProductDetail from '../pages/ProductDetail';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import Login from '../pages/Login';
import RequireAuth from '../components/RequireAuth';
import OrderReceipt from '../pages/OrderReceipt';
import { MOCK_ORDER } from '../services/mockData';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="product/:id" element={<ProductDetail />} />
                <Route path="cart" element={<Cart />} />
                <Route path="order-receipt/:trackingCode" element={<OrderReceipt {...MOCK_ORDER} />} />
                <Route
                    path="checkout"
                    element={
                        // <RequireAuth>
                        <Checkout />
                        // </RequireAuth>
                    }
                />
                <Route path="login" element={<Login />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;

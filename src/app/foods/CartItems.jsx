'use client'
import { cartContext } from '@/Context/CartProvider';
import React, { use } from 'react';

const CartItems = () => {
    const {cart} = use(cartContext)
    
    return (
        <div>
            <h2>{cart?.length} Items Added</h2>
        </div>
    );
};

export default CartItems;
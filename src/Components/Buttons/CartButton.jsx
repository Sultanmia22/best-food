'use client'
import { cartContext } from '@/Context/CartProvider';
import React, { use, useState } from 'react';

const CartButton = ({food}) => {

    const [inCart,setIncart] = useState(false)

    const {addToCart} = use(cartContext)
    const handleAdd2Cart = () => {
        setIncart(true)
        addToCart(food)
    }

    return (

        <button
            disabled={inCart}
            onClick={handleAdd2Cart}
            className="flex-1 bg-blue-900 text-white py-2 rounded-lg hover:bg-gray-700 transition disabled:bg-red-400"
        >
            {inCart ? 'added' : 'Add to Cart'}
        </button>

    );
};

export default CartButton;
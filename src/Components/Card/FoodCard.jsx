import Link from 'next/link';
import React from 'react';
import CartButton from '../Buttons/CartButton';
import style from '@/app/foods/foods.module.css'
import Image from 'next/image';
const FoodCard = ({ food }) => {
    const { title, foodImg, price, category } = food;
    return (
        <div className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition ${style.cardborder}`}>
            <Link href={'/'}>
                {/* <img
                    src={foodImg}
                    alt={title}
                    className="w-full h-48 object-cover"
                /> */}
                <Image 
                src={foodImg}
                alt={title}
                width={300}
                height={190} 
                />
            </Link>

            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                    {title}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                    Category: {category}
                </p>

                <p className="text-xl font-bold text-gray-900 mt-2">
                    ৳ {price}
                </p>

                <div className="flex gap-3 mt-4">


                    <CartButton food={food} />


                    <Link href={`/foods/${food.id}`}

                        className="flex-1 border border-blue-900 text-blue-600 py-2 rounded-lg hover:bg-blue-50 transition text-center"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;
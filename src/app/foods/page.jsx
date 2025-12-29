import FoodCard from '@/Components/Card/FoodCard';
import React from 'react';
import CartItems from './CartItems';
import SearchInput from '@/Components/SearchInput';
import style from './foods.module.css'
// food fetch
const getFoods = async (search) => {
    const res = await fetch(`https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${search}`)
    const data = await res.json()
    return data.foods || []
}

export const metadata = {
    title: "All Food",
    description: "Provide best food",
};

const Foods = async ({ searchParams }) => {
    const { search = '' } = await searchParams

    const foods = await getFoods(search)

    return (
        <div className='px-20'>
            <h2 className='text-xl font-medium py-3'>Total <span>{foods?.length}</span> Found</h2>

            <div className='my-5'>
                <SearchInput />
            </div>

            <div className='flex gap-5'>
                <div className=' flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
                    {
                        foods.map(food => <FoodCard key={food.id} food={food}></FoodCard>)
                    }
                </div>

                <div className='w-[250px] p-5 border-2 border-gray-300 rounded-xl'>
                    <h2 className='text-xl font-bold border-b-2 pb-2'>Cart Items</h2>
                    <CartItems />
                </div>
            </div>
        </div>
    );
};

export default Foods;
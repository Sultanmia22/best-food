import FoodCardSkeletion from '@/Components/Skeletons/FoodCardSkeletion';
import React from 'react';

const loading = () => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
        {
            [...Array(12)].map((_,index) => <FoodCardSkeletion key={index}/>)
        }            
        </div>
    );
};

export default loading;
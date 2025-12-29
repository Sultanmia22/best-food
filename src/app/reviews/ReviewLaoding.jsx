import ReviewSkeleton from '@/Components/Skeletons/ReviewSkeleton';
import React from 'react';

const ReviewLaoding = () => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-5 px-20'>
            {
                [...Array(12)].map((_,index) => <ReviewSkeleton key={index}/>)
            }
        </div>
    );
};

export default ReviewLaoding;
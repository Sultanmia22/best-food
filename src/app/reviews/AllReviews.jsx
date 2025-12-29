'use client'
import ReviewCard from '@/Components/Card/ReviewCard';
import React, { useEffect, useState } from 'react';
import ReviewLaoding from './ReviewLaoding';



const AllReviews = () => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        fetch('https://taxi-kitchen-api.vercel.app/api/v1/reviews')
            .then(res => res.json())
            .then(data => {
                setReviews(data.reviews)
                setLoading(false)
            })
    }, [])

    if (!reviews) {
        return <h2>Data Not Found</h2>
    }

    if (loading) {
        return <ReviewLaoding />
    }

    return (
        <div className='px-20'>
            <h2 className='my-5'>Total Reviews ({reviews?.length})</h2>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
                {
                    reviews?.map((review) => <ReviewCard key={review?.id} review={review} />)
                }
            </div>
        </div>
    );
};

export default AllReviews;
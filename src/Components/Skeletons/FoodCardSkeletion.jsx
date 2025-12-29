import React from 'react';

const FoodCardSkeletion = () => {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse">

            {/* Image Skeleton */}
            <div className="w-full h-52 bg-gray-200"></div>

            {/* Content Skeleton */}
            <div className="p-5 space-y-3">
                {/* Title */}
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>

                {/* Price */}
                <div className="h-6 bg-gray-200 rounded w-1/4 mt-2"></div>

                {/* Buttons */}
                <div className="flex gap-3 pt-3">
                    <div className="h-11 bg-gray-200 rounded-xl flex-1"></div>
                    <div className="h-11 bg-gray-200 rounded-xl flex-1"></div>
                </div>
            </div>
        </div>
    );
};

export default FoodCardSkeletion;
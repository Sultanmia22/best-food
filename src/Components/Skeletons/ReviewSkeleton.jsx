import React from 'react';

const ReviewSkeleton = () => {
    return (
        <div className="max-w-md bg-white rounded-2xl shadow-md p-5 border animate-pulse">
            {/* User Info Skeleton */}
            <div className="flex items-center gap-4 mb-3">
                {/* Avatar Circle */}
                <div className="w-12 h-12 rounded-full bg-gray-200" />

                <div className="flex-1 space-y-2">
                    {/* Name Line */}
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
                    {/* Date Line */}
                    <div className="h-3 bg-gray-100 rounded w-1/4" />
                </div>
            </div>

            {/* Rating Skeleton */}
            <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, index) => (
                    <div key={index} className="w-4 h-4 bg-gray-200 rounded-sm" />
                ))}
                <div className="h-3 bg-gray-100 rounded w-10 ml-2" />
            </div>

            {/* Review Text Skeleton */}
            <div className="space-y-2 mb-4">
                <div className="h-3 bg-gray-200 rounded w-full" />
                <div className="h-3 bg-gray-200 rounded w-full" />
                <div className="h-3 bg-gray-200 rounded w-2/3" />
            </div>

            {/* Likes Skeleton */}
            <div className="flex items-center justify-between">
                <div className="h-4 bg-gray-100 rounded w-16" />
            </div>
        </div>
    );
};

export default ReviewSkeleton;
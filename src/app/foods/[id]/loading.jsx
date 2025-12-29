import React from 'react';

const loading = () => {
    return (
        <div className="min-h-screen bg-gray-100 p-6 animate-pulse">
            <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden grid md:grid-cols-2">

                {/* Image Skeleton */}
                <div className="w-full h-[420px] bg-gray-200"></div>

                {/* Content Skeleton */}
                <div className="p-6 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                        {/* Title */}
                        <div className="h-8 bg-gray-200 rounded w-3/4"></div>

                        {/* Badges */}
                        <div className="flex gap-3">
                            <div className="h-6 w-28 bg-gray-200 rounded-full"></div>
                            <div className="h-6 w-24 bg-gray-200 rounded-full"></div>
                        </div>

                        {/* Price */}
                        <div className="h-7 bg-gray-200 rounded w-32"></div>

                        {/* Description */}
                        <div className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded w-full"></div>
                            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4">
                        <div className="h-12 w-40 bg-gray-200 rounded-xl"></div>
                        <div className="h-12 w-40 bg-gray-200 rounded-xl"></div>
                        <div className="h-12 w-32 bg-gray-200 rounded-xl"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default loading;
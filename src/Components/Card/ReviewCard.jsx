'use client'
import React from 'react';
import { FaStar } from "react-icons/fa";
const ReviewCard = ({ review }) => {
    const { user, photo, rating, review: reviewText, likes, date, } = review;
    return (
        <div className="max-w-md bg-white rounded-2xl shadow-md p-5 border">
            {/* User Info */}
            <div className="flex items-center gap-4 mb-3">
                <img
                    src={photo}
                    alt={user}
                    className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                    <h3 className="font-semibold text-lg">{user}</h3>
                    <p className="text-xs text-gray-500">
                        {new Date(date).toLocaleDateString()}
                    </p>
                </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, index) => (
                    <FaStar
                        key={index}
                        className={`${index < rating ? "text-yellow-400" : "text-gray-300"
                            }`}
                    />
                ))}
                <span className="text-sm text-gray-600 ml-2">({rating}/5)</span>
            </div>

            {/* Review Text */}
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
                {reviewText}
            </p>

            {/* Likes */}
            <div className="flex items-center justify-between text-sm text-gray-500">
                <span>👍 {likes.length} Likes</span>
            </div>
        </div>
    );
};

export default ReviewCard;
import React from 'react';

const FeedbackSkeleton = () => {
    return (
        <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-sm w-full animate-pulse">
      {/* Message Skeleton */}
      <div className="mb-4">
        <div className="h-3 w-24 bg-slate-200 rounded mb-2"></div>
        <div className="h-6 bg-slate-200 rounded-md w-full mb-2"></div>
        <div className="h-6 bg-slate-200 rounded-md w-3/4"></div>
      </div>

      {/* Data/Timestamp Skeleton */}
      <div className="mb-6">
        <div className="h-3 w-20 bg-slate-200 rounded mb-2"></div>
        <div className="h-10 bg-slate-100 border border-slate-50 rounded-lg w-full"></div>
      </div>

      {/* Buttons Skeleton */}
      <div className="flex gap-3">
        <div className="h-11 flex-1 bg-slate-200 rounded-xl"></div>
        <div className="h-11 flex-1 bg-slate-200 rounded-xl"></div>
      </div>
    </div>
    );
};

export default FeedbackSkeleton;
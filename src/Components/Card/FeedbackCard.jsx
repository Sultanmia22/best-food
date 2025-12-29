'use client'
import React from 'react';
import { RiPencilLine } from "react-icons/ri";
import { MdDelete } from "react-icons/md";
import DeleteFeedback from '../Buttons/DeleteFeedback';

const FeedbackCard = ({feedback}) => {
    return (
        <div className=" bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
            {/* Message Section */}
            <div className="mb-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Feedback Message</span>
                <p className="text-lg font-semibold text-slate-800 mt-1 leading-relaxed">
                    {feedback.message}
                </p>
            </div>

            {/* Raw Data Section */}
            <div className="mb-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Timestamp</span>
                <div className="mt-1 bg-slate-50 border border-slate-100 rounded-lg px-3 py-2">
                    <code className="text-sm text-indigo-600 font-mono break-all">
                        {feedback.data}
                    </code>
                </div>
            </div>

            {/* Buttons Section */}
            <div className="flex gap-3">
                <button
                    onClick={() => console.log('Updating...')}
                    className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl font-medium transition-colors shadow-sm shadow-indigo-200"
                >
                    <RiPencilLine size={18} />
                    Update
                </button>

                <DeleteFeedback feedback={feedback}/>
            </div>
        </div>
    );
};

export default FeedbackCard;
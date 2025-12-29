'use client'
import { useRouter } from 'next/navigation';
import React from 'react';
import { MdDelete } from "react-icons/md";
import { toast } from 'react-toastify';
const DeleteFeedback = ({ feedback }) => {
    const router = useRouter();
    const handleFeedbackDelete = async (id) => {

        const res = await fetch(`${process.env.NEXT_PUBLIC_server}/api/feedback/${id}`, {

            method: 'DELETE',

        });

        const data = await res.json();

        console.log(data)

        if (data.deletedCount) {
            toast.success('Feedback Deleted Successfully!')
              router.refresh(); 
        }

    }

    return (
        <button
            onClick={() => handleFeedbackDelete(feedback?._id)}
            className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-red-50 text-red-600 border border-red-200 py-2.5 rounded-xl font-medium transition-colors"
        >
            <MdDelete size={18} />
            Delete
        </button>
    );
};

export default DeleteFeedback;
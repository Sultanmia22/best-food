import FeedbackCard from '@/Components/Card/FeedbackCard';
import Link from 'next/link';
import React from 'react';
import { connect } from '../../lib/dbConnect';
import { getFeedback } from '@/action/server/feedback';
export const dynamic = 'force-dynamic'

// const getFeedback = async () => {

//     const res = await fetch(`${process.env.NEXT_PUBLIC_server}/api/feedback`);

//     return res.json()

// }

const Feedback = async () => {

    const feedbacks = await getFeedback()


    return (
        <div className='px-20'>
            <h2 className='my-5 text-xl font-bold'> Total Feedback ({feedbacks?.length})</h2>

            <div className='mb-5'>
                <Link href={'/feedback/add-feedback'} className='px-4 py-2 bg-gray-50 rounded-lg text-gray-900 font-semibold cursor-pointer '>Add Feedback</Link>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
                {
                    feedbacks?.map((feedback) => <FeedbackCard key={feedback._id} feedback={feedback} />)
                }
            </div>
        </div>
    );
};

export default Feedback;
import { connect } from '@/lib/dbConnect';
import FeedbackForm from '@/Components/FeedbackForm';
import React from 'react';
import { postFeedback } from '@/action/server/feedback';

const AddFeedback = () => {


    return (
        <div className='px-20'>
            <h2 className='text-2xl font-bold mt-5'>Add Your  Feedback</h2>

            <div className='my-5'>
                <FeedbackForm postFeedback={postFeedback} />
            </div>
        </div>
    );
};

export default AddFeedback;
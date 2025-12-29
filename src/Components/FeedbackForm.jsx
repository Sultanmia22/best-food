'use client'
import { useRouter } from 'next/navigation';
import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const FeedbackForm = ({postFeedback}) => {

    const { register, handleSubmit } = useForm()

    const router = useRouter()

    const handleFeedback = async (data) => {

        const message = data.textarea;

       /*  const res = await fetch(`${process.env.NEXT_PUBLIC_server}/api/feedback`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify({ message })
        }) */

        const datas = await postFeedback(message)
        console.log(datas)
        if(datas.insertedId){
            toast.success('Feedback Added Successfully')
            router.push('/feedback')
        }
        
    }

    return (
        <div>
            <form onSubmit={handleSubmit(handleFeedback)}>
                <label className='text-xl font-medium text-gray-300'>Message</label> <br />
                <textarea {...register('textarea')} className='border-2 border-gray-600 p-5 mt-2' placeholder='Writte Your Feedback' cols={70} rows={10}></textarea>
                <div className='mt-2 '>
                    <button type='submit' className='px-4 py-2 bg-gray-50 font-semibold text-gray-900 rounded-lg'>Add Feedback</button>
                </div>
            </form>
        </div>
    );
};

export default FeedbackForm;
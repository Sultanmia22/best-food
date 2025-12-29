'use client'
import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react';

const SearchInput = () => {

    const router = useRouter()
    const params = useSearchParams()


    const handleSearch = (e) => {
        e.preventDefault()
        const value = e.target.search.value;
        
        const newParams = new URLSearchParams(params.toString());
        
        newParams.set('search',value);

        router.push(`?${newParams.toString()}`)
    }

    return (
        <div>
            <form onSubmit={handleSearch} className='space-x-2'>
                <input name='search' className='px-2 py-1' type="text" placeholder='Search by Category' />
                <button className='px-4 py-2 bg-amber-500 rounded-lg'>Search</button>
            </form>
        </div>
    );
};

export default SearchInput;
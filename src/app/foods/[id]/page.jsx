import React from 'react';

// meta data function 
export async function generateMetadata({ params }) {
    const { id } = await params;

    const res = await fetch(`https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`)
    const { details = {} } = await res.json();

    return{
        title: details.title,
    }
};



const getSingleFood = async (id) => {
    const res = await fetch(`https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`)
    const data = await res.json();
    return data.details;
}

const DetailsPage = async ({ params }) => {
    const { id } = await params;
    const food = await getSingleFood(id)

    if (!food) {
        return <h2>Food Not Found</h2>
    }

    const {
        title,
        foodImg,
        price,
        category,
        area,
        video,
    } = food;

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden grid md:grid-cols-2">

                {/* Image Section */}
                <div className="relative">
                    <img
                        src={foodImg}
                        alt={title}
                        className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 bg-black/70 text-white px-4 py-1 rounded-full text-sm">
                        {category}
                    </span>
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            {title}
                        </h1>

                        <div className="flex flex-wrap gap-3 mt-3">
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                Category: {category}
                            </span>
                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                                Area: {area}
                            </span>
                        </div>

                        <p className="text-2xl font-bold text-blue-600 mt-5">
                            ৳ {price}
                        </p>

                        <p className="text-gray-600 mt-4 leading-relaxed">
                            A rich and moist vegan chocolate cake made with plant-based
                            ingredients. Perfect for dessert lovers who want deep chocolate
                            flavor without dairy.
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-wrap gap-4">
                        <button
                            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
                        >
                            Add to Cart
                        </button>

                        <a
                            href={video}
                            target="_blank"
                            rel="noreferrer"
                            className="border border-red-500 text-red-500 px-6 py-3 rounded-xl hover:bg-red-50 transition"
                        >
                            Watch Video
                        </a>

                        <button

                            className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
                        >
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetailsPage;
import { useEffect, useState } from 'react';
import { useLoaderData, useParams, NavLink } from 'react-router-dom';

import { BsCart3 } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";

const ProductDetails = () => {
    const { product_id } = useParams();
    const products = useLoaderData();
    const [viewProduct, setViewProduct] = useState(null);

    useEffect(() => {
        const desiredProduct = products.find(
            vproduct => vproduct.product_id === Number(product_id)
        );
        setViewProduct(desiredProduct);
    }, [product_id, products]);

    if (!viewProduct) {
        return <div>Loading product details...</div>;
    }
    return (
        <div className='pb-[850px] md:pb-96'>
            <div className='text-white bg-[#9538E2] text-center pt-6 md:pb-56 relative'>
                <h1 className='text-3xl font-bold'>Product Details</h1>
                <p className="py-2 text-sm">
                    Explore the latest gadgets that will take your experience to the next level. From devices to the coolest accessories, we have it all!
                </p>
            </div>
            <div className='flex flex-col md:flex-row w-5/6 md:w-6/12 container mx-auto absolute top-56 md:top-44 left-1/2 transform -translate-x-1/2 bg-white rounded-xl pb-12'>
                <div className="flex justify-center items-center w-full md:w-3/5 h-full pt-14">
                    <img src={viewProduct.product_image} className="p-1 w-full object-contain h-[300px]" />
                </div>
                <div className='pt-12 pl-6 md:pl-0 md:pr-6'>
                    <h1 className='font-bold text-xl'>{viewProduct.product_title}</h1>
                    <p className='text-gray-500 text-lg'>Price: ${viewProduct.price}</p>
                    <p className={`w-24 py-0.75 px-3 rounded-xl text-center my-1 
                    ${viewProduct.availability
                            ? 'border-2 border-[#309C08] text-[#309C08] bg-[#309C08]/10'
                            : 'border-2 border-red-300 text-red-300 bg-red-300/10'
                        }`}>
                        {viewProduct.availability ? "In Stock" : "Sold Out"}
                    </p>
                    <p className='text-sm text-gray-500 py-1'>{viewProduct.description}</p>
                    <h2 className="font-bold ">Specifications:</h2>
                    <ol className="list-decimal pl-5 text-sm text-gray-500">
                        {viewProduct.Specification.map((spec, index) => (
                            <li key={index}>{spec}</li>
                        ))}
                    </ol>
                    <h2 className="font-bold py-2 mb-2">Rating: <span className='font-semibold text-gray-500 text-md'>{viewProduct.rating}</span></h2>
                    <div className='flex gap-2'>
                        <NavLink to="/cart" className='w-1/2 bg-[#9538E2] rounded-3xl font-bold text-white flex gap-2'>
                            <span className=' pl-4 py-2'>Add to Cart</span>
                            <span className='mt-3'><BsCart3></BsCart3></span>
                        </NavLink>
                        <button className=''>
                            <div className='border-2 border-gray-300 p-2 rounded-full'>
                                <FaRegHeart></FaRegHeart>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;

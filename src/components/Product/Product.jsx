import PropTypes from 'prop-types';
import {Link} from 'react-router-dom'
const Product = ({product}) => {
    return (
        <div className='card bg-white '>
            <img src={product.product_image} alt="" className='flex flex-grow p-1'/>
            <div className='pl-6 pb-6'>

            
            <h1 className='font-bold  text-start'>{product.product_title}</h1>
            <p className='text-gray-500 text-start'>Price: ${product.price}</p>
            <Link className='flex items-start border-2 border-[#9538E2] bg-white rounded-3xl w-32 pl-5 py-1 text-[#9538E2] mt-3' to ={`/product/${product.product_id}`} >View Details</Link>
            </div>
        </div>
    );
};

Product.propTypes = {
    product:  PropTypes.object.isRequired
}

export default Product;
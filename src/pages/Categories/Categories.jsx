import {Link, useNavigate} from 'react-router-dom'
import PropTypes from 'prop-types';

const Categories = ({categories}) => {
    const navigate = useNavigate()
    return (
        <div className="card bg-white p-3">
            <button onClick={() => navigate('/')} className="bg-[#9538E2] text-white font-bold w-full container mx-auto px-6 py-2 rounded-3xl">All Products</button>
            {
                categories.map(category => (<Link key = {category.id} to ={`/category/${category.category}`} className='bg-slate-100 w-full container mx-auto px-6 py-2 rounded-3xl mt-2 text-sm font-medium text-gray-500'>{category.category}</Link>))
            }
        </div>
    );
};
Categories.propTypes = {
    categories:  PropTypes.array.isRequired,
}

export default Categories;
import { useLoaderData, useParams} from "react-router-dom";
 import{useState, useEffect} from 'react'
import Product from './../Product/Product';

const AllAccessories = () => {
    const {category} = useParams()
    const products = useLoaderData()

    const [filteredProduct, setFilteredProduct] = useState([])

    useEffect(() => {
        if (category){
        const getFilteredProduct = [...products].filter(
            product => product.category === category
        )
        setFilteredProduct(getFilteredProduct)
    }
    else{
        setFilteredProduct(products)
    }
    
    }, [category, products])

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {
                filteredProduct.map(product => 
                <Product key = {product.product_id} product={product}></Product>
            )
            }
        </div>
    );
};

export default AllAccessories;
import { Outlet, useLoaderData } from "react-router-dom";
import Banner from "../components/Banner/Banner";
import Categories from "./Categories/Categories";
import PropTypes from 'prop-types';

const Home = () => {
    const category = useLoaderData()
    return (
        <div>
            <div className="">
                {/* Banner */}

                <Banner></Banner>
                <div className="mt-[calc(100%-75%)] container mx-auto text-center pb-8">
                    <div>
                        <h1 className="font-bold text-3xl">Explore Cutting-Edge Gadget</h1>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-8">
                        {/* category */}
                        <div className="col-span-1">
                            <Categories categories={category}></Categories>
                        </div>
                        <div className="col-span-4">
                            <div className="">
                                <Outlet></Outlet>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};
Categories.propTypes = {
    categories: PropTypes.array.isRequired
}

export default Home;
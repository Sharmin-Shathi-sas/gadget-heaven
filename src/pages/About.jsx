import whatOffer from '../assets/music.png'
import whyShop from '../assets/our-mission.png'
import Heading from '../components/Heading/Heading';

const About = () => {
    return (
        <div className="pb-[1100px] md:pb-[450px] lg:pb-[500px]">
            <div className='text-white bg-[#9538E2] text-center pt-6 md:pb-56 relative'>
                <Heading title={'About Us'} subtitle ={'We are your gadget explore partner! Togather we explore the blessings of tech world. '}></Heading>
            </div>
            <div className="flex flex-col md:flex-row gap-8 px-6 lg:px-36 absolute top-52">
                <div className="card flex-1 px-8 lg:px-16 py-8 bg-white ">
                    <div className='flex justify-center items-center'>
                        <img src={whatOffer} alt="" className='w-20 h-20 my-8'/>
                    </div>
                    <div>
                        <h1 className="font-bold text-xl text-center py-4">What We Offer</h1>
                    </div>
                    <div>
                        <ul className="text-gray-500">
                            <li>
                                <span className="font-bold text-black">Latest Gadgets: </span>
                                 From high-performance laptops and flagship smartphones to smartwatches and VR gear.
                            </li>
                            <li  className="py-2">
                                <span className="font-bold text-black">Top-Notch Accessories: </span>
                                 Enhance your devices with durable, high-quality cases, chargers, and more.
                            </li>
                            <li>
                                <span className="font-bold text-black">Tech Expertise: </span>
                                 Our team stays updated on tech trends, ensuring you get the best recommendations.
                            </li>

                        </ul>
                    </div>
                </div>
                <div className="card flex-1 px-8 lg:px-16 py-8 bg-white ">
                    <div className='flex justify-center items-center'>
                        <img src={whyShop} alt="" className='mt-10 mb-8 '/>
                    </div>
                    <div>
                        <h1 className="font-bold text-xl text-center py-4">Why Shop with Us</h1>
                    </div>
                    <div>
                        <ul className="text-gray-500">
                            <li>
                                <span className="font-bold text-black">Quality You Can Trust: </span>
                                 Every item we sell is handpicked for quality and performance.
                            </li>
                            <li className="py-2">
                                <span className="font-bold text-black">Exceptional Support: </span>
                                 We pride ourselves on providing top-notch customer service and tech support, helping you choose the perfect product.
                            </li>
                            <li>
                                <span className="font-bold text-black">Fast & Secure Shopping: </span>
                                 Experience smooth and secure browsing with fast delivery and safe transactions.
                            </li>

                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
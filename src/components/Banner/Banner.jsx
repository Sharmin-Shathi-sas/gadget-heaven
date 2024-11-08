import BannerImg from '../../assets/Rectangle 1.png'
import Heading from '../Heading/Heading';
const Banner = () => {
    return (
        <div className=''>
            <div className="w-full bg-[#9538E2] pt-0 mt-0 relative ">

                <div className="text-center text-white">
                    <div className="pt-4 pb-16 md:pb-28 lg:pb-40">
                        <Heading title = {'Upgrade Your Tech Accessories with Gadget Heaven Accessories'} subtitle={' Explore the latest gadgets that will take your experience to the next level. From devives to coolest accessories, we have it all!'}></Heading>
                        <button className="font-bold bg-white text-[#9538E2] px-6 py-2 rounded-3xl">Shop Now</button>
                    </div>
                </div>
                
            </div>
            <div className='absolute top-[calc(25em-5%)] md:top-[calc(36em-45%)] lg:top-[calc(38em-45%)] left-1/2 transform -translate-x-1/2 z-10 mt-4'>
                <div className='border-2 border-white rounded-xl p-2'>
                <img src={BannerImg} alt="" className=''/>
                </div>
                    
                </div>
        </div>
    );
};

export default Banner;


const Footer = () => {
    return (
        <footer className="footer bg-white px-4 py-8 md:px-12 lg:px-36 flex flex-col items-center">
            <div className="flex flex-col items-center">
                <h1 className="font-bold text-xl md:text-3xl my-2">Gadget Heaven</h1>
                <p className="text-gray-500 font-semibold">Leading the way in cutting-edge technology and innovation.</p>
            </div>
            <div  className="border-2 border-b-gray-100 w-full">

            </div>
            <div className="px-2 flex flex-col md:flex-row justify-center md:space-x-36 lg:space-x-48">
                <nav className="text-center flex flex-col items-center gap-2">
                    <h6 className="font-bold text-lg text-black">Services</h6>
                    <a className="link link-hover text-gray-500">Product Support</a>
                    <a className="link link-hover text-gray-500">Order Taking</a>
                    <a className="link link-hover text-gray-500">Shipping & Delivery</a>
                    <a className="link link-hover text-gray-500">Returns</a>
                </nav>
                <nav className="text-center flex flex-col items-center gap-2 ml-6 md:ml-0">
                    <h6 className="font-bold text-lg text-black">Company</h6>
                    <a className="link link-hover text-gray-500">About us</a>
                    <a className="link link-hover text-gray-500">Career</a>
                    <a className="link link-hover text-gray-500">Contacts</a>
                </nav>
                <nav className="text-center flex flex-col items-center gap-2 ml-2 md:ml-0">
                    <h6 className="font-bold text-lg text-black">Legal</h6>
                    <a className="link link-hover text-gray-500">Terms of Service</a>
                    <a className="link link-hover text-gray-500">Privacy policy</a>
                    <a className="link link-hover text-gray-500">Cookie policy</a>
                </nav>
            </div>
        </footer>

    );
};

export default Footer;
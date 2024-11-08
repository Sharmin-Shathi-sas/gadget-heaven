import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import { useLocation } from "react-router-dom";

const MainLayout = () => {
    const location = useLocation();
    const navbarStyle = {
        backgroundColor: location.pathname === '/' ? '#9538E2' : '#FFFFFF',
        color: location.pathname === '/' ? '#FFFFFF' : 'black',
    };


    return (
        <div>
            {/* Navbar */}
            <Navbar navbarStyle={navbarStyle}></Navbar>
            <div className="min-h-[calc(100vh-288px)] container mx-auto bg-slate-50">
                
            <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;
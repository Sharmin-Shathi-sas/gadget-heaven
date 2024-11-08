import wishlist from '../assets/love.png';
import { NavLink } from 'react-router-dom';
import PropTypes from 'prop-types';

const Navbar = ({ navbarStyle }) => {
  const textColor = navbarStyle.color; // Dynamically get the color from navbarStyle

  return (
    <div style={navbarStyle} className="navbar bg-base-100 md:px-12 lg:px-16 flex justify-between">
      <div className="navbar-start flex-1">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-36 p-4 shadow gap-2"
          >
            <NavLink to="/" className={`text-gray-500 ${textColor === '#FFFFFF' ? 'text-white' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/Statistics" className={`text-gray-500 ${textColor === '#FFFFFF' ? 'text-white' : ''}`}>
              Statistics
            </NavLink>
            <NavLink to="/Dashboard" className={`text-gray-500 ${textColor === '#FFFFFF' ? 'text-white' : ''}`}>
              Dashboards
            </NavLink>
            <NavLink to="/About" className={`text-gray-500 ${textColor === '#FFFFFF' ? 'text-white' : ''}`}>
              About
            </NavLink>
          </ul>
        </div>
        <NavLink to="/" className={`font-bold text-2xl ${textColor === '#FFFFFF' ? 'text-white' : ''}`}>
          Gadget Heaven
        </NavLink>
      </div>
      <div className="navbar-center hidden lg:flex justify-center flex-1">
        <ul className="menu menu-horizontal px-1 gap-4">
          <NavLink to="/" className={`text-gray-500 ${textColor === '#FFFFFF' ? 'text-white' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/Statistics" className={`text-gray-500 ${textColor === '#FFFFFF' ? 'text-white' : ''}`}>
            Statistics
          </NavLink>
          <NavLink to="/Dashboard" className={`text-gray-500 ${textColor === '#FFFFFF' ? 'text-white' : ''}`}>
            Dashboards
          </NavLink>
          <NavLink to="/About" className={`text-gray-500 ${textColor === '#FFFFFF' ? 'text-white' : ''}`}>
            About
          </NavLink>
        </ul>
      </div>
      <div className="navbar-end flex justify-end flex-1">
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
          </div>
        </div>
        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
          <div className="indicator">
            <img src={wishlist} alt="" className="h-5 w-5" />
          </div>
        </div>
      </div>
    </div>
  );
};

Navbar.propTypes = {
  navbarStyle: PropTypes.object.isRequired,
};

export default Navbar;

import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { IoMdNotificationsOutline } from 'react-icons/io';
import { FaRegUserCircle } from 'react-icons/fa';
import { IoChevronDown, IoAddCircleOutline } from "react-icons/io5";

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `py-2 text-text-secondary hover:text-primary transition-colors duration-300 ${isActive ? 'text-primary border-b-2 border-primary' : ''}`;

  return (
    <header className="bg-surface shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-8">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/home" className="text-2xl font-500">
                <span className="text-[#5CB3BE]">Trip</span>
                <span className="text-primary">Mate</span>
              </Link>
            </div>
            {/* Navigation Links */}
            <nav className="hidden md:flex items-center md:space-x-5">
              <NavLink to="/home" className={navLinkClass} end>
                Trang chủ
              </NavLink>
              <NavLink to="/explore" className={navLinkClass}>
                Khám phá
              </NavLink>
              <NavLink to="/trips" className={navLinkClass}>
                Chuyến đi
              </NavLink>
              <NavLink to="/favorites" className={navLinkClass}>
                Yêu thích
              </NavLink>
            </nav>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-6">
            <button className="hidden sm:flex items-center gap-2 bg-primary text-black px-4 py-2 rounded-full hover:bg-opacity-90 transition-colors duration-300">
              <IoAddCircleOutline size={20} />
              <span>Tạo chuyến đi</span>
            </button>
            <button className="text-text-secondary hover:text-primary transition-colors duration-300">
              <IoMdNotificationsOutline size={24} />
            </button>

            {/* Account Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center text-text-secondary hover:text-primary transition-colors duration-300"
              >
                <FaRegUserCircle size={24} />
                <IoChevronDown size={16} className={`ml-1 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-sm text-text-secondary hover:bg-gray-100"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Thông tin cá nhân
                  </Link>
                  <Link
                    to="/logout"
                    className="block px-4 py-2 text-sm text-text-secondary hover:bg-gray-100"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Đăng xuất
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
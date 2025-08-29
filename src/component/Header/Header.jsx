import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import LogoutBtn from './LogoutBtn';
import Container from '../Container';
import { Link } from 'react-router-dom';
import Logo from '../Logo';
import { Menu, X, Home, LogIn, UserPlus, FileText, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();

  const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true,
      icon: Home
    }, 
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
      icon: LogIn
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
      icon: UserPlus
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
      icon: FileText
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
      icon: Plus
    },
  ];

  const handleNavigation = (slug, name) => {
    try {
      navigate(slug);
      setIsMobileMenuOpen(false);
      if (slug !== '/') {
        toast.success(`Navigating to ${name}`);
      }
    } catch (error) {
      toast.error('Navigation failed. Please try again.');
    }
  };

  return (
    <header className='sticky top-0 z-50 p-2 glass backdrop-blur-md shadow-modern'>
      <Container>
        <nav className='flex items-center justify-between py-4'>
          {/* Logo */}
          <div className='flex items-center space-x-3'>
            <Link 
              to='/' 
              className='flex items-center space-x-2 group transition-all duration-300 hover:scale-105'
            >
              <div className='w-10 h-10 bg-gradient-modern rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow'>
                <Logo width='24' className='text-white' />
              </div>
              <span className='text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hidden sm:block'>
                BlogSpace
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className='hidden md:flex items-center space-x-1'>
            {navItems.map((item) =>
              item.active ? (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.slug, item.name)}
                  className='flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-700 hover:text-indigo-600 hover:bg-white/50 transition-all duration-200 btn-hover focus-ring group'
                >
                  <item.icon className='w-4 h-4 group-hover:scale-110 transition-transform' />
                  <span className='font-medium'>{item.name}</span>
                </button>
              ) : null
            )}
            {authStatus && (
              <div className='ml-4'>
                <LogoutBtn />
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className='md:hidden p-2 rounded-lg hover:bg-white/20 transition-colors focus-ring'
            aria-label='Toggle menu'
          >
            {isMobileMenuOpen ? (
              <X className='w-6 h-6 text-gray-700' />
            ) : (
              <Menu className='w-6 h-6 text-gray-700' />
            )}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'max-h-screen opacity-100 pb-4' 
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className='space-y-2 pt-4 border-t border-white/20'>
            {navItems.map((item) =>
              item.active ? (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.slug, item.name)}
                  className='flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-gray-700 hover:text-indigo-600 hover:bg-white/50 transition-all duration-200 group text-left'
                >
                  <item.icon className='w-5 h-5 group-hover:scale-110 transition-transform' />
                  <span className='font-medium'>{item.name}</span>
                </button>
              ) : null
            )}
            {authStatus && (
              <div className='pt-2 border-t border-white/20 mt-4'>
                <LogoutBtn />
              </div>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Header;
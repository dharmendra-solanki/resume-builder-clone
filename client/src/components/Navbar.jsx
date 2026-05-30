import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  HomeIcon,
  DocumentTextIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
  SparklesIcon,
  RocketLaunchIcon,
  FireIcon
} from '@heroicons/react/24/outline';
import { logout } from '../redux/slices/authSlice';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully', {
      style: {
        background: '#1a1a1a',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.1)',
      },
      icon: '👋',
    });
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const isActive = (path) => location.pathname === path;

  const navigation = [
    { name: 'Home', path: '/', icon: HomeIcon, gradient: 'from-blue-400 to-cyan-400', textColor: 'text-white' },
    { name: 'Dashboard', path: '/dashboard', icon: DocumentTextIcon, gradient: 'from-purple-400 to-pink-400', textColor: 'text-white' },
    { name: 'Pricing', path: '/pricing', icon: SparklesIcon, gradient: 'from-emerald-400 to-teal-400', textColor: 'text-white' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-gray-900/95 backdrop-blur-xl border-b border-gray-800 shadow-2xl' 
          : 'bg-gray-900'
      }`}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10" />
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 group relative"
            onMouseEnter={() => setHoveredItem('logo')}
            onMouseLeave={() => setHoveredItem(null)}
          >
            {/* Glow Effects */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Icon */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg blur-xl group-hover:blur-2xl transition-all opacity-75 group-hover:opacity-100"></div>
              <div className="relative bg-gradient-to-r from-blue-500 to-purple-500 p-2.5 rounded-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <RocketLaunchIcon className="h-6 w-6 text-white" />
              </div>
            </div>
            
            {/* Text */}
            <div className="flex flex-col">
              <span className="font-black text-xl text-white relative">
                AI Resume
                <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                  AI Resume
                </span>
              </span>
              <span className="text-xs text-gray-400 -mt-1 font-mono tracking-wider">
                &lt;BUILDER /&gt;
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className="group relative px-4 py-2"
                  onMouseEnter={() => setHoveredItem(item.name)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {/* Background Effects */}
                  <span className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${active ? 'opacity-30' : ''}`} />
                  <span className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 ${active ? 'opacity-50' : ''}`} />
                  
                  {/* Active Indicator */}
                  {active && (
                    <>
                      <span className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r ${item.gradient} rounded-full`} />
                      <span className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r ${item.gradient} rounded-full blur-sm animate-pulse`} />
                    </>
                  )}

                  {/* Content */}
                  <span className="relative flex items-center space-x-2">
                    <Icon className={`h-4 w-4 transition-all duration-300 ${
                      active 
                        ? 'text-white' 
                        : 'text-gray-400 group-hover:text-white'
                    } ${hoveredItem === item.name ? 'scale-110 rotate-12' : ''}`} />
                    <span className={`text-sm font-medium transition-all duration-300 ${
                      active 
                        ? 'text-white' 
                        : 'text-gray-300 group-hover:text-white'
                    }`}>
                      {item.name}
                    </span>
                  </span>
                </Link>
              );
            })}

            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="group relative px-4 py-2"
                >
                  <span className="absolute inset-0 bg-gray-700/50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="relative text-sm font-medium text-gray-300 group-hover:text-white">
                    Dashboard
                  </span>
                </Link>

                {/* User Menu */}
                <div className="relative group ml-2">
                  <button className="group relative flex items-center space-x-2 px-3 py-2 rounded-xl overflow-hidden">
                    {/* Hover Effects */}
                    <span className="absolute inset-0 bg-gray-700/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    {/* Avatar */}
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-md group-hover:blur-lg transition-all opacity-75"></div>
                      <div className="relative w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm transform group-hover:scale-110 transition-transform">
                        {getInitials(user?.name)}
                      </div>
                    </div>
                    
                    <span className="text-sm font-medium text-gray-300 group-hover:text-white">
                      {user?.name?.split(' ')[0] || 'User'}
                    </span>
                  </button>

                  {/* Dropdown */}
                  <div className="absolute right-0 mt-2 w-48 bg-gray-800/95 backdrop-blur-xl border border-gray-700 rounded-xl shadow-2xl py-2 hidden group-hover:block">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                    >
                      Profile
                    </Link>
                    <Link
                      to="/dashboard"
                      className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/settings"
                      className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                    >
                      Settings
                    </Link>
                    <div className="border-t border-gray-700 my-1"></div>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-gray-700 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3 ml-4">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-xl transition-all"
                >
                  Login
                </Link>
                
                <Link
                  to="/signup"
                  className="group relative px-5 py-2.5 rounded-xl text-sm font-medium overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600" />
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="relative flex items-center gap-2 text-white">
                    <FireIcon className="h-4 w-4 group-hover:rotate-12 transition-transform" />
                    Sign Up Free
                  </span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-all"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800 bg-gray-900/95 backdrop-blur-xl">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800 transition-all rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
            
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800 transition-all rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  to="/profile"
                  className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800 transition-all rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 text-red-400 hover:text-red-300 hover:bg-gray-800 transition-all rounded-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800 transition-all rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block px-4 py-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-medium hover:bg-gray-800 transition-all rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign Up Free
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
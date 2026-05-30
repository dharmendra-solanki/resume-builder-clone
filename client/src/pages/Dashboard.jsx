import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  Squares2X2Icon,
  DocumentTextIcon,
  HeartIcon,
  SparklesIcon,
  ChartBarIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  PlusCircleIcon,
  ClockIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  CheckBadgeIcon,
  RocketLaunchIcon,
  CpuChipIcon,
  BriefcaseIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('all');
  const [hoveredResume, setHoveredResume] = useState(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Mock data for resumes
  const resumes = [
    {
      id: 1,
      name: 'Software Engineer Resume',
      template: 'Modern Professional',
      lastEdited: '2 hours ago',
      atsScore: 98,
      views: 24,
      status: 'completed',
      gradient: 'from-blue-500 to-cyan-500',
      icon: '💼'
    },
    {
      id: 2,
      name: 'Product Manager CV',
      template: 'Executive Suite',
      lastEdited: 'Yesterday',
      atsScore: 95,
      views: 18,
      status: 'completed',
      gradient: 'from-purple-500 to-pink-500',
      icon: '📊'
    },
    {
      id: 3,
      name: 'UX Designer Resume',
      template: 'Creative Portfolio',
      lastEdited: '3 days ago',
      atsScore: 92,
      views: 12,
      status: 'draft',
      gradient: 'from-amber-500 to-orange-500',
      icon: '🎨'
    },
    {
      id: 4,
      name: 'Data Scientist CV',
      template: 'Tech Stack',
      lastEdited: '1 week ago',
      atsScore: 96,
      views: 8,
      status: 'completed',
      gradient: 'from-emerald-500 to-teal-500',
      icon: '📈'
    }
  ];

  // Important Pages for Sidebar
  const sidebarLinks = [
    { 
      name: 'Dashboard', 
      path: '/dashboard', 
      icon: Squares2X2Icon, 
      gradient: 'from-blue-400 to-cyan-400',
      active: location.pathname === '/dashboard'
    },
    { 
      name: 'Templates', 
      path: '/templates', 
      icon: DocumentTextIcon, 
      gradient: 'from-purple-400 to-pink-400',
      active: location.pathname === '/templates'
    },
    { 
      name: 'My Resumes', 
      path: '/my-resumes', 
      icon: HeartIcon, 
      gradient: 'from-amber-400 to-orange-400',
      active: location.pathname === '/my-resumes'
    },
    { 
      name: 'AI Enhancement', 
      path: '/ai-enhance', 
      icon: SparklesIcon, 
      gradient: 'from-emerald-400 to-teal-400',
      active: location.pathname === '/ai-enhance'
    },
    { 
      name: 'ATS Analysis', 
      path: '/ats-analysis', 
      icon: ChartBarIcon, 
      gradient: 'from-indigo-400 to-purple-400',
      active: location.pathname === '/ats-analysis'
    },
    { 
      name: 'Profile', 
      path: '/profile', 
      icon: UserCircleIcon, 
      gradient: 'from-pink-400 to-rose-400',
      active: location.pathname === '/profile'
    },
    { 
      name: 'Settings', 
      path: '/settings', 
      icon: Cog6ToothIcon, 
      gradient: 'from-gray-400 to-slate-400',
      active: location.pathname === '/settings'
    }
  ];

  const stats = [
    { label: 'Total Resumes', value: '12', icon: DocumentTextIcon, change: '+2' },
    { label: 'ATS Score Avg', value: '94%', icon: ChartBarIcon, change: '+5%' },
    { label: 'Profile Views', value: '62', icon: EyeIcon, change: '+18' },
    { label: 'Interviews', value: '8', icon: BriefcaseIcon, change: '+3' }
  ];

  const quickActions = [
    {
      title: 'New Resume',
      icon: PlusCircleIcon,
      gradient: 'from-blue-500 to-purple-500',
      link: '/builder'
    },
    {
      title: 'AI Enhance',
      icon: SparklesIcon,
      gradient: 'from-purple-500 to-pink-500',
      link: '/ai-enhance'
    },
    {
      title: 'ATS Check',
      icon: ChartBarIcon,
      gradient: 'from-amber-500 to-orange-500',
      link: '/ats-analysis'
    }
  ];

  const filteredResumes = activeTab === 'all' 
    ? resumes 
    : resumes.filter(r => r.status === activeTab);

  return (
    <div className="min-h-screen bg-gray-900 pt-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-pink-600/5" />
        <div className="absolute top-40 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000" />
      </div>

      <div className="relative flex">
        {/* Sidebar */}
        <div className={`fixed left-0 top-20 h-[calc(100vh-5rem)] bg-gray-800/50 backdrop-blur-sm border-r border-gray-700 transition-all duration-300 ${
          isSidebarCollapsed ? 'w-20' : 'w-64'
        }`}>
          {/* Toggle Button */}
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="absolute -right-3 top-6 w-6 h-6 bg-gray-700 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-600 transition-colors"
          >
            <ArrowRightIcon className={`w-3 h-3 text-white transform transition-transform ${
              isSidebarCollapsed ? '' : 'rotate-180'
            }`} />
          </button>

          {/* User Info */}
          <div className="p-4 border-b border-gray-700">
            <div className={`flex items-center gap-3 ${isSidebarCollapsed ? 'justify-center' : ''}`}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-md opacity-75" />
                <div className="relative w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                  <span className="text-sm font-bold text-white">
                    {user?.name?.charAt(0) || 'U'}
                  </span>
                </div>
              </div>
              {!isSidebarCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {user?.name || 'User'}
                  </p>
                  <p className="text-xs text-gray-400 truncate">
                    {user?.email || 'user@example.com'}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="p-3 space-y-1">
            {sidebarLinks.map((link, index) => {
              const Icon = link.icon;
              const isActive = link.active;
              return (
                <Link
                  key={index}
                  to={link.path}
                  className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                    isSidebarCollapsed ? 'justify-center' : ''
                  } ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30' 
                      : 'hover:bg-gray-700/50'
                  }`}
                >
                  {/* Active Indicator */}
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-r-full" />
                  )}
                  
                  {/* Icon */}
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${link.gradient} p-1.5 flex-shrink-0`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  
                  {/* Label */}
                  {!isSidebarCollapsed && (
                    <span className={`flex-1 text-sm font-medium ${
                      isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                    }`}>
                      {link.name}
                    </span>
                  )}

                  {/* Active Dot */}
                  {isActive && !isSidebarCollapsed && (
                    <span className="w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Quick Stats */}
          {!isSidebarCollapsed && (
            <div className="absolute bottom-4 left-3 right-3">
              <div className="bg-gray-700/30 rounded-xl p-3 border border-gray-700">
                <p className="text-xs text-gray-400 mb-2">Quick Stats</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-300">Resumes</span>
                    <span className="text-xs font-semibold text-white">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-300">ATS Avg</span>
                    <span className="text-xs font-semibold text-white">94%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-300">Views</span>
                    <span className="text-xs font-semibold text-white">62</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className={`flex-1 transition-all duration-300 ${
          isSidebarCollapsed ? 'ml-20' : 'ml-64'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Welcome Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <div className="inline-flex items-center bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full px-3 py-1 mb-3">
                    <RocketLaunchIcon className="w-4 h-4 mr-1 text-blue-400" />
                    <span className="text-xs font-medium text-gray-300">DASHBOARD</span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
                    Welcome back,{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                      {user?.name?.split(' ')[0] || 'User'}!
                    </span>
                  </h1>
                  <p className="text-gray-400">
                    Track your progress and create amazing resumes
                  </p>
                </div>
                
                {/* Create New Button */}
                <Link
                  to="/builder"
                  className="group relative px-6 py-3 rounded-xl text-sm font-medium overflow-hidden hidden md:block"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600" />
                  <span className="relative flex items-center gap-2 text-white">
                    <PlusCircleIcon className="w-5 h-5" />
                    Create New
                  </span>
                </Link>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 hover:border-transparent transition-all duration-300"
                  >
                    <div className="relative">
                      <div className="flex items-center justify-between mb-2">
                        <Icon className="w-5 h-5 text-blue-400" />
                        <span className="text-xs text-green-400">{stat.change}</span>
                      </div>
                      <div className="text-xl font-bold text-white">{stat.value}</div>
                      <p className="text-xs text-gray-400">{stat.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={index}
                    to={action.link}
                    className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 hover:border-transparent transition-all duration-300"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${action.gradient} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity`} />
                    <div className="relative flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${action.gradient} p-2 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-white">{action.title}</span>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* My Resumes Section */}
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Recent Resumes</h2>
                
                {/* Tabs */}
                <div className="flex items-center gap-2">
                  {['all', 'completed', 'draft'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                        activeTab === tab
                          ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                          : 'text-gray-400 hover:text-white hover:bg-gray-700'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Resumes Grid */}
              <div className="grid md:grid-cols-2 gap-4">
                {filteredResumes.slice(0, 2).map((resume) => (
                  <div
                    key={resume.id}
                    className="group relative"
                    onMouseEnter={() => setHoveredResume(resume.id)}
                    onMouseLeave={() => setHoveredResume(null)}
                  >
                    <div className={`absolute -inset-1 bg-gradient-to-r ${resume.gradient} rounded-xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                    
                    <div className="relative bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden hover:border-transparent transition-all duration-300">
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${resume.gradient} flex items-center justify-center text-xl`}>
                              {resume.icon}
                            </div>
                            <div>
                              <h3 className="text-sm font-semibold text-white">{resume.name}</h3>
                              <p className="text-xs text-gray-400">{resume.template}</p>
                            </div>
                          </div>
                          
                          <span className={`text-[10px] px-2 py-1 rounded-full ${
                            resume.status === 'completed' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {resume.status}
                          </span>
                        </div>

                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-1">
                            <ClockIcon className="w-3 h-3 text-gray-500" />
                            <span className="text-xs text-gray-400">{resume.lastEdited}</span>
                          </div>
                          <div className={`px-1.5 py-0.5 rounded bg-gradient-to-r ${resume.gradient} bg-opacity-20`}>
                            <span className="text-[10px] font-medium text-white">
                              ATS {resume.atsScore}%
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2">
                          <Link to={`/builder/${resume.id}`} className="p-1.5 rounded-lg bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-700 transition-all">
                            <EyeIcon className="w-4 h-4" />
                          </Link>
                          <Link to={`/builder/${resume.id}`} className="p-1.5 rounded-lg bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-700 transition-all">
                            <PencilIcon className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 text-right">
                <Link
                  to="/my-resumes"
                  className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-blue-400 transition-colors"
                >
                  View All Resumes
                  <ArrowRightIcon className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* AI Insights */}
            <div className="mt-8 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 border border-gray-700 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 p-3 flex-shrink-0">
                  <CpuChipIcon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">AI Insights</h3>
                  <p className="text-sm text-gray-400 mb-2">
                    Your resumes are performing well! Here are some recommendations:
                  </p>
                  <ul className="space-y-1">
                    <li className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckBadgeIcon className="w-4 h-4 text-green-400" />
                      Add quantifiable achievements to increase ATS score
                    </li>
                    <li className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckBadgeIcon className="w-4 h-4 text-green-400" />
                      Try "Executive Suite" template for senior positions
                    </li>
                  </ul>
                </div>
                <Link
                  to="/ai-enhance"
                  className="group relative px-4 py-2 rounded-lg text-sm font-medium overflow-hidden flex-shrink-0"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600" />
                  <span className="relative flex items-center gap-2 text-white">
                    <SparklesIcon className="w-4 h-4" />
                    Enhance
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
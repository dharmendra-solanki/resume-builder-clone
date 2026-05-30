import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  DocumentTextIcon,
  SparklesIcon,
  ChartBarIcon,
  ClockIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  ArrowRightIcon,
  PlusCircleIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  CheckBadgeIcon,
  RocketLaunchIcon,
  CpuChipIcon
} from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';

const MyResumes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedSort, setSelectedSort] = useState('newest');
  const [hoveredResume, setHoveredResume] = useState(null);

  // Mock data for all resumes
  const allResumes = [
    {
      id: 1,
      name: 'Software Engineer Resume',
      template: 'Modern Professional',
      lastEdited: '2 hours ago',
      atsScore: 98,
      views: 24,
      status: 'completed',
      gradient: 'from-blue-500 to-cyan-500',
      icon: '💼',
      createdAt: '2024-03-15',
      tags: ['tech', 'engineering']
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
      icon: '📊',
      createdAt: '2024-03-14',
      tags: ['management', 'product']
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
      icon: '🎨',
      createdAt: '2024-03-10',
      tags: ['design', 'creative']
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
      icon: '📈',
      createdAt: '2024-03-05',
      tags: ['data', 'science']
    },
    {
      id: 5,
      name: 'Frontend Developer Resume',
      template: 'Modern Professional',
      lastEdited: '2 weeks ago',
      atsScore: 94,
      views: 15,
      status: 'completed',
      gradient: 'from-indigo-500 to-purple-500',
      icon: '💻',
      createdAt: '2024-02-28',
      tags: ['tech', 'frontend']
    },
    {
      id: 6,
      name: 'Marketing Manager CV',
      template: 'Creative Portfolio',
      lastEdited: '3 weeks ago',
      atsScore: 89,
      views: 7,
      status: 'draft',
      gradient: 'from-pink-500 to-rose-500',
      icon: '📱',
      createdAt: '2024-02-20',
      tags: ['marketing', 'management']
    },
    {
      id: 7,
      name: 'DevOps Engineer Resume',
      template: 'Tech Stack',
      lastEdited: '1 month ago',
      atsScore: 97,
      views: 11,
      status: 'completed',
      gradient: 'from-cyan-500 to-blue-500',
      icon: '⚙️',
      createdAt: '2024-02-15',
      tags: ['tech', 'devops']
    },
    {
      id: 8,
      name: 'Product Designer CV',
      template: 'Minimal Clean',
      lastEdited: '1 month ago',
      atsScore: 91,
      views: 9,
      status: 'draft',
      gradient: 'from-teal-500 to-emerald-500',
      icon: '🎯',
      createdAt: '2024-02-10',
      tags: ['design', 'product']
    }
  ];

  const filters = [
    { id: 'all', name: 'All Resumes', count: 8 },
    { id: 'completed', name: 'Completed', count: 5 },
    { id: 'draft', name: 'Drafts', count: 3 }
  ];

  const sortOptions = [
    { id: 'newest', name: 'Newest First' },
    { id: 'oldest', name: 'Oldest First' },
    { id: 'ats-high', name: 'ATS Score (High)' },
    { id: 'ats-low', name: 'ATS Score (Low)' },
    { id: 'views', name: 'Most Viewed' }
  ];

  // Filter and search logic
  const filteredResumes = allResumes
    .filter(resume => {
      // Search filter
      const matchesSearch = resume.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           resume.template.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           resume.tags.some(tag => tag.includes(searchTerm.toLowerCase()));
      
      // Status filter
      const matchesFilter = selectedFilter === 'all' || resume.status === selectedFilter;
      
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch(selectedSort) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'ats-high':
          return b.atsScore - a.atsScore;
        case 'ats-low':
          return a.atsScore - b.atsScore;
        case 'views':
          return b.views - a.views;
        default:
          return 0;
      }
    });

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      // Delete logic here
      console.log('Delete resume:', id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 pt-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-pink-600/5" />
        <div className="absolute top-40 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="inline-flex items-center bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full px-3 py-1 mb-3">
              <DocumentTextIcon className="w-4 h-4 mr-1 text-blue-400" />
              <span className="text-xs font-medium text-gray-300">MY RESUMES</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
              Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Resume Collection
              </span>
            </h1>
            <p className="text-gray-400">
              Manage and track all your resumes in one place
            </p>
          </div>
          
          {/* Create New Button */}
          <Link
            to="/builder"
            className="group relative px-6 py-3 rounded-xl text-sm font-medium overflow-hidden hidden md:block"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600" />
            <span className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative flex items-center gap-2 text-white">
              <PlusCircleIcon className="w-5 h-5" />
              Create New
            </span>
          </Link>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search resumes by name, template, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-all"
              />
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto">
              {/* Filter Dropdown */}
              <div className="relative">
                <select
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="appearance-none pl-9 pr-8 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
                >
                  {filters.map(filter => (
                    <option key={filter.id} value={filter.id}>
                      {filter.name} ({filter.count})
                    </option>
                  ))}
                </select>
                <FunnelIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={selectedSort}
                  onChange={(e) => setSelectedSort(e.target.value)}
                  className="appearance-none pl-9 pr-8 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
                >
                  {sortOptions.map(option => (
                    <option key={option.id} value={option.id}>
                      {option.name}
                    </option>
                  ))}
                </select>
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Resumes Grid */}
        {filteredResumes.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredResumes.map((resume) => (
              <div
                key={resume.id}
                className="group relative"
                onMouseEnter={() => setHoveredResume(resume.id)}
                onMouseLeave={() => setHoveredResume(null)}
              >
                {/* Background Glow */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${resume.gradient} rounded-xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                
                {/* Resume Card */}
                <div className="relative bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden hover:border-transparent transition-all duration-300 h-full">
                  {/* Card Header with Gradient */}
                  <div className={`h-16 bg-gradient-to-r ${resume.gradient} p-3 relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-grid-white/10" />
                    <div className="relative flex items-center justify-between">
                      <span className="text-2xl">{resume.icon}</span>
                      <span className={`text-[10px] px-2 py-1 rounded-full ${
                        resume.status === 'completed' 
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                          : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                      }`}>
                        {resume.status}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
                      {resume.name}
                    </h3>
                    <p className="text-xs text-gray-400 mb-3">{resume.template}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {resume.tags.map((tag, index) => (
                        <span key={index} className="px-1.5 py-0.5 bg-gray-700 rounded text-[8px] text-gray-300">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <ClockIcon className="w-3 h-3 text-gray-500" />
                          <span className="text-[10px] text-gray-400">{resume.lastEdited}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <EyeIcon className="w-3 h-3 text-gray-500" />
                          <span className="text-[10px] text-gray-400">{resume.views}</span>
                        </div>
                      </div>
                      <div className={`px-1.5 py-0.5 rounded bg-gradient-to-r ${resume.gradient} bg-opacity-20`}>
                        <span className="text-[8px] font-medium text-white">
                          ATS {resume.atsScore}%
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-700">
                      <Link to={`/builder/${resume.id}`} className="p-1.5 rounded-lg bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-700 transition-all">
                        <EyeIcon className="w-3.5 h-3.5" />
                      </Link>
                      <Link to={`/builder/${resume.id}`} className="p-1.5 rounded-lg bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-700 transition-all">
                        <PencilIcon className="w-3.5 h-3.5" />
                      </Link>
                      <Link to={`/ai-enhance/${resume.id}`} className="p-1.5 rounded-lg bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-700 transition-all">
                        <SparklesIcon className="w-3.5 h-3.5" />
                      </Link>
                      <Link to={`/ats-analysis/${resume.id}`} className="p-1.5 rounded-lg bg-gray-700/50 text-gray-400 hover:text-white hover:bg-gray-700 transition-all">
                        <ChartBarIcon className="w-3.5 h-3.5" />
                      </Link>
                      <button 
                        onClick={() => handleDelete(resume.id)}
                        className="p-1.5 rounded-lg bg-gray-700/50 text-red-400 hover:text-red-300 hover:bg-red-500/20 transition-all"
                      >
                        <TrashIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Empty State
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-800 rounded-full mb-6">
              <DocumentTextIcon className="w-10 h-10 text-gray-600" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No resumes found</h3>
            <p className="text-gray-400 mb-6">Try adjusting your search or filter criteria</p>
            <Link
              to="/builder"
              className="group relative inline-flex px-6 py-3 rounded-xl text-sm font-medium overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600" />
              <span className="relative flex items-center gap-2 text-white">
                <PlusCircleIcon className="w-5 h-5" />
                Create Your First Resume
              </span>
            </Link>
          </div>
        )}

        {/* Summary Stats */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
            <p className="text-xs text-gray-400 mb-1">Total Resumes</p>
            <p className="text-2xl font-bold text-white">{allResumes.length}</p>
          </div>
          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
            <p className="text-xs text-gray-400 mb-1">Completed</p>
            <p className="text-2xl font-bold text-green-400">{allResumes.filter(r => r.status === 'completed').length}</p>
          </div>
          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
            <p className="text-xs text-gray-400 mb-1">Drafts</p>
            <p className="text-2xl font-bold text-yellow-400">{allResumes.filter(r => r.status === 'draft').length}</p>
          </div>
          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
            <p className="text-xs text-gray-400 mb-1">Avg ATS Score</p>
            <p className="text-2xl font-bold text-blue-400">
              {Math.round(allResumes.reduce((acc, r) => acc + r.atsScore, 0) / allResumes.length)}%
            </p>
          </div>
        </div>

        {/* AI Suggestion */}
        <div className="mt-8 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 border border-gray-700 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 p-1.5 flex-shrink-0">
              <CpuChipIcon className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm text-gray-300 flex-1">
              <span className="text-white font-medium">AI Tip:</span> Your resumes with ATS score above 95% have 3x more interview calls. Try enhancing your drafts!
            </p>
            <Link
              to="/ai-enhance"
              className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 flex-shrink-0"
            >
              Enhance Now
              <ArrowRightIcon className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyResumes;
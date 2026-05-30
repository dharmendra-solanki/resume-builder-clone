import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  CheckBadgeIcon,
  ArrowRightIcon,
  SparklesIcon,
  DocumentTextIcon,
  FireIcon
} from '@heroicons/react/24/outline';

const Templates = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredTemplate, setHoveredTemplate] = useState(null);

  const categories = [
    { id: 'all', name: 'All Templates', count: 50, gradient: 'from-blue-400 to-purple-400' },
    { id: 'professional', name: 'Professional', count: 15, gradient: 'from-blue-400 to-cyan-400' },
    { id: 'creative', name: 'Creative', count: 12, gradient: 'from-purple-400 to-pink-400' },
    { id: 'modern', name: 'Modern', count: 10, gradient: 'from-emerald-400 to-teal-400' },
    { id: 'minimal', name: 'Minimal', count: 8, gradient: 'from-gray-400 to-slate-400' },
    { id: 'executive', name: 'Executive', count: 5, gradient: 'from-amber-400 to-orange-400' },
  ];

  const templates = [
    {
      id: 1,
      name: 'Modern Professional',
      category: 'professional',
      description: 'Clean and modern design perfect for corporate roles',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-600 to-cyan-600',
      popularity: 'Most Popular',
      atsScore: 98,
      uses: '15.2K',
      icon: '💼'
    },
    {
      id: 2,
      name: 'Creative Portfolio',
      category: 'creative',
      description: 'Stand out with this creative and unique layout',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-600 to-pink-600',
      popularity: 'Trending',
      atsScore: 95,
      uses: '12.8K',
      icon: '🎨'
    },
    {
      id: 3,
      name: 'Executive Suite',
      category: 'executive',
      description: 'Sophisticated design for senior positions',
      gradient: 'from-amber-500 to-orange-500',
      bgGradient: 'from-amber-600 to-orange-600',
      popularity: 'Top Rated',
      atsScore: 99,
      uses: '10.1K',
      icon: '👔'
    },
    {
      id: 4,
      name: 'Minimal Clean',
      category: 'minimal',
      description: 'Simple and elegant design that focuses on content',
      gradient: 'from-gray-500 to-slate-500',
      bgGradient: 'from-gray-600 to-slate-600',
      popularity: 'New',
      atsScore: 96,
      uses: '8.5K',
      icon: '✨'
    },
    {
      id: 5,
      name: 'Tech Stack',
      category: 'modern',
      description: 'Perfect for tech roles with skills focus',
      gradient: 'from-indigo-500 to-purple-500',
      bgGradient: 'from-indigo-600 to-purple-600',
      popularity: 'Developer Favorite',
      atsScore: 97,
      uses: '14.3K',
      icon: '💻'
    },
    {
      id: 6,
      name: 'Academic CV',
      category: 'professional',
      description: 'Ideal for academic and research positions',
      gradient: 'from-emerald-500 to-teal-500',
      bgGradient: 'from-emerald-600 to-teal-600',
      popularity: 'For Academia',
      atsScore: 94,
      uses: '6.7K',
      icon: '📚'
    },
    {
      id: 7,
      name: 'Startup Ready',
      category: 'creative',
      description: 'Modern design for startup culture',
      gradient: 'from-pink-500 to-rose-500',
      bgGradient: 'from-pink-600 to-rose-600',
      popularity: 'Hot',
      atsScore: 93,
      uses: '9.2K',
      icon: '🚀'
    },
    {
      id: 8,
      name: 'Legal Professional',
      category: 'professional',
      description: 'Traditional design for legal professionals',
      gradient: 'from-blue-500 to-indigo-500',
      bgGradient: 'from-blue-600 to-indigo-600',
      popularity: 'Trusted',
      atsScore: 98,
      uses: '7.8K',
      icon: '⚖️'
    },
    {
      id: 9,
      name: 'Creative Director',
      category: 'creative',
      description: 'Bold design for creative leadership roles',
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-600 to-red-600',
      popularity: 'Featured',
      atsScore: 92,
      uses: '5.4K',
      icon: '🎯'
    }
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-pink-600/5" />
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/20 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full px-4 py-2 mb-6">
            <SparklesIcon className="w-5 h-5 mr-2 text-blue-400" />
            <span className="text-sm font-medium text-gray-300">TEMPLATES</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
            Choose Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Weapon
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Select from our collection of ATS-optimized templates designed to make you stand out
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
            </div>
            
            {/* Categories */}
            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              <FunnelIcon className="w-5 h-5 text-gray-500 mr-2 flex-shrink-0" />
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`group relative px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all overflow-hidden ${
                    selectedCategory === category.id
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {/* Background Effects */}
                  <span className={`absolute inset-0 bg-gradient-to-r ${category.gradient} opacity-0 group-hover:opacity-20 transition-opacity ${
                    selectedCategory === category.id ? 'opacity-100' : ''
                  }`} />
                  <span className={`absolute inset-0 bg-gradient-to-r ${category.gradient} blur-xl opacity-0 group-hover:opacity-30 transition-opacity ${
                    selectedCategory === category.id ? 'opacity-50' : ''
                  }`} />
                  
                  {/* Content */}
                  <span className="relative">
                    {category.name} ({category.count})
                  </span>
                  
                  {/* Active Indicator */}
                  {selectedCategory === category.id && (
                    <>
                      <span className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r ${category.gradient} rounded-full`} />
                      <span className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r ${category.gradient} rounded-full blur-sm animate-pulse`} />
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Templates Grid - Fixed equal heights */}
        {filteredTemplates.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="group relative h-full"
                onMouseEnter={() => setHoveredTemplate(template.id)}
                onMouseLeave={() => setHoveredTemplate(null)}
              >
                {/* Background Glow */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${template.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />
                
                {/* Card - Fixed height with flex column */}
                <div className="relative bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden hover:border-transparent transition-all duration-300 h-full flex flex-col">
                  {/* Header with Gradient - Fixed height */}
                  <div className={`h-32 bg-gradient-to-br ${template.bgGradient} p-6 relative overflow-hidden flex-shrink-0`}>
                    {/* Pattern Overlay */}
                    <div className="absolute inset-0 bg-grid-white/10" />
                    
                    {/* Icon */}
                    <div className="relative text-4xl mb-2">{template.icon}</div>
                    
                    {/* Popularity Badge */}
                    {template.popularity && (
                      <div className="absolute top-4 right-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/20 backdrop-blur-sm text-white border border-white/20">
                          <FireIcon className="w-3 h-3 mr-1" />
                          {template.popularity}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content - Flexible to fill remaining space */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
                        {template.name}
                      </h3>
                      <div className="flex items-center space-x-1 flex-shrink-0">
                        <CheckBadgeIcon className="w-5 h-5 text-green-400" />
                      </div>
                    </div>
                    
                    <p className="text-gray-400 mb-4 text-sm flex-1">
                      {template.description}
                    </p>
                    
                    {/* Stats */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div className={`px-2 py-1 rounded-lg bg-gradient-to-r ${template.gradient} bg-opacity-20`}>
                          <span className="text-xs font-medium text-white">
                            ATS: {template.atsScore}%
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {template.uses} uses
                        </span>
                      </div>
                    </div>

                    {/* Action Button - Always at bottom */}
                    <Link
                      to={`/builder?template=${template.id}`}
                      className="group/btn relative block w-full py-3 rounded-xl text-sm font-medium overflow-hidden text-center mt-auto"
                    >
                      <span className={`absolute inset-0 bg-gradient-to-r ${template.gradient}`} />
                      <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[200%] transition-transform duration-1000" />
                      <span className="relative flex items-center justify-center gap-2 text-white">
                        Use This Template
                        <ArrowRightIcon className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-800 rounded-full mb-6">
              <DocumentTextIcon className="w-10 h-10 text-gray-600" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No templates found</h3>
            <p className="text-gray-400">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-white mb-2">50+</div>
            <p className="text-gray-400">Templates</p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-white mb-2">100%</div>
            <p className="text-gray-400">ATS Friendly</p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-white mb-2">15min</div>
            <p className="text-gray-400">Average Creation</p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-white mb-2">4.9/5</div>
            <p className="text-gray-400">User Rating</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Templates;
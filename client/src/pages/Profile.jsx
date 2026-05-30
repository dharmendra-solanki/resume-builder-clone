import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  UserCircleIcon,
  EyeIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  PencilIcon,
  CheckBadgeIcon,
  CameraIcon,
  ArrowRightIcon,
  SparklesIcon,
  DocumentTextIcon,
  ChartBarIcon,
  ClockIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [profileData, setProfileData] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    title: 'Senior Software Engineer',
    company: 'Tech Corp',
    education: 'M.S. Computer Science',
    bio: 'Passionate developer with 8+ years of experience in building scalable applications. Love mentoring and contributing to open source.',
    skills: ['React', 'Node.js', 'Python', 'TypeScript', 'AWS', 'MongoDB'],
    languages: ['English (Native)', 'Spanish (Intermediate)'],
    social: {
      github: 'github.com/johndoe',
      linkedin: 'linkedin.com/in/johndoe',
      twitter: 'twitter.com/johndoe'
    }
  });

  const stats = [
    { label: 'Resumes Created', value: '12', icon: DocumentTextIcon, change: '+2 this month' },
    { label: 'ATS Score Avg', value: '94%', icon: ChartBarIcon, change: '+5% vs last month' },
    { label: 'Profile Views', value: '62', icon: EyeIcon, change: '+18 this week' },
    { label: 'Member Since', value: '2024', icon: ClockIcon, change: '1 year' }
  ];

  const recentActivity = [
    {
      id: 1,
      action: 'Updated resume',
      target: 'Software Engineer Resume',
      time: '2 hours ago',
      icon: DocumentTextIcon,
      gradient: 'from-blue-400 to-cyan-400'
    },
    {
      id: 2,
      action: 'AI Enhancement',
      target: 'ATS score improved by 15%',
      time: 'Yesterday',
      icon: SparklesIcon,
      gradient: 'from-purple-400 to-pink-400'
    },
    {
      id: 3,
      action: 'New template used',
      target: 'Modern Professional',
      time: '3 days ago',
      icon: StarIcon,
      gradient: 'from-amber-400 to-orange-400'
    },
    {
      id: 4,
      action: 'Cover letter generated',
      target: 'For Google application',
      time: '1 week ago',
      icon: DocumentTextIcon,
      gradient: 'from-emerald-400 to-teal-400'
    }
  ];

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
        <div className="mb-6">
          <div className="inline-flex items-center bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full px-3 py-1 mb-3">
            <UserCircleIcon className="w-4 h-4 mr-1 text-blue-400" />
            <span className="text-xs font-medium text-gray-300">PROFILE</span>
          </div>
          <h1 className="text-3xl font-black text-white">
            Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Profile
            </span>
          </h1>
        </div>

        {/* Profile Header Card */}
        <div className="group relative mb-6">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
          
          <div className="relative bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-2xl p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Avatar */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-75" />
                <div className="relative w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">
                    {profileData.name.charAt(0)}
                  </span>
                </div>
                <button className="absolute -bottom-2 -right-2 p-2 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors border-2 border-gray-800">
                  <CameraIcon className="w-4 h-4 text-white" />
                </button>
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-2xl font-bold text-white">{profileData.name}</h2>
                  <CheckBadgeIcon className="w-5 h-5 text-blue-400" />
                </div>
                <p className="text-gray-400 mb-2">{profileData.title} at {profileData.company}</p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="flex items-center gap-1 text-gray-500">
                    <EnvelopeIcon className="w-4 h-4" />
                    {profileData.email}
                  </span>
                  <span className="flex items-center gap-1 text-gray-500">
                    <MapPinIcon className="w-4 h-4" />
                    {profileData.location}
                  </span>
                </div>
              </div>

              {/* Edit Button */}
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="group/btn relative px-4 py-2 rounded-xl text-sm font-medium overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600" />
                <span className="relative flex items-center gap-2 text-white">
                  <PencilIcon className="w-4 h-4" />
                  Edit Profile
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 hover:border-transparent transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-10 rounded-xl transition-opacity" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 p-1.5">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs text-gray-500">{stat.change}</span>
                  </div>
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                  <p className="text-xs text-gray-400">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Left Column - Profile Details */}
          <div className="md:col-span-2 space-y-6">
            {/* Tabs */}
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-1 flex">
              {['overview', 'skills', 'activity'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Bio */}
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-2">Bio</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{profileData.bio}</p>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-semibold text-white mb-2">Contact</h3>
                      <div className="space-y-2">
                        <p className="flex items-center gap-2 text-sm text-gray-400">
                          <EnvelopeIcon className="w-4 h-4 text-gray-500" />
                          {profileData.email}
                        </p>
                        <p className="flex items-center gap-2 text-sm text-gray-400">
                          <PhoneIcon className="w-4 h-4 text-gray-500" />
                          {profileData.phone}
                        </p>
                        <p className="flex items-center gap-2 text-sm text-gray-400">
                          <MapPinIcon className="w-4 h-4 text-gray-500" />
                          {profileData.location}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-white mb-2">Work</h3>
                      <div className="space-y-2">
                        <p className="flex items-center gap-2 text-sm text-gray-400">
                          <BriefcaseIcon className="w-4 h-4 text-gray-500" />
                          {profileData.title}
                        </p>
                        <p className="flex items-center gap-2 text-sm text-gray-400">
                          <AcademicCapIcon className="w-4 h-4 text-gray-500" />
                          {profileData.education}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Languages */}
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-2">Languages</h3>
                    <div className="flex flex-wrap gap-2">
                      {profileData.languages.map((lang, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-700 rounded-full text-xs text-gray-300"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-white mb-3">Technical Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {profileData.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-lg text-sm text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-sm font-semibold text-white mt-6 mb-3">Social Profiles</h3>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-400">GitHub: {profileData.social.github}</p>
                    <p className="text-sm text-gray-400">LinkedIn: {profileData.social.linkedin}</p>
                    <p className="text-sm text-gray-400">Twitter: {profileData.social.twitter}</p>
                  </div>
                </div>
              )}

              {activeTab === 'activity' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-white mb-3">Recent Activity</h3>
                  {recentActivity.map((activity) => {
                    const Icon = activity.icon;
                    return (
                      <div
                        key={activity.id}
                        className="flex items-start gap-3 p-3 bg-gray-700/30 rounded-lg"
                      >
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${activity.gradient} p-1.5 flex-shrink-0`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-white">{activity.action}</p>
                          <p className="text-xs text-gray-400">{activity.target}</p>
                          <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Account Info */}
          <div className="space-y-6">
            {/* Account Status */}
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Account Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Plan</span>
                  <span className="text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    Pro Plan
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Email Verified</span>
                  <CheckBadgeIcon className="w-5 h-5 text-green-400" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">2FA Enabled</span>
                  <ShieldCheckIcon className="w-5 h-5 text-green-400" />
                </div>
                <div className="pt-4 border-t border-gray-700">
                  <button className="group/btn relative w-full py-2 rounded-lg text-sm font-medium overflow-hidden">
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600" />
                    <span className="relative flex items-center justify-center gap-2 text-white">
                      Upgrade Plan
                      <ArrowRightIcon className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Resume Stats */}
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Resume Performance</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-400">ATS Score</span>
                    <span className="text-xs text-white">94%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500" style={{ width: '94%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-400">Profile Views</span>
                    <span className="text-xs text-white">62</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500" style={{ width: '62%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-400">Interview Rate</span>
                    <span className="text-xs text-white">28%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500" style={{ width: '28%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
              <h3 className="text-sm font-semibold text-white mb-3">Quick Links</h3>
              <div className="space-y-2">
                <Link
                  to="/my-resumes"
                  className="flex items-center justify-between p-2 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <span className="text-sm text-gray-300">My Resumes</span>
                  <ArrowRightIcon className="w-4 h-4 text-gray-500" />
                </Link>
                <Link
                  to="/ai-enhance"
                  className="flex items-center justify-between p-2 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <span className="text-sm text-gray-300">AI Enhancement</span>
                  <ArrowRightIcon className="w-4 h-4 text-gray-500" />
                </Link>
                <Link
                  to="/ats-analysis"
                  className="flex items-center justify-between p-2 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <span className="text-sm text-gray-300">ATS Analysis</span>
                  <ArrowRightIcon className="w-4 h-4 text-gray-500" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
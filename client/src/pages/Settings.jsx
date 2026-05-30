import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { 
  Cog6ToothIcon,
  UserCircleIcon,
  BellIcon,
  LockClosedIcon,
  PaintBrushIcon,
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  EnvelopeIcon,
  KeyIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  CheckBadgeIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { Switch } from '@headlessui/react';

const Settings = () => {
  const { user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);

  // Profile Settings
  const [profile, setProfile] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Passionate developer with 8+ years of experience in building scalable applications.',
    language: 'English',
    timezone: 'PST (UTC-8)'
  });

  // Notification Settings
  const [notifications, setNotifications] = useState({
    emailUpdates: true,
    resumeViews: true,
    atsAlerts: true,
    aiSuggestions: false,
    marketingEmails: false,
    securityAlerts: true
  });

  // Security Settings
  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    loginAlerts: true,
    deviceManagement: true,
    sessionTimeout: '30 minutes'
  });

  // Appearance Settings
  const [appearance, setAppearance] = useState({
    theme: 'dark',
    accentColor: 'blue',
    fontSize: 'medium',
    compactMode: false
  });

  const tabs = [
    { id: 'profile', name: 'Profile', icon: UserCircleIcon, gradient: 'from-blue-400 to-cyan-400' },
    { id: 'notifications', name: 'Notifications', icon: BellIcon, gradient: 'from-purple-400 to-pink-400' },
    { id: 'security', name: 'Security', icon: LockClosedIcon, gradient: 'from-amber-400 to-orange-400' },
    { id: 'appearance', name: 'Appearance', icon: PaintBrushIcon, gradient: 'from-emerald-400 to-teal-400' },
    { id: 'privacy', name: 'Privacy', icon: ShieldCheckIcon, gradient: 'from-indigo-400 to-purple-400' },
  ];

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    // Show success message (you can add toast here)
  };

  const toggleNotification = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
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
        <div className="mb-6">
          <div className="inline-flex items-center bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full px-3 py-1 mb-3">
            <Cog6ToothIcon className="w-4 h-4 mr-1 text-blue-400" />
            <span className="text-xs font-medium text-gray-300">SETTINGS</span>
          </div>
          <h1 className="text-3xl font-black text-white">
            Account{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Settings
            </span>
          </h1>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar Tabs */}
          <div className="md:w-64 space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group relative w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all overflow-hidden ${
                    isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {/* Background Effects */}
                  <span className={`absolute inset-0 bg-gradient-to-r ${tab.gradient} opacity-0 group-hover:opacity-10 transition-opacity ${
                    isActive ? 'opacity-20' : ''
                  }`} />
                  <span className={`absolute inset-0 bg-gradient-to-r ${tab.gradient} blur-xl opacity-0 group-hover:opacity-20 transition-opacity ${
                    isActive ? 'opacity-30' : ''
                  }`} />
                  
                  {/* Icon */}
                  <Icon className={`w-5 h-5 transition-all duration-300 ${
                    isActive ? `text-transparent bg-clip-text bg-gradient-to-r ${tab.gradient}` : ''
                  }`} />
                  
                  {/* Label */}
                  <span className="flex-1 text-left">{tab.name}</span>
                  
                  {/* Active Indicator */}
                  {isActive && (
                    <span className={`absolute right-2 w-1.5 h-1.5 bg-gradient-to-r ${tab.gradient} rounded-full animate-pulse`} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Settings Content */}
          <div className="flex-1">
            <div className="group relative">
              {/* Background Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
              
              <div className="relative bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-2xl p-6">
                {/* Profile Settings */}
                {activeTab === 'profile' && (
                  <div className="space-y-6">
                    <h2 className="text-lg font-semibold text-white">Profile Information</h2>
                    
                    {/* Avatar */}
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-75" />
                        <div className="relative w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                          <span className="text-xl font-bold text-white">
                            {profile.name.charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div>
                        <button className="px-4 py-2 bg-gray-700 rounded-lg text-sm text-white hover:bg-gray-600 transition-colors">
                          Change Avatar
                        </button>
                        <p className="text-xs text-gray-500 mt-1">JPG, PNG or GIF. Max 2MB.</p>
                      </div>
                    </div>

                    {/* Form Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={profile.name}
                          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={profile.email}
                          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={profile.phone}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Location
                        </label>
                        <input
                          type="text"
                          value={profile.location}
                          onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Bio */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Bio
                      </label>
                      <textarea
                        rows="4"
                        value={profile.bio}
                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                        className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    {/* Language & Timezone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Language
                        </label>
                        <select
                          value={profile.language}
                          onChange={(e) => setProfile({ ...profile, language: e.target.value })}
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                        >
                          <option>English</option>
                          <option>Spanish</option>
                          <option>French</option>
                          <option>German</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Timezone
                        </label>
                        <select
                          value={profile.timezone}
                          onChange={(e) => setProfile({ ...profile, timezone: e.target.value })}
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                        >
                          <option>PST (UTC-8)</option>
                          <option>EST (UTC-5)</option>
                          <option>GMT (UTC+0)</option>
                          <option>CET (UTC+1)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Notification Settings */}
                {activeTab === 'notifications' && (
                  <div className="space-y-6">
                    <h2 className="text-lg font-semibold text-white">Notification Preferences</h2>
                    
                    <div className="space-y-4">
                      {Object.entries(notifications).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                          <div>
                            <p className="text-sm font-medium text-white capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </p>
                            <p className="text-xs text-gray-400">
                              Receive {key.toLowerCase()} notifications
                            </p>
                          </div>
                          <Switch
                            checked={value}
                            onChange={() => toggleNotification(key)}
                            className={`${
                              value ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gray-600'
                            } relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none`}
                          >
                            <span
                              className={`${
                                value ? 'translate-x-6' : 'translate-x-1'
                              } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                            />
                          </Switch>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Security Settings */}
                {activeTab === 'security' && (
                  <div className="space-y-6">
                    <h2 className="text-lg font-semibold text-white">Security Settings</h2>
                    
                    {/* Password Change */}
                    <div className="p-4 bg-gray-700/30 rounded-lg">
                      <h3 className="text-sm font-medium text-white mb-3">Change Password</h3>
                      <div className="space-y-3">
                        <input
                          type="password"
                          placeholder="Current Password"
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                        />
                        <input
                          type="password"
                          placeholder="New Password"
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                        />
                        <input
                          type="password"
                          placeholder="Confirm New Password"
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                        />
                        <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-sm text-white hover:shadow-lg transition-all">
                          Update Password
                        </button>
                      </div>
                    </div>

                    {/* Two Factor Auth */}
                    <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-white">Two-Factor Authentication</p>
                        <p className="text-xs text-gray-400">Add an extra layer of security to your account</p>
                      </div>
                      <Switch
                        checked={security.twoFactorAuth}
                        onChange={() => setSecurity({ ...security, twoFactorAuth: !security.twoFactorAuth })}
                        className={`${
                          security.twoFactorAuth ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gray-600'
                        } relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none`}
                      >
                        <span
                          className={`${
                            security.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'
                          } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                        />
                      </Switch>
                    </div>

                    {/* Login Alerts */}
                    <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-white">Login Alerts</p>
                        <p className="text-xs text-gray-400">Get notified of new login attempts</p>
                      </div>
                      <Switch
                        checked={security.loginAlerts}
                        onChange={() => setSecurity({ ...security, loginAlerts: !security.loginAlerts })}
                        className={`${
                          security.loginAlerts ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gray-600'
                        } relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none`}
                      >
                        <span
                          className={`${
                            security.loginAlerts ? 'translate-x-6' : 'translate-x-1'
                          } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                        />
                      </Switch>
                    </div>

                    {/* Session Timeout */}
                    <div className="p-4 bg-gray-700/30 rounded-lg">
                      <p className="text-sm font-medium text-white mb-2">Session Timeout</p>
                      <select
                        value={security.sessionTimeout}
                        onChange={(e) => setSecurity({ ...security, sessionTimeout: e.target.value })}
                        className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option>15 minutes</option>
                        <option>30 minutes</option>
                        <option>1 hour</option>
                        <option>2 hours</option>
                      </select>
                    </div>

                    {/* Active Sessions */}
                    <div className="p-4 bg-gray-700/30 rounded-lg">
                      <p className="text-sm font-medium text-white mb-2">Active Sessions</p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <DevicePhoneMobileIcon className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-300">iPhone 14 - San Francisco</span>
                          </div>
                          <span className="text-xs text-green-400">Current</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <GlobeAltIcon className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-300">Chrome on Windows - New York</span>
                          </div>
                          <button className="text-xs text-red-400 hover:text-red-300">Revoke</button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Appearance Settings */}
                {activeTab === 'appearance' && (
                  <div className="space-y-6">
                    <h2 className="text-lg font-semibold text-white">Appearance</h2>
                    
                    {/* Theme */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Theme
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['dark', 'light', 'system'].map((theme) => (
                          <button
                            key={theme}
                            onClick={() => setAppearance({ ...appearance, theme })}
                            className={`px-4 py-2 rounded-lg text-sm capitalize transition-all ${
                              appearance.theme === theme
                                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                            }`}
                          >
                            {theme}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Accent Color */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Accent Color
                      </label>
                      <div className="flex gap-2">
                        {['blue', 'purple', 'green', 'amber', 'pink'].map((color) => (
                          <button
                            key={color}
                            onClick={() => setAppearance({ ...appearance, accentColor: color })}
                            className={`w-8 h-8 rounded-full bg-gradient-to-r ${
                              color === 'blue' ? 'from-blue-400 to-blue-600' :
                              color === 'purple' ? 'from-purple-400 to-purple-600' :
                              color === 'green' ? 'from-green-400 to-green-600' :
                              color === 'amber' ? 'from-amber-400 to-amber-600' :
                              'from-pink-400 to-pink-600'
                            } ${
                              appearance.accentColor === color ? 'ring-2 ring-white scale-110' : ''
                            } transition-all`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Font Size */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Font Size
                      </label>
                      <select
                        value={appearance.fontSize}
                        onChange={(e) => setAppearance({ ...appearance, fontSize: e.target.value })}
                        className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option>small</option>
                        <option>medium</option>
                        <option>large</option>
                      </select>
                    </div>

                    {/* Compact Mode */}
                    <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-white">Compact Mode</p>
                        <p className="text-xs text-gray-400">Reduce spacing between elements</p>
                      </div>
                      <Switch
                        checked={appearance.compactMode}
                        onChange={() => setAppearance({ ...appearance, compactMode: !appearance.compactMode })}
                        className={`${
                          appearance.compactMode ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gray-600'
                        } relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none`}
                      >
                        <span
                          className={`${
                            appearance.compactMode ? 'translate-x-6' : 'translate-x-1'
                          } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                        />
                      </Switch>
                    </div>
                  </div>
                )}

                {/* Privacy Settings */}
                {activeTab === 'privacy' && (
                  <div className="space-y-6">
                    <h2 className="text-lg font-semibold text-white">Privacy Settings</h2>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-700/30 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-sm font-medium text-white">Profile Visibility</p>
                          <select className="px-3 py-1 bg-gray-700 border border-gray-600 rounded-lg text-sm text-white">
                            <option>Public</option>
                            <option>Private</option>
                            <option>Connections Only</option>
                          </select>
                        </div>
                        <p className="text-xs text-gray-400">Control who can see your profile information</p>
                      </div>

                      <div className="p-4 bg-gray-700/30 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-sm font-medium text-white">Resume Visibility</p>
                          <select className="px-3 py-1 bg-gray-700 border border-gray-600 rounded-lg text-sm text-white">
                            <option>Private</option>
                            <option>Public</option>
                            <option>Recruiters Only</option>
                          </select>
                        </div>
                        <p className="text-xs text-gray-400">Control who can view your resumes</p>
                      </div>

                      <div className="p-4 bg-gray-700/30 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-white">Data Collection</p>
                            <p className="text-xs text-gray-400">Allow us to collect usage data</p>
                          </div>
                          <Switch
                            checked={true}
                            onChange={() => {}}
                            className="bg-gradient-to-r from-blue-500 to-purple-500 relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none"
                          >
                            <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                          </Switch>
                        </div>
                      </div>

                      <div className="p-4 bg-gray-700/30 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-white">Cookie Preferences</p>
                            <p className="text-xs text-gray-400">Manage your cookie settings</p>
                          </div>
                          <button className="text-sm text-blue-400 hover:text-blue-300">
                            Configure
                          </button>
                        </div>
                      </div>

                      {/* Danger Zone */}
                      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <ExclamationTriangleIcon className="w-5 h-5 text-red-400" />
                          <p className="text-sm font-medium text-red-400">Danger Zone</p>
                        </div>
                        <p className="text-xs text-gray-400 mb-3">
                          Permanently delete your account and all associated data. This action cannot be undone.
                        </p>
                        <button className="px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-lg text-sm text-red-400 hover:bg-red-500/30 transition-colors">
                          Delete Account
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Save Button */}
                <div className="mt-6 pt-6 border-t border-gray-700">
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="group/btn relative px-6 py-2 rounded-xl text-sm font-medium overflow-hidden disabled:opacity-50"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600" />
                    <span className="relative flex items-center justify-center gap-2 text-white">
                      {isSaving ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          Save Changes
                          <ArrowRightIcon className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  DocumentTextIcon,
  UserCircleIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  Cog6ToothIcon,
  SparklesIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  PlusCircleIcon,
  TrashIcon,
  PencilIcon,
  EyeIcon,
  CloudArrowUpIcon,
  CheckBadgeIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';

const ResumeBuilder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('personal');
  const [isSaving, setIsSaving] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Resume Data State
  const [resumeData, setResumeData] = useState({
    personal: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      linkedin: 'linkedin.com/in/johndoe',
      portfolio: 'johndoe.com',
      summary: 'Experienced software engineer with 8+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Passionate about building scalable applications and mentoring junior developers.'
    },
    experience: [
      {
        id: 1,
        title: 'Senior Software Engineer',
        company: 'Tech Corp',
        location: 'San Francisco, CA',
        startDate: '2020-01',
        endDate: 'Present',
        current: true,
        description: 'Lead development of microservices architecture serving 1M+ users. Mentored 5 junior developers. Implemented CI/CD pipelines reducing deployment time by 40%.'
      },
      {
        id: 2,
        title: 'Software Engineer',
        company: 'Startup Inc',
        location: 'San Jose, CA',
        startDate: '2017-06',
        endDate: '2019-12',
        current: false,
        description: 'Developed full-stack features using React and Node.js. Optimized database queries improving response time by 60%. Collaborated with product team on feature planning.'
      }
    ],
    education: [
      {
        id: 1,
        degree: 'M.S. Computer Science',
        institution: 'Stanford University',
        location: 'Stanford, CA',
        startDate: '2015-09',
        endDate: '2017-05',
        gpa: '3.8',
        description: 'Focus on Machine Learning and Distributed Systems'
      },
      {
        id: 2,
        degree: 'B.S. Computer Science',
        institution: 'UC Berkeley',
        location: 'Berkeley, CA',
        startDate: '2011-09',
        endDate: '2015-05',
        gpa: '3.6',
        description: 'Dean\'s List 2013-2015'
      }
    ],
    skills: [
      { id: 1, name: 'React', level: 5, category: 'Frontend' },
      { id: 2, name: 'Node.js', level: 5, category: 'Backend' },
      { id: 3, name: 'Python', level: 4, category: 'Backend' },
      { id: 4, name: 'TypeScript', level: 4, category: 'Frontend' },
      { id: 5, name: 'AWS', level: 3, category: 'DevOps' },
      { id: 6, name: 'MongoDB', level: 4, category: 'Database' }
    ],
    projects: [
      {
        id: 1,
        name: 'E-commerce Platform',
        description: 'Built a full-stack e-commerce platform with React, Node.js, and MongoDB. Implemented payment processing, user authentication, and admin dashboard.',
        link: 'github.com/johndoe/ecommerce',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe']
      },
      {
        id: 2,
        name: 'Task Management App',
        description: 'Developed a real-time task management application with WebSocket integration. Features include drag-drop, team collaboration, and notifications.',
        link: 'github.com/johndoe/taskapp',
        technologies: ['React', 'Socket.io', 'Express', 'PostgreSQL']
      }
    ],
    certifications: [
      {
        id: 1,
        name: 'AWS Certified Solutions Architect',
        issuer: 'Amazon Web Services',
        date: '2023-06',
        expiry: '2026-06'
      },
      {
        id: 2,
        name: 'Professional Scrum Master',
        issuer: 'Scrum.org',
        date: '2022-03',
        expiry: '2024-03'
      }
    ],
    languages: [
      { id: 1, name: 'English', proficiency: 'Native' },
      { id: 2, name: 'Spanish', proficiency: 'Intermediate' }
    ]
  });

  const sections = [
    { id: 'personal', name: 'Personal Info', icon: UserCircleIcon, gradient: 'from-blue-400 to-cyan-400' },
    { id: 'experience', name: 'Experience', icon: BriefcaseIcon, gradient: 'from-purple-400 to-pink-400' },
    { id: 'education', name: 'Education', icon: AcademicCapIcon, gradient: 'from-amber-400 to-orange-400' },
    { id: 'skills', name: 'Skills', icon: Cog6ToothIcon, gradient: 'from-emerald-400 to-teal-400' },
    { id: 'projects', name: 'Projects', icon: RocketLaunchIcon, gradient: 'from-indigo-400 to-purple-400' },
    { id: 'certifications', name: 'Certifications', icon: CheckBadgeIcon, gradient: 'from-pink-400 to-rose-400' }
  ];

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    toast.success('Resume saved successfully!', {
      style: {
        background: '#1f2937',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.1)',
      },
      icon: '✅',
    });
  };

  const handleAIEnhance = async () => {
    setIsEnhancing(true);
    // Simulate AI enhancement
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsEnhancing(false);
    toast.success('AI enhancement complete! Your content has been optimized.', {
      style: {
        background: '#1f2937',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.1)',
      },
      icon: '✨',
    });
  };

  const addNewItem = (section) => {
    // Add new item logic here
    toast.success(`New ${section} section added`);
  };

  const deleteItem = (section, id) => {
    // Delete item logic here
    toast.success('Item deleted');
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
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="inline-flex items-center bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full px-3 py-1 mb-3">
              <DocumentTextIcon className="w-4 h-4 mr-1 text-blue-400" />
              <span className="text-xs font-medium text-gray-300">
                {id ? 'EDIT RESUME' : 'CREATE RESUME'}
              </span>
            </div>
            <h1 className="text-3xl font-black text-white">
              {id ? 'Edit Your' : 'Build Your'}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Resume
              </span>
            </h1>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="group relative px-4 py-2 rounded-xl text-sm font-medium overflow-hidden"
            >
              <span className="absolute inset-0 bg-gray-700" />
              <span className="relative flex items-center gap-2 text-white">
                <EyeIcon className="w-4 h-4" />
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </span>
            </button>
            
            <button
              onClick={handleAIEnhance}
              disabled={isEnhancing}
              className="group/btn relative px-4 py-2 rounded-xl text-sm font-medium overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600" />
              <span className="relative flex items-center gap-2 text-white">
                {isEnhancing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Enhancing...
                  </>
                ) : (
                  <>
                    <SparklesIcon className="w-4 h-4" />
                    AI Enhance
                  </>
                )}
              </span>
            </button>

            <button
              onClick={handleSave}
              disabled={isSaving}
              className="group/btn relative px-4 py-2 rounded-xl text-sm font-medium overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600" />
              <span className="relative flex items-center gap-2 text-white">
                {isSaving ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <CloudArrowUpIcon className="w-4 h-4" />
                    Save Resume
                  </>
                )}
              </span>
            </button>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Left Sidebar - Sections */}
          <div className="w-64 space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`group relative w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all overflow-hidden ${
                    isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <span className={`absolute inset-0 bg-gradient-to-r ${section.gradient} opacity-0 group-hover:opacity-10 transition-opacity ${
                    isActive ? 'opacity-20' : ''
                  }`} />
                  <Icon className={`w-5 h-5 transition-all duration-300 ${
                    isActive ? `text-transparent bg-clip-text bg-gradient-to-r ${section.gradient}` : ''
                  }`} />
                  <span className="flex-1 text-left">{section.name}</span>
                  {isActive && (
                    <span className={`absolute right-2 w-1.5 h-1.5 bg-gradient-to-r ${section.gradient} rounded-full animate-pulse`} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
              
              <div className="relative bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 min-h-[600px]">
                {/* Personal Info Section */}
                {activeSection === 'personal' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-white">Personal Information</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
                        <input
                          type="text"
                          value={resumeData.personal.firstName}
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
                        <input
                          type="text"
                          value={resumeData.personal.lastName}
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                        <input
                          type="email"
                          value={resumeData.personal.email}
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                        <input
                          type="tel"
                          value={resumeData.personal.phone}
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                      <input
                        type="text"
                        value={resumeData.personal.location}
                        className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Professional Summary</label>
                      <textarea
                        rows="4"
                        value={resumeData.personal.summary}
                        className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">LinkedIn</label>
                        <input
                          type="text"
                          value={resumeData.personal.linkedin}
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Portfolio</label>
                        <input
                          type="text"
                          value={resumeData.personal.portfolio}
                          className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Experience Section */}
                {activeSection === 'experience' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-white">Work Experience</h2>
                      <button
                        onClick={() => addNewItem('experience')}
                        className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-xs text-white hover:shadow-lg transition-all"
                      >
                        <PlusCircleIcon className="w-4 h-4" />
                        Add Experience
                      </button>
                    </div>

                    {resumeData.experience.map((exp) => (
                      <div key={exp.id} className="group relative bg-gray-700/30 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-sm font-semibold text-white">{exp.title}</h3>
                            <p className="text-xs text-gray-400">{exp.company} · {exp.location}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="p-1 hover:bg-gray-600 rounded transition-colors">
                              <PencilIcon className="w-4 h-4 text-gray-400" />
                            </button>
                            <button 
                              onClick={() => deleteItem('experience', exp.id)}
                              className="p-1 hover:bg-gray-600 rounded transition-colors"
                            >
                              <TrashIcon className="w-4 h-4 text-red-400" />
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-gray-400 mb-2">
                          {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                        </p>
                        <p className="text-sm text-gray-300">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Skills Section */}
                {activeSection === 'skills' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-white">Skills</h2>
                      <button
                        onClick={() => addNewItem('skills')}
                        className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-xs text-white hover:shadow-lg transition-all"
                      >
                        <PlusCircleIcon className="w-4 h-4" />
                        Add Skill
                      </button>
                    </div>

                    <div className="space-y-4">
                      {['Frontend', 'Backend', 'DevOps', 'Database'].map((category) => (
                        <div key={category}>
                          <h3 className="text-sm font-medium text-gray-300 mb-2">{category}</h3>
                          <div className="flex flex-wrap gap-2">
                            {resumeData.skills
                              .filter(skill => skill.category === category)
                              .map(skill => (
                                <div key={skill.id} className="group relative">
                                  <span className="px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-lg text-sm text-white">
                                    {skill.name}
                                  </span>
                                  <button className="absolute -top-1 -right-1 p-0.5 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                    <TrashIcon className="w-3 h-3 text-white" />
                                  </button>
                                </div>
                              ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects Section */}
                {activeSection === 'projects' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-white">Projects</h2>
                      <button
                        onClick={() => addNewItem('projects')}
                        className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-xs text-white hover:shadow-lg transition-all"
                      >
                        <PlusCircleIcon className="w-4 h-4" />
                        Add Project
                      </button>
                    </div>

                    {resumeData.projects.map((project) => (
                      <div key={project.id} className="group relative bg-gray-700/30 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-sm font-semibold text-white">{project.name}</h3>
                          <div className="flex items-center gap-2">
                            <button className="p-1 hover:bg-gray-600 rounded transition-colors">
                              <PencilIcon className="w-4 h-4 text-gray-400" />
                            </button>
                            <button className="p-1 hover:bg-gray-600 rounded transition-colors">
                              <TrashIcon className="w-4 h-4 text-red-400" />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-300 mb-2">{project.description}</p>
                        <p className="text-xs text-blue-400 mb-2">{project.link}</p>
                        <div className="flex flex-wrap gap-1">
                          {project.technologies.map((tech, index) => (
                            <span key={index} className="px-2 py-0.5 bg-gray-600 rounded text-xs text-gray-300">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add other sections similarly... */}
              </div>
            </div>
          </div>

          {/* Right Preview Panel */}
          {showPreview && (
            <div className="w-80">
              <div className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-20" />
                
                <div className="relative bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-2xl p-4">
                  <h3 className="text-sm font-semibold text-white mb-3">Live Preview</h3>
                  
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-700/30 rounded-lg">
                      <p className="text-xs font-medium text-white">{resumeData.personal.firstName} {resumeData.personal.lastName}</p>
                      <p className="text-[10px] text-gray-400">{resumeData.personal.email}</p>
                    </div>

                    {resumeData.experience.slice(0, 1).map((exp) => (
                      <div key={exp.id} className="p-3 bg-gray-700/30 rounded-lg">
                        <p className="text-xs font-medium text-white">{exp.title}</p>
                        <p className="text-[10px] text-gray-400">{exp.company}</p>
                      </div>
                    ))}

                    <div className="flex flex-wrap gap-1">
                      {resumeData.skills.slice(0, 4).map((skill) => (
                        <span key={skill.id} className="px-2 py-0.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded text-[10px] text-white">
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 text-center">
                    <button className="text-xs text-blue-400 hover:text-blue-300">
                      View Full Preview →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
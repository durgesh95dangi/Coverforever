import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { auth, getUserProfile, saveUserProfile } from '../../services/firebase';
import { UserProfile } from '../../types';
import { useLocation } from 'react-router-dom';
import Portfolio from './Portfolio';
import PersonalDetails from './ProfileTabs/PersonalDetails';
import Summary from './ProfileTabs/Summary';
import Skills from './ProfileTabs/Skills';
import { User, Briefcase, Zap, Layers } from 'lucide-react';

type Tab = 'personal' | 'summary' | 'skills' | 'portfolio';

const Profile: React.FC = () => {
  const location = useLocation();
  const isOnboarding = new URLSearchParams(location.search).get('onboarding') === 'true';

  const [activeTab, setActiveTab] = useState<Tab>('personal');
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    name: '',
    firstName: '',
    lastName: '',
    email: '',
    title: '',
    location: '',
    hourlyRate: 0,
    skills: [],
    experienceSummary: '',
    links: {
      portfolio: '',
      github: '',
      linkedin: ''
    }
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      if (auth.currentUser) {
        const p = await getUserProfile(auth.currentUser.uid);
        if (p) {
          // Migration logic: split name if firstName/lastName missing
          let updates: any = { ...p };
          if (!p.firstName && p.name) {
            const parts = p.name.split(' ');
            updates.firstName = parts[0];
            updates.lastName = parts.slice(1).join(' ');
          }
          // Autofill email if missing
          if (!p.email && auth.currentUser.email) {
            updates.email = auth.currentUser.email;
          }
          setProfile(updates);
        } else {
          // New profile with email
          setProfile(prev => ({ ...prev, email: auth.currentUser?.email || '' }));
        }
      }
      setLoading(false);
    };
    loadProfile();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;
    setSaving(true);
    try {
      await saveUserProfile(auth.currentUser.uid, profile);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Error saving profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return null;

  if (loading) return null;

  return (
    <div className="max-w-4xl mx-auto p-4 lg:p-10">
      <header className="mb-10 text-center lg:text-left">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Your Profile</h1>
        <p className="text-slate-500 mt-2">Manage your identity, experience, and achievements.</p>

        {isOnboarding && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center text-indigo-700 font-medium"
          >
            <div className="p-2 bg-white rounded-lg shadow-sm mr-3">
              <Zap className="w-5 h-5 text-indigo-600" />
            </div>
            Please complete your profile details and add at least one project to start generating letters.
          </motion.div>
        )}
      </header>

      <div className="flex flex-wrap gap-2 mb-10 p-2 bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-x-auto">
        {[
          { id: 'personal', label: 'Personal Details', icon: User },
          { id: 'summary', label: 'Summary', icon: Briefcase },
          { id: 'skills', label: 'Skills', icon: Zap },
          { id: 'portfolio', label: 'Portfolio', icon: Layers },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as Tab)}
            className={`relative flex items-center space-x-2 px-6 py-3 rounded-2xl font-bold transition-all whitespace-nowrap z-10 ${activeTab === tab.id
              ? 'text-white'
              : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
              }`}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-indigo-600 rounded-2xl -z-10 shadow-lg shadow-indigo-200"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* // ... (previous imports) */}

      {/* // Tab Content */}
      <div className="relative min-h-[500px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full"
          >
            {activeTab === 'personal' && (
              <PersonalDetails
                profile={profile}
                setProfile={setProfile}
                handleSave={handleSave}
                saving={saving}
                message={message}
              />
            )}
            {activeTab === 'summary' && (
              <Summary
                profile={profile}
                setProfile={setProfile}
                handleSave={handleSave}
                saving={saving}
                message={message}
              />
            )}
            {activeTab === 'skills' && (
              <Skills
                profile={profile}
                setProfile={setProfile}
                handleSave={handleSave}
                saving={saving}
                message={message}
              />
            )}
            {activeTab === 'portfolio' && (
              <Portfolio />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Profile;

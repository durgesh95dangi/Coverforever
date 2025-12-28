import React from 'react';
import { UserProfile } from '../../../types';
import { User as UserIcon, Briefcase, MapPin, DollarSign, Globe, Github, Linkedin, Loader2, Save } from 'lucide-react';

interface PersonalDetailsProps {
    profile: Partial<UserProfile>;
    setProfile: (profile: Partial<UserProfile>) => void;
    handleSave: (e: React.FormEvent) => Promise<void>;
    saving: boolean;
    message: string;
}

const PersonalDetails: React.FC<PersonalDetailsProps> = ({ profile, setProfile, handleSave, saving, message }) => {
    return (
        <form onSubmit={handleSave} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 lg:p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-slate-900">Personal Information</h2>
                    {message && (
                        <span className="text-sm font-bold text-green-600 bg-green-50 px-4 py-2 rounded-xl animate-in fade-in">
                            {message}
                        </span>
                    )}
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">First Name</label>
                        <input
                            type="text"
                            value={profile.firstName}
                            onChange={e => setProfile({ ...profile, firstName: e.target.value, name: `${e.target.value} ${profile.lastName || ''}`.trim() })}
                            className="w-full bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                            placeholder="Musharof"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Last Name</label>
                        <input
                            type="text"
                            value={profile.lastName}
                            onChange={e => setProfile({ ...profile, lastName: e.target.value, name: `${profile.firstName || ''} ${e.target.value}`.trim() })}
                            className="w-full bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                            placeholder="Chowdhury"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Email Address</label>
                        <input
                            type="email"
                            value={profile.email}
                            onChange={e => setProfile({ ...profile, email: e.target.value })}
                            className="w-full bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                            placeholder="randomuser@pimjo.com"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Location (Optional)</label>
                        <input
                            type="text"
                            value={profile.location}
                            onChange={e => setProfile({ ...profile, location: e.target.value })}
                            className="w-full bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl py-4 px-6 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                            placeholder="San Francisco, Remote"
                        />
                    </div>
                </div>
            </div>

            <div className="pt-4 flex justify-end">
                <button
                    type="submit"
                    disabled={saving}
                    className="px-10 py-4 gradient-bg text-white rounded-[2rem] font-bold text-lg flex items-center space-x-3 hover:shadow-xl hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100"
                >
                    {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                    <span>Save Changes</span>
                </button>
            </div>
        </form>
    );
};

export default PersonalDetails;

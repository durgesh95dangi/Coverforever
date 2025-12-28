import React, { useState, useEffect } from 'react';
import { UserProfile } from '../../../types';
import { Loader2, Save, Briefcase, DollarSign } from 'lucide-react';

interface SummaryProps {
    profile: Partial<UserProfile>;
    setProfile: (profile: Partial<UserProfile>) => void;
    handleSave: (e: React.FormEvent) => Promise<void>;
    saving: boolean;
    message: string;
}

const ROLES = [
    "UI/UX Designer",
    "Graphic Designer",
    "Front End Developer",
    "Full Stack Developer",
    "Backend Developer"
];

const Summary: React.FC<SummaryProps> = ({ profile, setProfile, handleSave, saving, message }) => {
    const [roleType, setRoleType] = useState<string>('');

    useEffect(() => {
        if (profile.title) {
            if (ROLES.includes(profile.title)) {
                setRoleType(profile.title);
            } else {
                setRoleType('Other');
            }
        } else {
            setRoleType(ROLES[0]);
        }
    }, [profile.title]);

    const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selected = e.target.value;
        setRoleType(selected);
        if (selected !== 'Other') {
            setProfile({ ...profile, title: selected });
        } else {
            setProfile({ ...profile, title: '' });
        }
    };

    return (
        <form onSubmit={handleSave} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 lg:p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">Professional Summary</h2>
                        <p className="text-slate-500 mt-1">Define your role and expertise.</p>
                    </div>
                    {message && (
                        <span className="text-sm font-bold text-green-600 bg-green-50 px-4 py-2 rounded-xl animate-in fade-in">
                            {message}
                        </span>
                    )}
                </div>

                <div className="space-y-6">
                    {/* Role / Job Title Section */}
                    <div className="space-y-4">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Role / Job Title</label>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="relative">
                                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <select
                                    value={roleType}
                                    onChange={handleRoleChange}
                                    className="w-full bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl py-5 pl-12 pr-4 appearance-none focus:ring-4 focus:ring-indigo-100 outline-none transition-all cursor-pointer"
                                >
                                    <option value="" disabled>Select your role</option>
                                    {ROLES.map(role => (
                                        <option key={role} value={role}>{role}</option>
                                    ))}
                                    <option value="Other">Other (Custom)</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                </div>
                            </div>

                            {roleType === 'Other' && (
                                <div className="relative animate-in slide-in-from-left-4 fade-in">
                                    <input
                                        type="text"
                                        value={profile.title}
                                        onChange={e => setProfile({ ...profile, title: e.target.value })}
                                        className="w-full bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl py-5 px-6 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                                        placeholder="Enter custom job title..."
                                        required
                                        autoFocus
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Experience Summary */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Bio / Experience Summary</label>
                        <textarea
                            value={profile.experienceSummary}
                            onChange={e => setProfile({ ...profile, experienceSummary: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 rounded-[2rem] p-8 min-h-[200px] focus:ring-4 focus:ring-indigo-100 outline-none leading-relaxed text-slate-900 font-medium text-lg"
                            placeholder="I am a senior developer with 8 years of experience... (The AI uses this to personalize your cover letter)"
                            required
                        />
                    </div>

                    {/* Hourly Rate */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Hourly Rate ($)</label>
                        <div className="relative md:w-1/2">
                            <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="number"
                                value={profile.hourlyRate}
                                onChange={e => setProfile({ ...profile, hourlyRate: Number(e.target.value) })}
                                className="w-full bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl py-5 pl-12 pr-4 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                                placeholder="85"
                            />
                        </div>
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
                    <span>Save Summary</span>
                </button>
            </div>
        </form>
    );
};

export default Summary;

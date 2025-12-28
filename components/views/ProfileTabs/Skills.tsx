import React, { useState } from 'react';
import { UserProfile } from '../../../types';
import { Loader2, Save, X, Plus, Zap } from 'lucide-react';

interface SkillsProps {
    profile: Partial<UserProfile>;
    setProfile: (profile: Partial<UserProfile>) => void;
    handleSave: (e: React.FormEvent) => Promise<void>;
    saving: boolean;
    message: string;
}

const Skills: React.FC<SkillsProps> = ({ profile, setProfile, handleSave, saving, message }) => {
    const [newSkill, setNewSkill] = useState('');

    const addSkill = () => {
        if (newSkill.trim() && !profile.skills?.includes(newSkill.trim())) {
            setProfile({ ...profile, skills: [...(profile.skills || []), newSkill.trim()] });
            setNewSkill('');
        }
    };

    const removeSkill = (skill: string) => {
        setProfile({ ...profile, skills: profile.skills?.filter(s => s !== skill) });
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkill();
        }
    };

    return (
        <form onSubmit={handleSave} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 lg:p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">Skills & Expertise</h2>
                        <p className="text-slate-500 mt-1">Add your technical superpowers.</p>
                    </div>
                    {message && (
                        <span className="text-sm font-bold text-green-600 bg-green-50 px-4 py-2 rounded-xl animate-in fade-in">
                            {message}
                        </span>
                    )}
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-[2rem] p-8">
                    <div className="flex flex-wrap gap-3 mb-8 min-h-[100px] content-start">
                        {profile.skills?.map(skill => (
                            <span key={skill} className="bg-white border border-indigo-100 text-indigo-700 px-5 py-3 rounded-2xl text-sm font-bold flex items-center shadow-sm hover:shadow-md transition-all cursor-default">
                                {skill}
                                <button type="button" onClick={() => removeSkill(skill)} className="ml-3 text-indigo-200 hover:text-rose-500 transition-colors p-1 hover:bg-rose-50 rounded-full">
                                    <X className="w-4 h-4" />
                                </button>
                            </span>
                        ))}
                        {profile.skills?.length === 0 && (
                            <div className="flex flex-col items-center justify-center w-full text-slate-400 py-10">
                                <Zap className="w-10 h-10 mb-2 opacity-20" />
                                <span className="italic">No skills added yet. Start typing below!</span>
                            </div>
                        )}
                    </div>

                    <div className="flex gap-4">
                        <input
                            type="text"
                            value={newSkill}
                            onChange={e => setNewSkill(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="flex-1 bg-white border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-indigo-100 text-lg text-slate-900 font-medium transition-all"
                            placeholder="e.g. Next.js, Cloud Firestore, Copywriting..."
                        />
                        <button
                            type="button"
                            onClick={addSkill}
                            className="bg-indigo-600 text-white px-8 rounded-2xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                        >
                            <Plus className="w-6 h-6" />
                        </button>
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
                    <span>Save Skills</span>
                </button>
            </div>
        </form>
    );
};

export default Skills;

import React from 'react';
import { Layout, Type, Clock } from 'lucide-react';

interface FormControlsProps {
    tone: string;
    onToneChange: (value: any) => void;
    length: string;
    onLengthChange: (value: any) => void;
    disabled?: boolean;
}

export const FormControls: React.FC<FormControlsProps> = ({
    tone,
    onToneChange,
    length,
    onLengthChange,
    disabled
}) => {
    return (
        <div className="grid md:grid-cols-2 gap-6">
            {/* Platform */}


            {/* Tone */}
            <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                    <Type className="w-4 h-4 text-indigo-500" /> Tone
                </label>
                <div className="relative">
                    <select
                        value={tone}
                        onChange={(e) => onToneChange(e.target.value)}
                        disabled={disabled}
                        className="w-full appearance-none bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm disabled:opacity-50"
                    >
                        <option value="confident">Confident</option>
                        <option value="formal">Formal</option>
                        <option value="friendly">Friendly</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                </div>
            </div>

            {/* Length */}
            <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-indigo-500" /> Length
                </label>
                <div className="relative">
                    <select
                        value={length}
                        onChange={(e) => onLengthChange(e.target.value)}
                        disabled={disabled}
                        className="w-full appearance-none bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm disabled:opacity-50"
                    >
                        <option value="medium">Medium (~400 chars)</option>
                        <option value="short">Short (~200 chars)</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                </div>
            </div>
        </div>
    );
};

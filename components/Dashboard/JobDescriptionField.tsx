import React from 'react';
import { FileText } from 'lucide-react';

interface JobDescriptionFieldProps {
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
}

export const JobDescriptionField: React.FC<JobDescriptionFieldProps> = ({ value, onChange, disabled }) => {
    return (
        <div className="space-y-4">
            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-500" />
                Job Description
            </label>
            <div className="relative group">
                <textarea
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    disabled={disabled}
                    className="w-full bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl p-6 min-h-[240px] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all font-mono text-sm leading-relaxed resize-none disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-slate-400"
                    placeholder="Paste the full job post requirements here..."
                />
                <div className="absolute bottom-6 right-6 text-xs font-medium text-slate-400 bg-white px-2 py-1 rounded-lg border border-slate-200">
                    {value.length} chars
                </div>
            </div>
        </div>
    );
};

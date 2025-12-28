import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Send, CheckCircle } from 'lucide-react';

interface OutputSectionProps {
    coverLetter: string;
    isLoading: boolean;
    onCopy: () => void;
    copied: boolean;
    onEmail: () => void;
}

export const OutputSection: React.FC<OutputSectionProps> = ({
    coverLetter,
    isLoading,
    onCopy,
    copied,
    onEmail
}) => {

    if (!coverLetter && !isLoading) {
        return (
            <div className="h-full min-h-[400px] flex items-center justify-center bg-neutral-50/50 rounded-[2.5rem] border-2 border-dashed border-neutral-200">
                <div className="text-center p-8 opacity-40">
                    <div className="w-16 h-16 bg-neutral-200 rounded-full mx-auto mb-4 animate-pulse"></div>
                    <p className="font-bold text-neutral-400">Result will appear here</p>
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2.5rem] border border-neutral-200 shadow-xl shadow-primary-500/5 h-full flex flex-col min-h-[600px] overflow-hidden relative"
        >
            {/* Header */}
            <div className="px-8 py-5 border-b border-neutral-100 flex justify-between items-center bg-neutral-50/50 backdrop-blur-sm sticky top-0 z-10">
                <span className="font-bold text-neutral-700 uppercase text-xs tracking-[0.2em] flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-2 ${isLoading ? 'bg-amber-400 animate-pulse' : 'bg-green-500'}`} />
                    {isLoading ? 'Generating...' : 'AI Generated Result'}
                </span>

                {!isLoading && coverLetter && (
                    <div className="flex space-x-2">
                        <button
                            onClick={onCopy}
                            className="p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-500 hover:text-primary-600 hover:border-primary-200 transition-all shadow-sm hover:shadow-md group"
                            title="Copy to clipboard"
                        >
                            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 group-hover:scale-110 transition-transform" />}
                        </button>
                        <button
                            onClick={onEmail}
                            className="p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-500 hover:text-primary-600 hover:border-primary-200 transition-all shadow-sm hover:shadow-md group"
                            title="Open in Email"
                        >
                            <Send className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                    </div>
                )}
            </div>

            {/* Content Area */}
            <div className="flex-1 relative">
                {isLoading ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center space-y-6">
                        <div className="w-16 h-16 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin"></div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-neutral-400 font-medium animate-pulse"
                        >
                            Analyzing requirements...
                        </motion.p>
                    </div>
                ) : (
                    <textarea
                        value={coverLetter}
                        readOnly
                        className="absolute inset-0 w-full h-full p-8 bg-transparent text-neutral-800 font-medium leading-relaxed font-serif text-lg focus:outline-none resize-none"
                        placeholder="Your personalized cover letter will appear here..."
                    />
                )}
            </div>

            {/* Footer */}
            {!isLoading && coverLetter && (
                <div className="px-8 py-4 border-t border-neutral-100 bg-emerald-50/30 flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-emerald-600 font-bold text-xs uppercase tracking-wider">
                        <CheckCircle className="w-4 h-4" />
                        <span>Auto-saved to history</span>
                    </div>
                    <span className="text-[10px] text-neutral-400 font-medium">
                        {coverLetter.length} chars
                    </span>
                </div>
            )}
        </motion.div>
    );
};

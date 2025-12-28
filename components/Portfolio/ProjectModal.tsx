import React, { useState, useEffect } from 'react';
import { Project } from '../../types';
import { X, Save, Loader2, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    project?: Project | null;
    onSave: (data: Partial<Project>) => Promise<void>;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, project, onSave }) => {
    const isEditing = !!project;
    const [loading, setLoading] = useState(false);

    // Form State
    const [projectName, setProjectName] = useState('');
    const [description, setDescription] = useState('');
    const [link, setLink] = useState('');

    useEffect(() => {
        if (project) {
            setProjectName(project.projectName);
            setDescription(project.description);
            setLink(project.link);
        } else {
            setProjectName('');
            setDescription('');
            setLink('');
        }
    }, [project, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onSave({
                projectName,
                description,
                link
            });
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="relative z-[100]" aria-labelledby="modal-title" role="dialog" aria-modal="true">

                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-neutral-900/50 backdrop-blur-sm transition-opacity"
                    />

                    {/* Scrollable Container for centering */}
                    <div className="fixed inset-0 z-[100] w-screen overflow-y-auto">
                        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">

                            {/* Modal Panel */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg border border-neutral-100"
                            >
                                {/* Header */}
                                <div className="px-6 py-4 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
                                    <h3 className="text-lg font-bold text-neutral-900" id="modal-title">
                                        {isEditing ? 'Edit Project' : 'New Project'}
                                    </h3>
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="rounded-full p-2 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-500 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    >
                                        <span className="sr-only">Close</span>
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* Body */}
                                <form onSubmit={handleSubmit}>
                                    <div className="p-6 space-y-5">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold text-slate-700">
                                                Project Name
                                                <span className="ml-2 font-normal text-slate-400">{projectName.length}/50</span>
                                            </label>
                                            <input
                                                type="text"
                                                maxLength={50}
                                                value={projectName}
                                                onChange={e => setProjectName(e.target.value)}
                                                className="block w-full bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm shadow-sm placeholder:text-slate-400"
                                                placeholder="e.g. AI SaaS Platform"
                                                required
                                                autoFocus
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold text-slate-700">
                                                Summary
                                            </label>
                                            <textarea
                                                value={description}
                                                onChange={e => setDescription(e.target.value)}
                                                rows={4}
                                                className="block w-full bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm shadow-sm resize-none leading-relaxed placeholder:text-slate-400"
                                                placeholder="Describe the problem, your solution, and the impact..."
                                                required
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-semibold text-slate-700">
                                                Project Link
                                            </label>
                                            <div className="relative rounded-md shadow-sm">
                                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-6">
                                                    <ExternalLink className="h-5 w-5 text-slate-400" aria-hidden="true" />
                                                </div>
                                                <input
                                                    type="url"
                                                    value={link}
                                                    onChange={e => setLink(e.target.value)}
                                                    className="block w-full bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-2xl py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm shadow-sm placeholder:text-slate-400"
                                                    placeholder="https://..."
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Footer Actions */}
                                    <div className="bg-neutral-50 px-6 py-4 flex flex-row-reverse gap-3 border-t border-neutral-100">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="inline-flex w-full justify-center rounded-xl gradient-bg px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:shadow-lg hover:shadow-primary-500/20 disabled:opacity-50 sm:ml-3 sm:w-auto flex items-center gap-2 transition-all"
                                        >
                                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                            {isEditing ? 'Save Changes' : 'Create Project'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={onClose}
                                            className="mt-3 inline-flex w-full justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-neutral-600 shadow-sm ring-1 ring-inset ring-neutral-300 hover:bg-neutral-50 sm:mt-0 sm:w-auto transition-all"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        </div>
                    </div>
                </div>
            )}
        </AnimatePresence>
    );
};

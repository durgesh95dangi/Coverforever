import React from 'react';
import { Project } from '../../types';
import { Pencil, Trash2, ExternalLink, Calendar, Link as LinkIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProjectCardProps {
    project: Project;
    onEdit: (project: Project) => void;
    onDelete: (id: string, name: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onEdit, onDelete }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -5 }}
            className="group relative bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 flex flex-col h-full"
        >
            {/* Top Pattern / Thumbnail Placeholder */}
            <div className="h-32 bg-gradient-to-br from-neutral-50 to-neutral-100 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-500 to-transparent"></div>
                <h3 className="text-4xl font-black text-neutral-200 tracking-tighter select-none">{project.projectName.slice(0, 2).toUpperCase()}</h3>

                {/* Actions Overlay (Always Visible) */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-100 transition-opacity duration-200">
                    <button
                        onClick={(e) => { e.stopPropagation(); onEdit(project); }}
                        className="p-2 bg-white/90 backdrop-blur text-neutral-600 hover:text-primary-600 rounded-lg shadow-sm hover:shadow-md transition-all"
                        title="Edit Project"
                    >
                        <Pencil className="w-4 h-4" />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); onDelete(project.id, project.projectName); }}
                        className="p-2 bg-white/90 backdrop-blur text-neutral-600 hover:text-rose-600 rounded-lg shadow-sm hover:shadow-md transition-all"
                        title="Delete Project"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
                {/* Title & Link */}
                <div className="mb-3">
                    <h3 className="text-lg font-bold text-neutral-900 group-hover:text-primary-600 transition-colors line-clamp-1" title={project.projectName}>
                        {project.projectName}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                        {project.link ? (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-1.5 text-xs text-primary-600 font-medium hover:underline hover:text-primary-700 transition-colors"
                            >
                                <ExternalLink className="w-3 h-3" />
                                Visit Project
                            </a>
                        ) : (
                            <span className="flex items-center gap-1.5 text-xs text-neutral-400">
                                <LinkIcon className="w-3 h-3" />
                                No Link
                            </span>
                        )}
                    </div>
                </div>

                {/* Summary */}
                <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3 mb-4 flex-1">
                    {project.description}
                </p>

                {/* Footer / Meta */}
                <div className="pt-4 mt-auto border-t border-neutral-100 flex items-center justify-between text-[10px] text-neutral-400 font-medium uppercase tracking-wider">
                    <div className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        {new Date(project.createdAt).toLocaleDateString()}
                    </div>
                    {/* Placeholder for future tags */}
                    {/* {project.techStack && project.techStack.length > 0 && (
                        <span className="bg-neutral-100 text-neutral-500 px-2 py-1 rounded-md">
                            {project.techStack[0]}
                        </span>
                    )} */}
                </div>
            </div>
        </motion.div>
    );
};

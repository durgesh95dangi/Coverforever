import React, { useState, useEffect, useMemo } from 'react';
import { auth, getProjects, addProject, deleteProject, updateProject } from '../../services/firebase';
import { Project } from '../../types';
import { Plus, Search, Loader2, FolderPlus } from 'lucide-react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { ProjectCard } from '../Portfolio/ProjectCard';
import { ProjectModal } from '../Portfolio/ProjectModal';
import { DeleteConfirmModal } from '../Portfolio/DeleteConfirmModal';

const Portfolio: React.FC = () => {
  // Data State
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  // UI State
  const [searchQuery, setSearchQuery] = useState('');

  // Modal State
  type ModalType = 'create' | 'edit' | 'delete' | null;
  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        loadProjects(user.uid);
      } else {
        setLoading(false);
        setProjects([]);
      }
    });

    return () => unsubscribe();
  }, []);

  // Load Data
  const loadProjects = async (uid: string) => {
    setLoading(true);
    try {
      const data = await getProjects(uid);
      setProjects(data);
    } catch (error) {
      console.error("Failed to load projects", error);
    } finally {
      setLoading(false);
    }
  };

  // Computed Logic
  const filteredProjects = useMemo(() => {
    if (!searchQuery.trim()) return projects;
    const q = searchQuery.toLowerCase();
    return projects.filter(p =>
      p.projectName.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }, [projects, searchQuery]);

  // Actions
  const handleSaveProject = async (data: Partial<Project>) => {
    const user = auth.currentUser;
    if (!user) return;

    if (modalType === 'create') {
      await addProject(user.uid, {
        projectName: data.projectName!,
        description: data.description!,
        link: data.link!,
        techStack: [],
        role: '',
        results: '',
        duration: '',
        createdAt: Date.now()
      });
    } else if (modalType === 'edit' && selectedProject) {
      await updateProject(selectedProject.id, data);
    }

    // Reload to refresh list
    await loadProjects(user.uid);
  };

  const handleDeleteConfirm = async () => {
    const user = auth.currentUser;
    if (selectedProject && user) {
      await deleteProject(selectedProject.id);
      setModalType(null);
      setSelectedProject(null);
      await loadProjects(user.uid);
    }
  };

  // Modal Handlers
  const openCreate = () => {
    setSelectedProject(null);
    setModalType('create');
  };

  const openEdit = (project: Project) => {
    setSelectedProject(project);
    setModalType('edit');
  };

  const openDelete = (id: string, name: string) => {
    // We need the full project object or just ID? 
    // Logic uses selectedProject for ID. 
    // Let's find the project or construct a minimal one or just store ID separately?
    // Reuse selectedProject is easiest.
    const p = projects.find(x => x.id === id);
    if (p) {
      setSelectedProject(p);
      setModalType('delete');
    }
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedProject(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20 min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
      </div>
    );
  }

  return (
    <LayoutGroup>
      <div className="max-w-7xl mx-auto space-y-8 pb-20">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight">Portfolio</h1>
            <p className="text-neutral-500 mt-2">Manage your projects and case studies.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col sm:flex-row gap-4 w-full md:w-auto"
          >
            {/* Search */}
            <div className="relative group w-full md:w-64">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-400 group-focus-within:text-primary-500 transition-colors" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-neutral-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all shadow-sm"
              />
            </div>

            {/* Add Button */}
            <button
              onClick={openCreate}
              className="px-6 py-3 gradient-bg text-white rounded-xl font-bold shadow-lg shadow-primary-500/20 hover:shadow-primary-500/30 active:scale-95 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              <span>New Project</span>
            </button>
          </motion.div>
        </div>

        {/* Grid Content */}
        <motion.div layout className="min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onEdit={openEdit}
                    onDelete={openDelete}
                  />
                ))}
              </div>
            ) : (
              /* Empty State */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white border-2 border-dashed border-neutral-200 rounded-3xl"
              >
                <div className="w-20 h-20 bg-neutral-50 rounded-full flex items-center justify-center mb-6">
                  <FolderPlus className="w-10 h-10 text-neutral-300" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  {searchQuery ? 'No matching projects found' : 'Start building your portfolio'}
                </h3>
                <p className="text-neutral-500 max-w-sm mx-auto mb-8">
                  {searchQuery
                    ? `We couldn't find any projects matching "${searchQuery}". Try a different specific keyword.`
                    : 'Add your best work to showcase your skills and generate more personalized cover letters.'
                  }
                </p>
                {!searchQuery && (
                  <button
                    onClick={openCreate}
                    className="text-primary-600 font-bold hover:text-primary-700 hover:underline transition-all"
                  >
                    Add your first project
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Modals */}
        <ProjectModal
          isOpen={modalType === 'create' || modalType === 'edit'}
          onClose={closeModal}
          project={modalType === 'edit' ? selectedProject : null}
          onSave={handleSaveProject}
        />

        <DeleteConfirmModal
          isOpen={modalType === 'delete'}
          onClose={closeModal}
          onConfirm={handleDeleteConfirm}
          projectName={selectedProject?.projectName || ''}
        />
      </div>
    </LayoutGroup>
  );
};

export default Portfolio;

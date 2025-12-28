import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, User, ChevronDown, UserCircle, History, LayoutGrid, FileText } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
    user: any;
    onSignOut: () => void;
}

export const Header: React.FC<HeaderProps> = ({
    user,
    onSignOut
}) => {
    const location = useLocation();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const navLinks = [
        { path: '/dashboard', label: 'Generator', icon: LayoutGrid },
        { path: '/history', label: 'History', icon: History },
        { path: '/portfolio', label: 'Portfolio', icon: FileText }
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b border-neutral-100 bg-white/80 backdrop-blur-md shadow-sm">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">

                    {/* Logo */}
                    <Link to="/dashboard" className="flex items-center gap-3">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg shadow-slate-200"
                        >
                            <span className="text-xl font-bold text-white">⚡</span>
                        </motion.div>
                        <span className="text-xl font-bold text-slate-900 tracking-tight hidden sm:block">CoverCraft</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center bg-slate-50 rounded-full px-2 p-1 border border-slate-100">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive ? 'text-slate-900 bg-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User Profile */}
                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="flex items-center gap-3 pl-4 border-l border-slate-100"
                        >
                            <div className="hidden sm:flex flex-col text-right">
                                <span className="text-sm font-semibold text-slate-900">{user?.displayName || 'User'}</span>
                            </div>
                            <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-medium border border-indigo-100">
                                {user?.displayName?.[0]?.toUpperCase() || <User className="w-5 h-5" />}
                            </div>
                        </button>

                        <AnimatePresence>
                            {isDropdownOpen && (
                                <>
                                    <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)}></div>
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 top-full mt-4 w-60 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 origin-top-right"
                                    >
                                        <Link to="/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                                            <UserCircle className="w-4 h-4" />
                                            Profile & Settings
                                        </Link>
                                        <div className="h-px bg-slate-50 my-1"></div>
                                        <button onClick={onSignOut} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-rose-500 hover:bg-rose-50 transition-colors">
                                            <LogOut className="w-4 h-4" />
                                            Sign Out
                                        </button>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </header>
    );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';

interface GenerateButtonProps {
    isLoading: boolean;
    isDisabled: boolean;
    onClick: () => void;
}

export const GenerateButton: React.FC<GenerateButtonProps> = ({ isLoading, isDisabled, onClick }) => {
    return (
        <motion.button
            whileHover={{ scale: isDisabled ? 1 : 1.02 }}
            whileTap={{ scale: isDisabled ? 1 : 0.98 }}
            onClick={onClick}
            disabled={isLoading || isDisabled}
            className={`
        w-full py-4 rounded-[1.5rem] font-bold text-lg flex items-center justify-center space-x-3 transition-all shadow-xl
        ${isDisabled
                    ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed shadow-none'
                    : 'gradient-bg text-white shadow-primary-500/30 hover:shadow-primary-500/40'
                }
      `}
        >
            {isLoading ? (
                <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span>Crafting Magic...</span>
                </>
            ) : (
                <>
                    <Sparkles className="w-6 h-6" />
                    <span>Generate Cover Letter</span>
                </>
            )}
        </motion.button>
    );
};

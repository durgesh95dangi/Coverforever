import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Key, AlertCircle } from 'lucide-react';
import { auth, checkProfileCompletion } from '../../services/firebase';
import { backendApi } from '../../services/backendAdapter';
import { useNavigate } from 'react-router-dom';
import { GenerateButton } from '../Dashboard/GenerateButton';
import { JobDescriptionField } from '../Dashboard/JobDescriptionField';
import { OutputSection } from '../Dashboard/OutputSection';
import { FormControls } from '../Dashboard/FormControls';
import { Toast, ToastType } from '../UI/Toast';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  // State
  const [jd, setJd] = useState('');
  const [tone, setTone] = useState<'formal' | 'friendly' | 'confident'>('confident');
  const [length, setLength] = useState<'short' | 'medium'>('medium');

  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [hasKey, setHasKey] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const [isProfileComplete, setIsProfileComplete] = useState(true);

  // Check Profile Status on Mount
  useEffect(() => {
    const checkProfile = async () => {
      if (auth.currentUser) {
        const complete = await checkProfileCompletion(auth.currentUser.uid);
        setIsProfileComplete(complete);
      }
    };
    checkProfile();
  }, []);

  const handleGenerate = async () => {
    if (!isProfileComplete) {
      setToast({ message: "Please complete your profile first!", type: 'warning' });
      setTimeout(() => navigate('/profile?onboarding=true'), 1500);
      return;
    }
    setLoading(true);
    setOutput('');
    setCopied(false);

    try {
      if (!auth.currentUser) {
        setToast({ message: "Please sign in first.", type: 'error' });
        setLoading(false);
        return;
      }

      // Call Backend
      const response = await backendApi.generateAndSave(auth.currentUser.uid, {
        jobDescription: jd,
        tone,
        length,
        platform: 'other'
      });

      if (response.generatedText) {
        setOutput(response.generatedText);
        setToast({ message: "Cover letter generated!", type: 'success' });
      } else {
        setToast({ message: "Failed to generate.", type: 'error' });
      }

    } catch (error: any) {
      console.error("Generation error:", error);
      setToast({ message: error.message || "An error occurred.", type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setToast({ message: "Copied!", type: 'success' });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEmail = () => {
    window.location.href = `mailto:?subject=Cover Letter Application&body=${encodeURIComponent(output)}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 space-y-8">

      {/* Headings */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center md:text-left space-y-2 mb-8"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Generate Proposal</h2>
        <p className="text-slate-500 max-w-2xl">
          Paste the job description and let AI craft a winning proposal based on your portfolio.
        </p>
      </motion.div>

      {/* Main Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start"
      >
        {/* Input Column */}
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8 relative overflow-hidden">
            {/* Decorative Background blob */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-slate-50 rounded-full blur-3xl pointer-events-none"></div>

            <JobDescriptionField
              value={jd}
              onChange={setJd}
              disabled={loading}
            />

            <FormControls
              tone={tone}
              onToneChange={setTone}
              length={length}
              onLengthChange={setLength}
              disabled={loading}
            />

            <GenerateButton
              isLoading={loading}
              isDisabled={!jd.trim()}
              onClick={handleGenerate}
            />
          </div>
        </motion.div>

        {/* Output Column */}
        <motion.div variants={itemVariants} className="sticky top-24">
          <OutputSection
            coverLetter={output}
            isLoading={loading}
            copied={copied}
            onCopy={copyToClipboard}
            onEmail={handleEmail}
          />
        </motion.div>
      </motion.div>

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;

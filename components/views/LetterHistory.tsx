
import React, { useState, useEffect } from 'react';
import { auth, getCoverLetters, deleteCoverLetter } from '../../services/firebase';
import { GeneratedLetter } from '../../types';
import { History, Search, Calendar, ChevronRight, Copy, Check, FileText, X, Trash2, Filter, Mail, Share2 } from 'lucide-react';

const LetterHistory: React.FC = () => {
  const [letters, setLetters] = useState<GeneratedLetter[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<GeneratedLetter | null>(null);
  const [copied, setCopied] = useState(false);

  const loadLetters = async () => {
    if (auth.currentUser) {
      const l = await getCoverLetters(auth.currentUser.uid);
      setLetters(l);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadLetters();
  }, []);

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!confirm("Delete this letter?")) return;
    try {
      await deleteCoverLetter(id);
      loadLetters();
      if (selectedLetter?.id === id) setSelectedLetter(null);
    } catch (err) {
      alert("Error deleting letter");
    }
  };

  const filteredLetters = letters.filter(l => {
    const term = searchTerm.toLowerCase();
    return (l.jobTitle || '').toLowerCase().includes(term) ||
      l.generatedText.toLowerCase().includes(term);
  });

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return null;

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-10">
      <header className="mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Archives</h1>
        <p className="text-slate-500 mt-2">Manage your previous applications and reuse your best lines.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-6 mb-10">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search letters or job titles..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-3 w-full bg-slate-50 text-slate-900 font-medium border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredLetters.length === 0 ? (
          <div className="col-span-full py-24 text-center opacity-30">
            <History className="w-20 h-20 mx-auto mb-6" />
            <p className="text-xl font-medium italic">No applications match your search.</p>
          </div>
        ) : (
          filteredLetters.map(l => (
            <div
              key={l.id}
              onClick={() => setSelectedLetter(l)}
              className="bg-white border border-slate-200 rounded-[2.5rem] p-8 cursor-pointer hover:border-indigo-400 hover:shadow-2xl transition-all flex flex-col group relative overflow-hidden"
            >
              <div className="flex items-center text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-6 space-x-3">
                <Calendar className="w-3.5 h-3.5" />
                <span>{new Date(l.createdAt).toLocaleDateString()}</span>
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                <span className="text-indigo-600">{l.platform}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 line-clamp-2 leading-tight group-hover:text-indigo-600 transition-colors">
                {l.jobTitle || "Job Application"}
              </h3>
              <p className="text-slate-500 text-sm line-clamp-4 leading-relaxed flex-1">
                {l.generatedText}
              </p>

              <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center text-indigo-600 text-xs font-extrabold tracking-widest uppercase">
                  View Detail <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
                <button
                  onClick={(e) => handleDelete(e, l.id)}
                  className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedLetter && (
        <div className="fixed inset-0 z-[100] bg-slate-900/70 backdrop-blur-xl flex items-center justify-center p-4 lg:p-10">
          <div className="bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl flex flex-col max-h-[95vh] relative animate-in slide-in-from-bottom-12 duration-500">
            <button
              onClick={() => setSelectedLetter(null)}
              className="absolute top-10 right-10 p-3 text-slate-300 hover:bg-slate-100 rounded-full z-10 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="p-12 border-b border-slate-100 bg-slate-50/50 rounded-t-[3rem]">
              <div className="flex items-center text-xs text-indigo-600 font-extrabold uppercase tracking-[0.2em] mb-4">
                <Share2 className="w-4 h-4 mr-2" />
                Stored Application
              </div>
              <h2 className="text-3xl font-black text-slate-900 leading-tight pr-16">{selectedLetter.jobTitle || "Job Application"}</h2>
              <div className="flex items-center space-x-4 mt-4 text-slate-400 text-sm font-medium">
                <span className="flex items-center"><Calendar className="w-4 h-4 mr-1.5" /> {new Date(selectedLetter.createdAt).toLocaleString()}</span>
                <span className="capitalize px-3 py-1 bg-white rounded-full border border-slate-200 text-slate-600">{selectedLetter.platform}</span>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-12 whitespace-pre-wrap text-slate-700 leading-loose font-serif text-xl">
              {selectedLetter.generatedText}
            </div>

            <div className="p-10 border-t border-slate-100 bg-white rounded-b-[3rem] flex flex-col sm:flex-row gap-4 justify-between items-center">
              <div className="flex space-x-8">
                <div className="text-center">
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Tone</div>
                  <div className="text-sm font-bold text-indigo-600 capitalize">{selectedLetter.tone}</div>
                </div>
                <div className="text-center">
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Length</div>
                  <div className="text-sm font-bold text-indigo-600 capitalize">{selectedLetter.length}</div>
                </div>
              </div>
              <div className="flex gap-4 w-full sm:w-auto">
                <button
                  onClick={() => copyToClipboard(selectedLetter.generatedText)}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-2 bg-indigo-600 text-white px-10 py-5 rounded-2xl font-bold hover:shadow-2xl hover:scale-105 transition-all"
                >
                  {copied ? <Check className="w-6 h-6 text-green-300" /> : <Copy className="w-6 h-6" />}
                  <span>{copied ? 'Copied' : 'Copy All'}</span>
                </button>
                <button
                  onClick={() => {
                    const subject = encodeURIComponent(`Application for ${selectedLetter.jobTitle}`);
                    const body = encodeURIComponent(selectedLetter.generatedText);
                    window.location.href = `mailto:?subject=${subject}&body=${body}`;
                  }}
                  className="p-5 border border-slate-200 rounded-2xl text-slate-500 hover:border-indigo-400 hover:text-indigo-600 transition-all"
                >
                  <Mail className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LetterHistory;

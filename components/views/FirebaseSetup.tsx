
import React from 'react';
import { ShieldAlert, ExternalLink, Code, Terminal, CheckCircle2 } from 'lucide-react';

const FirebaseSetup: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-10 border-b border-slate-100 bg-amber-50/50">
          <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
            <ShieldAlert className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Firebase Configuration Required</h1>
          <p className="text-slate-600 leading-relaxed">
            Your application is ready, but it's not connected to a backend yet. Please provide your Firebase credentials to enable authentication and data storage.
          </p>
        </div>

        <div className="p-10 space-y-8">
          <section className="space-y-4">
            <h2 className="flex items-center text-lg font-bold text-slate-900">
              <span className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-3 text-sm">1</span>
              Create a Firebase Project
            </h2>
            <p className="text-slate-500 pl-11">
              Go to the <a href="https://console.firebase.google.com/" target="_blank" className="text-indigo-600 hover:underline font-medium inline-flex items-center">Firebase Console <ExternalLink className="w-3 h-3 ml-1" /></a> and create a new project.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center text-lg font-bold text-slate-900">
              <span className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-3 text-sm">2</span>
              Register a Web App
            </h2>
            <p className="text-slate-500 pl-11">
              Click the <Code className="w-4 h-4 inline mx-1" /> icon to add a Web App. Copy the <code>firebaseConfig</code> object provided in the setup instructions.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center text-lg font-bold text-slate-900">
              <span className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-3 text-sm">3</span>
              Update your code
            </h2>
            <div className="pl-11">
              <div className="bg-slate-900 rounded-2xl p-4 font-mono text-xs text-indigo-300 overflow-x-auto">
                <p className="text-slate-500 mb-2">// services/firebase.ts</p>
                <p>const firebaseConfig = {'{'}</p>
                <p className="pl-4">apiKey: "YOUR_API_KEY",</p>
                <p className="pl-4">authDomain: "...",</p>
                <p className="pl-4 text-white font-bold">// ... Paste the rest here</p>
                <p>{'};'}</p>
              </div>
              <p className="mt-4 text-sm text-slate-500 italic">
                Note: Don't forget to enable <strong>Email/Password</strong> and <strong>Google</strong> authentication in the Firebase "Authentication" tab, and create a <strong>Cloud Firestore</strong> database.
              </p>
            </div>
          </section>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
             <div className="flex items-center text-slate-400 text-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                <span>Once updated, the app will refresh automatically.</span>
             </div>
             <button 
               onClick={() => window.location.reload()}
               className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-colors"
             >
               Retry Connection
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FirebaseSetup;

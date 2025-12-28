import dynamic from 'next/dynamic';
import React from 'react';

// Use dynamic import with ssr: false to prevent Next.js from trying to render the SPA on the server
// This avoids issues with React Router (HashRouter) and browser-only APIs
const App = dynamic(() => import('../App'), { ssr: false });

export default function Home() {
    return <App />;
}

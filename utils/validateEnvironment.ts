
/**
 * Utility to verify if the current environment supports Firebase Authentication.
 */
export const validateFirebaseEnvironment = () => {
  const isBrowser = typeof window !== 'undefined';
  const protocol = isBrowser ? window.location.protocol : '';
  
  // Firebase Auth requires http: or https: for production.
  // We allow blob: and about: only to let the UI render in sandboxed previews.
  const isSupportedProtocol = ['http:', 'https:', 'chrome-extension:', 'blob:', 'about:'].includes(protocol);
  const isProductionProtocol = ['http:', 'https:'].includes(protocol);
  
  const isLocalStorageAvailable = (() => {
    try {
      if (typeof localStorage === 'undefined') return false;
      const testKey = '__firebase_test__';
      localStorage.setItem(testKey, testKey);
      localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  })();

  const isLocalhost = isBrowser && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  
  const isValid = isBrowser && isSupportedProtocol && isLocalStorageAvailable;
  
  let errorMessage = null;
  if (!isSupportedProtocol) {
    errorMessage = `Invalid protocol: ${protocol}. Firebase Auth requires http: or https:.`;
  } else if (!isLocalStorageAvailable) {
    errorMessage = "Web Storage (localStorage) is disabled or not supported.";
  } else if (!isProductionProtocol && isBrowser) {
    // We don't block the app, but we warn that Auth will likely fail.
    console.warn(`[Firebase Warning] You are on ${protocol}. Sign-in will only work on http://localhost:3000 or your production domain https://coverforever.online`);
  }

  return {
    isBrowser,
    isSecureProtocol: isSupportedProtocol,
    isLocalStorageAvailable,
    isLocalhost,
    isValid,
    error: errorMessage
  };
};

export const getDebugInfo = () => {
  if (typeof window === 'undefined') return { ssr: true };
  return {
    protocol: window.location.protocol,
    host: window.location.host,
    userAgent: navigator.userAgent,
    localStorage: typeof localStorage !== 'undefined' ? 'Available' : 'Missing',
  };
};

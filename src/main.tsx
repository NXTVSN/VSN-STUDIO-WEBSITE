import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import SeoLanding from './SeoLanding.tsx';
import ThankYou from './ThankYou.tsx';
import PrivacyPolicy from './PrivacyPolicy.tsx';
import TermsOfService from './TermsOfService.tsx';
import Contact from './Contact.tsx';
import Guides from './Guides.tsx';
import './index.css';

// Tolerate a trailing slash (/campaign/ behaves like /campaign).
const path = window.location.pathname.replace(/\/+$/, '') || '/';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {path === '/campaign' ? <SeoLanding /> : 
     path.startsWith('/thank-you') ? <ThankYou /> : 
     path === '/privacy-policy' ? <PrivacyPolicy /> : 
     path === '/terms' ? <TermsOfService /> : 
     path === '/contact' ? <Contact /> : 
     path === '/guides' ? <Guides /> : 
     <App />}
  </StrictMode>,
);

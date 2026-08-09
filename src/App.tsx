import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { LandingPage } from '@/pages/LandingPage';
import { InterviewPage } from '@/pages/InterviewPage';
import { FeedbackPage } from '@/pages/FeedbackPage';
import { CandidatePage } from '@/pages/CandidatePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { InterviewProvider } from '@/lib/services/interviewContext';

function App() {
  const location = useLocation();

  const hideNav = location.pathname === '/interview';

  return (
    <InterviewProvider>
      {!hideNav && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/candidates" element={<CandidatePage />} />
          <Route path="/interview" element={<InterviewPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>
    </InterviewProvider>
  );
}

export default App;

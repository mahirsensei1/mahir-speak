import { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import LandingHero from './components/LandingHero';
import DashboardView from './components/DashboardView';
import RoadmapView from './components/RoadmapView';
import StudyMode from './components/StudyMode';
import DrillMode from './components/DrillMode';
import WeeklyExam from './components/WeeklyExam';
import AboutCreator from './components/AboutCreator';
import Footer from './components/Footer';
import SupportModal from './components/SupportModal';
import { getWeekData } from './data/curriculum';
import { useAppState } from './hooks/useAppState';

export default function App() {
  const {
    theme,
    toggleTheme,
    lang,
    setLang,
    user,
    handleGoogleSignIn,
    handleSignOut,
    updateDisplayName,
    progress,
    isDayCompleted,
    isDayUnlocked,
    isWeeklyExamUnlocked,
    getRemainingCooldownMs,
    completeDay,
    completeWeeklyExam,
    resetProgress,
  } = useAppState();

  // 'home' (single-page smooth scroll) | 'study' | 'drill' | 'exam'
  const [activeView, setActiveView] = useState('home');
  const [activeSection, setActiveSection] = useState('hero');
  const [activeWeekNumber, setActiveWeekNumber] = useState(1);
  const [activeDayNumber, setActiveDayNumber] = useState(1);
  const [supportOpen, setSupportOpen] = useState(false);
  const scrollLockUntilRef = useRef(0);

  useEffect(() => {
    if (activeView !== 'home') return;

    const sectionIds = ['hero', 'dashboard', 'roadmap', 'about'];
    const handleScroll = () => {
      if (Date.now() < scrollLockUntilRef.current) return;
      const scrollMarker = window.scrollY + 180;
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeView]);

  const completedDaysCount = Object.keys(progress.completedDays || {}).length;
  const activeWeekData = getWeekData(activeWeekNumber) || getWeekData(1);

  const activeDayData =
    activeWeekData.days.find((d) => d.dayNumber === activeDayNumber) || activeWeekData.days[0];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    scrollLockUntilRef.current = Date.now() + 800;

    if (activeView !== 'home') {
      setActiveView('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenDay = (dayNumber) => {
    setActiveDayNumber(dayNumber);
    setActiveView('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A] transition-colors duration-200 dark:bg-[#0B1120] dark:text-slate-100">
      <Navbar
        activeView={activeView}
        activeSection={activeView === 'home' ? activeSection : 'dashboard'}
        onNavigateSection={scrollToSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onSetLang={setLang}
        user={user}
        onSignIn={handleGoogleSignIn}
        onSignOut={handleSignOut}
        onOpenSupport={() => setSupportOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <div id="hero">
              <LandingHero
                lang={lang}
                completedCount={completedDaysCount}
                onStartLearning={() => scrollToSection('dashboard')}
                onViewRoadmap={() => scrollToSection('roadmap')}
              />
            </div>

            <div id="dashboard" className="scroll-mt-20 border-t border-slate-200/70 dark:border-slate-800/70">
              <DashboardView
                lang={lang}
                onSetLang={setLang}
                user={user}
                onUpdateDisplayName={updateDisplayName}
                weekNumber={activeWeekNumber}
                onChangeWeek={setActiveWeekNumber}
                progress={progress}
                isDayCompleted={isDayCompleted}
                isDayUnlocked={isDayUnlocked}
                isWeeklyExamUnlocked={isWeeklyExamUnlocked}
                getRemainingCooldownMs={getRemainingCooldownMs}
                onSelectDay={handleOpenDay}
                onSelectWeeklyExam={() => {
                  setActiveView('exam');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onViewRoadmap={() => scrollToSection('roadmap')}
              />
            </div>

            <div id="roadmap" className="scroll-mt-20 border-t border-slate-200/70 dark:border-slate-800/70">
              <RoadmapView
                lang={lang}
                completedDaysCount={completedDaysCount}
                onSelectWeek={(weekNum) => {
                  setActiveWeekNumber(weekNum);
                  scrollToSection('dashboard');
                }}
                onBack={() => scrollToSection('dashboard')}
              />
            </div>

            <div id="about" className="scroll-mt-20">
              <AboutCreator lang={lang} />
            </div>
          </>
        )}

        {activeView === 'study' && (
          <StudyMode
            lang={lang}
            dayData={activeDayData}
            onBack={() => scrollToSection('dashboard')}
            onStartDrill={() => {
              setActiveView('drill');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'drill' && (
          <DrillMode
            lang={lang}
            dayData={activeDayData}
            onBackToStudy={() => setActiveView('study')}
            onCompleteDay={(dayNum, score) => completeDay(activeWeekNumber, dayNum, score, 50)}
            onGoDashboard={() => scrollToSection('dashboard')}
          />
        )}

        {activeView === 'exam' && (
          <WeeklyExam
            lang={lang}
            user={user}
            weekData={activeWeekData}
            existingResult={progress.weeklyExams?.[`w${activeWeekNumber}`]}
            onBack={() => scrollToSection('dashboard')}
            onSaveResult={(result) => completeWeeklyExam(activeWeekNumber, result)}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onResetProgress={resetProgress}
      />

      <SupportModal
        isOpen={supportOpen}
        onClose={() => setSupportOpen(false)}
        lang={lang}
      />
    </div>
  );
}

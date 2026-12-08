import { useState } from 'react';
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
import { WEEK_1_DATA } from './data/curriculum';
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
    progress,
    isDayCompleted,
    isDayUnlocked,
    isWeeklyExamUnlocked,
    getRemainingCooldownMs,
    completeDay,
    completeWeeklyExam,
    resetProgress,
  } = useAppState();

  const [activeView, setActiveView] = useState('landing');
  const [activeDayNumber, setActiveDayNumber] = useState(1);
  const [supportOpen, setSupportOpen] = useState(false);

  const completedDaysCount = WEEK_1_DATA.days.filter((d) =>
    isDayCompleted(1, d.dayNumber)
  ).length;

  const activeDayData =
    WEEK_1_DATA.days.find((d) => d.dayNumber === activeDayNumber) || WEEK_1_DATA.days[0];

  const handleOpenDay = (dayNumber) => {
    setActiveDayNumber(dayNumber);
    setActiveView('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A] transition-colors duration-200 dark:bg-[#0B1120] dark:text-slate-100">
      <Navbar
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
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
        {activeView === 'landing' && (
          <LandingHero
            lang={lang}
            completedCount={completedDaysCount}
            onStartLearning={() => setActiveView('dashboard')}
            onViewRoadmap={() => setActiveView('roadmap')}
          />
        )}

        {activeView === 'dashboard' && (
          <DashboardView
            lang={lang}
            onSetLang={setLang}
            user={user}
            progress={progress}
            isDayCompleted={isDayCompleted}
            isDayUnlocked={isDayUnlocked}
            isWeeklyExamUnlocked={isWeeklyExamUnlocked}
            getRemainingCooldownMs={getRemainingCooldownMs}
            onSelectDay={handleOpenDay}
            onSelectWeeklyExam={() => setActiveView('exam')}
            onViewRoadmap={() => setActiveView('roadmap')}
          />
        )}

        {activeView === 'roadmap' && (
          <RoadmapView
            lang={lang}
            completedDaysCount={completedDaysCount}
            onOpenWeek1={() => setActiveView('dashboard')}
            onBack={() => setActiveView('dashboard')}
          />
        )}

        {activeView === 'study' && (
          <StudyMode
            lang={lang}
            dayData={activeDayData}
            onBack={() => setActiveView('dashboard')}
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
            onCompleteDay={(dayNum, score) => completeDay(1, dayNum, score, 50)}
            onGoDashboard={() => setActiveView('dashboard')}
          />
        )}

        {activeView === 'exam' && (
          <WeeklyExam
            lang={lang}
            user={user}
            examData={WEEK_1_DATA.weeklyExam}
            existingResult={progress.weeklyExams?.w1}
            onBack={() => setActiveView('dashboard')}
            onSaveResult={(result) => completeWeeklyExam(1, result)}
          />
        )}
      </main>

      {(activeView === 'landing' || activeView === 'dashboard') && (
        <AboutCreator lang={lang} onOpenSupport={() => setSupportOpen(true)} />
      )}

      <Footer
        lang={lang}
        onResetProgress={resetProgress}
        onOpenSupport={() => setSupportOpen(true)}
      />

      <SupportModal
        isOpen={supportOpen}
        onClose={() => setSupportOpen(false)}
        lang={lang}
      />
    </div>
  );
}

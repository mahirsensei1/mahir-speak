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

  const [activeView, setActiveView] = useState('landing');
  const [activeWeekNumber, setActiveWeekNumber] = useState(1);
  const [activeDayNumber, setActiveDayNumber] = useState(1);
  const [supportOpen, setSupportOpen] = useState(false);

  const completedDaysCount = Object.keys(progress.completedDays || {}).length;
  const activeWeekData = getWeekData(activeWeekNumber) || getWeekData(1);

  const activeDayData =
    activeWeekData.days.find((d) => d.dayNumber === activeDayNumber) || activeWeekData.days[0];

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
            onUpdateDisplayName={updateDisplayName}
            weekNumber={activeWeekNumber}
            onChangeWeek={setActiveWeekNumber}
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
            onSelectWeek={(weekNum) => {
              setActiveWeekNumber(weekNum);
              setActiveView('dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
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
            onCompleteDay={(dayNum, score) => completeDay(activeWeekNumber, dayNum, score, 50)}
            onGoDashboard={() => setActiveView('dashboard')}
          />
        )}

        {activeView === 'exam' && (
          <WeeklyExam
            lang={lang}
            user={user}
            weekData={activeWeekData}
            existingResult={progress.weeklyExams?.[`w${activeWeekNumber}`]}
            onBack={() => setActiveView('dashboard')}
            onSaveResult={(result) => completeWeeklyExam(activeWeekNumber, result)}
          />
        )}
      </main>

      {(activeView === 'landing' || activeView === 'dashboard') && (
        <AboutCreator lang={lang} />
      )}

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

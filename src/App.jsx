import { useCallback, useEffect, useState } from 'react';
import { DEPARTMENTS } from './data/hospitalData';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { useSectionReveal } from './hooks/useSectionReveal';
import EmergencyStrip from './components/EmergencyStrip';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AppointmentSection from './components/AppointmentSection';
import HospitalOverview from './components/HospitalOverview';
import DepartmentsSection from './components/DepartmentsSection';
import DoctorsSection from './components/DoctorsSection';
import DoctorModal from './components/DoctorModal';
import TreatmentsSection from './components/TreatmentsSection';
import PricingSection from './components/PricingSection';
import InfrastructureSection from './components/InfrastructureSection';
import PatientInfoSection from './components/PatientInfoSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import RateListPage from './components/RateListPage';
import Footer from './components/Footer';

function getInitialPage() {
  if (typeof window === 'undefined') return 'home';
  if (
    window.location.pathname === '/rate-list' ||
    window.location.hash === '#rate-list'
  ) {
    return 'rate-list';
  }
  return 'home';
}

function HospitalShell({ activePage, setActivePage }) {
  const { t } = useLanguage();
  useSectionReveal(activePage);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState(DEPARTMENTS[0].id);
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [modalDoctorId, setModalDoctorId] = useState(null);
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [pendingScrollId, setPendingScrollId] = useState(null);

  useEffect(() => {
    if (activePage === 'home' && pendingScrollId) {
      const id = pendingScrollId;
      setPendingScrollId(null);
      requestAnimationFrame(() => {
        if (id === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }, [activePage, pendingScrollId]);

  const openRateListPage = useCallback(() => {
    setActivePage('rate-list');
    if (window.location.pathname !== '/rate-list') {
      window.history.pushState({}, '', '/rate-list');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setActivePage]);

  const navigate = useCallback(
    (target) => {
      if (target?.route === '/rate-list') {
        openRateListPage();
        return;
      }

      const sectionId = target?.href ? target.href.replace(/^#/, '') : 'top';
      if (activePage !== 'home') {
        window.history.pushState({}, '', sectionId === 'top' ? '/' : `/#${sectionId}`);
        setPendingScrollId(sectionId);
        setActivePage('home');
        return;
      }

      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [activePage, openRateListPage, setActivePage]
  );

  const jumpToBooking = useCallback(
    (departmentId = null, doctorId = null) => {
      if (departmentId) {
        setSelectedDepartmentId(departmentId);
      }
      if (doctorId !== null) {
        setSelectedDoctorId(doctorId);
      }
      setFocusTrigger((prev) => prev + 1);

      if (activePage !== 'home') {
        window.history.pushState({}, '', '/#appointment');
        setPendingScrollId('appointment');
        setActivePage('home');
        return;
      }

      const section = document.getElementById('appointment');
      section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [activePage, setActivePage]
  );

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skipLink}
      </a>

      <EmergencyStrip />

      <Header
        activePage={activePage}
        onNavigate={navigate}
        onJumpToBooking={() => jumpToBooking()}
      />

      <main id="main">
        {activePage === 'rate-list' ? (
          <RateListPage
            onBackHome={() => navigate({ route: '/', href: '#top' })}
            onBookService={(deptId) => jumpToBooking(deptId, '')}
          />
        ) : (
          <>
            <HeroSection onJumpToBooking={() => jumpToBooking()} />

            <AppointmentSection
              selectedDepartmentId={selectedDepartmentId}
              selectedDoctorId={selectedDoctorId}
              onDepartmentSelect={setSelectedDepartmentId}
              onDoctorSelect={setSelectedDoctorId}
              focusTrigger={focusTrigger}
            />

            <HospitalOverview />

            <DepartmentsSection
              onBookDepartment={(deptId, docId) => jumpToBooking(deptId, docId)}
              onOpenDoctor={setModalDoctorId}
            />

            <DoctorsSection
              onOpenDoctor={setModalDoctorId}
              onSelectForBooking={(deptId, docId) => jumpToBooking(deptId, docId)}
            />

            <TreatmentsSection />

            <PricingSection
              onJumpToBooking={() => jumpToBooking()}
              onOpenRateList={openRateListPage}
            />

            <InfrastructureSection />

            <PatientInfoSection onOpenRateList={openRateListPage} />

            <TestimonialsSection />

            <ContactSection />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />

      <DoctorModal
        doctorId={modalDoctorId}
        onClose={() => setModalDoctorId(null)}
        onBookDoctor={(deptId, docId) => jumpToBooking(deptId, docId)}
      />
    </>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getInitialPage());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <LanguageProvider activePage={activePage}>
      <HospitalShell activePage={activePage} setActivePage={setActivePage} />
    </LanguageProvider>
  );
}

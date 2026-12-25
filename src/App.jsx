import { useCallback, useState } from 'react';
import { DEPARTMENTS } from './data/hospitalData';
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
import Footer from './components/Footer';

export default function App() {
  const [selectedDepartmentId, setSelectedDepartmentId] = useState(DEPARTMENTS[0].id);
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [modalDoctorId, setModalDoctorId] = useState(null);
  const [focusTrigger, setFocusTrigger] = useState(0);

  const jumpToBooking = useCallback((departmentId = null, doctorId = null) => {
    if (departmentId) {
      setSelectedDepartmentId(departmentId);
    }
    if (doctorId !== null) {
      setSelectedDoctorId(doctorId);
    }
    setFocusTrigger((prev) => prev + 1);
    const section = document.getElementById('appointment');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <Header onJumpToBooking={() => jumpToBooking()} />

      <main id="main">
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
          activeDepartmentId={selectedDepartmentId}
          onSelectDepartment={setSelectedDepartmentId}
          onBookDepartment={(deptId, docId) => jumpToBooking(deptId, docId)}
          onOpenDoctor={setModalDoctorId}
        />

        <DoctorsSection
          onOpenDoctor={setModalDoctorId}
          onSelectForBooking={(deptId, docId) => jumpToBooking(deptId, docId)}
        />

        <TreatmentsSection />

        <PricingSection onJumpToBooking={() => jumpToBooking()} />

        <InfrastructureSection />

        <PatientInfoSection />

        <TestimonialsSection />

        <ContactSection />
      </main>

      <Footer onSelectDepartment={setSelectedDepartmentId} />

      <DoctorModal
        doctorId={modalDoctorId}
        onClose={() => setModalDoctorId(null)}
        onBookDoctor={(deptId, docId) => jumpToBooking(deptId, docId)}
      />
    </>
  );
}

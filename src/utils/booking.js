import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from '../data/hospitalData.js';

export function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(isoDate) {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function validateAppointmentField(field, value, todayIso = getTodayIsoDate()) {
  const trimmed = String(value || '').trim();

  switch (field) {
    case 'patientName': {
      if (!trimmed) {
        return 'Enter the patient’s full name so our front desk can prepare the visit summary.';
      }
      if (trimmed.length < 2) {
        return 'Patient name must be at least two characters.';
      }
      if (!/^[\p{L}\s.'-]+$/u.test(trimmed)) {
        return 'Use letters, spaces, full stops, or apostrophes in the patient name.';
      }
      return '';
    }

    case 'phone': {
      if (!trimmed) {
        return 'Enter a contact phone number for appointment coordination.';
      }
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        return 'Enter a valid 10 to 15 digit phone number, including area or country code.';
      }
      return '';
    }

    case 'departmentId': {
      if (!trimmed) {
        return 'Choose a clinical department for this consultation.';
      }
      const valid = DEPARTMENTS.some((dept) => dept.id === trimmed);
      return valid ? '' : 'Select one of the listed hospital departments.';
    }

    case 'date': {
      if (!trimmed) {
        return 'Select a preferred consultation date.';
      }
      if (trimmed < todayIso) {
        return 'Choose today or an upcoming calendar date.';
      }
      return '';
    }

    default:
      return '';
  }
}

export function validateAppointmentForm(values) {
  const todayIso = getTodayIsoDate();
  const errors = {
    patientName: validateAppointmentField('patientName', values.patientName, todayIso),
    phone: validateAppointmentField('phone', values.phone, todayIso),
    departmentId: validateAppointmentField('departmentId', values.departmentId, todayIso),
    date: validateAppointmentField('date', values.date, todayIso),
  };

  const hasErrors = Object.values(errors).some(Boolean);
  return { errors, isValid: !hasErrors };
}

export function buildWhatsAppBookingUrl(details) {
  const department = DEPARTMENTS.find((d) => d.id === details.departmentId);
  const doctor = DOCTORS.find((doc) => doc.id === details.doctorId);

  const lines = [
    `Hello ${HOSPITAL_INFO.name} Appointment Desk (Demo Inquiry),`,
    `Patient Name: ${details.patientName.trim()}`,
    `Phone: ${details.phone.trim()}`,
    `Department: ${department ? department.name : 'General Inquiry'}`,
    `Preferred Specialist: ${doctor ? doctor.name : 'First available specialist'}`,
    `Visit Type: ${details.visitType || 'Outpatient Consultation'}`,
    `Preferred Date: ${formatReadableDate(details.date)}`,
  ];

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${HOSPITAL_INFO.phones.whatsappNumber}?text=${encoded}`;
}

export function buildWhatsAppGeneralUrl(topic = '') {
  const text = topic
    ? `Hello ${HOSPITAL_INFO.name} Desk (Demo Inquiry), I would like information regarding ${topic}.`
    : `Hello ${HOSPITAL_INFO.name} Desk (Demo Inquiry), I would like assistance with an outpatient consultation.`;
  return `https://wa.me/${HOSPITAL_INFO.phones.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

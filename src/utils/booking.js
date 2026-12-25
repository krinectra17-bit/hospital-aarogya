import { DEPARTMENTS, HOSPITAL_INFO } from '../data/hospitalData.js';
import { getClinicalData } from '../i18n/clinicalData.js';
import { UI_TEXT } from '../i18n/ui.js';

const VALID_DEPARTMENT_IDS = new Set([
  ...DEPARTMENTS.map((dept) => dept.id),
  'oncology',
  'emergency',
]);

const LOCALE_BY_LANG = {
  en: 'en-IN',
  mr: 'mr-IN',
  hi: 'hi-IN',
};

export function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(isoDate, language = 'en') {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString(LOCALE_BY_LANG[language] || 'en-IN', {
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
        return 'patientNameRequired';
      }
      if (trimmed.length < 2) {
        return 'patientNameMinLength';
      }
      if (!/^[\p{L}\p{M}\s.'-]+$/u.test(trimmed)) {
        return 'patientNameInvalidChars';
      }
      return '';
    }

    case 'phone': {
      if (!trimmed) {
        return 'phoneRequired';
      }
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        return 'phoneInvalid';
      }
      return '';
    }

    case 'departmentId': {
      if (!trimmed) {
        return 'departmentRequired';
      }
      return VALID_DEPARTMENT_IDS.has(trimmed) ? '' : 'departmentInvalid';
    }

    case 'date': {
      if (!trimmed) {
        return 'dateRequired';
      }
      if (trimmed < todayIso) {
        return 'datePast';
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

export function resolveDepartmentLabel(departmentId, language = 'en') {
  const ui = UI_TEXT[language] || UI_TEXT.en;
  const clinical = getClinicalData(language);
  const dept = clinical.departments.find((d) => d.id === departmentId);
  if (dept) return dept.name;
  if (departmentId === 'oncology') return ui.appointment.oncologyOption;
  if (departmentId === 'emergency') return ui.appointment.emergencyOption;
  return ui.appointment.whatsapp.generalInquiryDept;
}

export function buildWhatsAppBookingUrl(details, language = 'en') {
  const ui = UI_TEXT[language] || UI_TEXT.en;
  const clinical = getClinicalData(language);
  const wa = ui.appointment.whatsapp;

  const deptLabel = resolveDepartmentLabel(details.departmentId, language);
  const doctor = clinical.doctors.find((doc) => doc.id === details.doctorId);
  const visitLabel =
    ui.appointment.visitTypes[details.visitType] ||
    details.visitType ||
    wa.defaultVisitType;

  const lines = [
    wa.bookingGreeting,
    `${wa.patientName}: ${String(details.patientName || '').trim()}`,
    `${wa.phone}: ${String(details.phone || '').trim()}`,
    `${wa.department}: ${deptLabel}`,
    `${wa.specialist}: ${doctor ? doctor.name : wa.firstAvailableDoctor}`,
    `${wa.visitType}: ${visitLabel}`,
    `${wa.date}: ${formatReadableDate(details.date, language)}`,
  ];

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${HOSPITAL_INFO.phones.whatsappNumber}?text=${encoded}`;
}

export function buildWhatsAppGeneralUrl(topic = '', language = 'en') {
  const ui = UI_TEXT[language] || UI_TEXT.en;
  const wa = ui.appointment.whatsapp;
  const text = topic
    ? wa.generalWithTopic.replace('{topic}', topic)
    : wa.generalDefault;
  return `https://wa.me/${HOSPITAL_INFO.phones.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export type ServiceVisualId =
  | 'whitening'
  | 'cleaning'
  | 'implant'
  | 'aligners'
  | 'hydration'
  | 'diagnostics';

export type ServiceCategory =
  | 'Todos'
  | 'Odontología'
  | 'Estética Facial'
  | 'Preventivo'
  | 'Restaurativo';

export interface Specialist {
  id: string;
  name: string;
  role: string;
  location: string;
  consultationFee: number;
  avatarVariant: 'emma' | 'marcus' | 'sofia' | 'daniel';
  bio: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: Exclude<ServiceCategory, 'Todos'>;
  visualId: ServiceVisualId;
  startingPrice: number;
  desde?: boolean;
  consultationFee: number;
  description: string;
  recommendedSpecialistId: string;
  popular?: boolean;
}

export interface DateOption {
  id: string;
  dayName: string;
  dayNumber: string;
  month: string;
  fullDate: string;
  unavailableSlots: string[];
}

export type AppointmentType = 'in-person' | 'video';

export interface Appointment {
  id: string;
  specialistId: string;
  serviceId: string;
  serviceTitle: string;
  dateLabel: string;
  timeSlot: string;
  type: AppointmentType;
  totalAmount: number;
  status: 'Confirmada' | 'Completada' | 'Cancelada';
  notes?: string;
}

export interface MessageEntry {
  id: string;
  sender: 'clinic' | 'user';
  text: string;
  time: string;
}

export interface MessageThread {
  id: string;
  specialistId: string;
  senderName: string;
  role: string;
  unread: number;
  lastTime: string;
  messages: MessageEntry[];
}

export interface WellnessOffer {
  id: string;
  title: string;
  subtitle: string;
  discountAmount: number;
  code: string;
  validUntil: string;
  serviceId: string;
}

export interface ClinicNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export type MainTab = 'home' | 'services' | 'messages' | 'offers' | 'profile' | 'routine';

export type RoutineFocus = 'Combinada' | 'Dental' | 'Estética Facial' | 'Post-Blanqueamiento';

export interface RoutineTask {
  id: string;
  title: string;
  tip: string;
  timeOfDay: 'Mañana' | 'Tarde' | 'Noche';
  area: 'Higiene Dental' | 'Estética Facial';
  focuses: RoutineFocus[];
  completed: boolean;
  custom?: boolean;
}

export type ScreenRoute =
  | { view: 'onboarding' }
  | { view: 'main'; tab: MainTab }
  | { view: 'service-detail'; serviceId: string }
  | { view: 'booking'; serviceId?: string; specialistId?: string; appliedDiscount?: number; promoCode?: string };

export type Lang = 'en' | 'te';

export type Screen = 'login' | 'register' | 'home' | 'contacts' | 'alerts' | 'settings';

export type AlertType = 'sos' | 'voice' | 'checkin' | 'test';

export type AlertStatus = 'active' | 'resolved';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  createdAt: string;
}

export interface TrustedContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  isPrimary: boolean;
  lastNotifiedAt?: string;
}

export interface SafetyAlert {
  id: string;
  type: AlertType;
  status: AlertStatus;
  title: string;
  detail: string;
  timestamp: string;
  location?: string;
  notifiedContacts: string[];
}

export interface SafetySettings {
  voicePhrase: string;
  sosCountdownSeconds: 3 | 5 | 10;
  autoShareLocation: boolean;
  sirenEnabled: boolean;
  voiceMonitoring: boolean;
}

export interface WalkTimer {
  active: boolean;
  durationMinutes: number;
  endTime: number | null;
  destination: string;
}

export interface AppData {
  lang: Lang;
  accounts: UserAccount[];
  currentUserId: string | null;
  contacts: TrustedContact[];
  alerts: SafetyAlert[];
  settings: SafetySettings;
  walkTimer: WalkTimer;
}

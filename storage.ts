import type { AppData } from './types';

export const STORAGE_KEY = 'sheguard_app_data_v1';

export function createSeedData(): AppData {
  const now = Date.now();
  return {
    lang: 'en',
    accounts: [
      {
        id: 'user-ananya',
        name: 'Ananya Reddy',
        email: 'ananya.reddy@gmail.com',
        phone: '+91 98480 22310',
        password: 'password123',
        createdAt: new Date(now - 1000 * 60 * 60 * 24 * 14).toISOString(),
      },
    ],
    currentUserId: null,
    contacts: [
      {
        id: 'contact-1',
        name: 'Lakshmi Reddy',
        relationship: 'Mother',
        phone: '+91 98480 11220',
        isPrimary: true,
        lastNotifiedAt: new Date(now - 1000 * 60 * 60 * 26).toISOString(),
      },
      {
        id: 'contact-2',
        name: 'Kavya Nair',
        relationship: 'Sister',
        phone: '+91 98490 44551',
        isPrimary: true,
      },
      {
        id: 'contact-3',
        name: 'Meera Krishnan',
        relationship: 'Friend',
        phone: '+91 97011 88992',
        isPrimary: false,
      },
    ],
    alerts: [
      {
        id: 'alert-1',
        type: 'checkin',
        status: 'resolved',
        title: 'Safe Walk completed · Home',
        detail: 'Arrived home safely from Madhapur Metro after a 20 min walk.',
        timestamp: new Date(now - 1000 * 60 * 60 * 6).toISOString(),
        location: '17.4483, 78.3915',
        notifiedContacts: ['Lakshmi Reddy'],
      },
      {
        id: 'alert-2',
        type: 'test',
        status: 'resolved',
        title: 'Test alert sent to Lakshmi Reddy',
        detail: 'Weekly check to confirm contact details and SMS link formatting.',
        timestamp: new Date(now - 1000 * 60 * 60 * 26).toISOString(),
        notifiedContacts: ['Lakshmi Reddy'],
      },
      {
        id: 'alert-3',
        type: 'voice',
        status: 'resolved',
        title: 'Voice phrase test verified',
        detail: 'Confirmed trigger phrase "Help me" initiates the 5-second countdown.',
        timestamp: new Date(now - 1000 * 60 * 60 * 52).toISOString(),
        notifiedContacts: ['Lakshmi Reddy', 'Kavya Nair'],
      },
    ],
    settings: {
      voicePhrase: 'Help me',
      sosCountdownSeconds: 5,
      autoShareLocation: true,
      sirenEnabled: true,
      voiceMonitoring: true,
    },
    walkTimer: {
      active: false,
      durationMinutes: 15,
      endTime: null,
      destination: '',
    },
  };
}

export function loadAppData(): AppData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createSeedData();
    }
    const parsed = JSON.parse(raw) as Partial<AppData>;
    const seed = createSeedData();
    return {
      lang: parsed.lang === 'te' ? 'te' : 'en',
      accounts: Array.isArray(parsed.accounts) && parsed.accounts.length > 0 ? parsed.accounts : seed.accounts,
      currentUserId: typeof parsed.currentUserId === 'string' ? parsed.currentUserId : null,
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : seed.contacts,
      alerts: Array.isArray(parsed.alerts) ? parsed.alerts : seed.alerts,
      settings: {
        ...seed.settings,
        ...(parsed.settings ?? {}),
      },
      walkTimer: {
        ...seed.walkTimer,
        ...(parsed.walkTimer ?? {}),
      },
    };
  } catch {
    return createSeedData();
  }
}

export function saveAppData(data: AppData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

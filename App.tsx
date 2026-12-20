import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { translations } from './i18n';
import { createSeedData, loadAppData, saveAppData } from './storage';
import type {
  AlertType,
  AppData,
  Lang,
  SafetyAlert,
  SafetySettings,
  Screen,
  TrustedContact,
  UserAccount,
} from './types';
import { AppShell } from './components/AppShell';
import { LoginScreen, RegisterScreen } from './components/AuthScreens';
import { HomeDashboard } from './components/HomeDashboard';
import { ContactsScreen } from './components/ContactsScreen';
import { AlertsScreen } from './components/AlertsScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { SosModal } from './components/SosModal';

const VALID_SCREENS: Screen[] = ['login', 'register', 'home', 'contacts', 'alerts', 'settings'];

function getInitialScreen(data: AppData): Screen {
  const hash = window.location.hash.replace('#', '') as Screen;
  if (VALID_SCREENS.includes(hash)) {
    if ((hash === 'home' || hash === 'contacts' || hash === 'alerts' || hash === 'settings') && !data.currentUserId) {
      return 'login';
    }
    return hash;
  }
  return data.currentUserId ? 'home' : 'login';
}

export default function App() {
  const [data, setData] = useState<AppData>(() => loadAppData());
  const [screen, setScreen] = useState<Screen>(() => getInitialScreen(data));
  const [toast, setToast] = useState<string>('');
  const [sosModalOpen, setSosModalOpen] = useState(false);
  const [sosReason, setSosReason] = useState<'manual' | 'voice' | 'walk_overdue'>('manual');
  const [nowMs, setNowMs] = useState(() => Date.now());
  const lastFiredAlertIdRef = useRef<string | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  const t = translations[data.lang];

  const currentUser = useMemo<UserAccount | null>(() => {
    if (!data.currentUserId) return null;
    return data.accounts.find((a) => a.id === data.currentUserId) ?? null;
  }, [data.accounts, data.currentUserId]);

  const activeAlertsCount = useMemo(
    () => data.alerts.filter((a) => a.status === 'active').length,
    [data.alerts]
  );

  // Persist to localStorage whenever data changes
  useEffect(() => {
    saveAppData(data);
  }, [data]);

  // Sync HTML title & lang attribute
  useEffect(() => {
    document.documentElement.lang = data.lang;
    const titleMap: Record<Screen, string> = {
      login: 'SheGuard — Welcome & Login',
      register: 'SheGuard — Sign Up',
      home: 'SheGuard — Safety Dashboard',
      contacts: 'SheGuard — Trusted Contacts',
      alerts: 'SheGuard — Alerts & History',
      settings: 'SheGuard — Profile & Settings',
    };
    document.title = titleMap[screen];
  }, [data.lang, screen]);

  // Hash navigation listener
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as Screen;
      if (!VALID_SCREENS.includes(hash)) return;
      if (
        (hash === 'home' || hash === 'contacts' || hash === 'alerts' || hash === 'settings') &&
        !data.currentUserId
      ) {
        setScreen('login');
        return;
      }
      setScreen(hash);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [data.currentUserId]);

  // Tick timer while Safe Walk is active
  useEffect(() => {
    if (!data.walkTimer.active || !data.walkTimer.endTime) return;
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [data.walkTimer.active, data.walkTimer.endTime]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimeoutRef.current !== null) {
      window.clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = window.setTimeout(() => {
      setToast('');
      toastTimeoutRef.current = null;
    }, 3000);
  }, []);

  const navigate = useCallback((target: Screen) => {
    setScreen(target);
    window.location.hash = `#${target}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLangChange = useCallback((lang: Lang) => {
    setData((prev) => ({ ...prev, lang }));
  }, []);

  const handleLoginSuccess = useCallback(
    (account: UserAccount) => {
      setData((prev) => ({ ...prev, currentUserId: account.id }));
      navigate('home');
    },
    [navigate]
  );

  const handleRegisterSuccess = useCallback(
    (account: UserAccount, initialContact?: { name: string; phone: string }) => {
      setData((prev) => {
        const nextContacts = initialContact
          ? [
              {
                id: `contact-${Date.now()}`,
                name: initialContact.name,
                relationship: 'Primary Contact',
                phone: initialContact.phone,
                isPrimary: true,
              },
              ...prev.contacts,
            ]
          : prev.contacts;
        return {
          ...prev,
          accounts: [...prev.accounts, account],
          currentUserId: account.id,
          contacts: nextContacts,
        };
      });
      navigate('home');
    },
    [navigate]
  );

  const handleSignOut = useCallback(() => {
    setData((prev) => ({ ...prev, currentUserId: null }));
    setSosModalOpen(false);
    navigate('login');
  }, [navigate]);

  const handleToggleVoiceMonitoring = useCallback(() => {
    setData((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        voiceMonitoring: !prev.settings.voiceMonitoring,
      },
    }));
  }, []);

  const handleTriggerSos = useCallback(
    (reason: 'manual' | 'voice' | 'walk_overdue' = 'manual') => {
      if (sosModalOpen) return;
      lastFiredAlertIdRef.current = null;
      setSosReason(reason);
      setSosModalOpen(true);
      if (reason === 'voice') {
        showToast(t.voiceDetectedToast);
      }
    },
    [sosModalOpen, showToast, t.voiceDetectedToast]
  );

  const handleSosFired = useCallback(
    (location?: string) => {
      setData((prev) => {
        // Patch location onto already-created SOS alert when geolocation resolves asynchronously
        if (lastFiredAlertIdRef.current) {
          if (!location) return prev;
          return {
            ...prev,
            alerts: prev.alerts.map((a) =>
              a.id === lastFiredAlertIdRef.current ? { ...a, location } : a
            ),
          };
        }

        const alertId = `alert-${Date.now()}`;
        lastFiredAlertIdRef.current = alertId;
        const alertType: AlertType = sosReason === 'voice' ? 'voice' : 'sos';
        const titleMap: Record<typeof sosReason, string> = {
          manual: 'Emergency SOS triggered',
          voice: `Voice distress phrase detected ("${prev.settings.voicePhrase}")`,
          walk_overdue: `Safe Walk overdue${prev.walkTimer.destination ? ` · ${prev.walkTimer.destination}` : ''}`,
        };

        const notified = prev.contacts.map((c) => c.name);
        const nowIso = new Date().toISOString();

        const newAlert: SafetyAlert = {
          id: alertId,
          type: alertType,
          status: 'active',
          title: titleMap[sosReason],
          detail:
            notified.length > 0
              ? `Ready to alert ${notified.length} trusted contact${notified.length > 1 ? 's' : ''}.`
              : 'Logged locally. Add trusted contacts to share emergency links.',
          timestamp: nowIso,
          location,
          notifiedContacts: notified,
        };

        return {
          ...prev,
          alerts: [newAlert, ...prev.alerts],
          contacts: prev.contacts.map((c) => ({ ...c, lastNotifiedAt: nowIso })),
        };
      });
      showToast(t.sosLoggedToast);
    },
    [sosReason, showToast, t.sosLoggedToast]
  );

  const handleCloseActiveSos = useCallback(() => {
    const firedId = lastFiredAlertIdRef.current;
    if (firedId) {
      setData((prev) => ({
        ...prev,
        alerts: prev.alerts.map((a) =>
          a.id === firedId ? { ...a, status: 'resolved' } : a
        ),
      }));
    }
    lastFiredAlertIdRef.current = null;
    setSosModalOpen(false);
  }, []);

  const handleStartWalk = useCallback((minutes: number, destination: string) => {
    const endTime = Date.now() + minutes * 60 * 1000;
    setNowMs(Date.now());
    setData((prev) => ({
      ...prev,
      walkTimer: {
        active: true,
        durationMinutes: minutes,
        endTime,
        destination,
      },
    }));
  }, []);

  const handleExtendWalk = useCallback(() => {
    setData((prev) => {
      const base = Math.max(prev.walkTimer.endTime ?? Date.now(), Date.now());
      return {
        ...prev,
        walkTimer: {
          ...prev.walkTimer,
          endTime: base + 5 * 60 * 1000,
          durationMinutes: prev.walkTimer.durationMinutes + 5,
        },
      };
    });
  }, []);

  const handleCompleteWalk = useCallback(() => {
    setData((prev) => {
      const dest = prev.walkTimer.destination;
      const newAlert: SafetyAlert = {
        id: `alert-${Date.now()}`,
        type: 'checkin',
        status: 'resolved',
        title: `Safe Walk completed${dest ? ` · ${dest}` : ''}`,
        detail: `Marked safe after a ${prev.walkTimer.durationMinutes} min scheduled walk.`,
        timestamp: new Date().toISOString(),
        notifiedContacts: prev.contacts.filter((c) => c.isPrimary).map((c) => c.name),
      };
      return {
        ...prev,
        alerts: [newAlert, ...prev.alerts],
        walkTimer: {
          active: false,
          durationMinutes: 15,
          endTime: null,
          destination: '',
        },
      };
    });
    showToast(t.walkCompletedToast);
  }, [showToast, t.walkCompletedToast]);

  const handleSaveContact = useCallback(
    (contact: Omit<TrustedContact, 'id'>, existingId?: string) => {
      setData((prev) => {
        if (existingId) {
          return {
            ...prev,
            contacts: prev.contacts.map((c) =>
              c.id === existingId ? { ...c, ...contact } : c
            ),
          };
        }
        return {
          ...prev,
          contacts: [
            {
              ...contact,
              id: `contact-${Date.now()}`,
            },
            ...prev.contacts,
          ],
        };
      });
      showToast(t.contactSavedToast);
    },
    [showToast, t.contactSavedToast]
  );

  const handleDeleteContact = useCallback(
    (id: string) => {
      setData((prev) => ({
        ...prev,
        contacts: prev.contacts.filter((c) => c.id !== id),
      }));
      showToast(t.contactDeletedToast);
    },
    [showToast, t.contactDeletedToast]
  );

  const handleTogglePrimary = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      contacts: prev.contacts.map((c) =>
        c.id === id ? { ...c, isPrimary: !c.isPrimary } : c
      ),
    }));
  }, []);

  const handleSendTestAlert = useCallback(
    (contact: TrustedContact) => {
      const nowIso = new Date().toISOString();
      setData((prev) => ({
        ...prev,
        contacts: prev.contacts.map((c) =>
          c.id === contact.id ? { ...c, lastNotifiedAt: nowIso } : c
        ),
        alerts: [
          {
            id: `alert-${Date.now()}`,
            type: 'test',
            status: 'resolved',
            title: `Test alert sent to ${contact.name}`,
            detail: `Verified emergency contact phone ${contact.phone}.`,
            timestamp: nowIso,
            notifiedContacts: [contact.name],
          },
          ...prev.alerts,
        ],
      }));
      showToast(t.testAlertSent);
    },
    [showToast, t.testAlertSent]
  );

  const handleAddNote = useCallback(
    (note: { type: AlertType; title: string; detail: string; location?: string }) => {
      setData((prev) => ({
        ...prev,
        alerts: [
          {
            id: `alert-${Date.now()}`,
            type: note.type,
            status: note.type === 'sos' ? 'active' : 'resolved',
            title: note.title,
            detail: note.detail,
            timestamp: new Date().toISOString(),
            location: note.location,
            notifiedContacts: [],
          },
          ...prev.alerts,
        ],
      }));
      showToast(t.noteAddedToast);
    },
    [showToast, t.noteAddedToast]
  );

  const handleToggleAlertStatus = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      alerts: prev.alerts.map((a) =>
        a.id === id
          ? { ...a, status: a.status === 'active' ? 'resolved' : 'active' }
          : a
      ),
    }));
  }, []);

  const handleDeleteAlert = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      alerts: prev.alerts.filter((a) => a.id !== id),
    }));
  }, []);

  const handleClearResolved = useCallback(() => {
    setData((prev) => ({
      ...prev,
      alerts: prev.alerts.filter((a) => a.status !== 'resolved'),
    }));
  }, []);

  const handleUpdateProfile = useCallback(
    (updates: { name: string; email: string; phone: string }) => {
      setData((prev) => ({
        ...prev,
        accounts: prev.accounts.map((a) =>
          a.id === prev.currentUserId ? { ...a, ...updates } : a
        ),
      }));
      showToast(t.profileSavedToast);
    },
    [showToast, t.profileSavedToast]
  );

  const handleUpdateSettings = useCallback(
    (updates: Partial<SafetySettings>) => {
      setData((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...updates },
      }));
      showToast(t.prefsSavedToast);
    },
    [showToast, t.prefsSavedToast]
  );

  const handleResetData = useCallback(() => {
    const seed = createSeedData();
    setData((prev) => ({
      ...seed,
      lang: prev.lang,
      currentUserId: seed.accounts[0]?.id ?? null,
    }));
    showToast(t.dataResetToast);
  }, [showToast, t.dataResetToast]);

  const walkRemainingSec =
    data.walkTimer.active && data.walkTimer.endTime
      ? Math.floor((data.walkTimer.endTime - nowMs) / 1000)
      : 0;

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface">
      {!currentUser || screen === 'login' || screen === 'register' ? (
        screen === 'register' ? (
          <RegisterScreen
            lang={data.lang}
            onLangChange={handleLangChange}
            t={t}
            accounts={data.accounts}
            onSwitchToLogin={() => navigate('login')}
            onRegisterSuccess={handleRegisterSuccess}
          />
        ) : (
          <LoginScreen
            lang={data.lang}
            onLangChange={handleLangChange}
            t={t}
            accounts={data.accounts}
            onSwitchToRegister={() => navigate('register')}
            onLoginSuccess={handleLoginSuccess}
          />
        )
      ) : (
        <AppShell
          activeScreen={screen}
          onNavigate={navigate}
          lang={data.lang}
          onLangChange={handleLangChange}
          t={t}
          user={currentUser}
          activeAlertsCount={activeAlertsCount}
          onTriggerSos={() => handleTriggerSos('manual')}
          onSignOut={handleSignOut}
        >
          {screen === 'home' && (
            <HomeDashboard
              user={currentUser}
              contacts={data.contacts}
              alerts={data.alerts}
              settings={data.settings}
              walkTimer={data.walkTimer}
              walkRemainingSec={walkRemainingSec}
              t={t}
              onNavigate={navigate}
              onToggleVoiceMonitoring={handleToggleVoiceMonitoring}
              onTriggerSos={handleTriggerSos}
              onStartWalk={handleStartWalk}
              onExtendWalk={handleExtendWalk}
              onCompleteWalk={handleCompleteWalk}
            />
          )}

          {screen === 'contacts' && (
            <ContactsScreen
              contacts={data.contacts}
              t={t}
              onSaveContact={handleSaveContact}
              onDeleteContact={handleDeleteContact}
              onTogglePrimary={handleTogglePrimary}
              onSendTestAlert={handleSendTestAlert}
            />
          )}

          {screen === 'alerts' && (
            <AlertsScreen
              alerts={data.alerts}
              t={t}
              onAddNote={handleAddNote}
              onToggleStatus={handleToggleAlertStatus}
              onDeleteAlert={handleDeleteAlert}
              onClearResolved={handleClearResolved}
            />
          )}

          {screen === 'settings' && (
            <SettingsScreen
              user={currentUser}
              lang={data.lang}
              settings={data.settings}
              t={t}
              onLangChange={handleLangChange}
              onUpdateProfile={handleUpdateProfile}
              onUpdateSettings={handleUpdateSettings}
              onResetData={handleResetData}
              onSignOut={handleSignOut}
            />
          )}
        </AppShell>
      )}

      <SosModal
        open={sosModalOpen}
        reason={sosReason}
        countdownSeconds={data.settings.sosCountdownSeconds}
        autoShareLocation={data.settings.autoShareLocation}
        sirenEnabled={data.settings.sirenEnabled}
        contacts={data.contacts}
        t={t}
        onCancel={() => {
          lastFiredAlertIdRef.current = null;
          setSosModalOpen(false);
        }}
        onAlertFired={handleSosFired}
        onCloseActive={handleCloseActiveSos}
      />

      {/* Non-blocking Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-gutter-lg py-gutter-sm rounded-full bg-light-inverse-surface text-light-inverse-on-surface shadow-lg flex items-center gap-gutter-sm text-label-md font-label whitespace-nowrap max-w-[90vw]"
        >
          <CheckCircle2 className="w-4 h-4 text-lavender-80 shrink-0" />
          <span className="truncate">{toast}</span>
        </div>
      )}
    </div>
  );
}

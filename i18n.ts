import type { Lang } from './types';

export interface Translations {
  brand: string;
  // Auth
  welcomeTitle: string;
  welcomeSub: string;
  logInTab: string;
  signUpTab: string;
  emailLabel: string;
  emailPlaceholder: string;
  passwordLabel: string;
  forgotPassword: string;
  forgotPasswordInfo: string;
  signInCta: string;
  newToApp: string;
  createAccount: string;
  invalidLogin: string;
  emptyAuthFields: string;
  // Register
  registerTitle: string;
  registerSub: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  primaryContactHeading: string;
  primaryContactSub: string;
  contactNamePlaceholder: string;
  contactPhonePlaceholder: string;
  createAccountCta: string;
  alreadyHaveAccount: string;
  signInLink: string;
  emailExistsError: string;
  passwordTooShort: string;
  // Nav
  navHome: string;
  navContacts: string;
  navAlerts: string;
  navSettings: string;
  signOut: string;
  // Home
  greeting: string;
  homeSubtitle: string;
  voiceTitle: string;
  voiceOn: string;
  voiceOff: string;
  voiceTriggerLabel: string;
  voiceTestPhrase: string;
  voiceMicUnsupported: string;
  voiceMicDenied: string;
  voiceListeningHint: string;
  sosTitle: string;
  sosSubtitle: string;
  sosButton: string;
  walkTitle: string;
  walkDestinationPlaceholder: string;
  walkStart: string;
  walkExtend: string;
  walkSafeBtn: string;
  walkOverdue: string;
  walkMinutes: string;
  trustedTitle: string;
  manageAll: string;
  noContactsYet: string;
  addFirstContact: string;
  recentActivity: string;
  viewHistory: string;
  // Contacts
  contactsTitle: string;
  contactsSubtitle: string;
  searchContactsPlaceholder: string;
  filterAll: string;
  filterPrimary: string;
  addContactBtn: string;
  editContactTitle: string;
  newContactTitle: string;
  relationshipLabel: string;
  relationshipPlaceholder: string;
  markPrimaryLabel: string;
  saveContactBtn: string;
  cancelBtn: string;
  deleteBtn: string;
  confirmDelete: string;
  callBtn: string;
  smsBtn: string;
  testAlertBtn: string;
  primaryBadge: string;
  // Alerts
  alertsTitle: string;
  alertsSubtitle: string;
  filterSos: string;
  filterVoice: string;
  filterCheckin: string;
  filterTest: string;
  addNoteBtn: string;
  noteTitlePlaceholder: string;
  noteDetailPlaceholder: string;
  noteTypeLabel: string;
  attachLocation: string;
  saveNoteBtn: string;
  markResolved: string;
  reopenAlert: string;
  clearResolved: string;
  noAlertsFound: string;
  statusActive: string;
  statusResolved: string;
  // Settings
  settingsTitle: string;
  settingsSubtitle: string;
  profileSection: string;
  saveProfileBtn: string;
  profileSavedToast: string;
  languageSection: string;
  safetyPrefsSection: string;
  voicePhraseSetting: string;
  sosCountdownSetting: string;
  autoLocationSetting: string;
  autoLocationDesc: string;
  sirenSetting: string;
  sirenDesc: string;
  savePrefsBtn: string;
  prefsSavedToast: string;
  dataSection: string;
  resetDemoBtn: string;
  resetConfirmText: string;
  // SOS Modal
  sosModalCountdownTitle: string;
  sosModalCountdownSub: string;
  sosModalSendNow: string;
  sosModalCancel: string;
  sosModalActiveTitle: string;
  sosModalActiveSub: string;
  sosNotifiedLabel: string;
  sosLocationLabel: string;
  sosLocationUnavailable: string;
  sosMarkSafeClose: string;
  // Toasts
  testAlertSent: string;
  walkCompletedToast: string;
  contactSavedToast: string;
  contactDeletedToast: string;
  noteAddedToast: string;
  sosLoggedToast: string;
  voiceDetectedToast: string;
  dataResetToast: string;
}

export const translations: Record<Lang, Translations> = {
  en: {
    brand: 'SheGuard',
    welcomeTitle: 'Welcome back',
    welcomeSub: 'Sign in to access voice monitoring and trusted contacts.',
    logInTab: 'Log In',
    signUpTab: 'Sign Up',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    passwordLabel: 'Password',
    forgotPassword: 'Forgot password?',
    forgotPasswordInfo:
      'Password reset link requires an active backend connection in this prototype.',
    signInCta: 'Sign In to SheGuard',
    newToApp: 'New to SheGuard?',
    createAccount: 'Create an account',
    invalidLogin: 'Incorrect email or password. Try ananya.reddy@gmail.com or create an account.',
    emptyAuthFields: 'Please enter both your email address and password.',
    registerTitle: 'Create your account',
    registerSub: 'Set up your profile and emergency circle in under a minute.',
    fullNameLabel: 'Full name',
    fullNamePlaceholder: 'Ananya Reddy',
    phoneLabel: 'Phone number',
    phonePlaceholder: '+91 98480 12345',
    primaryContactHeading: 'First trusted contact (optional)',
    primaryContactSub: 'We will notify them first when SOS is triggered.',
    contactNamePlaceholder: 'Contact name',
    contactPhonePlaceholder: 'Contact phone number',
    createAccountCta: 'Create SheGuard Account',
    alreadyHaveAccount: 'Already have an account?',
    signInLink: 'Log In',
    emailExistsError: 'An account with this email already exists. Please log in instead.',
    passwordTooShort: 'Password must be at least 4 characters.',
    navHome: 'Home',
    navContacts: 'Contacts',
    navAlerts: 'Alerts',
    navSettings: 'Settings',
    signOut: 'Sign Out',
    greeting: 'Hello',
    homeSubtitle: 'Your local safety companion is ready whenever you need it.',
    voiceTitle: 'Voice Monitoring',
    voiceOn: 'Listening for distress phrase',
    voiceOff: 'Monitoring paused',
    voiceTriggerLabel: 'Trigger phrase',
    voiceTestPhrase: 'Test phrase',
    voiceMicUnsupported: 'Browser speech recognition is unavailable here; use Test phrase to simulate.',
    voiceMicDenied: 'Microphone access was declined. You can still test phrase detection.',
    voiceListeningHint: 'Say your trigger phrase or tap Test phrase below.',
    sosTitle: 'Emergency SOS',
    sosSubtitle: 'Starts a countdown before logging an alert for your trusted contacts.',
    sosButton: 'Trigger SOS',
    walkTitle: 'Safe Walk Timer',
    walkDestinationPlaceholder: 'Destination (e.g. Home, Hostel)',
    walkStart: 'Start Walk',
    walkExtend: '+5 min',
    walkSafeBtn: "I'm Safe",
    walkOverdue: 'Check-in overdue',
    walkMinutes: 'min',
    trustedTitle: 'Trusted Contacts',
    manageAll: 'Manage all',
    noContactsYet: 'No trusted contacts added yet.',
    addFirstContact: 'Add a contact',
    recentActivity: 'Recent Activity',
    viewHistory: 'View all',
    contactsTitle: 'Trusted Contacts',
    contactsSubtitle: 'Manage the people alerted during an SOS or missed check-in.',
    searchContactsPlaceholder: 'Search by name, relation, or phone',
    filterAll: 'All',
    filterPrimary: 'Primary',
    addContactBtn: 'Add Contact',
    editContactTitle: 'Edit Contact',
    newContactTitle: 'Add Trusted Contact',
    relationshipLabel: 'Relationship',
    relationshipPlaceholder: 'Mother, Sister, Friend...',
    markPrimaryLabel: 'Mark as primary contact',
    saveContactBtn: 'Save Contact',
    cancelBtn: 'Cancel',
    deleteBtn: 'Delete',
    confirmDelete: 'Confirm delete',
    callBtn: 'Call',
    smsBtn: 'SMS',
    testAlertBtn: 'Test Alert',
    primaryBadge: 'Primary',
    alertsTitle: 'Safety Alerts & History',
    alertsSubtitle: 'Review SOS triggers, voice checks, walk check-ins, and personal notes.',
    filterSos: 'SOS',
    filterVoice: 'Voice',
    filterCheckin: 'Check-in',
    filterTest: 'Test',
    addNoteBtn: 'Log Note',
    noteTitlePlaceholder: 'Short title (e.g. Late cab ride)',
    noteDetailPlaceholder: 'Optional details or landmarks',
    noteTypeLabel: 'Category',
    attachLocation: 'Include current location',
    saveNoteBtn: 'Save Log',
    markResolved: 'Resolve',
    reopenAlert: 'Reopen',
    clearResolved: 'Clear resolved',
    noAlertsFound: 'No safety records match this filter.',
    statusActive: 'Active',
    statusResolved: 'Resolved',
    settingsTitle: 'Profile & Settings',
    settingsSubtitle: 'Customize voice triggers, countdown timing, and language.',
    profileSection: 'Account Profile',
    saveProfileBtn: 'Save Profile',
    profileSavedToast: 'Profile updated.',
    languageSection: 'Language',
    safetyPrefsSection: 'Safety Preferences',
    voicePhraseSetting: 'Voice trigger phrase',
    sosCountdownSetting: 'SOS countdown duration',
    autoLocationSetting: 'Share coordinates on SOS',
    autoLocationDesc: 'Requests browser geolocation when an emergency alert fires.',
    sirenSetting: 'Audible alert chime',
    sirenDesc: 'Plays a gentle synthesized alert tone while SOS is active.',
    savePrefsBtn: 'Save Preferences',
    prefsSavedToast: 'Safety preferences saved.',
    dataSection: 'Local Data',
    resetDemoBtn: 'Reset sample data',
    resetConfirmText: 'Tap again to restore default sample contacts and alerts.',
    sosModalCountdownTitle: 'Sending SOS in',
    sosModalCountdownSub: 'Tap Cancel if this was accidental.',
    sosModalSendNow: 'Send Now',
    sosModalCancel: 'Cancel SOS',
    sosModalActiveTitle: 'SOS Alert Active',
    sosModalActiveSub: 'Alert logged locally and ready to share with your emergency circle.',
    sosNotifiedLabel: 'Contacts listed',
    sosLocationLabel: 'Location',
    sosLocationUnavailable: 'Location unavailable or permission denied',
    sosMarkSafeClose: 'Mark Safe & Close',
    testAlertSent: 'Test alert logged for contact.',
    walkCompletedToast: 'Safe walk check-in saved.',
    contactSavedToast: 'Trusted contact saved.',
    contactDeletedToast: 'Contact removed.',
    noteAddedToast: 'Safety note added to history.',
    sosLoggedToast: 'SOS alert logged in history.',
    voiceDetectedToast: 'Distress phrase detected — starting SOS countdown.',
    dataResetToast: 'Sample data restored.',
  },
  te: {
    brand: 'SheGuard',
    welcomeTitle: 'తిరిగి స్వాగతం',
    welcomeSub: 'వాయిస్ మానిటరింగ్ మరియు అత్యవసర కాంటాక్ట్‌ల కోసం సైన్ ఇన్ చేయండి.',
    logInTab: 'లాగ్ ఇన్',
    signUpTab: 'సైన్ అప్',
    emailLabel: 'ఇమెయిల్ చిరునామా',
    emailPlaceholder: 'you@example.com',
    passwordLabel: 'పాస్‌వర్డ్',
    forgotPassword: 'పాస్‌వర్డ్ మర్చిపోయారా?',
    forgotPasswordInfo:
      'ఈ ప్రోటోటైప్‌లో పాస్‌వర్డ్ రీసెట్ లింక్‌కు యాక్టివ్ బ్యాకెండ్ కనెక్షన్ అవసరం.',
    signInCta: 'SheGuard లోకి సైన్ ఇన్ చేయండి',
    newToApp: 'SheGuard కి కొత్తవారా?',
    createAccount: 'ఖాతా సృష్టించండి',
    invalidLogin: 'ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పుగా ఉంది. దయచేసి మళ్లీ ప్రయత్నించండి.',
    emptyAuthFields: 'దయచేసి ఇమెయిల్ మరియు పాస్‌వర్డ్ రెండింటినీ నమోదు చేయండి.',
    registerTitle: 'మీ ఖాతాను సృష్టించండి',
    registerSub: 'ఒక నిమిషంలో మీ ప్రొఫైల్ మరియు అత్యవసర కాంటాక్ట్‌లను సెటప్ చేయండి.',
    fullNameLabel: 'పూర్తి పేరు',
    fullNamePlaceholder: 'అనన్య రెడ్డి',
    phoneLabel: 'ఫోన్ నంబర్',
    phonePlaceholder: '+91 98480 12345',
    primaryContactHeading: 'మొదటి నమ్మకమైన కాంటాక్ట్ (ఐచ్ఛికం)',
    primaryContactSub: 'SOS నొక్కినప్పుడు వీరికి మొదట తెలియజేయబడుతుంది.',
    contactNamePlaceholder: 'కాంటాక్ట్ పేరు',
    contactPhonePlaceholder: 'కాంటాక్ట్ ఫోన్ నంబర్',
    createAccountCta: 'SheGuard ఖాతా సృష్టించండి',
    alreadyHaveAccount: 'ఇప్పటికే ఖాతా ఉందా?',
    signInLink: 'లాగ్ ఇన్',
    emailExistsError: 'ఈ ఇమెయిల్‌తో ఖాతా ఇప్పటికే ఉంది. దయచేసి లాగ్ ఇన్ చేయండి.',
    passwordTooShort: 'పాస్‌వర్డ్ కనీసం 4 అక్షరాలు ఉండాలి.',
    navHome: 'హోమ్',
    navContacts: 'కాంటాక్ట్‌లు',
    navAlerts: 'అలర్ట్‌లు',
    navSettings: 'సెట్టింగ్‌లు',
    signOut: 'సైన్ అవుట్',
    greeting: 'నమస్కారం',
    homeSubtitle: 'మీ స్థానిక భద్రతా సహాయకుడు ఎప్పుడైనా సిద్ధంగా ఉంది.',
    voiceTitle: 'వాయిస్ మానిటరింగ్',
    voiceOn: 'సహాయ పదం కోసం వింటోంది',
    voiceOff: 'మానిటరింగ్ ఆపివేయబడింది',
    voiceTriggerLabel: 'ట్రిగ్గర్ పదం',
    voiceTestPhrase: 'పదం పరీక్షించండి',
    voiceMicUnsupported: 'ఈ బ్రౌజర్‌లో స్పీచ్ రికగ్నిషన్ లేదు; పరీక్ష బటన్ వాడండి.',
    voiceMicDenied: 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. పరీక్ష బటన్ ఉపయోగించండి.',
    voiceListeningHint: 'మీ ట్రిగ్గర్ పదాన్ని చెప్పండి లేదా పరీక్ష బటన్ నొక్కండి.',
    sosTitle: 'అత్యవసర SOS',
    sosSubtitle: 'మీ నమ్మకమైన కాంటాక్ట్‌లకు అలర్ట్ లాగ్ చేయడానికి కౌంట్‌డౌన్ మొదలవుతుంది.',
    sosButton: 'SOS పంపండి',
    walkTitle: 'సేఫ్ వాక్ టైమర్',
    walkDestinationPlaceholder: 'గమ్యస్థానం (ఉదా. ఇల్లు, హాస్టల్)',
    walkStart: 'నడక ప్రారంభించండి',
    walkExtend: '+5 నిమి',
    walkSafeBtn: 'నేను సురక్షితంగా ఉన్నాను',
    walkOverdue: 'చెక్-ఇన్ సమయం ముగిసింది',
    walkMinutes: 'నిమి',
    trustedTitle: 'నమ్మకమైన కాంటాక్ట్‌లు',
    manageAll: 'అన్నీ చూడండి',
    noContactsYet: 'ఇంకా కాంటాక్ట్‌లు జోడించలేదు.',
    addFirstContact: 'కాంటాక్ట్ జోడించండి',
    recentActivity: 'ఇటీవలి కార్యకలాపాలు',
    viewHistory: 'అన్నీ చూడండి',
    contactsTitle: 'నమ్మకమైన కాంటాక్ట్‌లు',
    contactsSubtitle: 'SOS లేదా చెక్-ఇన్ మిస్ అయినప్పుడు తెలిపే వ్యక్తులను నిర్వహించండి.',
    searchContactsPlaceholder: 'పేరు, సంబంధం లేదా ఫోన్ ద్వారా వెతకండి',
    filterAll: 'అన్నీ',
    filterPrimary: 'ప్రధానం',
    addContactBtn: 'కాంటాక్ట్ జోడించండి',
    editContactTitle: 'కాంటాక్ట్ సవరించండి',
    newContactTitle: 'కొత్త కాంటాక్ట్ జోడించండి',
    relationshipLabel: 'సంబంధం',
    relationshipPlaceholder: 'అమ్మ, సోదరి, స్నేహితురాలు...',
    markPrimaryLabel: 'ప్రధాన కాంటాక్ట్‌గా గుర్తించండి',
    saveContactBtn: 'కాంటాక్ట్ సేవ్ చేయండి',
    cancelBtn: 'రద్దు చేయండి',
    deleteBtn: 'తొలగించండి',
    confirmDelete: 'నిర్ధారించండి',
    callBtn: 'కాల్',
    smsBtn: 'SMS',
    testAlertBtn: 'టెస్ట్ అలర్ట్',
    primaryBadge: 'ప్రధానం',
    alertsTitle: 'భద్రతా అలర్ట్‌లు & చరిత్ర',
    alertsSubtitle: 'SOS, వాయిస్ తనిఖీలు, వాక్ చెక్-ఇన్‌లు మరియు నోట్స్ చూడండి.',
    filterSos: 'SOS',
    filterVoice: 'వాయిస్',
    filterCheckin: 'చెక్-ఇన్',
    filterTest: 'టెస్ట్',
    addNoteBtn: 'నోట్ జోడించండి',
    noteTitlePlaceholder: 'చిన్న శీర్షిక (ఉదా. రాత్రి క్యాబ్ ప్రయాణం)',
    noteDetailPlaceholder: 'వివరాలు లేదా ల్యాండ్‌మార్క్',
    noteTypeLabel: 'వర్గం',
    attachLocation: 'ప్రస్తుత లోకేషన్ జతచేయండి',
    saveNoteBtn: 'లాగ్ సేవ్ చేయండి',
    markResolved: 'పూర్తయింది',
    reopenAlert: 'మళ్లీ తెరవండి',
    clearResolved: 'పూర్తయినవి తీసివేయండి',
    noAlertsFound: 'ఈ ఫిల్టర్‌కు సరిపోయే రికార్డులు లేవు.',
    statusActive: 'యాక్టివ్',
    statusResolved: 'పరిష్కరించబడింది',
    settingsTitle: 'ప్రొఫైల్ & సెట్టింగ్‌లు',
    settingsSubtitle: 'వాయిస్ ట్రిగ్గర్లు, కౌంట్‌డౌన్ మరియు భాషను మార్చండి.',
    profileSection: 'ఖాతా ప్రొఫైల్',
    saveProfileBtn: 'ప్రొఫైల్ సేవ్ చేయండి',
    profileSavedToast: 'ప్రొఫైల్ అప్‌డేట్ చేయబడింది.',
    languageSection: 'భాష',
    safetyPrefsSection: 'భద్రతా ప్రాధాన్యతలు',
    voicePhraseSetting: 'వాయిస్ ట్రిగ్గర్ పదం',
    sosCountdownSetting: 'SOS కౌంట్‌డౌన్ సమయం',
    autoLocationSetting: 'SOS లో లోకేషన్ షేర్ చేయండి',
    autoLocationDesc: 'అలర్ట్ సమయంలో బ్రౌజర్ లోకేషన్ అభ్యర్థిస్తుంది.',
    sirenSetting: 'అలర్ట్ శబ్దం',
    sirenDesc: 'SOS యాక్టివ్‌గా ఉన్నప్పుడు చిన్న అలర్ట్ టోన్ ప్లే చేస్తుంది.',
    savePrefsBtn: 'ప్రాధాన్యతలు సేవ్ చేయండి',
    prefsSavedToast: 'భద్రతా సెట్టింగ్‌లు సేవ్ చేయబడ్డాయి.',
    dataSection: 'స్థానిక డేటా',
    resetDemoBtn: 'నమూనా డేటాను రీసెట్ చేయండి',
    resetConfirmText: 'డిఫాల్ట్ డేటాను పునరుద్ధరించడానికి మళ్లీ నొక్కండి.',
    sosModalCountdownTitle: 'SOS పంపబడుతోంది',
    sosModalCountdownSub: 'పొరపాటుగా జరిగితే రద్దు చేయండి.',
    sosModalSendNow: 'ఇప్పుడే పంపండి',
    sosModalCancel: 'SOS రద్దు చేయండి',
    sosModalActiveTitle: 'SOS అలర్ట్ యాక్టివ్‌గా ఉంది',
    sosModalActiveSub: 'అలర్ట్ స్థానికంగా లాగ్ చేయబడింది మరియు షేర్ చేయడానికి సిద్ధంగా ఉంది.',
    sosNotifiedLabel: 'జాబితాలోని కాంటాక్ట్‌లు',
    sosLocationLabel: 'లోకేషన్',
    sosLocationUnavailable: 'లోకేషన్ అందుబాటులో లేదు',
    sosMarkSafeClose: 'సురక్షితం అని మూసివేయండి',
    testAlertSent: 'కాంటాక్ట్‌కు టెస్ట్ అలర్ట్ లాగ్ చేయబడింది.',
    walkCompletedToast: 'సేఫ్ వాక్ చెక్-ఇన్ సేవ్ చేయబడింది.',
    contactSavedToast: 'నమ్మకమైన కాంటాక్ట్ సేవ్ చేయబడింది.',
    contactDeletedToast: 'కాంటాక్ట్ తొలగించబడింది.',
    noteAddedToast: 'భద్రతా నోట్ జోడించబడింది.',
    sosLoggedToast: 'SOS అలర్ట్ చరిత్రలో సేవ్ చేయబడింది.',
    voiceDetectedToast: 'సహాయ పదం గుర్తించబడింది — SOS కౌంట్‌డౌన్ మొదలవుతోంది.',
    dataResetToast: 'నమూనా డేటా పునరుద్ధరించబడింది.',
  },
};

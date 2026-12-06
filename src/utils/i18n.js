export const CATEGORIES_UR = {
  'Damaged Road / Pothole': 'ٹوٹا روڈ / گڑھا',
  'Drainage / Sewerage': 'نکاسی آب / سیوریج',
  'Garbage / Waste': 'کوڑا کرکٹ',
  Streetlight: 'اسٹریٹ لائٹ',
  'Water Supply': 'پانی کی فراہمی',
  Other: 'دیگر مسئلہ',
};

export const STATUSES_UR = {
  Submitted: 'جمع شدہ',
  'Under Review': 'زیرِ جائزہ',
  Verified: 'تصدیق شدہ',
  'In Progress': 'کام جاری ہے',
  Resolved: 'حل شدہ',
  Rejected: 'مسترد شدہ',
};

const SEED_COMPLAINTS_UR = {
  'RQ-2026-00125': {
    title: 'مین بولیوارڈ پر گہرا گڑھا',
    description:
      'مین بس اسٹاپ کے قریب ایک گہرا گڑھا گاڑیوں اور پیدل چلنے والوں کے لیے خطرہ بن رہا ہے۔',
    address: 'مین بولیوارڈ، فیصل آباد',
    landmark: 'مین بس اسٹاپ کے قریب',
  },
  'RQ-2026-00124': {
    title: 'کینال روڈ پر بند نالا',
    description:
      'برساتی نالا کچرے سے بند ہے جس کی وجہ سے گندا پانی پیدل چلنے والے راستے پر جمع ہو رہا ہے۔',
    address: 'کینال روڈ، سیکٹر بی، فیصل آباد',
    landmark: 'سٹی اسکول گیٹ کے سامنے',
  },
  'RQ-2026-00118': {
    title: 'خراب اسٹریٹ لائٹ',
    description: 'پارک کے دروازے کے قریب دو اسٹریٹ لائٹ کھمبے رات کو بالکل بند رہتے ہیں۔',
    address: 'پیپلز کالونی، فیصل آباد',
    landmark: 'بلاک ڈی پارک گیٹ',
    resolution_note:
      'خراب ایل ای ڈی لائٹ اور زیرِ زمین کیبل تبدیل کر دی گئی ہے اور شام کے بعد جانچ کر لی گئی ہے۔',
  },
  'RQ-2026-00112': {
    title: 'بھرا ہوا محلہ کوڑا دان',
    description:
      'میونسپل کوڑا دان تین دن سے خالی نہیں کیا گیا اور کوڑا سڑک پر پھیل رہا ہے۔',
    address: 'جناح کالونی، فیصل آباد',
    landmark: 'مارکیٹ چوک کے قریب',
  },
};

const HISTORY_DESC_UR = {
  'Complaint received.': 'شکایت موصول ہو گئی ہے۔',
  'Complaint received and logged for review.': 'شکایت موصول کر کے جائزے کے لیے درج کر لی گئی ہے۔',
  'Road maintenance desk is reviewing the submitted location and photo.':
    'سڑکوں کی مرمت کا شعبہ مقام اور تصویر کا جائزہ لے رہا ہے۔',
  'Complaint is being checked by municipal drainage team.':
    'میونسپل نکاسی آب کی ٹیم شکایت کا معائنہ کر رہی ہے۔',
  'Field inspector verified the blockage on Canal Road.':
    'فیلڈ انسپکٹر نے کینال روڈ پر بندش کی تصدیق کر دی ہے۔',
  'Desilting crew deployed to clear the drain.':
    'نالا صاف کرنے کے لیے عملہ روانہ کر دیا گیا ہے۔',
  'Electrical wing reviewed street light outage report.':
    'بجلی کے شعبے نے اسٹریٹ لائٹ بند ہونے کی رپورٹ کا جائزہ لیا۔',
  'Faulty fixture confirmed at Block D Park Gate.':
    'بلاک ڈی پارک گیٹ پر لائٹ کی خرابی کی تصدیق ہو گئی۔',
  'Technician dispatched with replacement LED luminaire.':
    'متبادل ایل ای ڈی لائٹ کے ساتھ ٹیکنیشن روانہ کر دیا گیا۔',
  'Street light repaired and after-photo evidence uploaded.':
    'اسٹریٹ لائٹ مرمت کر دی گئی اور بعد کی تصویر اپ لوڈ کر دی گئی۔',
  'Complaint is being checked.': 'شکایت کی جانچ پڑتال جاری ہے۔',
  'Issue verified by field inspection.': 'فیلڈ معائنے کے ذریعے مسئلے کی تصدیق ہو گئی۔',
  'Work has started.': 'مسئلے کے حل پر کام شروع ہو گیا ہے۔',
  'Issue has been fixed.': 'مسئلہ حل کر دیا گیا ہے۔',
  'Complaint could not be processed.': 'اس شکایت پر کارروائی ممکن نہ ہو سکی۔',
};

const PHOTO_CAPTIONS_UR = {
  'Pothole on Main Boulevard': 'مین بولیوارڈ پر گڑھا',
  'Blocked drain on Canal Road': 'کینال روڈ پر بند نالا',
  'Street light pole dark at night': 'رات کو بند اسٹریٹ لائٹ',
  'Street light repaired and illuminated': 'مرمت شدہ روشن اسٹریٹ لائٹ',
};

export function localizeCategory(cat, isUrdu) {
  if (!isUrdu) return cat;
  return CATEGORIES_UR[cat] || cat;
}

export function localizeStatus(status, isUrdu) {
  if (!isUrdu) return status;
  return STATUSES_UR[status] || status;
}

export function localizeComplaint(c, isUrdu) {
  if (!isUrdu || !c) return c;
  const seed = SEED_COMPLAINTS_UR[c.complaint_number];
  if (!seed) {
    return { ...c, categoryLabel: localizeCategory(c.category, true) };
  }
  return {
    ...c,
    title: seed.title,
    description: seed.description,
    address: seed.address,
    landmark: seed.landmark,
    resolution_note: seed.resolution_note || c.resolution_note,
    categoryLabel: localizeCategory(c.category, true),
  };
}

export function localizeHistoryDescription(desc, isUrdu) {
  if (!isUrdu) return desc;
  return HISTORY_DESC_UR[desc] || desc;
}

export function localizePhotoCaption(caption, isUrdu) {
  if (!isUrdu || !caption) return caption;
  if (PHOTO_CAPTIONS_UR[caption]) return PHOTO_CAPTIONS_UR[caption];
  const dynamicMatch = caption.match(/^(.*)\s·\sPhoto\s(\d+)$/);
  if (dynamicMatch) {
    const base = dynamicMatch[1] === 'Issue' ? 'مسئلہ' : dynamicMatch[1];
    return `${base} · تصویر ${dynamicMatch[2]}`;
  }
  return caption;
}

export function localizeAddressDefault(address, isUrdu) {
  if (!address) return address;
  if (isUrdu && address === 'Main Boulevard, Faisalabad') {
    return 'مین بولیوارڈ، فیصل آباد';
  }
  if (!isUrdu && address === 'مین بولیوارڈ، فیصل آباد') {
    return 'Main Boulevard, Faisalabad';
  }
  return address;
}

export function localizeNotification(n, isUrdu) {
  if (!isUrdu || !n) return n;
  const titleMap = {
    'Complaint Status Updated': 'شکایت کی حیثیت تبدیل ہو گئی',
    'Complaint Received': 'شکایت موصول ہو گئی',
    'Issue Resolved': 'مسئلہ حل ہو گیا',
  };
  let message = n.message;
  if (n.title === 'Complaint Status Updated') {
    const match = n.message.match(/(RQ-\d{4}-\d+)/);
    const num = match ? match[1] : '';
    message = `آپ کی شکایت ${num} پر اب کام جاری ہے۔`;
  } else if (n.title === 'Complaint Received') {
    const match = n.message.match(/(RQ-\d{4}-\d+)/);
    const num = match ? match[1] : '';
    message = num
      ? `آپ کی شکایت ${num} کامیابی سے جمع کر لی گئی ہے۔`
      : 'آپ کی شکایت کامیابی سے جمع کر لی گئی ہے۔';
  } else if (n.title === 'Issue Resolved') {
    const match = n.message.match(/(RQ-\d{4}-\d+)/);
    const num = match ? match[1] : '';
    message = `آپ کی درج کردہ شکایت ${num} حل شدہ قرار دی گئی ہے۔`;
  }
  return {
    ...n,
    title: titleMap[n.title] || n.title,
    message,
  };
}

export const STRINGS = {
  en: {
    // Common
    appTitle: 'RAQEEB — Nazar se Asar Tak',
    back: 'Go back',
    pleaseWait: 'Please wait...',
    tryAgain: 'Try Again',
    edit: 'Edit',
    cancel: 'Cancel',
    continueBtn: 'Continue',
    submittedPrefix: 'Submitted',
    gpsLabel: 'GPS',
    kbUnit: 'KB',
    removePhotoLabel: 'Remove',
    mainNavLabel: 'Main navigation',
    homeLogoLabel: 'RAQEEB Home',
    unreadLabel: 'Unread',
    unreadNavLabel: 'Unread notifications',
    brandAlt: 'RAQEEB',
    // Nav
    navHome: 'Home',
    navReport: 'Report Issue',
    navComplaints: 'Complaints',
    navNotifications: 'Notifications',
    navProfile: 'Profile',
    // Login
    citizenPortalBadge: 'Nazar se Asar Tak · Citizen Portal',
    loginTitle: 'Sign in to continue',
    loginSubtitle: 'Report neighbourhood issues and track municipal resolution.',
    loginEmailLabel: 'Citizen Email',
    loginPasswordLabel: 'Password',
    loginPasswordPlaceholder: 'Enter your password',
    loginBtn: 'Log In',
    loginBtnLoading: 'Signing in...',
    loginDemoTitle: 'Demo Citizen Credentials',
    loginAutoFill: 'Auto-fill',
    loginFooter: 'Civic Issue Reporting & Verification · Faisalabad Demo',
    loginErrEmailRequired: 'Please enter your citizen email address.',
    loginErrEmailInvalid: 'Please enter a valid email address.',
    loginErrPassRequired: 'Please enter your password.',
    loginErrInvalidCreds: 'Invalid email or password. Use the demo citizen credentials below.',
    showPass: 'Show password',
    hidePass: 'Hide password',
    // Home (S-01)
    heroTitle: 'Make Your City Better',
    heroSubtitle: 'Spot a problem? Report it and help improve your neighbourhood.',
    heroBtn: 'Report Issue',
    overviewHeading: 'Complaint Overview',
    statOpen: 'Open',
    statResolved: 'Resolved',
    recentHeading: 'Recent Complaints',
    seeAll: 'See all',
    homeEmptyTitle: 'No complaints yet',
    homeEmptyMsg:
      'Your reported issues will appear here. Help improve your neighbourhood by reporting your first issue.',
    homeEmptyBtn: 'Report an Issue',
    homeErrTitle: 'Could not load complaints',
    emergencyNotice:
      'RAQEEB is for non-emergency issues. For immediate danger, contact the appropriate emergency service.',
    // Report Issue (S-02)
    reportHeading: 'Report an Issue',
    step1Kicker: 'STEP 1 OF 4 · CATEGORY',
    step1Prompt: 'What issue would you like to report?',
    step1Helper: 'Select one category to continue.',
    step1Err: 'Please select one issue category to continue.',
    discardTitle: 'Discard this report?',
    discardMsg: 'Your entered information will be lost.',
    keepEditing: 'Keep Editing',
    discardBtn: 'Discard',
    // Issue Details (S-03)
    detailsHeading: 'Add Issue Details',
    step2Kicker: 'STEP 2 OF 4 · DETAILS',
    issueTitleLabel: 'Issue title',
    issueTitlePlaceholder: 'e.g. Deep pothole near school gate',
    issueDescLabel: 'Describe the issue',
    issueDescPlaceholder: 'Tell us what happened and where the problem is...',
    addPhotosLabel: 'Add Photos',
    addPhotoCta: 'Take a photo or choose from gallery',
    photoReady: 'Ready to upload',
    photoHelper:
      'A clear photo helps us verify the issue (JPG, PNG, or WebP, max 5 MB each, up to 4).',
    landmarkLabel: 'Nearby landmark (optional)',
    landmarkPlaceholder: 'e.g. near the main bus stop',
    photoModalTitle: 'Add Photos',
    photoModalMsg: 'Choose how you want to add photo evidence of the civic issue.',
    takePhoto: 'Take Photo',
    chooseGallery: 'Choose from Gallery',
    errTitleReq: 'Please enter a short title for this issue.',
    errTitleMin: 'Title must be at least 3 characters.',
    errDescReq: 'Please describe the issue before continuing.',
    errDescMin: 'Please provide at least 10 characters describing the issue.',
    errPhotoMax: 'You can attach up to 4 photos per report.',
    // Confirm Location (S-04)
    locationHeading: 'Confirm Location',
    step3Kicker: 'STEP 3 OF 4 · LOCATION',
    locationPrompt: 'Check the pin or tap the map to adjust.',
    mapHint: 'Illustrative map · tap anywhere to adjust pin',
    mapStreet: 'MAIN BOULEVARD',
    addressLabel: 'Street address / area',
    addressPlaceholder: 'e.g. Main Boulevard, Faisalabad',
    selectedCoords: 'Selected coordinates:',
    useCurrentLoc: 'Use Current Location',
    detectingLoc: 'Detecting location...',
    confirmLocBtn: 'Confirm Location',
    locPermTitle: 'Find the issue location',
    locPermMsg:
      'Allow location access to place your complaint accurately. You can also enter an address manually.',
    allowLoc: 'Allow Location',
    enterManually: 'Enter Manually',
    locPinAdjusted: 'Pin adjusted on illustrative map.',
    locErrAddress: 'Please enter or confirm the issue street address.',
    locErrUnsupported:
      'Geolocation is not supported by this browser. Please enter your address manually.',
    locErrDenied:
      'Location permission was denied. You can still place the pin or enter your address manually.',
    locErrUnavailable:
      'Location signal is currently unavailable. Please enter your address manually.',
    locErrTimeout:
      'Location request timed out. Please try again or enter your address manually.',
    locDetectedPrefix: 'GPS location detected',
    locDetectedSuffix: 'Verify the street address below.',
    // Review & Submit (S-05)
    reviewHeading: 'Review Complaint',
    step4Kicker: 'STEP 4 OF 4 · REVIEW',
    reviewPrompt: 'Please check your details before submitting.',
    reviewCategory: 'Issue category',
    reviewTitleDesc: 'Title & description',
    reviewNoPhoto: 'No photograph attached (optional).',
    reviewLocation: 'Location',
    reviewLandmarkPrefix: 'Landmark:',
    reviewCoordsPrefix: 'Coordinates:',
    submitComplaintBtn: 'Submit Complaint',
    submittingComplaintBtn: 'Submitting complaint...',
    reviewErrMissing:
      'Some required details are missing. Please review your steps before submitting.',
    reviewErrAddress: 'Please confirm a valid street address before submitting.',
    reviewErrFail: 'Unable to submit your complaint right now. Please try again.',
    // Submission Confirmation (S-06)
    successTitle: 'Complaint Submitted Successfully',
    successMsg:
      'Your complaint has been received. You can track its progress in My Complaints.',
    complaintIdLabel: 'COMPLAINT ID',
    submittedOn: 'Submitted on',
    keepRefMsg: 'Keep this reference for your records.',
    viewComplaintBtn: 'View Complaint',
    returnHomeBtn: 'Return Home',
    // My Complaints (S-07)
    myComplaintsHeading: 'My Complaints',
    myComplaintsSubtitle: 'Your reports, all in one place.',
    searchPlaceholder: 'Search by ID, issue, or location...',
    filterAll: 'All',
    noMatchTitle: 'No matching complaints',
    noMatchMsg: 'No complaints match the selected filter or search term.',
    resetFiltersBtn: 'Reset Filters',
    emptyComplaintsMsg:
      'Your submitted civic reports will appear here once you file your first complaint.',
    // Complaint Details (S-08)
    detailsPageTitle: 'Complaint Details',
    reportedLocation: 'Reported location',
    descriptionLabel: 'Description',
    submittedPhotosLabel: 'Submitted photographs',
    noAttachedPhotos: 'No photographs were attached to this complaint.',
    photoLoadFail: 'Submitted photo could not be loaded.',
    viewTimelineBtn: 'View Status Timeline',
    viewBeforeAfterBtn: 'View Before & After',
    notFoundComplaint: 'This complaint could not be found.',
    errLoadDetail: 'Could not load complaint',
    // Status Timeline (S-09)
    timelineTitle: 'Complaint Status',
    stepsCompletedOf: 'of',
    stepsCompletedTail: 'steps completed',
    completedBadge: 'COMPLETED',
    currentStepBadge: 'CURRENT STEP',
    awaitingCompletion: 'Awaiting completion',
    noTimelineTitle: 'No status updates yet',
    noTimelineMsg: 'Timeline updates will appear here as municipal teams review your report.',
    viewEvidenceFullBtn: 'View Before & After Evidence',
    initialTimelineNote:
      'Initial submission logged. Additional stages appear here as work progresses.',
    errLoadTimeline: 'Could not load timeline',
    // Evidence (S-10)
    evidenceTitle: 'Resolution Evidence',
    beforeLabel: 'Before',
    afterLabel: 'After',
    noStagePhoto: 'No uploaded photo available for this stage.',
    evidencePendingTitle: 'Resolution evidence pending',
    evidencePendingMsg:
      'After-resolution photos will appear here once the complaint is resolved.',
    backToDetailsBtn: 'Back to Details',
    resolutionNoteLabel: 'Resolution note',
    defaultResolutionNote: 'Issue resolved and verified by municipal team.',
    resolvedByTeam: 'Resolved',
    municipalTeam: 'Municipal team',
    errLoadEvidence: 'Could not load evidence',
    // Notifications (S-11)
    notificationsTitle: 'Notifications',
    unreadSingular: 'unread update',
    unreadPlural: 'unread updates',
    allCaughtUp: 'All caught up',
    markAllRead: 'Mark all read',
    updating: 'Updating...',
    recentUpdatesKicker: 'RECENT UPDATES',
    noNotifTitle: 'No notifications yet',
    noNotifMsg:
      'Updates on your reported issues will appear here as municipal teams review them.',
    errLoadNotif: 'Could not load notifications',
    // Profile (S-12)
    profileTitle: 'Profile',
    demoProfileCaption: 'Demo citizen profile',
    languageTitle: 'Language',
    languagePrompt: 'Choose your preferred language.',
    englishLabel: 'English',
    urduLabel: 'اردو',
    englishSelected: 'English is selected.',
    urduSelected: 'اردو منتخب ہے۔',
    saveLanguageBtn: 'Save Language',
    langUpdatedEn: 'Language updated to English.',
    langUpdatedUr: 'زبان اردو پر محفوظ کر دی گئی ہے۔',
    notifSubtitle: 'Complaint updates',
    langPrefHelper: 'Your language preference is saved across sessions.',
    logoutBtn: 'Log Out',
    logoutModalTitle: 'Log out of RAQEEB?',
    logoutModalMsg: 'You will be returned to the sign-in screen.',
  },
  ur: {
    // Common
    appTitle: 'رقیب — نظر سے اثر تک',
    back: 'واپس جائیں',
    pleaseWait: 'براہِ کرم انتظار کریں...',
    tryAgain: 'دوبارہ کوشش کریں',
    edit: 'ترمیم',
    cancel: 'منسوخ کریں',
    continueBtn: 'جاری رکھیں',
    submittedPrefix: 'درج تاریخ',
    gpsLabel: 'جی پی ایس',
    kbUnit: 'کے بی',
    removePhotoLabel: 'ہٹائیں',
    mainNavLabel: 'بنیادی نیویگیشن',
    homeLogoLabel: 'رقیب ہوم',
    unreadLabel: 'نئی اطلاع',
    unreadNavLabel: 'نئی اطلاعات',
    brandAlt: 'رقیب',
    // Nav
    navHome: 'ہوم',
    navReport: 'رپورٹ',
    navComplaints: 'شکایات',
    navNotifications: 'اطلاعات',
    navProfile: 'پروفائل',
    // Login
    citizenPortalBadge: 'نظر سے اثر تک · شہری پورٹل',
    loginTitle: 'جاری رکھنے کے لیے لاگ اِن کریں',
    loginSubtitle: 'محلے کے مسائل رپورٹ کریں اور بلدیاتی حل کا جائزہ لیں۔',
    loginEmailLabel: 'شہری ای میل',
    loginPasswordLabel: 'پاس ورڈ',
    loginPasswordPlaceholder: 'اپنا پاس ورڈ درج کریں',
    loginBtn: 'لاگ اِن کریں',
    loginBtnLoading: 'لاگ اِن ہو رہا ہے...',
    loginDemoTitle: 'ڈیمو شہری اکاؤنٹ',
    loginAutoFill: 'خودکار بھریں',
    loginFooter: 'شہری مسائل کی رپورٹنگ اور تصدیق · فیصل آباد ڈیمو',
    loginErrEmailRequired: 'براہِ کرم اپنا ای میل درج کریں۔',
    loginErrEmailInvalid: 'براہِ کرم درست ای میل درج کریں۔',
    loginErrPassRequired: 'براہِ کرم اپنا پاس ورڈ درج کریں۔',
    loginErrInvalidCreds: 'ای میل یا پاس ورڈ غلط ہے۔ نیچے دیے گئے ڈیمو اکاؤنٹ کا استعمال کریں۔',
    showPass: 'پاس ورڈ دکھائیں',
    hidePass: 'پاس ورڈ چھپائیں',
    // Home (S-01)
    heroTitle: 'اپنے شہر کو بہتر بنائیں',
    heroSubtitle: 'کوئی مسئلہ نظر آئے تو رپورٹ کریں اور اپنے محلے کی بہتری میں مدد کریں۔',
    heroBtn: 'مسئلہ رپورٹ کریں',
    overviewHeading: 'شکایات کا خلاصہ',
    statOpen: 'جاری شکایات',
    statResolved: 'حل شدہ',
    recentHeading: 'حالیہ شکایات',
    seeAll: 'سب دیکھیں',
    homeEmptyTitle: 'ابھی کوئی شکایت نہیں',
    homeEmptyMsg:
      'آپ کی درج کردہ شکایات یہاں دکھائی دیں گی۔ پہلا مسئلہ رپورٹ کر کے اپنے محلے کی بہتری میں حصہ لیں۔',
    homeEmptyBtn: 'مسئلہ رپورٹ کریں',
    homeErrTitle: 'شکایات لوڈ نہیں ہو سکیں',
    emergencyNotice:
      'رقیب غیر ہنگامی مسائل کے لیے ہے۔ فوری خطرے کی صورت میں متعلقہ ایمرجنسی سروس سے رابطہ کریں۔',
    // Report Issue (S-02)
    reportHeading: 'مسئلہ رپورٹ کریں',
    step1Kicker: 'مرحلہ 1 از 4 · قسم',
    step1Prompt: 'آپ کون سا مسئلہ رپورٹ کرنا چاہتے ہیں؟',
    step1Helper: 'جاری رکھنے کے لیے ایک قسم منتخب کریں۔',
    step1Err: 'جاری رکھنے کے لیے براہِ کرم کسی ایک مسئلے کی قسم منتخب کریں۔',
    discardTitle: 'یہ رپورٹ ختم کریں؟',
    discardMsg: 'آپ کی درج کردہ معلومات ضائع ہو جائیں گی۔',
    keepEditing: 'ترمیم جاری رکھیں',
    discardBtn: 'ختم کریں',
    // Issue Details (S-03)
    detailsHeading: 'مسئلے کی تفصیلات',
    step2Kicker: 'مرحلہ 2 از 4 · تفصیلات',
    issueTitleLabel: 'مسئلے کا عنوان',
    issueTitlePlaceholder: 'مثلاً اسکول گیٹ کے قریب گہرا گڑھا',
    issueDescLabel: 'مسئلے کی تفصیل بیان کریں',
    issueDescPlaceholder: 'بتائیں کہ کیا ہوا اور مسئلہ کہاں پیش آ رہا ہے...',
    addPhotosLabel: 'تصاویر شامل کریں',
    addPhotoCta: 'تصویر کھینچیں یا گیلری سے منتخب کریں',
    photoReady: 'اپ لوڈ کے لیے تیار',
    photoHelper:
      'واضح تصویر مسئلے کی تصدیق میں مدد دیتی ہے (JPG، PNG یا WebP، زیادہ سے زیادہ 5 MB، 4 تصاویر تک)۔',
    landmarkLabel: 'قریبی مشہور جگہ (اختیاری)',
    landmarkPlaceholder: 'مثلاً مین بس اسٹاپ کے قریب',
    photoModalTitle: 'تصاویر شامل کریں',
    photoModalMsg: 'مسئلے کا ثبوت شامل کرنے کا طریقہ منتخب کریں۔',
    takePhoto: 'تصویر کھینچیں',
    chooseGallery: 'گیلری سے منتخب کریں',
    errTitleReq: 'براہِ کرم مسئلے کا مختصر عنوان درج کریں۔',
    errTitleMin: 'عنوان کم از کم 3 حروف کا ہونا چاہیے۔',
    errDescReq: 'جاری رکھنے سے پہلے مسئلے کی تفصیل لکھیں۔',
    errDescMin: 'براہِ کرم کم از کم 10 حروف میں تفصیل بیان کریں۔',
    errPhotoMax: 'آپ ایک رپورٹ میں زیادہ سے زیادہ 4 تصاویر شامل کر سکتے ہیں۔',
    // Confirm Location (S-04)
    locationHeading: 'مقام کی تصدیق',
    step3Kicker: 'مرحلہ 3 از 4 · مقام',
    locationPrompt: 'پن چیک کریں یا مقام بدلنے کے لیے نقشے پر ٹیپ کریں۔',
    mapHint: 'نمائشی نقشہ · پن تبدیل کرنے کے لیے ٹیپ کریں',
    mapStreet: 'مین بولیوارڈ',
    addressLabel: 'گلی / سڑک اور علاقے کا پتہ',
    addressPlaceholder: 'مثلاً مین بولیوارڈ، فیصل آباد',
    selectedCoords: 'منتخب کردہ نقاط:',
    useCurrentLoc: 'موجودہ مقام استعمال کریں',
    detectingLoc: 'مقام تلاش کیا جا رہا ہے...',
    confirmLocBtn: 'مقام کی تصدیق کریں',
    locPermTitle: 'مسئلے کا مقام معلوم کریں',
    locPermMsg:
      'درست مقام درج کرنے کے لیے لوکیشن کی اجازت دیں، یا پتہ خود درج کریں۔',
    allowLoc: 'لوکیشن کی اجازت دیں',
    enterManually: 'خود درج کریں',
    locPinAdjusted: 'نمائشی نقشے پر پن تبدیل کر دیا گیا ہے۔',
    locErrAddress: 'براہِ کرم مسئلے کا پتہ درج یا تصدیق کریں۔',
    locErrUnsupported:
      'آپ کا براؤزر لوکیشن سروس سپورٹ نہیں کرتا۔ براہِ کرم پتہ خود درج کریں۔',
    locErrDenied:
      'لوکیشن کی اجازت نہیں دی گئی۔ آپ نقشے پر پن رکھ سکتے ہیں یا پتہ خود درج کر سکتے ہیں۔',
    locErrUnavailable:
      'فی الحال لوکیشن سگنل دستیاب نہیں ہے۔ براہِ کرم پتہ خود درج کریں۔',
    locErrTimeout:
      'لوکیشن کی درخواست کا وقت ختم ہو گیا۔ دوبارہ کوشش کریں یا پتہ خود درج کریں۔',
    locDetectedPrefix: 'جی پی ایس مقام مل گیا',
    locDetectedSuffix: 'نیچے سڑک کا پتہ چیک کریں۔',
    // Review & Submit (S-05)
    reviewHeading: 'شکایت کا جائزہ',
    step4Kicker: 'مرحلہ 4 از 4 · جائزہ',
    reviewPrompt: 'جمع کرانے سے پہلے اپنی تفصیلات چیک کر لیں۔',
    reviewCategory: 'مسئلے کی قسم',
    reviewTitleDesc: 'عنوان اور تفصیل',
    reviewNoPhoto: 'کوئی تصویر منسلک نہیں (اختیاری)۔',
    reviewLocation: 'مقام',
    reviewLandmarkPrefix: 'مشہور جگہ:',
    reviewCoordsPrefix: 'نقاط:',
    submitComplaintBtn: 'شکایت جمع کرائیں',
    submittingComplaintBtn: 'شکایت جمع ہو رہی ہے...',
    reviewErrMissing:
      'کچھ ضروری معلومات باقی ہیں۔ براہِ کرم جمع کرانے سے پہلے مراحل چیک کریں۔',
    reviewErrAddress: 'براہِ کرم جمع کرانے سے پہلے درست پتہ درج کریں۔',
    reviewErrFail: 'اس وقت شکایت جمع نہیں ہو سکی۔ براہِ کرم دوبارہ کوشش کریں۔',
    // Submission Confirmation (S-06)
    successTitle: 'شکایت کامیابی سے جمع ہو گئی',
    successMsg:
      'آپ کی شکایت موصول ہو گئی ہے۔ آپ "میری شکایات" میں اس کی پیش رفت دیکھ سکتے ہیں۔',
    complaintIdLabel: 'شکایت نمبر',
    submittedOn: 'جمع کرانے کا وقت',
    keepRefMsg: 'اپنے ریکارڈ کے لیے یہ حوالہ محفوظ رکھیں۔',
    viewComplaintBtn: 'شکایت دیکھیں',
    returnHomeBtn: 'ہوم پر واپس جائیں',
    // My Complaints (S-07)
    myComplaintsHeading: 'میری شکایات',
    myComplaintsSubtitle: 'آپ کی تمام رپورٹس ایک جگہ۔',
    searchPlaceholder: 'نمبر، مسئلہ یا مقام سے تلاش کریں...',
    filterAll: 'تمام',
    noMatchTitle: 'کوئی مماثل شکایت نہیں ملی',
    noMatchMsg: 'منتخب فلٹر یا تلاش کے مطابق کوئی شکایت موجود نہیں۔',
    resetFiltersBtn: 'فلٹر صاف کریں',
    emptyComplaintsMsg:
      'پہلی شکایت درج کرنے کے بعد آپ کی تمام رپورٹس یہاں دکھائی دیں گی۔',
    // Complaint Details (S-08)
    detailsPageTitle: 'شکایت کی تفصیلات',
    reportedLocation: 'درج شدہ مقام',
    descriptionLabel: 'تفصیل',
    submittedPhotosLabel: 'جمع کردہ تصاویر',
    noAttachedPhotos: 'اس شکایت کے ساتھ کوئی تصویر منسلک نہیں کی گئی۔',
    photoLoadFail: 'تصویر لوڈ نہیں ہو سکی۔',
    viewTimelineBtn: 'حیثیت کی ٹائم لائن دیکھیں',
    viewBeforeAfterBtn: 'پہلے اور بعد کے شواہد دیکھیں',
    notFoundComplaint: 'یہ شکایت موجود نہیں ہے۔',
    errLoadDetail: 'شکایت لوڈ نہیں ہو سکی',
    // Status Timeline (S-09)
    timelineTitle: 'شکایت کی حیثیت',
    stepsCompletedOf: 'از',
    stepsCompletedTail: 'مراحل مکمل',
    completedBadge: 'مکمل',
    currentStepBadge: 'موجودہ مرحلہ',
    awaitingCompletion: 'تکمیل کا انتظار',
    noTimelineTitle: 'ابھی کوئی پیش رفت نہیں',
    noTimelineMsg: 'بلدیاتی ٹیموں کے جائزے کے ساتھ یہاں پیش رفت ظاہر ہو گی۔',
    viewEvidenceFullBtn: 'پہلے اور بعد کے شواہد دیکھیں',
    initialTimelineNote:
      'ابتدائی اندراج ہو گیا ہے۔ کام آگے بڑھنے پر مزید مراحل یہاں دکھائی دیں گے۔',
    errLoadTimeline: 'ٹائم لائن لوڈ نہیں ہو سکی',
    // Evidence (S-10)
    evidenceTitle: 'حل کے شواہد',
    beforeLabel: 'پہلے',
    afterLabel: 'بعد میں',
    noStagePhoto: 'اس مرحلے کے لیے تصویر دستیاب نہیں ہے۔',
    evidencePendingTitle: 'حل کے شواہد زیرِ التوا ہیں',
    evidencePendingMsg: 'شکایت حل ہونے کے بعد بعد کی تصاویر یہاں دکھائی دیں گی۔',
    backToDetailsBtn: 'تفصیلات پر واپس جائیں',
    resolutionNoteLabel: 'حل کا نوٹ',
    defaultResolutionNote: 'بلدیاتی ٹیم نے مسئلہ حل کر کے تصدیق کر دی ہے۔',
    resolvedByTeam: 'حل تاریخ',
    municipalTeam: 'میونسپل ٹیم',
    errLoadEvidence: 'شواہد لوڈ نہیں ہو سکے',
    // Notifications (S-11)
    notificationsTitle: 'اطلاعات',
    unreadSingular: 'نئی اطلاع',
    unreadPlural: 'نئی اطلاعات',
    allCaughtUp: 'تمام اطلاعات پڑھی جا چکی ہیں',
    markAllRead: 'سب کو پڑھا ہوا نشان زد کریں',
    updating: 'اپ ڈیٹ ہو رہا ہے...',
    recentUpdatesKicker: 'حالیہ اپ ڈیٹس',
    noNotifTitle: 'ابھی کوئی اطلاع نہیں',
    noNotifMsg: 'جیسے ہی آپ کی شکایات پر کارروائی ہو گی، اطلاعات یہاں آئیں گی۔',
    errLoadNotif: 'اطلاعات لوڈ نہیں ہو سکیں',
    // Profile (S-12)
    profileTitle: 'پروفائل',
    demoProfileCaption: 'ڈیمو شہری پروفائل',
    languageTitle: 'زبان',
    languagePrompt: 'اپنی پسندیدہ زبان منتخب کریں۔',
    englishLabel: 'English',
    urduLabel: 'اردو',
    englishSelected: 'انگریزی منتخب ہے۔',
    urduSelected: 'اردو منتخب ہے۔',
    saveLanguageBtn: 'زبان محفوظ کریں',
    langUpdatedEn: 'Language updated to English.',
    langUpdatedUr: 'زبان اردو پر محفوظ کر دی گئی ہے۔',
    notifSubtitle: 'شکایات کی اپ ڈیٹس',
    langPrefHelper: 'آپ کی زبان کی ترجیح تمام سیشنز میں محفوظ رہتی ہے۔',
    logoutBtn: 'لاگ آؤٹ کریں',
    logoutModalTitle: 'رقیب سے لاگ آؤٹ کریں؟',
    logoutModalMsg: 'آپ کو دوبارہ سائن اِن اسکرین پر لے جایا جائے گا۔',
  },
};

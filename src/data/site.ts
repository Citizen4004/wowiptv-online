export const SITE = {
  brandName: 'Wow IPTV',
  legalName: 'WOW IPTV',
  domain: 'wowiptv.online',
  url: 'https://wowiptv.online',
  email: 'contact@wowiptv.online',
  phoneDisplay: '+1 (209) 755-9199',
  phoneE164: '+1-209-755-9199',
  whatsappDigits: '12097559199',
  targetCountry: 'Canada',
  defaultLang: 'en-CA',
  dateModified: '2026-12-26',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function getOrderWhatsAppUrl(duration: string, planName: 'Standard' | 'Premium', devices: number): string {
  const unit = devices === 1 ? 'Device' : 'Devices';
  const message = `Hello ${SITE.brandName} 👋\nI would like to subscribe to your ${duration} ${planName} plan (${devices} ${unit}).`;
  return buildWhatsAppUrl(message);
}

export function getTrialWhatsAppUrl(): string {
  return buildWhatsAppUrl(`Hello ${SITE.brandName} 👋\nI would like to get a free trial!`);
}

export function getInquiryWhatsAppUrl(): string {
  return buildWhatsAppUrl(`Hello ${SITE.brandName} 👋\nI would like to know more about your service.`);
}

export type PlanKey = 'standard' | 'premium';

export interface PrimaryCard {
  duration: '1 Month' | '3 Months' | '6 Months' | '12 Months';
  price: string;
  numericPrice: string;
  perMonth: string | null;
  badge: string;
  bestValue?: boolean;
}

export interface MultiDeviceRow {
  duration: '1 Month' | '3 Months' | '6 Months' | '12 Months';
  prices: [string, string, string, string, string]; // 1 to 5 devices ONLY
}

export interface PlanDefinition {
  key: PlanKey;
  name: 'Standard' | 'Premium';
  tagline: string;
  features: string[];
  cards: PrimaryCard[];
  multiDevice: MultiDeviceRow[];
}

export const PRICING_PLANS: Record<PlanKey, PlanDefinition> = {
  standard: {
    key: 'standard',
    name: 'Standard',
    tagline: 'Reliable FHD & HD streaming for everyday Canadian TV, news, and VOD.',
    features: [
      '+17K Worldwide Channels',
      '+100K Movies and TV Shows',
      'FHD & HD Channels',
      'Instant Activation!',
      'Free update (TVs and VODs)',
      'AntiFreeze Technology',
      'TV Guide (EPG)',
      'M3U & MAG Format',
      '99% Uptime Servers',
      'Worldwide Access',
    ],
    cards: [
      { duration: '1 Month', price: 'US$13.99', numericPrice: '13.99', perMonth: null, badge: 'Starting from' },
      { duration: '3 Months', price: 'US$28.99', numericPrice: '28.99', perMonth: 'US$9.66/mo', badge: 'SAVE 25%' },
      { duration: '6 Months', price: 'US$44.99', numericPrice: '44.99', perMonth: 'US$7.50/mo', badge: 'SAVE 45%' },
      { duration: '12 Months', price: 'US$64.99', numericPrice: '64.99', perMonth: 'US$5.42/mo', badge: 'SAVE 60%', bestValue: true },
    ],
    multiDevice: [
      { duration: '1 Month', prices: ['US$13.99', 'US$24.99', 'US$33.99', 'US$41.99', 'US$53.99'] },
      { duration: '3 Months', prices: ['US$28.99', 'US$48.99', 'US$63.99', 'US$78.99', 'US$96.99'] },
      { duration: '6 Months', prices: ['US$44.99', 'US$74.99', 'US$94.99', 'US$119.99', 'US$134.99'] },
      { duration: '12 Months', prices: ['US$64.99', 'US$94.99', 'US$124.99', 'US$159.99', 'US$184.99'] },
    ],
  },
  premium: {
    key: 'premium',
    name: 'Premium',
    tagline: 'Expanded 4K Ultra HD lineup with +33K live channels & +120K VOD titles.',
    features: [
      '+33K Worldwide Channels',
      '+120K Movies and TV Shows',
      '4K, FHD & HD Channels',
      'Instant Activation!',
      'Free update (TVs and VODs)',
      'AntiFreeze Technology',
      'TV Guide (EPG)',
      'M3U & MAG Format',
      '99% Uptime Servers',
      'Worldwide Access',
    ],
    cards: [
      { duration: '1 Month', price: 'US$16.99', numericPrice: '16.99', perMonth: null, badge: 'Starting from' },
      { duration: '3 Months', price: 'US$34.99', numericPrice: '34.99', perMonth: 'US$11.66/mo', badge: 'SAVE 25%' },
      { duration: '6 Months', price: 'US$54.99', numericPrice: '54.99', perMonth: 'US$9.17/mo', badge: 'SAVE 45%' },
      { duration: '12 Months', price: 'US$79.99', numericPrice: '79.99', perMonth: 'US$6.67/mo', badge: 'SAVE 60%', bestValue: true },
    ],
    multiDevice: [
      { duration: '1 Month', prices: ['US$16.99', 'US$27.99', 'US$36.99', 'US$44.99', 'US$56.99'] },
      { duration: '3 Months', prices: ['US$34.99', 'US$54.99', 'US$69.99', 'US$84.99', 'US$102.99'] },
      { duration: '6 Months', prices: ['US$54.99', 'US$84.99', 'US$109.99', 'US$129.99', 'US$154.99'] },
      { duration: '12 Months', prices: ['US$79.99', 'US$129.99', 'US$159.99', 'US$189.99', 'US$224.99'] },
    ],
  },
};

export interface CategoryMeta {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  h1: string;
  takeaway: string;
  audience: string;
  description: string;
  leadPostSlug: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'best-iptv-canada',
    name: 'Best IPTV Canada',
    title: 'Best IPTV Canada Guides & Top Comparisons | Wow IPTV',
    metaDescription: 'Compare IPTV providers in Canada: peak-hour sports stability, 4K vs FHD quality, EPG reliability, and how to evaluate a Canadian IPTV service safely.',
    h1: 'Best IPTV Canada: Provider Guides & Buying Advice',
    takeaway: 'This hub organizes our provider comparison guides, community feedback breakdowns, and technical evaluation checklists for Canadian households.',
    audience: 'Written for Canadian cord-cutters comparing IPTV plans before committing to a multi-month subscription.',
    description: 'How to judge a Canadian IPTV provider before paying for a year: peak-hour stability, channel lineups, support responsiveness, and transparent pricing.',
    leadPostSlug: 'best-iptv-canada-2026',
  },
  {
    slug: 'pricing-plans',
    name: 'Pricing & Plans',
    title: 'IPTV Pricing & Multi-Device Plans Canada | Wow IPTV',
    metaDescription: 'Understand IPTV subscription prices in Canada, 1 to 5 device multi-screen tiers, free 24-hour trials, and how reseller panels compare to cable.',
    h1: 'IPTV Pricing & Plans in Canada: Cost & Trial Guides',
    takeaway: 'Compare Standard and Premium IPTV subscription costs, 1-to-5 screen household tiers, and 24-hour free trial testing workflows.',
    audience: 'Designed for Canadian viewers budgeting between monthly, quarterly, semi-annual, and annual IPTV plans.',
    description: 'Real monthly and multi-month pricing breakdowns in Canada, multi-device screen math, and how to test a 24-hour free trial before buying.',
    leadPostSlug: 'how-much-does-iptv-cost-canada',
  },
  {
    slug: 'devices-setup',
    name: 'Devices & Setup',
    title: 'IPTV Device Setup Guides for Canada Homes | Wow IPTV',
    metaDescription: 'Step-by-step IPTV setup guides for Amazon Firestick, Smart TVs, Apple TV, Android TV boxes, Formuler, MAG, iPhone, iPad, Windows, and Mac in Canada.',
    h1: 'IPTV Devices & Setup Guides for Canadian Homes',
    takeaway: 'Find clear installation walkthroughs and hardware buying advice for Firestick, Smart TVs, Android TV boxes, Formuler, MAG, and Apple devices.',
    audience: 'Built for Canadian subscribers setting up IPTV on living-room televisions, streaming sticks, boxes, or mobile screens.',
    description: 'Setup tutorials and hardware comparisons covering Firestick, Samsung/LG Smart TVs, Apple TV, Android boxes, Formuler Z11, and MAG devices.',
    leadPostSlug: 'how-to-install-iptv-canada',
  },
  {
    slug: 'apps-players',
    name: 'Apps & Players',
    title: 'Best IPTV Apps & Media Players in Canada | Wow IPTV',
    metaDescription: 'Compare TiviMate, IPTV Smarters Pro, UHF, VLC, Kodi, Plex, Jellyfin, and Smart TV IPTV players with Xtream Codes and M3U setup guides for Canada.',
    h1: 'IPTV Apps & Media Players Compared for Canada',
    takeaway: 'Learn which IPTV player apps run best on Android TV, Firestick, Apple TV, Windows, macOS, and Smart TVs—and how to configure playlists properly.',
    audience: 'Intended for viewers choosing between TiviMate, IPTV Smarters Pro, UHF, VLC, Kodi, and Smart TV clients.',
    description: 'Detailed player comparisons, buffer configuration guides, and playlist setup tutorials for every major operating system.',
    leadPostSlug: 'best-iptv-apps-canada',
  },
  {
    slug: 'fix-iptv-problems',
    name: 'Fix IPTV Problems',
    title: 'Fix IPTV Buffering & Freezing in Canada | Wow IPTV',
    metaDescription: 'Troubleshoot IPTV buffering, freezing, login authorization errors, and Rogers/Bell/Telus ISP throttling with proven DNS, Wi-Fi, and decoder fixes.',
    h1: 'Fix IPTV Problems: Buffering, DNS & Login Troubleshooting',
    takeaway: 'Diagnose and resolve IPTV buffering, freezing, app crashes, and ISP throttling on Canadian home networks step by step.',
    audience: 'Created for Canadian IPTV users experiencing lag during peak evening hours, live hockey games, or app authorization errors.',
    description: 'Practical diagnostics for Canadian ISPs (Bell, Rogers, Telus, Shaw), 5 GHz Wi-Fi optimization, DNS tuning, and decoder settings.',
    leadPostSlug: 'how-to-fix-iptv-buffering-canadian-isp-guide',
  },
  {
    slug: 'sports-channels',
    name: 'Sports & Channels',
    title: 'IPTV Sports & International Channels Canada | Wow IPTV',
    metaDescription: 'Watch NHL hockey, UFC, baseball, soccer, French channels, and South Asian, Arabic, and European TV in Canada with 60fps IPTV setup guidance.',
    h1: 'IPTV Sports & Channel Guides for Canadian Viewers',
    takeaway: 'Explore frame-rate, blackout, and channel-lineup guides for NHL hockey, UFC, soccer, baseball, French TV, and international communities in Canada.',
    audience: 'Tailored for Canadian sports fans and multilingual households verifying live broadcast quality and regional channel coverage.',
    description: 'Guides covering 50/60fps live sports, NHL regional blackouts, French programming, and multilingual international channel bouquets.',
    leadPostSlug: 'best-iptv-hockey-sports-canada',
  },
  {
    slug: 'learn-iptv',
    name: 'Learn IPTV',
    title: 'Learn IPTV Basics, Legality & M3U Protocol | Wow IPTV',
    metaDescription: 'Understand how IPTV works in Canada, CRTC copyright rules, M3U vs Xtream Codes, EPG guides, OTT differences, and Canadian cable TV cost comparisons.',
    h1: 'Learn IPTV: How Streaming TV, M3U & Canadian Rules Work',
    takeaway: 'Build a solid technical and legal understanding of Internet Protocol Television, M3U/Xtream credentials, EPGs, and Canadian copyright law.',
    audience: 'Written for Canadian beginners and cord-cutters researching how IPTV technology works before trying a service.',
    description: 'Foundational guides explaining IPTV protocols, legal boundaries under Canadian law, EPG configuration, and cord-cutting math.',
    leadPostSlug: 'what-is-iptv-how-it-works-canada',
  },
  {
    slug: 'iptv-quebec',
    name: 'IPTV Québec',
    title: 'IPTV Québec : Guides en français & chaînes | Wow IPTV',
    metaDescription: 'Guides IPTV en français pour le Québec : chaînes TVA, RDS, Radio-Canada, choix d’abonnement, essais gratuits 24h et réglages Wi-Fi pour vos écrans.',
    h1: 'IPTV Québec : guides complets pour les foyers francophones',
    takeaway: 'Retrouvez nos guides en français adaptés au Québec pour choisir un forfait IPTV fiable, tester un essai gratuit et optimiser votre connexion.',
    audience: 'Conçu pour les téléspectateurs québécois et francophones du Canada qui comparent les options IPTV et le contenu local.',
    description: 'Guides en français pour le Québec : stabilité en heure de pointe, forfaits multi-écrans, chaînes locales et configuration.',
    leadPostSlug: 'iptv-quebec-canada',
  },
  {
    slug: 'iptv-by-city',
    name: 'IPTV by City',
    title: 'IPTV by Canadian City: Local ISP & Setup Tips | Wow IPTV',
    metaDescription: 'Local IPTV setup and ISP guides for Toronto, Montreal, Calgary, Ottawa, Vancouver, Edmonton, Brampton, Mississauga, and Ontario cities across Canada.',
    h1: 'IPTV by City in Canada: Local ISP & Viewing Guides',
    takeaway: 'Get city-specific IPTV setup tips covering local Canadian ISPs, condo Wi-Fi congestion, regional blackouts, and community channel lineups.',
    audience: 'Designed for households across major Canadian metros looking for local internet and device optimization advice.',
    description: 'Regional guides tailored to Canadian cities, local fiber/cable networks, and municipal viewing needs.',
    leadPostSlug: 'iptv-toronto',
  },
];

export interface DeviceSubpage {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  h1: string;
  takeaway: string;
  audience: string;
  recommendedApp: string;
  minSpeed: string;
  steps: string[];
  proTip: string;
  faqs: { q: string; a: string }[];
  relatedPostSlug: string;
}

export const DEVICE_SUBPAGES: DeviceSubpage[] = [
  {
    slug: 'smart-tv',
    name: 'Smart TV',
    title: 'Install IPTV on Smart TV in Canada (Samsung & LG) | Wow IPTV',
    metaDescription: 'Step-by-step IPTV installation on Samsung Tizen, LG webOS, Sony, Hisense, and TCL Smart TVs in Canada using Xtream Codes or M3U in under 10 minutes.',
    h1: 'Install IPTV on Smart TV: Samsung, LG & Android TV Guide',
    takeaway: 'Most Samsung, LG, Sony, Hisense, and TCL Smart TVs in Canada run IPTV cleanly within 10 minutes using an app from the built-in store and Xtream Codes login.',
    audience: 'Written for Canadian households installing Wow IPTV directly onto a Smart TV without buying an external streaming stick.',
    recommendedApp: 'IPTV Smarters Pro, SmartOne IPTV, or IBO Player (TiviMate on Google/Android TVs)',
    minSpeed: '15 Mbps for HD / 25+ Mbps for 4K',
    steps: [
      'Open your Smart TV app store: Samsung Smart Hub, LG Content Store, or Google Play Store on Sony/Hisense/TCL models.',
      'Search for and install a compatible player such as IPTV Smarters Pro, SmartOne IPTV, or TiviMate (for Android TV / Google TV models).',
      'Launch the player app and select "Login with Xtream Codes API" (or upload your M3U playlist URL via the player portal).',
      'Enter the Server URL, Username, and Password supplied by Wow IPTV support via WhatsApp.',
      'Wait 30–60 seconds for your +17K/+33K live channels and EPG TV guide to sync, then test a Canadian HD or 4K channel.',
    ],
    proTip: 'Connect your Smart TV via Ethernet or 5 GHz Wi-Fi—Smart TV Wi-Fi chips positioned against a wall often lose speed on crowded 2.4 GHz condo networks.',
    faqs: [
      { q: 'Which Smart TV brands work with Wow IPTV in Canada?', a: 'Samsung (Tizen), LG (webOS), Sony, TCL, Hisense, and Philips models with app store access work via supported IPTV players.' },
      { q: 'Do Samsung and LG TVs support TiviMate?', a: 'No, TiviMate is built for Android TV and Google TV. Samsung and LG owners typically use IPTV Smarters Pro, SmartOne IPTV, or IBO Player.' },
    ],
    relatedPostSlug: 'iptv-smart-tv-canada',
  },
  {
    slug: 'firestick',
    name: 'Fire Stick',
    title: 'Install IPTV on Firestick in Canada (2026 Steps) | Wow IPTV',
    metaDescription: 'How to install IPTV on Amazon Fire TV Stick, 4K, and 4K Max in Canada using Downloader, Developer Options, and Xtream Codes in under 10 minutes.',
    h1: 'Install IPTV on Amazon Fire Stick: Canadian Setup Guide',
    takeaway: 'Setting up Wow IPTV on a Fire TV Stick takes under 10 minutes by enabling Developer Options, installing Downloader, and signing in with Xtream Codes.',
    audience: 'Created for Canadian Firestick, Fire TV Stick 4K, and Fire TV Cube users installing IPTV Smarters Pro or TiviMate.',
    recommendedApp: 'TiviMate or IPTV Smarters Pro',
    minSpeed: '15–25 Mbps on 5 GHz Wi-Fi or Ethernet adapter',
    steps: [
      'From the Fire TV home screen, open Settings → My Fire TV → About, highlight your Fire TV Stick model, and press the center Select button 7 times until Developer Options unlocks.',
      'Go back one screen to Developer Options → Install Unknown Apps, and turn it ON for the Downloader app (after installing Downloader in the next step).',
      'Return to the home screen, open Find → Search, type "Downloader", and install the orange Downloader app from the Amazon Appstore.',
      'Open Downloader, enter the official APK URL or short code for IPTV Smarters Pro or TiviMate, download the APK, and tap Install.',
      'Launch the player app, select Xtream Codes API, enter your Wow IPTV Server URL, Username, and Password, and let the EPG guide load.',
    ],
    proTip: 'If your Firestick sits behind a metal TV chassis, use the included HDMI extender cable to reduce Wi-Fi interference and improve 5 GHz signal strength.',
    faqs: [
      { q: 'Which Firestick model is best for 4K IPTV in Canada?', a: 'The Fire TV Stick 4K (2nd Gen) or Fire TV Stick 4K Max offers faster Wi-Fi 6/6E radios and extra RAM for smooth 60fps sports.' },
      { q: 'Is the Downloader app free on Amazon Canada?', a: 'Yes, Downloader by AFTVnews is free directly inside the official Amazon Appstore.' },
    ],
    relatedPostSlug: 'install-iptv-firestick-canada',
  },
  {
    slug: 'android-tv',
    name: 'Android TV',
    title: 'Install IPTV on Android TV & Google TV Canada | Wow IPTV',
    metaDescription: 'Set up Wow IPTV on Nvidia Shield, Chromecast with Google TV, Onn, and Android TV boxes in Canada using TiviMate or IPTV Smarters Pro in minutes.',
    h1: 'Install IPTV on Android TV & Google TV Boxes in Canada',
    takeaway: 'Android TV and Google TV devices offer the simplest IPTV installation in Canada because top players like TiviMate and IPTV Smarters install directly from Google Play.',
    audience: 'For Canadian viewers using Nvidia Shield TV, Chromecast with Google TV, Sony Bravia, or Android TV streaming boxes.',
    recommendedApp: 'TiviMate, Televizo, or IPTV Smarters Pro',
    minSpeed: '20+ Mbps (Ethernet recommended for Shield/boxes)',
    steps: [
      'Open the Google Play Store directly from your Android TV or Google TV home screen.',
      'Search for TiviMate IPTV Player (or IPTV Smarters Pro / Televizo) and install it.',
      'Open the app, choose Add Playlist → Xtream Codes, and input your Wow IPTV server URL, username, and password.',
      'Wait for channels, VOD, and EPG data to populate, then enable Hardware Video Decoding in playback settings.',
      'Pin your favorite Canadian sports and news channels to your favorites group for quick remote access.',
    ],
    proTip: 'On Nvidia Shield TV or dedicated Android boxes, switch frame-rate matching ON if your TV supports 60Hz/50Hz switching for smoother hockey and European soccer.',
    faqs: [
      { q: 'Why is Android TV preferred for IPTV in Canada?', a: 'Google Play hosts TiviMate, OTT Navigator, and Televizo natively without requiring sideloading on most models.' },
      { q: 'Does TiviMate work with multi-device plans?', a: 'Yes, you can run TiviMate on up to 5 devices depending on your Wow IPTV multi-device plan.' },
    ],
    relatedPostSlug: 'best-iptv-app-for-google-tv',
  },
  {
    slug: 'apple-tv',
    name: 'Apple TV',
    title: 'Install IPTV on Apple TV 4K in Canada (tvOS) | Wow IPTV',
    metaDescription: 'How to watch Wow IPTV on Apple TV 4K and HD in Canada using UHF, TiviMax, or IPTV Smarters Player Lite straight from the tvOS App Store in minutes.',
    h1: 'Install IPTV on Apple TV 4K in Canada: Best Apps & Steps',
    takeaway: 'Apple TV 4K users in Canada can install native tvOS players like UHF or TiviMax straight from the App Store and sync Xtream Codes in under five minutes.',
    audience: 'Built for Canadian Apple TV 4K and tvOS users seeking fast hardware decoding and iCloud playlist sync.',
    recommendedApp: 'UHF, TiviMax, or IPTV Smarters Player Lite',
    minSpeed: '25+ Mbps for 4K HDR streams',
    steps: [
      'Open the App Store on your Apple TV 4K and search for UHF, TiviMax, or IPTV Smarters Player Lite.',
      'Install your chosen player and open it on tvOS.',
      'Choose Xtream Codes login (or M3U URL) and use your iPhone/iPad Continuity Keyboard to paste credentials cleanly without typing on the Siri Remote.',
      'Allow the EPG guide and channel groups to sync.',
      'Connect via Ethernet on Apple TV 4K Ethernet models for zero-jitter live sports.',
    ],
    proTip: 'Use your iPhone keyboard pop-up notification when entering your server URL on Apple TV so you never mistype a character.',
    faqs: [
      { q: 'Which Apple TV IPTV app has the cleanest EPG?', a: 'UHF and TiviMax both offer modern tvOS TV guide layouts, catch-up browsing, and iCloud sync across Apple devices.' },
      { q: 'Can I use the same login on Apple TV and iPhone?', a: 'Your subscription supports simultaneous streams equal to the device count (1 to 5 devices) selected on your plan.' },
    ],
    relatedPostSlug: 'iptv-apple-tv-canada',
  },
  {
    slug: 'iphone-ipad',
    name: 'iPhone & iPad',
    title: 'Install IPTV on iPhone & iPad in Canada (iOS) | Wow IPTV',
    metaDescription: 'Watch Wow IPTV on iPhone and iPad in Canada with UHF, Chillio, or GSE Smart IPTV using Xtream Codes logins, mobile data, and AirPlay casting.',
    h1: 'Install IPTV on iPhone & iPad: Canadian iOS Setup Guide',
    takeaway: 'Watching Wow IPTV on iPhone or iPad takes under three minutes via App Store players like UHF or Chillio, with optional AirPlay to compatible TVs.',
    audience: 'For Canadian travelers, commuters, and Apple mobile users watching live channels or VOD on iOS and iPadOS.',
    recommendedApp: 'UHF, Chillio, or IPTV Smarters Player Lite',
    minSpeed: '10 Mbps on 5G/LTE or home Wi-Fi',
    steps: [
      'Open the Apple App Store on your iPhone or iPad.',
      'Download UHF, Chillio, or IPTV Smarters Player Lite.',
      'Tap Add Playlist → Xtream Codes API and paste your Wow IPTV Server URL, Username, and Password.',
      'Wait for the channel list and VOD library to load, then tap any live stream or movie to begin playback.',
      'Optionally tap the AirPlay icon inside the video player to cast to an Apple TV or AirPlay 2 Smart TV.',
    ],
    proTip: 'Keep cellular data usage in mind when streaming 1080p or 4K outside Wi-Fi—1080p live sports typically consume 2–3 GB per hour.',
    faqs: [
      { q: 'Does IPTV work over Canadian 5G/LTE cellular networks?', a: 'Yes, Wow IPTV works on Bell, Rogers, Telus, and Freedom mobile data as well as home Wi-Fi.' },
      { q: 'Can I stream on iPad while my TV is playing?', a: 'Yes, as long as you subscribe to a 2-to-5 device plan matching your simultaneous streams.' },
    ],
    relatedPostSlug: 'iptv-on-iphone-ipad-setup',
  },
  {
    slug: 'pc-mac',
    name: 'PC & Mac',
    title: 'Install IPTV on Windows PC & Mac in Canada | Wow IPTV',
    metaDescription: 'How to watch Wow IPTV on Windows 11/10 PC or macOS in Canada using VLC Media Player, IPTV Smarters Desktop, or UHF for Mac with full EPG guides.',
    h1: 'Install IPTV on Windows PC & Mac: Desktop Setup Guide',
    takeaway: 'Windows and macOS computers stream IPTV reliably through VLC Media Player (using an M3U link) or dedicated desktop clients supporting Xtream Codes.',
    audience: 'Designed for Canadian students, remote workers, and desktop viewers streaming live TV or sports on Windows or Mac.',
    recommendedApp: 'VLC Media Player, IPTV Smarters Desktop, or UHF (macOS)',
    minSpeed: '15–25 Mbps wired Ethernet or 5 GHz Wi-Fi',
    steps: [
      'On Windows or Mac, download VLC Media Player from videolan.org (or install UHF on Apple Silicon Macs from the Mac App Store).',
      'In VLC, click Media → Open Network Stream (or File → Open Network on Mac) and paste your Wow IPTV M3U playlist URL.',
      'Open View → Playlist (Cmd+L / Ctrl+L) to browse live channels and search by network name.',
      'Alternatively, install IPTV Smarters Desktop to sign in with Xtream Codes for a full EPG grid and VOD posters.',
      'Enable hardware-accelerated decoding in VLC preferences if your CPU usage spikes on 4K HEVC channels.',
    ],
    proTip: 'In VLC, increasing Network Caching from 1000 ms to 2000–3000 ms eliminates micro-stutters on busy evening connections.',
    faqs: [
      { q: 'Is VLC safe and free for IPTV on Windows and Mac?', a: 'Yes, VLC is free, open-source software maintained by VideoLAN with zero ads or tracking.' },
      { q: 'Does VLC show an EPG TV guide?', a: 'VLC displays channel names in a playlist view; for a full grid EPG and VOD browser, use UHF (Mac) or IPTV Smarters Desktop.' },
    ],
    relatedPostSlug: 'best-iptv-player-for-windows',
  },
  {
    slug: 'mag-formuler',
    name: 'MAG & Formuler',
    title: 'Install IPTV on MAG Box & Formuler in Canada | Wow IPTV',
    metaDescription: 'Configure Wow IPTV on Formuler Z11 Pro Max (MYTVOnline3) and Infomir MAG boxes in Canada using Stalker Portal URL, MAC address, or Xtream Codes.',
    h1: 'Install IPTV on MAG & Formuler Boxes: Canadian Guide',
    takeaway: 'Dedicated IPTV boxes like Formuler Z11 Pro Max (MYTVOnline3) and Infomir MAG boxes deliver cable-like remote control using either Xtream Codes or MAC Portal URLs.',
    audience: 'For Canadian viewers using dedicated set-top boxes who want a fast channel-zapping experience with a physical numeric remote.',
    recommendedApp: 'MYTVOnline3 / MYTVOnline2 (Formuler) or built-in MAG Stalker Portal',
    minSpeed: '20+ Mbps via Gigabit Ethernet',
    steps: [
      'On Formuler boxes, open MYTVOnline3 (or MYTVOnline2) → Content Manager → Add Portal or Add Xtream Codes.',
      'For Xtream Codes, enter your Wow IPTV Server URL, Username, and Password; for MAG/Portal mode, share your box MAC address (starts with 00:1A:79) with Wow IPTV WhatsApp support.',
      'On Infomir MAG boxes, go to Settings → System Settings → Servers → Portals, enter the Portal Name and Portal URL, and save.',
      'Reboot the portal or reload the content source so live channels, catch-up, and EPG load cleanly.',
      'Verify audio/video output in Display Settings (4K 60Hz) to match Canadian broadcast frame rates.',
    ],
    proTip: 'Always connect MAG and Formuler boxes with an Ethernet cable rather than Wi-Fi for near-instant channel switching.',
    faqs: [
      { q: 'Does Wow IPTV support both M3U and MAG format?', a: 'Yes, both Standard and Premium Wow IPTV plans explicitly include M3U & MAG Format support.' },
      { q: 'Which is better in Canada: Formuler or MAG?', a: 'Formuler (especially Z11 Pro Max with MYTVOnline3) offers modern Android TV apps alongside IPTV, while MAG boxes focus purely on lightweight Linux portal playback.' },
    ],
    relatedPostSlug: 'formuler-z11-pro-max-iptv-box',
  },
];

export const NAV_LINKS = [
  { label: 'Why us?', href: '/#why-us' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Installation Guide', href: '/installation-guide/' },
];

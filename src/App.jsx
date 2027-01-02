import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Calendar,
  Sparkles,
  Search,
  ChevronDown,
  Compass,
  Utensils,
  Landmark,
  Palmtree,
  Music,
  ShoppingBag,
  Hotel,
  Sun,
  Sunset,
  Moon,
  Clock,
  IndianRupee,
  Lightbulb,
  Printer,
  RotateCcw,
  Star,
  AlertCircle,
  Plane,
  CheckCircle2,
  LogOut,
  User,
  Bookmark,
  BookmarkCheck,
  Copy,
  Check,
  Trash2,
  ExternalLink,
  Users,
  Wallet,
  Plus,
  Minus,
  UtensilsCrossed,
  HelpCircle,
  Send,
  Loader2,
  X,
  Menu,
  Mail,
  Download,
  ArrowLeft,
  Share2,
  QrCode,
  CheckSquare,
  Square,
  Wand2,
  Mic,
  CloudSun,
  ShieldAlert,
  Calculator,
  Smartphone,
  Navigation
} from 'lucide-react';
import LoginPage from './LoginPage.jsx';
import HeritageBackdrop from './HeritageBackdrop.jsx';
import WayfareLogo from './WayfareLogo.jsx';

// Interest tags
const INTEREST_TAGS = [
  { id: 'Adventure', label: 'Adventure', icon: Compass },
  { id: 'Food & Dining', label: 'Food & Dining', icon: Utensils },
  { id: 'Culture', label: 'Culture', icon: Landmark },
  { id: 'Relaxation', label: 'Relaxation', icon: Palmtree },
  { id: 'Nightlife', label: 'Nightlife', icon: Music },
  { id: 'Shopping', label: 'Shopping', icon: ShoppingBag }
];

const BUDGET_TIERS = ['Budget', 'Mid-range', 'Luxury'];
const TRAVELER_TYPES = ['Solo', 'Couple', 'Family', 'Friends'];

const INSPIRE_PLACES = [
  {
    city: 'Agra',
    title: 'Taj Mahal, Agra',
    vibe: 'Misty sunrise marble & Mughal gardens',
    image: '/images/taj-mahal.jpg',
    era: '1632 – 1653 CE',
    builtBy: 'Emperor Shah Jahan · Architect Ustad Ahmad Lahori',
    history:
      'Commissioned in 1632 by Mughal Emperor Shah Jahan as an eternal mausoleum for his beloved wife Mumtaz Mahal, the Taj Mahal stands on the southern bank of the Yamuna River. Over 20,000 artisans crafted its ivory-white Makrana marble dome, symmetrical Charbagh gardens, and intricate pietra dura floral inlays.',
    highlights: [
      'UNESCO World Heritage Site & one of the New Seven Wonders of the World',
      'Marble subtly shifts hue from soft pink at dawn to milky white at noon and gold by moonlight',
      'Optical symmetry: the four minarets tilt slightly outward to protect the main tomb'
    ]
  },
  {
    city: 'Delhi',
    title: 'Red Fort, Delhi',
    vibe: 'Crimson sandstone & heritage lanes',
    image: '/images/red-fort.jpg',
    era: '1638 – 1648 CE',
    builtBy: 'Emperor Shah Jahan · Architect Ustad Ahmad Lahori',
    history:
      'Built as the imperial palace of Shahjahanabad—the new Mughal capital—Lal Qila served as the seat of Mughal power for nearly 200 years. Its massive 2.4 km red sandstone walls enclose marble pavilions like Diwan-i-Khas and Moti Masjid, and today it hosts India’s Independence Day address every August 15.',
    highlights: [
      'Iconic Lahori Gate entrance facing Chandni Chowk’s historic bazaar',
      'Fuses Persian, Timurid, and Indian architectural traditions inside royal courtyards',
      'Evening Sound & Light Show brings Mughal & freedom-struggle history to life'
    ]
  },
  {
    city: 'New Delhi',
    title: 'India Gate, New Delhi',
    vibe: 'Golden twilight boulevards & cafés',
    image: '/images/india-gate.jpg',
    era: '1921 – 1931 CE',
    builtBy: 'Designed by Sir Edwin Lutyens',
    history:
      'Standing 42 meters tall at the ceremonial heart of Kartavya Path, India Gate was erected as a solemn war memorial honoring over 70,000 Indian Army soldiers who fell during World War I and the Third Anglo-Afghan War. More than 13,000 names are inscribed directly onto its pale Bharatpur stone arch.',
    highlights: [
      'Inspired by Paris’s Arc de Triomphe, anchoring Lutyens’ New Delhi axis',
      'Adjacent Amar Jawan Jyoti & National War Memorial honor India’s armed forces',
      'Surrounding lawns and illuminated water channels come alive at golden twilight'
    ]
  },
  {
    city: 'Jaipur',
    title: 'Hawa Mahal, Jaipur',
    vibe: 'Pink City palaces & rooftop sunsets',
    image: '/images/hawa-mahal.jpg',
    era: '1799 CE',
    builtBy: 'Maharaja Sawai Pratap Singh · Architect Lal Chand Ustad',
    history:
      'Known as the "Palace of Winds," Hawa Mahal rises five stories in pink and red sandstone like the crown of Lord Krishna. Built in 1799, its honeycomb facade features 953 delicately carved jharokhas (latticed windows) that channel cool breezes via the Venturi effect while allowing royal women to observe street festivals unseen.',
    highlights: [
      '953 jharokha windows create natural air-conditioning during Rajasthan summers',
      'Unique five-story pyramidal facade with no foundation—standing at 15 meters high',
      'Top levels offer sweeping views of Jantar Mantar, City Palace, and Nahargarh Fort'
    ]
  }
];

const EXPLORE_DESTINATIONS = [
  {
    city: 'Udaipur',
    title: 'Udaipur, Rajasthan',
    vibe: 'Lake Pichola sunsets & royal palaces',
    image: '/images/udaipur-palace.jpg',
    bestTime: 'Oct – Mar',
    duration: '3 – 4 Days',
    budget: '₹14,000 – ₹25,000',
    summary:
      'Known as the City of Lakes, Udaipur blends marble palaces, boat rides on Lake Pichola, rooftop dinners, and Aravalli hill views.'
  },
  {
    city: 'Goa',
    title: 'Goa Coast, India',
    vibe: 'Palm beaches, cafés & golden sunsets',
    image: '/images/goa-coast.jpg',
    bestTime: 'Nov – Feb',
    duration: '4 – 5 Days',
    budget: '₹12,000 – ₹24,000',
    summary:
      'From quiet southern coves in Palolem to Portuguese heritage lanes in Fontainhas, Goa balances slow mornings with lively coastal evenings.'
  },
  {
    city: 'Varanasi',
    title: 'Varanasi Ghats, UP',
    vibe: 'Evening Ganga Aarti & timeless stone ghats',
    image: '/images/varanasi-ghats.jpg',
    bestTime: 'Oct – Mar',
    duration: '2 – 3 Days',
    budget: '₹8,000 – ₹15,000',
    summary:
      'One of the world’s oldest living cities, famed for sunrise boat rides on the Ganges, glowing evening Aarti lamps, and iconic street food.'
  },
  {
    city: 'Alleppey',
    title: 'Kerala Backwaters',
    vibe: 'Misty houseboats & emerald palm lagoons',
    image: '/images/kerala-backwaters.jpg',
    bestTime: 'Sep – Mar',
    duration: '3 – 4 Days',
    budget: '₹15,000 – ₹28,000',
    summary:
      'Drift past coconut groves and quiet villages aboard a traditional wooden kettuvallam houseboat in Alleppey’s tranquil backwaters.'
  }
];

const FAQ_ITEMS = [
  {
    q: 'How does Wayfare AI Trip Planner work?',
    a: 'Enter your destination, dates, travel style, and budget tier. Gemini AI crafts a personalized day-by-day itinerary with stays, activities, and Indian Rupee (INR) estimates.'
  },
  {
    q: 'Can I save my generated trips and reopen them later?',
    a: 'Yes! Once logged in with your email, click "Save Trip" on any itinerary. Your saved trips stay linked to your account in your workspace.'
  },
  {
    q: 'Are all prices and budgets shown in Indian Rupees?',
    a: 'Yes, every stay, activity, and total trip estimate is formatted in INR (₹) so you can budget effortlessly.'
  },
  {
    q: 'Can I export or share my itinerary?',
    a: 'You can copy a clean text summary with one click using "Copy Summary", or use "Print / Save PDF" to export a print-ready copy.'
  }
];

// Popular destination suggestions for quick fill
const POPULAR_DESTINATIONS = ['Tokyo', 'Goa', 'Manali', 'Paris', 'Bali', 'Kyoto'];
const DESTINATION_SUGGESTIONS = [
  ...POPULAR_DESTINATIONS,
  'Agra',
  'Amsterdam',
  'Athens',
  'Bangkok',
  'Barcelona',
  'Cairo',
  'Cape Town',
  'Dubai',
  'Jaipur',
  'Jaisalmer',
  'Kerala',
  'London',
  'Maldives',
  'Mumbai',
  'New York',
  'Prague',
  'Rome',
  'Singapore',
  'Sydney',
  'Udaipur',
  'Vancouver',
  'Varanasi',
  'Vienna',
  'Zanzibar'
];

const AUTH_STORAGE_KEY = 'wayfare_current_user';

function getInitialUser() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function getSavedTripsKey(email) {
  return `wayfare_saved_trips_${email.toLowerCase()}`;
}

function loadSavedTrips(email) {
  if (!email) return [];
  try {
    const raw = localStorage.getItem(getSavedTripsKey(email));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const CURRENCY_CONFIG = {
  INR: { symbol: '₹', rate: 1, label: 'INR' },
  USD: { symbol: '$', rate: 1 / 84, label: 'USD' },
  EUR: { symbol: '€', rate: 1 / 91, label: 'EUR' }
};

function formatCurrencyValue(input, currency = 'INR') {
  if (input === null || input === undefined || input === '') return '';
  const cfg = CURRENCY_CONFIG[currency] || CURRENCY_CONFIG.INR;
  if (typeof input === 'number') {
    const converted = Math.round(input * cfg.rate);
    return `${cfg.symbol}${converted.toLocaleString(currency === 'INR' ? 'en-IN' : 'en-US')}`;
  }
  if (currency === 'INR') return String(input);
  return String(input).replace(/₹\s?([\d,]+(?:\.\d+)?)/g, (_, numStr) => {
    const val = parseFloat(numStr.replace(/,/g, ''));
    if (Number.isNaN(val)) return `${cfg.symbol}${numStr}`;
    const converted = Math.max(1, Math.round(val * cfg.rate));
    return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
  });
}

// Main Application Component
export default function App() {
  // Auth State
  const [user, setUser] = useState(getInitialUser);

  // Form State
  const [destination, setDestination] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [travelOptions, setTravelOptions] = useState(['hotel']);
  const [travelStyle, setTravelStyle] = useState('Culture');
  const [budgetTier, setBudgetTier] = useState('Mid-range');
  const [travelers, setTravelers] = useState('Couple');
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false);
  const [activeDestinationSuggestion, setActiveDestinationSuggestion] = useState(-1);

  // UI & API State
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [itinerary, setItinerary] = useState(null);
  const [activeDay, setActiveDay] = useState(1);
  const [savedTrips, setSavedTrips] = useState(() => loadSavedTrips(getInitialUser()?.email));
  const [copied, setCopied] = useState(false);
  const [currentTripId, setCurrentTripId] = useState(null);
  const [activeInspire, setActiveInspire] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedHistory, setSelectedHistory] = useState(null);
  const [tabletTab, setTabletTab] = useState('Planner');
  const [quickQuery, setQuickQuery] = useState('');
  const [quickLoading, setQuickLoading] = useState(false);
  const [quickAnswer, setQuickAnswer] = useState(null);
  const [quickError, setQuickError] = useState(null);

  // Multi-page & Mobile & Email Itinerary State
  const [page, setPage] = useState('home'); // 'home' | 'plan' | 'loading' | 'itinerary'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailRecipient, setEmailRecipient] = useState(() => getInitialUser()?.email || '');
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailStatus, setEmailStatus] = useState(null);
  const [currency, setCurrency] = useState('INR');
  const [checkedPacking, setCheckedPacking] = useState({});
  const [customPackingItem, setCustomPackingItem] = useState('');
  const [refineQuery, setRefineQuery] = useState('');
  const [refining, setRefining] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [listeningTarget, setListeningTarget] = useState(null); // 'quick' | 'destination' | 'refine' | null
  const [calcInr, setCalcInr] = useState('5000');
  const [installPromptEvent, setInstallPromptEvent] = useState(null);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('wayfare_theme') || 'dark');
  const [savedSearch, setSavedSearch] = useState('');
  const [savedBudgetFilter, setSavedBudgetFilter] = useState('All');

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('wayfare_theme', next);
      return next;
    });
  };

  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPromptEvent(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstallClick = async () => {
    if (installPromptEvent) {
      installPromptEvent.prompt();
      await installPromptEvent.userChoice.catch(() => null);
      setInstallPromptEvent(null);
      return;
    }
    setShowInstallModal(true);
  };

  const startVoiceInput = (target) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError('Voice search is not supported in this browser. Try Chrome or Edge.');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    setListeningTarget(target);

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (target === 'quick') setQuickQuery(transcript);
      if (target === 'destination') setDestination(transcript);
      if (target === 'refine') setRefineQuery(transcript);
    };
    recognition.onerror = () => setListeningTarget(null);
    recognition.onend = () => setListeningTarget(null);
    recognition.start();
  };

  const navigatePage = (nextPage) => {
    setPage(nextPage);
    setMobileMenuOpen(false);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPlannerWithDestination = (city) => {
    if (city) selectDestination(city);
    navigatePage('plan');
  };

  const GEMINI_MODELS = ['gemini-3.5-flash-lite', 'gemini-3-flash-preview', 'gemini-2.5-flash', 'gemini-2.0-flash'];

  const callGemini = async (payload) => {
    // 1. Try serverless backend proxy (/api/gemini) first — works on Netlify with zero client API key
    try {
      const proxyRes = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (proxyRes.ok) {
        return await proxyRes.json();
      }
      // If /api/gemini exists (not 404/405), surface its error rather than falling back
      if (proxyRes.status !== 404 && proxyRes.status !== 405) {
        const errBody = await proxyRes.json().catch(() => null);
        const err = new Error(errBody?.error?.message || `AI service returned HTTP ${proxyRes.status}.`);
        err.status = proxyRes.status;
        throw err;
      }
    } catch (proxyErr) {
      if (proxyErr?.status) throw proxyErr;
    }

    // 2. Fallback to local .env key during local Vite dev
    const apiKey = (import.meta.env.VITE_GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      throw new Error('AI service is temporarily unavailable. Please try again in a moment.');
    }

    let lastError;
    for (const model of GEMINI_MODELS) {
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      try {
        return await fetchWithBackoff(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch (err) {
        lastError = err;
        if (err.status !== 404) throw err;
      }
    }
    throw lastError;
  };

  const handleQuickAsk = async (e) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    if (!trimmed || quickLoading) return;

    setQuickLoading(true);
    setQuickError(null);
    setQuickAnswer(null);

    try {
      const prompt = `You are Wayfare, a concise, helpful Indian travel assistant.
Active focus tab: ${tabletTab}.
User question: "${trimmed}"
Reply in 3-4 concise bullet points or 2 short sentences with practical travel advice and approximate costs in Indian Rupees (₹) where relevant. Keep it under 90 words.`;

      const result = await callGemini({
        contents: [{ role: 'user', parts: [{ text: prompt }] }]
      });

      const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error('No response from Gemini.');
      setQuickAnswer({ question: trimmed, text });
    } catch (err) {
      setQuickError(err instanceof Error ? err.message : 'Unable to reach Gemini right now.');
    } finally {
      setQuickLoading(false);
    }
  };

  const handleLogin = (userData, rememberMe = true) => {
    const payload = JSON.stringify(userData);
    if (rememberMe) {
      localStorage.setItem(AUTH_STORAGE_KEY, payload);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } else {
      sessionStorage.setItem(AUTH_STORAGE_KEY, payload);
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    setUser(userData);
    setSavedTrips(loadSavedTrips(userData.email));
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setUser(null);
    setSavedTrips([]);
    setItinerary(null);
    setCurrentTripId(null);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  const minimumDate = today.toISOString().slice(0, 10);
  const tripDays = fromDate && toDate
    ? Math.round((Date.parse(toDate) - Date.parse(fromDate)) / 86400000) + 1
    : 0;
  const formatTripDate = (date) => {
    if (!date || !date.includes('-')) return '';
    const [year, month, day] = date.split('-').map(Number);
    return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const selectDestination = (value) => {
    setDestination(value);
    setShowDestinationSuggestions(false);
    setActiveDestinationSuggestion(-1);
  };

  // Exponential backoff fetch helper for Gemini API
  const fetchWithBackoff = async (url, options, retries = 3, delay = 1000) => {
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          const responseBody = await response.json().catch(() => null);
          const error = new Error(
            responseBody?.error?.message || `Gemini API returned HTTP ${response.status}.`
          );
          error.status = response.status;
          throw error;
        }
        return await response.json();
      } catch (err) {
        const isRetryable = !err.status || err.status === 429 || err.status >= 500;
        if (!isRetryable || i === retries - 1) throw err;
        await new Promise((res) => setTimeout(res, delay * Math.pow(2, i)));
      }
    }
  };

  // Generate AI Trip Itinerary using Gemini 3 Flash
  const handleGenerateItinerary = async (e) => {
    e.preventDefault();
    if (!destination.trim()) {
      setError('Please enter a destination to plan your trip.');
      return;
    }
    if (!fromDate || !toDate || toDate < fromDate) {
      setError('Choose a valid start and end date for your trip.');
      return;
    }

    setError(null);
    setLoading(true);
    setItinerary(null);
    setActiveDay(1);
    setPage('loading');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const selectedTravelOptions = travelOptions.length > 0
      ? travelOptions.join(', ')
      : 'No specific transport or stay preference';

    const prompt = `Create a detailed, realistic ${tripDays}-day travel itinerary for ${destination}, from ${fromDate} to ${toDate}.
Currency requirements:
- Express every amount in Indian Rupees (INR), using the ₹ symbol.
- Convert destination-local prices to approximate INR values.
- Do not use USD, dollar signs, or other currencies.
Travel details:
- Travelers: ${travelers}
- Budget tier: ${budgetTier}
- Transport and stay preferences: ${selectedTravelOptions}. Recommend practical options for the selected transport modes.
- Travel style: ${travelStyle}

Include:
1. A catchy trip title and short overview.
2. Best time to visit and estimated total trip cost range.
3. A numeric INR breakdown (budgetBreakdown) with integer INR amounts for stays, food, activities, and transport.
4. If Hotel is selected, recommend 3 stays at varied price points with estimated price per night, rating, neighborhood, and short description. Otherwise return an empty hotels array.
5. A day-by-day plan for exactly ${tripDays} days, covering ${fromDate} through ${toDate}. Each day must have a theme, morning activity, afternoon activity, and evening activity. Each activity needs a place name, vivid description, estimated cost (including ticket/food), and suggested duration.
6. 4 practical local travel tips.
7. 6 smart packingList items tailored to ${destination}'s weather and activities.
8. weatherPreview: expected temperatureRange, weather condition, and clothingTip for ${fromDate} to ${toDate} in ${destination}.
9. localEssentials: emergencyNumbers (Police/Ambulance/Tourist Helpline), localTransport tip (Metro/Bus/Cab), and a short languageTip.`;

    const payload = {
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            tripTitle: { type: 'STRING' },
            destination: { type: 'STRING' },
            summary: { type: 'STRING' },
            bestTimeToVisit: { type: 'STRING' },
            estimatedTotalCost: { type: 'STRING' },
            hotels: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  name: { type: 'STRING' },
                  pricePerNight: { type: 'STRING' },
                  rating: { type: 'STRING' },
                  neighborhood: { type: 'STRING' },
                  description: { type: 'STRING' }
                },
                required: ['name', 'pricePerNight', 'rating', 'neighborhood', 'description']
              }
            },
            days: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  dayNumber: { type: 'INTEGER' },
                  theme: { type: 'STRING' },
                  morning: {
                    type: 'OBJECT',
                    properties: {
                      place: { type: 'STRING' },
                      description: { type: 'STRING' },
                      estimatedCost: { type: 'STRING' },
                      duration: { type: 'STRING' }
                    },
                    required: ['place', 'description', 'estimatedCost', 'duration']
                  },
                  afternoon: {
                    type: 'OBJECT',
                    properties: {
                      place: { type: 'STRING' },
                      description: { type: 'STRING' },
                      estimatedCost: { type: 'STRING' },
                      duration: { type: 'STRING' }
                    },
                    required: ['place', 'description', 'estimatedCost', 'duration']
                  },
                  evening: {
                    type: 'OBJECT',
                    properties: {
                      place: { type: 'STRING' },
                      description: { type: 'STRING' },
                      estimatedCost: { type: 'STRING' },
                      duration: { type: 'STRING' }
                    },
                    required: ['place', 'description', 'estimatedCost', 'duration']
                  }
                },
                required: ['dayNumber', 'theme', 'morning', 'afternoon', 'evening']
              }
            },
            travelTips: {
              type: 'ARRAY',
              items: { type: 'STRING' }
            },
            packingList: {
              type: 'ARRAY',
              items: { type: 'STRING' }
            },
            budgetBreakdown: {
              type: 'OBJECT',
              properties: {
                stays: { type: 'INTEGER' },
                food: { type: 'INTEGER' },
                activities: { type: 'INTEGER' },
                transport: { type: 'INTEGER' }
              },
              required: ['stays', 'food', 'activities', 'transport']
            },
            weatherPreview: {
              type: 'OBJECT',
              properties: {
                temperatureRange: { type: 'STRING' },
                condition: { type: 'STRING' },
                clothingTip: { type: 'STRING' }
              },
              required: ['temperatureRange', 'condition', 'clothingTip']
            },
            localEssentials: {
              type: 'OBJECT',
              properties: {
                emergencyNumbers: { type: 'STRING' },
                localTransport: { type: 'STRING' },
                languageTip: { type: 'STRING' }
              },
              required: ['emergencyNumbers', 'localTransport', 'languageTip']
            }
          },
          required: [
            'tripTitle',
            'destination',
            'summary',
            'bestTimeToVisit',
            'estimatedTotalCost',
            'hotels',
            'days',
            'travelTips',
            'packingList',
            'budgetBreakdown',
            'weatherPreview',
            'localEssentials'
          ]
        }
      }
    };

    try {
      const result = await callGemini(payload);

      const rawText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        throw new Error('Empty response received from Gemini AI.');
      }

      const parsedData = JSON.parse(rawText);
      setItinerary(parsedData);
      setCheckedPacking({});
      setCurrentTripId(null);
      setPage('itinerary');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setPage('plan');
      if (err.status === 400) {
        setError(`Gemini rejected the request. Check the selected model and request format. ${err.message}`);
      } else if (err.status === 401 || err.status === 403) {
        setError('Gemini access was denied. Check that the API key is valid and Gemini API access is enabled for its Google Cloud project.');
      } else if (err.status === 404) {
        setError('The configured Gemini model was not found. Check the model name supported by your API key.');
      } else if (err.status === 429) {
        setError('Gemini rate or usage limit reached. Wait a little, then try again or check the project quota.');
      } else {
        setError(
          err instanceof Error
            ? `Unable to reach Gemini: ${err.message}`
            : 'Unable to reach Gemini. Check your internet connection and try again.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const runRefinement = async (instruction) => {
    if (!instruction || !itinerary || refining) return;
    setRefining(true);
    setError(null);
    try {
      const prompt = `Update this existing travel itinerary JSON according to the user's request. Keep all amounts in Indian Rupees (₹) and keep the exact same JSON structure (tripTitle, destination, summary, bestTimeToVisit, estimatedTotalCost, hotels, days, travelTips, packingList, budgetBreakdown, weatherPreview, localEssentials).
User refinement request: "${instruction}"
Existing itinerary JSON:
${JSON.stringify(itinerary)}`;

      const result = await callGemini({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' }
      });

      const rawText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error('Empty response from Gemini.');
      const updated = JSON.parse(rawText);
      setItinerary(updated);
      setRefineQuery('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not refine itinerary.');
    } finally {
      setRefining(false);
    }
  };

  const handleRefineItinerary = async (e) => {
    e.preventDefault();
    await runRefinement(refineQuery.trim());
  };

  const handleAddPackingItem = (e) => {
    e.preventDefault();
    const item = customPackingItem.trim();
    if (!item || !itinerary) return;
    const currentList = itinerary.packingList || [];
    if (!currentList.includes(item)) {
      setItinerary({ ...itinerary, packingList: [...currentList, item] });
    }
    setCustomPackingItem('');
  };

  const handleShareNativeOrCopy = async () => {
    const shareText = buildItineraryPlainText();
    if (navigator.share) {
      try {
        await navigator.share({
          title: itinerary?.tripTitle || 'Wayfare Trip Plan',
          text: shareText
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2500);
    } catch {
      setError('Could not copy share text.');
    }
  };

  // Reset to form view
  const handleReset = () => {
    setItinerary(null);
    setCurrentTripId(null);
    setError(null);
    navigatePage('plan');
  };

  // Download PDF (Print-formatted PDF)
  const handlePrint = () => {
    window.print();
  };

  const buildItineraryPlainText = () => {
    if (!itinerary) return '';
    return [
      `${itinerary.tripTitle} (${itinerary.destination})`,
      `${tripDays} Days | ${formatTripDate(fromDate)} - ${formatTripDate(toDate)} | Est. ${itinerary.estimatedTotalCost}`,
      '',
      itinerary.summary,
      '',
      ...(itinerary.days || []).flatMap((d) => [
        `Day ${d.dayNumber}: ${d.theme}`,
        `  Morning: ${d.morning?.place} (${d.morning?.duration}, ${d.morning?.estimatedCost})`,
        `  Afternoon: ${d.afternoon?.place} (${d.afternoon?.duration}, ${d.afternoon?.estimatedCost})`,
        `  Evening: ${d.evening?.place} (${d.evening?.duration}, ${d.evening?.estimatedCost})`,
        ''
      ]),
      ...(itinerary.travelTips?.length ? ['Travel Tips:', ...itinerary.travelTips.map((t) => `- ${t}`)] : [])
    ].join('\n');
  };

  const handleSendItineraryEmail = async (e) => {
    e.preventDefault();
    const to = emailRecipient.trim();
    if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
      setEmailStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setSendingEmail(true);
    setEmailStatus(null);
    const text = buildItineraryPlainText();
    const htmlDays = (itinerary?.days || [])
      .map(
        (d) => `<div style="margin-bottom:14px;padding:12px;border:1px solid #e5e7eb;border-radius:10px;">
          <h3 style="margin:0 0 6px;color:#111827;">Day ${d.dayNumber}: ${d.theme}</h3>
          <p style="margin:4px 0;"><strong>Morning:</strong> ${d.morning?.place} (${d.morning?.duration}, ${d.morning?.estimatedCost})</p>
          <p style="margin:4px 0;"><strong>Afternoon:</strong> ${d.afternoon?.place} (${d.afternoon?.duration}, ${d.afternoon?.estimatedCost})</p>
          <p style="margin:4px 0;"><strong>Evening:</strong> ${d.evening?.place} (${d.evening?.duration}, ${d.evening?.estimatedCost})</p>
        </div>`
      )
      .join('');

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'itinerary',
          to,
          subject: `Your Wayfare Trip Plan: ${itinerary.tripTitle}`,
          text,
          html: `<div style="font-family:sans-serif;max-width:600px;padding:20px;color:#1f2937;">
            <h1 style="margin:0 0 8px;">${itinerary.tripTitle}</h1>
            <p style="color:#4b5563;">${tripDays} Days · ${itinerary.estimatedTotalCost}</p>
            <p>${itinerary.summary}</p>
            ${htmlDays}
          </div>`
        })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.deliveredVia === 'resend') {
        setEmailStatus({ type: 'success', message: `Itinerary sent to ${to}!` });
      } else {
        setEmailStatus({
          type: 'preview',
          message: `Ready to send to ${to} — click "Open Mail App" below or configure RESEND_API_KEY on Netlify for direct delivery.`
        });
      }
    } catch {
      setEmailStatus({
        type: 'preview',
        message: 'Click "Open Mail App" below to send this itinerary from your email client.'
      });
    } finally {
      setSendingEmail(false);
    }
  };

  const persistSavedTrips = (nextTrips) => {
    setSavedTrips(nextTrips);
    if (user?.email) {
      localStorage.setItem(getSavedTripsKey(user.email), JSON.stringify(nextTrips));
    }
  };

  const handleSaveTrip = () => {
    if (!itinerary || !user?.email) return;
    if (currentTripId && savedTrips.some((t) => t.id === currentTripId)) return;
    const id = `${Date.now()}`;
    const entry = {
      id,
      savedAt: new Date().toISOString(),
      fromDate,
      toDate,
      tripDays,
      budgetTier,
      travelers,
      travelStyle,
      itinerary
    };
    persistSavedTrips([entry, ...savedTrips]);
    setCurrentTripId(id);
  };

  const handleOpenSavedTrip = (entry) => {
    setDestination(entry.itinerary.destination || '');
    setFromDate(entry.fromDate || '');
    setToDate(entry.toDate || '');
    setBudgetTier(entry.budgetTier || 'Mid-range');
    setTravelers(entry.travelers || 'Couple');
    setTravelStyle(entry.travelStyle || 'Culture');
    setItinerary(entry.itinerary);
    setCurrentTripId(entry.id);
    setActiveDay(1);
    setError(null);
    navigatePage('itinerary');
  };

  const handleDeleteSavedTrip = (id) => {
    persistSavedTrips(savedTrips.filter((t) => t.id !== id));
    if (currentTripId === id) setCurrentTripId(null);
  };

  const handleCopyItinerary = async () => {
    if (!itinerary) return;
    try {
      await navigator.clipboard.writeText(buildItineraryPlainText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError('Could not copy to clipboard.');
    }
  };

  const destinationQuery = destination.trim();
  const matchedDestinations = destinationQuery
    ? DESTINATION_SUGGESTIONS.filter((place) =>
        place.toLowerCase().includes(destinationQuery.toLowerCase())
      ).slice(0, 5)
    : POPULAR_DESTINATIONS;
  const hasExactDestination = matchedDestinations.some(
    (place) => place.toLowerCase() === destinationQuery.toLowerCase()
  );
  const destinationOptions = [
    ...matchedDestinations.map((place) => ({ value: place, label: place })),
    ...(destinationQuery && !hasExactDestination
      ? [{ value: destinationQuery, label: `Use “${destinationQuery}”` }]
      : [])
  ];
  const travelOptionChoices = [
    { id: 'bus', label: 'Bus' },
    { id: 'flight', label: 'Flight' },
    { id: 'train', label: 'Train' },
    { id: 'hotel', label: 'Hotel' }
  ];

  const handleDestinationKeyDown = (event) => {
    if (event.key === 'ArrowDown' && showDestinationSuggestions) {
      event.preventDefault();
      setActiveDestinationSuggestion((index) =>
        Math.min(index + 1, destinationOptions.length - 1)
      );
    } else if (event.key === 'ArrowUp' && showDestinationSuggestions) {
      event.preventDefault();
      setActiveDestinationSuggestion((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Escape') {
      setShowDestinationSuggestions(false);
      setActiveDestinationSuggestion(-1);
    } else if (
      event.key === 'Enter' &&
      showDestinationSuggestions &&
      activeDestinationSuggestion >= 0
    ) {
      event.preventDefault();
      selectDestination(destinationOptions[activeDestinationSuggestion].value);
    }
  };

  return (
    <div className="app-scene" data-theme={theme}>
      <HeritageBackdrop />

      <nav className="site-nav no-print" aria-label="Main navigation">
        <div className="hero-nav">
          <button
            type="button"
            style={{ background: 'transparent', border: 0, cursor: 'pointer', padding: 0, textAlign: 'left' }}
            onClick={() => navigatePage('home')}
            aria-label="Wayfare home"
          >
            <WayfareLogo />
          </button>

          <div className="nav-pill-dock" role="navigation" aria-label="Page switcher">
            <button type="button" className={`nav-tab-link ${page === 'home' ? 'active' : ''}`} onClick={() => navigatePage('home')}>
              Home
            </button>
            <button type="button" className={`nav-tab-link ${page === 'plan' ? 'active' : ''}`} onClick={() => navigatePage('plan')}>
              Plan Trip
            </button>
            <button type="button" className={`nav-tab-link ${page === 'itinerary' ? 'active' : ''}`} onClick={() => navigatePage('itinerary')}>
              Itinerary
            </button>
            <button type="button" className={`nav-tab-link ${page === 'budget' ? 'active' : ''}`} onClick={() => navigatePage('budget')}>
              Budget
            </button>
            <button type="button" className={`nav-tab-link ${page === 'packing' ? 'active' : ''}`} onClick={() => navigatePage('packing')}>
              Packing
            </button>
            <button type="button" className={`nav-tab-link ${page === 'essentials' ? 'active' : ''}`} onClick={() => navigatePage('essentials')}>
              Essentials
            </button>
            <button type="button" className={`nav-tab-link ${page === 'share' ? 'active' : ''}`} onClick={() => navigatePage('share')}>
              Share
            </button>
          </div>

          <div className="nav-right-controls">
            <button
              type="button"
              onClick={toggleTheme}
              className="nav-logout-btn"
              title={theme === 'dark' ? 'Switch to Light theme' : 'Switch to Dark theme'}
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={handleInstallClick}
              className="nav-logout-btn"
              title="Install Wayfare App"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Install App</span>
            </button>
            <div className="nav-user-group">
              <span className="nav-user-pill" title={user.email}>
                <span className="nav-avatar">
                  {(user.name || user.email || 'T').slice(0, 1).toUpperCase()}
                </span>
                <span>{user.name || user.email.split('@')[0]}</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="nav-logout-btn"
                title={`Log out (${user.email})`}
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log out</span>
              </button>
            </div>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <button type="button" onClick={() => navigatePage('home')}>Home</button>
            <button type="button" onClick={() => navigatePage('plan')}>Plan Trip {savedTrips.length > 0 ? `(${savedTrips.length} Saved)` : ''}</button>
            <button type="button" onClick={() => navigatePage('itinerary')}>Itinerary</button>
            <button type="button" onClick={() => navigatePage('budget')}>Budget &amp; Currency</button>
            <button type="button" onClick={() => navigatePage('packing')}>Packing Checklist</button>
            <button type="button" onClick={() => navigatePage('essentials')}>Local Essentials</button>
            <button type="button" onClick={() => navigatePage('share')}>Share &amp; QR Code</button>
            <button type="button" onClick={() => { setMobileMenuOpen(false); toggleTheme(); }}>
              Switch to {theme === 'dark' ? 'Light' : 'Dark'} Theme
            </button>
            <button type="button" onClick={() => { setMobileMenuOpen(false); handleInstallClick(); }}>
              Install App (PWA)
            </button>
            <div className="mobile-nav-user">
              <span>{user.email}</span>
              <button type="button" onClick={handleLogout}>Log out</button>
            </div>
          </div>
        )}
      </nav>

      {/* PAGE 1: HOME / LANDING */}
      {page === 'home' && (
      <header id="top" className="touri-hero no-print">
        <div className="touri-hero-inner">
          <span className="section-pill">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Travel Planning
          </span>
          <h1 className="hero-title-main">
            Your AI trip planner with one-click planning
          </h1>
          <p className="hero-sub-main">
            Tell us where you’re headed and your pace. Gemini shapes a personal, day-by-day plan
            with curated stays, local discoveries, and costs in Indian rupees.
          </p>
          <button type="button" className="hero-cta-btn" onClick={() => navigatePage('plan')}>
            Start Planning <span aria-hidden="true">→</span>
          </button>

          <div className="tablet-stage">
            <div className="tablet-frame">
              <div className="tablet-topbar">
                <div className="tablet-pills">
                  {['Planner', 'Stays', 'Routes', 'INR Budget'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      className={tabletTab === tab ? 'active' : ''}
                      onClick={() => setTabletTab(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <span>Signed in as {user.name || user.email}</span>
              </div>
              <div className="tablet-body">
                <div className="tablet-ai-panel">
                  <div>
                    <div className="ai-orb" />
                    <h3>
                      Hello {user.name || 'Traveler'}, your AI travel companion is ready.
                    </h3>
                    {!quickAnswer && !quickError && (
                      <p>
                        Ask anything about destinations, stays, routes, or INR budgets — powered by Gemini AI.
                      </p>
                    )}

                    {quickError && (
                      <div className="tablet-ai-error">{quickError}</div>
                    )}

                    {quickAnswer && (
                      <div className="tablet-ai-response">
                        <div className="tablet-ai-q">“{quickAnswer.question}”</div>
                        <div className="tablet-ai-a">{quickAnswer.text}</div>
                        <button
                          type="button"
                          className="tablet-plan-link"
                          onClick={() => openPlannerWithDestination(quickAnswer.question)}
                        >
                          Build full itinerary →
                        </button>
                      </div>
                    )}
                  </div>

                  <form onSubmit={handleQuickAsk} className="tablet-search-form">
                    <Search className="w-4 h-4 tablet-search-icon" />
                    <input
                      type="text"
                      value={quickQuery}
                      onChange={(e) => setQuickQuery(e.target.value)}
                      placeholder="Ask Gemini: e.g. Best stays in Jaipur under ₹4000..."
                      aria-label="Ask Gemini travel assistant"
                    />
                    <button
                      type="button"
                      className={`voice-mic-btn ${listeningTarget === 'quick' ? 'listening' : ''}`}
                      onClick={() => startVoiceInput('quick')}
                      aria-label="Voice search"
                      title="Speak your question"
                    >
                      <Mic className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="submit"
                      className="tablet-search-btn"
                      disabled={quickLoading || !quickQuery.trim()}
                      aria-label="Ask Gemini AI"
                    >
                      {quickLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </form>
                </div>
                <div className="tablet-cards-grid">
                  {EXPLORE_DESTINATIONS.map((place) => (
                    <button
                      key={place.city}
                      type="button"
                      className="tablet-photo-card"
                      style={{ backgroundImage: `url("${place.image}")` }}
                      onClick={() => openPlannerWithDestination(place.city)}
                    >
                      <div>
                        <strong>{place.title}</strong>
                        <span>{place.bestTime} · Click to plan →</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      )}

      <main className={`page-shell ${page !== 'home' ? 'subpage-shell' : ''}`}>
        {/* Error Alert Banner */}
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-950/70 border border-red-400/30 flex items-start gap-3 text-red-200 no-print">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="text-sm font-medium">{error}</div>
          </div>
        )}

        {/* How It Works (Home Page) */}
        {page === 'home' && (
        <section className="section-block no-print" id="how-it-works">
          <div className="section-center-head">
            <span className="section-pill">Simple Process</span>
            <h2>How It Works</h2>
            <p>Three effortless steps from inspiration to a complete, print-ready travel plan.</p>
          </div>

          <div className="how-rows">
            <div className="how-row">
              <div className="how-row-copy">
                <h3>Tell us how you feel. We’ll handle the rest.</h3>
                <p>
                  Choose your dates, travel style, group, and budget tier. Gemini shapes every
                  morning, afternoon, and evening around your pace.
                </p>
              </div>
              <div className="collage-3d">
                {EXPLORE_DESTINATIONS.map((place) => (
                  <div
                    key={place.city}
                    className="collage-tile"
                    style={{ backgroundImage: `url("${place.image}")` }}
                  >
                    <span>{place.city}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="how-row">
              <div className="overlap-3d">
                <div className="overlap-card-main" style={{ backgroundImage: 'url("/images/himalaya.jpg")' }}>
                  <span>Himalayas · Mountain Escapes</span>
                </div>
                <div className="overlap-card-sub" style={{ backgroundImage: 'url("/images/kerala-backwaters.jpg")' }}>
                  <span>Kerala · Backwaters</span>
                </div>
              </div>
              <div className="how-row-copy">
                <h3>No Templates. Just your trip.</h3>
                <p>
                  Every itinerary is generated fresh for your exact dates, preferred transport, and
                  INR budget — never a generic copy-paste list.
                </p>
              </div>
            </div>

            <div className="how-row">
              <div className="how-row-copy">
                <h3>Plan Together, Travel Together</h3>
                <p>
                  Save trips to your email workspace, copy a clean summary for friends in one click,
                  or export a PDF before you head out.
                </p>
              </div>
              <div className="phone-tilt-card">
                <div className="ai-orb" style={{ margin: '0 auto' }} />
                <h4>Ready in seconds</h4>
                <p>Stays, local food, Google Maps links, and realistic ₹ INR costs in one place.</p>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* PAGE 3: FULL-PAGE LOADER */}
        {page === 'loading' && loading && (
          <div className="subpage-loader glass-panel">
            <div className="flex flex-col items-center justify-center text-center py-10">
              <div className="ai-orb" style={{ width: 64, height: 64, marginBottom: '1.25rem' }} />
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Crafting your {tripDays}-day trip to {destination}...
              </h2>
              <p className="text-sm text-[#b7bccb] max-w-md mb-8">
                Gemini AI is curating stays, local dining, daily routes, and INR cost estimates.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-24 rounded-2xl bg-white/5 border border-white/10 animate-pulse" />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PAGE 2: TRIP PLANNER & SAVED TRIPS */}
        {page === 'plan' && !loading && (
          <div className="subpage-container no-print">
            <div className="subpage-header-bar">
              <button type="button" className="btn-ghost-dark" onClick={() => navigatePage('home')}>
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </button>
              <span className="section-pill" style={{ marginBottom: 0 }}>Step 1 · Trip Details</span>
            </div>

        {savedTrips.length > 0 && (
          <section className="saved-trips-section no-print" id="saved-trips" aria-labelledby="saved-trips-heading">
            <div className="saved-trips-header">
              <div>
                <span className="section-eyebrow">YOUR SAVED TRIPS</span>
                <h2 id="saved-trips-heading">Pick up where you left off</h2>
              </div>
              <span className="saved-count-badge">{savedTrips.length} saved</span>
            </div>
            <div className="saved-filter-bar">
              <div className="login-input-wrap" style={{ flex: 1, minWidth: 200 }}>
                <Search className="w-4 h-4 login-input-icon" />
                <input
                  type="text"
                  value={savedSearch}
                  onChange={(e) => setSavedSearch(e.target.value)}
                  placeholder="Search saved trips by city or title..."
                  aria-label="Search saved trips"
                />
              </div>
              <div className="currency-toggle" role="group" aria-label="Filter by budget">
                {['All', ...BUDGET_TIERS].map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    className={savedBudgetFilter === tier ? 'active' : ''}
                    onClick={() => setSavedBudgetFilter(tier)}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>
            <div className="saved-trips-grid">
              {savedTrips
                .filter((entry) => {
                  const q = savedSearch.trim().toLowerCase();
                  const matchesSearch =
                    !q ||
                    (entry.itinerary.tripTitle || '').toLowerCase().includes(q) ||
                    (entry.itinerary.destination || '').toLowerCase().includes(q);
                  const matchesBudget =
                    savedBudgetFilter === 'All' || entry.budgetTier === savedBudgetFilter;
                  return matchesSearch && matchesBudget;
                })
                .map((entry) => (
                <article key={entry.id} className="saved-trip-card">
                  <div className="saved-trip-top">
                    <span className="saved-trip-meta">
                      {entry.tripDays} Days · {entry.budgetTier} · {entry.travelers}
                    </span>
                    <button
                      type="button"
                      className="saved-delete-btn"
                      onClick={() => handleDeleteSavedTrip(entry.id)}
                      aria-label={`Delete ${entry.itinerary.tripTitle}`}
                      title="Delete saved trip"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <h3>{entry.itinerary.tripTitle}</h3>
                  <p className="saved-trip-dest">
                    <MapPin className="w-3.5 h-3.5" />
                    {entry.itinerary.destination} · {entry.itinerary.estimatedTotalCost}
                  </p>
                  <button
                    type="button"
                    className="saved-open-btn"
                    onClick={() => handleOpenSavedTrip(entry)}
                  >
                    Open itinerary <span aria-hidden="true">→</span>
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Trip Planning Form */}
          <form
            onSubmit={handleGenerateItinerary}
            id="planner"
            className="planner-glass-card"
          >
              <div className="search-heading">
                <div>
                  <span className="section-eyebrow">YOUR NEXT ADVENTURE</span>
                  <h2>Let’s plan somewhere wonderful</h2>
                  <p>Choose your dates and destination. We’ll take it from there.</p>
                </div>
                <span className="ai-badge"><Sparkles className="w-4 h-4" /> AI powered</span>
              </div>
            <div className="search-fields">
              <div className="search-field">
                <label htmlFor="trip-from-date">From date</label>
                <div className="search-control-wrap">
                  <input
                    className="search-control"
                    id="trip-from-date"
                    type="date"
                    min={minimumDate}
                    value={fromDate}
                    onChange={(event) => {
                      const nextFromDate = event.target.value;
                      setFromDate(nextFromDate);
                      if (toDate && nextFromDate > toDate) setToDate('');
                      setError(null);
                    }}
                    required
                  />
                </div>
              </div>

              <div className="search-field">
                <label htmlFor="trip-to-date">To date</label>
                <div className="search-control-wrap">
                  <input
                    className="search-control"
                    id="trip-to-date"
                    type="date"
                    min={fromDate || minimumDate}
                    value={toDate}
                    onChange={(event) => {
                      setToDate(event.target.value);
                      setError(null);
                    }}
                    required
                  />
                </div>
              </div>

              <div className="search-field">
                <label htmlFor="trip-destination">Destination</label>
                <div className="search-control-wrap">
                  <input
                    className="search-control"
                    id="trip-destination"
                    type="text"
                    role="combobox"
                    aria-autocomplete="list"
                    aria-expanded={showDestinationSuggestions}
                    aria-controls="destination-suggestions"
                    aria-activedescendant={
                      activeDestinationSuggestion >= 0
                        ? `destination-option-${activeDestinationSuggestion}`
                        : undefined
                    }
                    value={destination}
                    onChange={(event) => {
                      setDestination(event.target.value);
                      setShowDestinationSuggestions(true);
                      setActiveDestinationSuggestion(-1);
                    }}
                    onFocus={() => setShowDestinationSuggestions(true)}
                    onBlur={() => window.setTimeout(() => setShowDestinationSuggestions(false), 120)}
                    onKeyDown={handleDestinationKeyDown}
                    placeholder="Destination"
                    required
                  />
                  <button
                    type="button"
                    className={`voice-mic-btn voice-mic-input ${listeningTarget === 'destination' ? 'listening' : ''}`}
                    onClick={() => startVoiceInput('destination')}
                    aria-label="Speak destination"
                    title="Speak destination"
                    style={{ right: '2.4rem' }}
                  >
                    <Mic className="w-3.5 h-3.5" />
                  </button>
                  <Search className="search-control-icon" />
                  {showDestinationSuggestions && (
                    <div
                      className="destination-suggestions"
                      id="destination-suggestions"
                      role="listbox"
                      aria-label="Destination suggestions"
                    >
                      {destinationOptions.map((option, index) => (
                        <button
                          key={`${option.value}-${index}`}
                          className={`destination-suggestion ${
                            activeDestinationSuggestion === index ? 'active' : ''
                          }`}
                          id={`destination-option-${index}`}
                          type="button"
                          role="option"
                          aria-selected={activeDestinationSuggestion === index}
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => selectDestination(option.value)}
                        >
                          <MapPin className="w-4 h-4" />
                          <span>{option.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="popular-destinations" aria-label="Popular destinations">
                  {POPULAR_DESTINATIONS.map((city) => (
                    <button key={city} type="button" onClick={() => setDestination(city)}>
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              <div className="search-field">
                <label htmlFor="trip-style">Travel style</label>
                <div className="search-control-wrap">
                  <select
                    className="search-control"
                    id="trip-style"
                    value={travelStyle}
                    onChange={(event) => {
                      setTravelStyle(event.target.value);
                    }}
                  >
                    <option value="" disabled>Travel style</option>
                    {INTEREST_TAGS.map((tag) => (
                      <option key={tag.id} value={tag.id}>{tag.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="search-control-icon" />
                </div>
              </div>

              <div className="search-field travel-options-field">
                <label>Travel & stay options</label>
                <div className="travel-option-list" aria-label="Travel and stay preferences">
                  {travelOptionChoices.map((option) => {
                    const selected = travelOptions.includes(option.id);
                    return (
                      <button
                        key={option.id}
                        type="button"
                        className={`travel-option ${selected ? 'selected' : ''}`}
                        aria-pressed={selected}
                        onClick={() => {
                          setTravelOptions((current) =>
                            selected
                              ? current.filter((value) => value !== option.id)
                              : [...current, option.id]
                          );
                        }}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="search-field">
                <label><Users className="w-3.5 h-3.5 inline mr-1" />Travelers</label>
                <div className="travel-option-list" aria-label="Travelers group">
                  {TRAVELER_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`travel-option ${travelers === type ? 'selected' : ''}`}
                      aria-pressed={travelers === type}
                      onClick={() => setTravelers(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="search-field">
                <label><Wallet className="w-3.5 h-3.5 inline mr-1" />Budget</label>
                <div className="travel-option-list" aria-label="Budget tier">
                  {BUDGET_TIERS.map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      className={`travel-option ${budgetTier === tier ? 'selected' : ''}`}
                      aria-pressed={budgetTier === tier}
                      onClick={() => setBudgetTier(tier)}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="search-submit-row">
              <button type="submit" className="search-run" disabled={loading}>
                <Sparkles className="w-5 h-5" />
                <span>Generate AI Plan</span>
              </button>
            </div>

          </form>
          </div>
        )}

        {/* PAGE 4: GENERATED ITINERARY (Empty State if none yet) */}
        {page === 'itinerary' && !loading && !itinerary && (
          <div className="subpage-container no-print">
            <div className="subpage-header-bar">
              <button type="button" className="btn-ghost-dark" onClick={() => navigatePage('home')}>
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </button>
              <span className="section-pill" style={{ marginBottom: 0 }}>Itinerary</span>
            </div>
            <div className="glass-panel text-center py-12">
              <Sparkles className="w-10 h-10 text-[#f0b37e] mx-auto mb-3" />
              <h2 className="text-2xl font-bold text-white mb-2">No itinerary generated yet</h2>
              <p className="text-sm text-[#9fa4b5] max-w-md mx-auto mb-6">
                Enter your destination and dates on the Plan Trip page to generate a personalized day-by-day AI itinerary.
              </p>
              <button type="button" className="btn-primary-light" onClick={() => navigatePage('plan')}>
                Go to Plan Trip →
              </button>
            </div>
          </div>
        )}

        {/* PAGE 4: GENERATED ITINERARY */}
        {page === 'itinerary' && !loading && itinerary && (
          <div className="itinerary-wrap">
            {/* Top Action Bar */}
            <div className="glass-panel action-bar-dark no-print">
              <button
                onClick={handleReset}
                className="btn-ghost-dark"
              >
                <ArrowLeft className="w-4 h-4" />
                Plan Another Trip
              </button>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveTrip}
                  disabled={Boolean(currentTripId && savedTrips.some((t) => t.id === currentTripId))}
                  className={`btn-ghost-dark ${
                    currentTripId && savedTrips.some((t) => t.id === currentTripId) ? 'saved' : ''
                  }`}
                >
                  {currentTripId && savedTrips.some((t) => t.id === currentTripId) ? (
                    <>
                      <BookmarkCheck className="w-4 h-4" />
                      Saved
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-4 h-4" />
                      Save Trip
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleCopyItinerary}
                  className="btn-ghost-dark"
                >
                  {copied ? <Check className="w-4 h-4 text-[#58c7b6]" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmailRecipient(user.email || '');
                    setEmailStatus(null);
                    setShowEmailModal(true);
                  }}
                  className="btn-ghost-dark"
                >
                  <Mail className="w-4 h-4" />
                  Email Plan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShareCopied(false);
                    setShowShareModal(true);
                  }}
                  className="btn-ghost-dark"
                >
                  <QrCode className="w-4 h-4" />
                  Share &amp; QR
                </button>
                <button
                  onClick={handlePrint}
                  className="btn-primary-light"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
              </div>
            </div>

            {/* Trip Summary Card + Currency Toggle */}
            <div className="glass-panel print-break">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="section-pill" style={{ marginBottom: 0 }}>
                  {tripDays} Days · {formatTripDate(fromDate)} – {formatTripDate(toDate)}
                </span>
                <div className="currency-toggle no-print" role="group" aria-label="Currency switcher">
                  {Object.keys(CURRENCY_CONFIG).map((code) => (
                    <button
                      key={code}
                      type="button"
                      className={currency === code ? 'active' : ''}
                      onClick={() => setCurrency(code)}
                    >
                      {CURRENCY_CONFIG[code].symbol} {code}
                    </button>
                  ))}
                </div>
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3">
                {itinerary.tripTitle}
              </h2>
              <p className="text-[#c5cad8] leading-relaxed mb-6">{itinerary.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-300 flex items-center justify-center shrink-0">
                    <Sun className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#9fa4b5] uppercase">
                      Best Time to Visit
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {itinerary.bestTimeToVisit}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center shrink-0">
                    <IndianRupee className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#9fa4b5] uppercase">
                      Estimated Total Cost ({currency})
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {formatCurrencyValue(itinerary.estimatedTotalCost, currency)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Budget Breakdown Bar */}
              {(() => {
                const bd = itinerary.budgetBreakdown || {
                  stays: 45,
                  food: 20,
                  activities: 20,
                  transport: 15
                };
                const total = (bd.stays || 0) + (bd.food || 0) + (bd.activities || 0) + (bd.transport || 0) || 1;
                const segments = [
                  { key: 'stays', label: 'Stays', value: bd.stays || 0, color: '#d9829b' },
                  { key: 'food', label: 'Food & Dining', value: bd.food || 0, color: '#f0b37e' },
                  { key: 'activities', label: 'Activities', value: bd.activities || 0, color: '#58c7b6' },
                  { key: 'transport', label: 'Transport', value: bd.transport || 0, color: '#8b5cf6' }
                ];
                return (
                  <div className="budget-breakdown-box">
                    <div className="budget-breakdown-head">
                      <span>Estimated Budget Breakdown</span>
                      <small>{currency}</small>
                    </div>
                    <div className="budget-bar-track">
                      {segments.map((seg) => (
                        <div
                          key={seg.key}
                          className="budget-bar-seg"
                          style={{
                            width: `${Math.max(4, Math.round((seg.value / total) * 100))}%`,
                            backgroundColor: seg.color
                          }}
                          title={`${seg.label}: ${formatCurrencyValue(seg.value, currency)}`}
                        />
                      ))}
                    </div>
                    <div className="budget-legend-grid">
                      {segments.map((seg) => (
                        <div key={seg.key} className="budget-legend-item">
                          <span className="budget-dot" style={{ backgroundColor: seg.color }} />
                          <div>
                            <small>{seg.label}</small>
                            <strong>{formatCurrencyValue(seg.value, currency)}</strong>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Refine with AI Quick Editor + 1-Click Budget Optimizer */}
            <form onSubmit={handleRefineItinerary} className="glass-panel refine-bar no-print">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="refine-bar-label">
                  <Wand2 className="w-4 h-4 text-[#f0b37e]" />
                  <span>Refine with AI</span>
                </div>
                <button
                  type="button"
                  className="booking-link-pill"
                  disabled={refining}
                  onClick={() =>
                    runRefinement(
                      'Optimize this itinerary to be more budget-friendly with affordable stays, local street food, and public transit while keeping the best sights.'
                    )
                  }
                >
                  <Wallet className="w-3.5 h-3.5" />
                  Optimize for Lower Budget
                </button>
              </div>
              <div className="refine-input-row">
                <input
                  type="text"
                  value={refineQuery}
                  onChange={(e) => setRefineQuery(e.target.value)}
                  placeholder="e.g. Make Day 2 more relaxed, or add famous street food spots..."
                  aria-label="Refine itinerary with AI"
                />
                <button
                  type="button"
                  className={`voice-mic-btn ${listeningTarget === 'refine' ? 'listening' : ''}`}
                  onClick={() => startVoiceInput('refine')}
                  aria-label="Speak refinement"
                  title="Speak refinement"
                >
                  <Mic className="w-4 h-4" />
                </button>
                <button type="submit" className="btn-primary-light" disabled={refining || !refineQuery.trim()}>
                  {refining ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Update Plan
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Recommended Hotels Section */}
            {itinerary.hotels?.length > 0 && <section className="print-break">
              <h3 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-white mb-4">
                <Hotel className="w-6 h-6 text-[#f0b37e]" />
                Recommended Stays
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {itinerary.hotels?.map((hotel, idx) => (
                  <div key={idx} className="hotel-card-dark">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="font-bold text-white text-base leading-snug">
                          {hotel.name}
                        </h4>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold shrink-0">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          {hotel.rating}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-[#9fa4b5] mb-3">
                        <MapPin className="w-3.5 h-3.5" />
                        {hotel.neighborhood}
                      </div>
                      <p className="text-sm text-[#c5cad8] leading-relaxed mb-4">
                        {hotel.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-xs text-[#9fa4b5] font-medium block">Est. Price / Night</span>
                        <span className="text-sm font-bold text-[#58c7b6]">
                          {formatCurrencyValue(hotel.pricePerNight, currency)}
                        </span>
                      </div>
                      <a
                        href={`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(`${hotel.name} ${itinerary.destination || ''}`.trim())}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="booking-link-pill no-print"
                      >
                        Book Stay
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>}

            {/* Day-by-Day Itinerary Section */}
            <section>
              <h3 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-white mb-4">
                <Calendar className="w-6 h-6 text-[#d9829b]" />
                Day-by-Day Itinerary
              </h3>

              {/* Day Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-3 mb-4 no-print">
                {itinerary.days?.map((day) => (
                  <button
                    key={day.dayNumber}
                    onClick={() => setActiveDay(day.dayNumber)}
                    className={`day-tab-btn ${activeDay === day.dayNumber ? 'active' : ''}`}
                  >
                    Day {day.dayNumber}
                  </button>
                ))}
              </div>

              {/* Day Content Cards */}
              <div className="space-y-6">
                {itinerary.days?.map((day) => {
                  const isVisible = activeDay === day.dayNumber;
                  return (
                    <div
                      key={day.dayNumber}
                      className={`glass-panel print-break ${isVisible ? 'block' : 'hidden print:block'}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
                        <div>
                          <span className="text-xs font-bold text-[#f0b37e] uppercase tracking-wider">
                            Day {day.dayNumber}
                          </span>
                          <h4 className="text-xl sm:text-2xl font-bold text-white">
                            {day.theme}
                          </h4>
                        </div>
                        {day.morning?.place && day.evening?.place && (
                          <a
                            href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
                              `${day.morning.place} ${itinerary.destination || ''}`.trim()
                            )}&destination=${encodeURIComponent(
                              `${day.evening.place} ${itinerary.destination || ''}`.trim()
                            )}${
                              day.afternoon?.place
                                ? `&waypoints=${encodeURIComponent(
                                    `${day.afternoon.place} ${itinerary.destination || ''}`.trim()
                                  )}`
                                : ''
                            }`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="booking-link-pill no-print"
                          >
                            <Navigation className="w-3.5 h-3.5" />
                            View Day Route
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>

                      <div className="space-y-4">
                        <ActivityCard
                          period="Morning"
                          icon={Sun}
                          iconColor="text-amber-300 bg-amber-500/15"
                          activity={day.morning}
                          destination={itinerary.destination}
                          currency={currency}
                        />
                        <ActivityCard
                          period="Afternoon"
                          icon={Sunset}
                          iconColor="text-orange-300 bg-orange-500/15"
                          activity={day.afternoon}
                          destination={itinerary.destination}
                          currency={currency}
                        />
                        <ActivityCard
                          period="Evening"
                          icon={Moon}
                          iconColor="text-teal-300 bg-teal-500/15"
                          activity={day.evening}
                          destination={itinerary.destination}
                          currency={currency}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Weather & Local Essentials Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print-break">
              <section className="glass-panel">
                <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-3">
                  <CloudSun className="w-5 h-5 text-[#f0b37e]" />
                  Weather &amp; Season Forecast
                </h3>
                <div className="essentials-list">
                  <div>
                    <small>Expected Temperature</small>
                    <strong>{itinerary.weatherPreview?.temperatureRange || '18°C – 28°C (Pleasant)'}</strong>
                  </div>
                  <div>
                    <small>Condition</small>
                    <strong>{itinerary.weatherPreview?.condition || itinerary.bestTimeToVisit}</strong>
                  </div>
                  <div>
                    <small>Outfit Tip</small>
                    <span>{itinerary.weatherPreview?.clothingTip || 'Breathable cotton layers for daytime and a light jacket for evenings.'}</span>
                  </div>
                </div>
              </section>

              <section className="glass-panel">
                <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-3">
                  <ShieldAlert className="w-5 h-5 text-[#58c7b6]" />
                  Local Essentials &amp; Emergency
                </h3>
                <div className="essentials-list">
                  <div>
                    <small>Emergency &amp; Helpline</small>
                    <strong>{itinerary.localEssentials?.emergencyNumbers || '112 (All-in-One) · 100 (Police) · 108 (Ambulance) · 1363 (Tourist Helpline)'}</strong>
                  </div>
                  <div>
                    <small>Local Transport</small>
                    <span>{itinerary.localEssentials?.localTransport || 'Use Metro, Uber/Ola, or pre-paid auto stands for transparent fares.'}</span>
                  </div>
                  <div>
                    <small>Local Tip</small>
                    <span>{itinerary.localEssentials?.languageTip || 'English & Hindi are widely understood; carry small UPI/cash change for street vendors.'}</span>
                  </div>
                </div>
              </section>
            </div>

            {/* Travel Tips Section */}
            <section className="glass-panel print-break">
              <h3 className="flex items-center gap-2 text-xl font-bold text-white mb-4">
                <Lightbulb className="w-6 h-6 text-amber-400" />
                Insider Travel Tips for {itinerary.destination}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {itinerary.travelTips?.map((tip, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 bg-white/5 rounded-xl p-3.5 text-sm text-[#d8dce8] border border-white/10"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#58c7b6] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Interactive AI Packing Checklist */}
            <section className="glass-panel print-break">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 className="flex items-center gap-2 text-xl font-bold text-white m-0">
                  <CheckSquare className="w-6 h-6 text-[#58c7b6]" />
                  Smart Packing Checklist
                </h3>
                <span className="saved-count-badge">
                  {Object.values(checkedPacking).filter(Boolean).length} / {(itinerary.packingList || []).length} packed
                </span>
              </div>
              <div className="packing-grid">
                {(itinerary.packingList || [
                  'Valid ID / Passport & printed tickets',
                  'Comfortable walking shoes',
                  'Power bank & universal charger',
                  'Weather-appropriate layers & sunglasses',
                  'Reusable water bottle & basic first-aid'
                ]).map((item) => {
                  const isChecked = Boolean(checkedPacking[item]);
                  return (
                    <button
                      key={item}
                      type="button"
                      className={`packing-item ${isChecked ? 'checked' : ''}`}
                      onClick={() =>
                        setCheckedPacking((prev) => ({ ...prev, [item]: !prev[item] }))
                      }
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-[#58c7b6] shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-[#9fa4b5] shrink-0" />
                      )}
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
              <form onSubmit={handleAddPackingItem} className="packing-add-form no-print">
                <input
                  type="text"
                  value={customPackingItem}
                  onChange={(e) => setCustomPackingItem(e.target.value)}
                  placeholder="Add custom item (e.g. Camera tripod)..."
                />
                <button type="submit" className="btn-ghost-dark">
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </form>
            </section>
          </div>
        )}

        {/* PAGE 5: DEDICATED BUDGET & CURRENCY PAGE */}
        {page === 'budget' && !loading && (
          <div className="subpage-container no-print">
            <div className="subpage-header-bar">
              <button type="button" className="btn-ghost-dark" onClick={() => navigatePage(itinerary ? 'itinerary' : 'plan')}>
                <ArrowLeft className="w-4 h-4" />
                {itinerary ? 'Back to Itinerary' : 'Back to Plan Trip'}
              </button>
              <div className="currency-toggle" role="group" aria-label="Currency switcher">
                {Object.keys(CURRENCY_CONFIG).map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={currency === code ? 'active' : ''}
                    onClick={() => setCurrency(code)}
                  >
                    {CURRENCY_CONFIG[code].symbol} {code}
                  </button>
                ))}
              </div>
            </div>

            {!itinerary ? (
              <div className="glass-panel text-center py-12">
                <Wallet className="w-10 h-10 text-[#f0b37e] mx-auto mb-3" />
                <h2 className="text-2xl font-bold text-white mb-2">Budget &amp; Currency Breakdown</h2>
                <p className="text-sm text-[#9fa4b5] max-w-md mx-auto mb-6">
                  Generate a trip plan first to view your Stays, Food, Activities, and Transport breakdown in INR, USD, or EUR.
                </p>
                <button type="button" className="btn-primary-light" onClick={() => navigatePage('plan')}>
                  Plan a Trip →
                </button>
              </div>
            ) : (
              <div className="glass-panel">
                <span className="section-pill">Budget Overview ({currency})</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">{itinerary.tripTitle}</h2>
                <p className="text-sm text-[#c5cad8] mb-4">
                  Estimated Total: <strong className="text-[#58c7b6]">{formatCurrencyValue(itinerary.estimatedTotalCost, currency)}</strong>
                </p>
                {(() => {
                  const bd = itinerary.budgetBreakdown || { stays: 45, food: 20, activities: 20, transport: 15 };
                  const total = (bd.stays || 0) + (bd.food || 0) + (bd.activities || 0) + (bd.transport || 0) || 1;
                  const segments = [
                    { key: 'stays', label: 'Stays', value: bd.stays || 0, color: '#d9829b' },
                    { key: 'food', label: 'Food & Dining', value: bd.food || 0, color: '#f0b37e' },
                    { key: 'activities', label: 'Activities', value: bd.activities || 0, color: '#58c7b6' },
                    { key: 'transport', label: 'Transport', value: bd.transport || 0, color: '#8b5cf6' }
                  ];
                  return (
                    <div className="budget-breakdown-box" style={{ borderTop: 0, paddingTop: 0 }}>
                      <div className="budget-bar-track" style={{ height: 14 }}>
                        {segments.map((seg) => (
                          <div
                            key={seg.key}
                            className="budget-bar-seg"
                            style={{ width: `${Math.max(4, Math.round((seg.value / total) * 100))}%`, backgroundColor: seg.color }}
                          />
                        ))}
                      </div>
                      <div className="budget-legend-grid" style={{ marginTop: '1.25rem' }}>
                        {segments.map((seg) => (
                          <div key={seg.key} className="budget-legend-item">
                            <span className="budget-dot" style={{ backgroundColor: seg.color }} />
                            <div>
                              <small>{seg.label}</small>
                              <strong>{formatCurrencyValue(seg.value, currency)}</strong>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Quick Currency Converter & Emergency Essentials */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-panel">
                <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-3">
                  <Calculator className="w-5 h-5 text-[#f0b37e]" />
                  Quick Currency Converter
                </h3>
                <p className="text-xs text-[#9fa4b5] mb-3">
                  Type any amount in Indian Rupees (₹) to see instant USD &amp; EUR equivalents.
                </p>
                <div className="login-input-wrap mb-4">
                  <IndianRupee className="w-4 h-4 login-input-icon" />
                  <input
                    type="number"
                    min="0"
                    value={calcInr}
                    onChange={(e) => setCalcInr(e.target.value)}
                    placeholder="Enter INR amount"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="calc-result-box">
                    <small>US Dollar (USD)</small>
                    <strong>{formatCurrencyValue(Number(calcInr) || 0, 'USD')}</strong>
                  </div>
                  <div className="calc-result-box">
                    <small>Euro (EUR)</small>
                    <strong>{formatCurrencyValue(Number(calcInr) || 0, 'EUR')}</strong>
                  </div>
                </div>
              </div>

              <div className="glass-panel">
                <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-3">
                  <ShieldAlert className="w-5 h-5 text-[#58c7b6]" />
                  Traveler Safety &amp; Helpline
                </h3>
                <div className="essentials-list">
                  <div>
                    <small>Emergency Numbers (India)</small>
                    <strong>{itinerary?.localEssentials?.emergencyNumbers || '112 (Emergency) · 100 (Police) · 108 (Ambulance) · 1363 (Tourist Helpline)'}</strong>
                  </div>
                  <div>
                    <small>Transit Tip</small>
                    <span>{itinerary?.localEssentials?.localTransport || 'Use Metro, Uber/Ola, or official pre-paid taxi booths at airports & stations.'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PAGE 6: DEDICATED PACKING CHECKLIST PAGE */}
        {page === 'packing' && !loading && (
          <div className="subpage-container no-print">
            <div className="subpage-header-bar">
              <button type="button" className="btn-ghost-dark" onClick={() => navigatePage(itinerary ? 'itinerary' : 'home')}>
                <ArrowLeft className="w-4 h-4" />
                {itinerary ? 'Back to Itinerary' : 'Back to Home'}
              </button>
              <span className="section-pill" style={{ marginBottom: 0 }}>Smart Packing List</span>
            </div>

            <div className="glass-panel">
              {(() => {
                const baseItems = itinerary?.packingList || [
                  'Valid ID / Passport & digital tickets',
                  'Comfortable walking shoes',
                  'Power bank & charging cables',
                  'Weather-appropriate layers & sunglasses',
                  'Reusable water bottle & basic first-aid',
                  'Sunscreen & personal toiletries'
                ];
                const items = [
                  ...baseItems,
                  ...Object.keys(checkedPacking).filter((k) => !baseItems.includes(k))
                ];
                return (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h2 className="text-2xl font-bold text-white m-0">
                          {itinerary ? `Packing for ${itinerary.destination}` : 'Travel Packing Checklist'}
                        </h2>
                        <p className="text-xs text-[#9fa4b5] mt-1">
                          Tap items to check them off or add your own custom gear below.
                        </p>
                      </div>
                      <span className="saved-count-badge">
                        {items.filter((i) => checkedPacking[i]).length} / {items.length} packed
                      </span>
                    </div>
                    <div className="packing-grid">
                      {items.map((item) => {
                        const isChecked = Boolean(checkedPacking[item]);
                        return (
                          <button
                            key={item}
                            type="button"
                            className={`packing-item ${isChecked ? 'checked' : ''}`}
                            onClick={() => setCheckedPacking((prev) => ({ ...prev, [item]: !prev[item] }))}
                          >
                            {isChecked ? (
                              <CheckSquare className="w-4 h-4 text-[#58c7b6] shrink-0" />
                            ) : (
                              <Square className="w-4 h-4 text-[#9fa4b5] shrink-0" />
                            )}
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const item = customPackingItem.trim();
                        if (!item) return;
                        if (itinerary) {
                          handleAddPackingItem(e);
                        } else {
                          setCheckedPacking((prev) => ({ ...prev, [item]: false }));
                          setCustomPackingItem('');
                        }
                      }}
                      className="packing-add-form"
                    >
                      <input
                        type="text"
                        value={customPackingItem}
                        onChange={(e) => setCustomPackingItem(e.target.value)}
                        placeholder="Add custom item (e.g. Camera tripod)..."
                      />
                      <button type="submit" className="btn-ghost-dark">
                        <Plus className="w-4 h-4" />
                        Add
                      </button>
                    </form>
                  </>
                );
              })()}
            </div>
          </div>
        )}

        {/* PAGE 7: DEDICATED LOCAL ESSENTIALS & SAFETY PAGE */}
        {page === 'essentials' && !loading && (
          <div className="subpage-container no-print">
            <div className="subpage-header-bar">
              <button type="button" className="btn-ghost-dark" onClick={() => navigatePage(itinerary ? 'itinerary' : 'home')}>
                <ArrowLeft className="w-4 h-4" />
                {itinerary ? 'Back to Itinerary' : 'Back to Home'}
              </button>
              <span className="section-pill" style={{ marginBottom: 0 }}>Local Essentials</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <section className="glass-panel">
                <h2 className="flex items-center gap-2 text-xl font-bold text-white mb-4">
                  <ShieldAlert className="w-5 h-5 text-[#58c7b6]" />
                  {itinerary ? `Local Essentials · ${itinerary.destination}` : 'Local Essentials & Emergency'}
                </h2>
                <div className="essentials-list">
                  <div>
                    <small>Emergency &amp; Helpline</small>
                    <strong>{itinerary?.localEssentials?.emergencyNumbers || '112 (All-in-One) · 100 (Police) · 108 (Ambulance) · 1363 (Tourist Helpline)'}</strong>
                  </div>
                  <div>
                    <small>Local Transport</small>
                    <span>{itinerary?.localEssentials?.localTransport || 'Use Metro, Uber/Ola, or official pre-paid taxi booths for transparent fares.'}</span>
                  </div>
                  <div>
                    <small>Language &amp; Etiquette</small>
                    <span>{itinerary?.localEssentials?.languageTip || 'English & Hindi are widely understood; keep small UPI/cash change handy.'}</span>
                  </div>
                </div>
              </section>

              <section className="glass-panel">
                <h2 className="flex items-center gap-2 text-xl font-bold text-white mb-4">
                  <CloudSun className="w-5 h-5 text-[#f0b37e]" />
                  Weather &amp; Currency Converter
                </h2>
                <div className="essentials-list mb-5">
                  <div>
                    <small>Expected Weather</small>
                    <strong>{itinerary?.weatherPreview?.temperatureRange || '18°C – 28°C'} · {itinerary?.weatherPreview?.condition || 'Pleasant travel weather'}</strong>
                  </div>
                  <div>
                    <small>Outfit Tip</small>
                    <span>{itinerary?.weatherPreview?.clothingTip || 'Breathable layers for daytime and a light jacket for evenings.'}</span>
                  </div>
                </div>
                <div className="login-input-wrap mb-3">
                  <IndianRupee className="w-4 h-4 login-input-icon" />
                  <input
                    type="number"
                    min="0"
                    value={calcInr}
                    onChange={(e) => setCalcInr(e.target.value)}
                    placeholder="Enter INR amount"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="calc-result-box">
                    <small>USD ($)</small>
                    <strong>{formatCurrencyValue(Number(calcInr) || 0, 'USD')}</strong>
                  </div>
                  <div className="calc-result-box">
                    <small>EUR (€)</small>
                    <strong>{formatCurrencyValue(Number(calcInr) || 0, 'EUR')}</strong>
                  </div>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* PAGE 8: DEDICATED SHARE, QR CODE, EMAIL & PDF PAGE */}
        {page === 'share' && !loading && (
          <div className="subpage-container no-print">
            <div className="subpage-header-bar">
              <button type="button" className="btn-ghost-dark" onClick={() => navigatePage(itinerary ? 'itinerary' : 'plan')}>
                <ArrowLeft className="w-4 h-4" />
                {itinerary ? 'Back to Itinerary' : 'Back to Plan Trip'}
              </button>
              <span className="section-pill" style={{ marginBottom: 0 }}>Share &amp; Export</span>
            </div>

            {!itinerary ? (
              <div className="glass-panel text-center py-12">
                <QrCode className="w-10 h-10 text-[#f0b37e] mx-auto mb-3" />
                <h2 className="text-2xl font-bold text-white mb-2">Share, QR Code &amp; PDF Export</h2>
                <p className="text-sm text-[#9fa4b5] max-w-md mx-auto mb-6">
                  Generate a trip plan first to get your scannable QR code, PDF download, and email share options.
                </p>
                <button type="button" className="btn-primary-light" onClick={() => navigatePage('plan')}>
                  Plan a Trip →
                </button>
              </div>
            ) : (
              <div className="glass-panel">
                <h2 className="text-2xl font-bold text-white mb-2">Share Your Trip</h2>
                <p className="text-sm text-[#9fa4b5] mb-4">
                  Scan the QR code on another phone, send it via email, or download a clean PDF.
                </p>
                <div className="share-card-preview">
                  <div className="share-card-info">
                    <span className="saved-trip-meta">{tripDays} Days · {itinerary.destination}</span>
                    <h4>{itinerary.tripTitle}</h4>
                    <p>{formatCurrencyValue(itinerary.estimatedTotalCost, currency)}</p>
                  </div>
                  <div className="share-qr-box">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
                        `${itinerary.tripTitle} - ${itinerary.destination} (${tripDays} Days, ${itinerary.estimatedTotalCost}) | https://wayfare-ai-trip-planner.netlify.app`
                      )}`}
                      alt={`QR code for ${itinerary.tripTitle}`}
                      width="136"
                      height="136"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5 mt-5">
                  <button type="button" className="btn-ghost-dark" onClick={handleShareNativeOrCopy}>
                    <Share2 className="w-4 h-4" />
                    {shareCopied ? 'Copied!' : 'Share / Copy Text'}
                  </button>
                  <button
                    type="button"
                    className="btn-ghost-dark"
                    onClick={() => {
                      setEmailRecipient(user.email || '');
                      setEmailStatus(null);
                      setShowEmailModal(true);
                    }}
                  >
                    <Mail className="w-4 h-4" />
                    Email Plan
                  </button>
                  <button type="button" className="btn-primary-light" onClick={handlePrint}>
                    <Download className="w-4 h-4" />
                    Download PDF
                  </button>
                </div>
              </div>
            )}

            {/* Quick Currency Converter & Emergency Essentials */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-panel">
                <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-3">
                  <Calculator className="w-5 h-5 text-[#f0b37e]" />
                  Quick Currency Converter
                </h3>
                <p className="text-xs text-[#9fa4b5] mb-3">
                  Type any amount in Indian Rupees (₹) to see instant USD &amp; EUR equivalents.
                </p>
                <div className="login-input-wrap mb-4">
                  <IndianRupee className="w-4 h-4 login-input-icon" />
                  <input
                    type="number"
                    min="0"
                    value={calcInr}
                    onChange={(e) => setCalcInr(e.target.value)}
                    placeholder="Enter INR amount"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="calc-result-box">
                    <small>US Dollar (USD)</small>
                    <strong>{formatCurrencyValue(Number(calcInr) || 0, 'USD')}</strong>
                  </div>
                  <div className="calc-result-box">
                    <small>Euro (EUR)</small>
                    <strong>{formatCurrencyValue(Number(calcInr) || 0, 'EUR')}</strong>
                  </div>
                </div>
              </div>

              <div className="glass-panel">
                <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-3">
                  <ShieldAlert className="w-5 h-5 text-[#58c7b6]" />
                  Traveler Safety &amp; Helpline
                </h3>
                <div className="essentials-list">
                  <div>
                    <small>Emergency Numbers (India)</small>
                    <strong>{itinerary?.localEssentials?.emergencyNumbers || '112 (Emergency) · 100 (Police) · 108 (Ambulance) · 1363 (Tourist Helpline)'}</strong>
                  </div>
                  <div>
                    <small>Transit Tip</small>
                    <span>{itinerary?.localEssentials?.localTransport || 'Use Metro, Uber/Ola, or official pre-paid taxi booths at airports & stations.'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* HOME LANDING SECTIONS */}
        {page === 'home' && (
          <>
        {/* One Place for Every Booking (2x2 Grid) */}
        <section className="section-block no-print">
          <div className="bookings-shell">
            <div className="bookings-head">
              <div>
                <span className="section-pill">Powered by AI</span>
                <h2>One Place for Every Booking</h2>
              </div>
              <p>
                From stays and flights to neighborhood dining and experiences, everything stays
                organized inside your Wayfare plan.
              </p>
            </div>
            <div className="bookings-grid">
              <article className="booking-card booking-card-3d">
                <div className="booking-card-media" style={{ backgroundImage: 'url("/images/booking-hotel.jpg")' }}>
                  <span className="booking-card-badge"><Hotel className="w-4 h-4" /></span>
                </div>
                <div className="booking-card-body">
                  <h3>Hotels</h3>
                  <p>Handpicked stays matched to your budget tier, neighborhood, and nightly INR estimate.</p>
                  <div className="booking-links">
                    <a
                      href={`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(destination.trim() || 'India')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="booking-link-pill"
                    >
                      Booking.com <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href="https://www.makemytrip.com/hotels/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="booking-link-pill"
                    >
                      MakeMyTrip <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
              <article className="booking-card booking-card-3d">
                <div className="booking-card-media" style={{ backgroundImage: 'url("/images/booking-flight.jpg")' }}>
                  <span className="booking-card-badge"><Plane className="w-4 h-4" /></span>
                </div>
                <div className="booking-card-body">
                  <h3>Flights &amp; Rail</h3>
                  <p>Practical flight, train, and bus guidance tailored to your chosen travel preferences.</p>
                  <div className="booking-links">
                    <a
                      href={`https://www.google.com/travel/flights?q=${encodeURIComponent(destination.trim() ? `Flights to ${destination.trim()}` : 'Flights in India')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="booking-link-pill"
                    >
                      Google Flights <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href="https://www.irctc.co.in/nget/train-search"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="booking-link-pill"
                    >
                      IRCTC Rail <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
              <article className="booking-card booking-card-3d">
                <div className="booking-card-media" style={{ backgroundImage: 'url("/images/booking-restaurant.jpg")' }}>
                  <span className="booking-card-badge"><UtensilsCrossed className="w-4 h-4" /></span>
                </div>
                <div className="booking-card-body">
                  <h3>Restaurants</h3>
                  <p>Local cafés, street food gems, and evening dining spots woven into every day.</p>
                  <div className="booking-links">
                    <a
                      href="https://www.zomato.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="booking-link-pill"
                    >
                      Zomato <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination.trim() ? `best restaurants in ${destination.trim()}` : 'best restaurants near me')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="booking-link-pill"
                    >
                      Maps Dining <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
              <article className="booking-card booking-card-3d">
                <div className="booking-card-media" style={{ backgroundImage: 'url("/images/booking-experience.jpg")' }}>
                  <span className="booking-card-badge"><Compass className="w-4 h-4" /></span>
                </div>
                <div className="booking-card-body">
                  <h3>Experiences</h3>
                  <p>Heritage walks, sunrise viewpoints, and hidden corners with direct Maps links.</p>
                  <div className="booking-links">
                    <a
                      href={`https://www.viator.com/searchResults/all?text=${encodeURIComponent(destination.trim() || 'India')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="booking-link-pill"
                    >
                      Viator <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={`https://www.getyourguide.com/s/?q=${encodeURIComponent(destination.trim() || 'India')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="booking-link-pill"
                    >
                      GetYourGuide <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Inspire Your Adventure */}
        <section className="section-block no-print" id="inspire">
          <div className="inspire-grid">
            <div
              className="inspire-feature"
              style={{ backgroundImage: `url("${EXPLORE_DESTINATIONS[activeInspire].image}")` }}
            >
              <div>
                <span className="section-pill" style={{ marginBottom: '.5rem' }}>
                  {EXPLORE_DESTINATIONS[activeInspire].bestTime} · {EXPLORE_DESTINATIONS[activeInspire].duration}
                </span>
                <h3 className="text-2xl font-bold text-white">{EXPLORE_DESTINATIONS[activeInspire].title}</h3>
                <p className="text-sm text-[#d4d8e4] mt-1">{EXPLORE_DESTINATIONS[activeInspire].vibe}</p>
                <button
                  type="button"
                  className="btn-primary-light mt-4"
                  onClick={() => openPlannerWithDestination(EXPLORE_DESTINATIONS[activeInspire].city)}
                >
                  Plan {EXPLORE_DESTINATIONS[activeInspire].city} →
                </button>
              </div>
            </div>

            <div>
              <span className="section-pill">Curated Escapes</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                Inspire Your Adventure
              </h2>
              <p className="text-[#c5cad8] text-sm leading-relaxed max-w-lg mb-4">
                {EXPLORE_DESTINATIONS[activeInspire].summary}
              </p>

              <div className="inspire-details-row">
                <div>
                  <small>Best Time</small>
                  <strong>{EXPLORE_DESTINATIONS[activeInspire].bestTime}</strong>
                </div>
                <div>
                  <small>Ideal Stay</small>
                  <strong>{EXPLORE_DESTINATIONS[activeInspire].duration}</strong>
                </div>
                <div>
                  <small>Est. Budget</small>
                  <strong>{EXPLORE_DESTINATIONS[activeInspire].budget}</strong>
                </div>
              </div>

              <div className="inspire-thumbs">
                {EXPLORE_DESTINATIONS.map((place, idx) => (
                  <button
                    key={place.city}
                    type="button"
                    className={`inspire-thumb ${activeInspire === idx ? 'active' : ''}`}
                    style={{ backgroundImage: `url("${place.image}")` }}
                    onClick={() => setActiveInspire(idx)}
                  >
                    <span>{place.city}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Plan on the Go Banner */}
        <section className="section-block no-print">
          <div className="go-banner">
            <div>
              <span className="section-pill">Workspace Sync</span>
              <h2>Plan on the Go</h2>
              <p>
                Access your saved itineraries from your email workspace, copy summaries in one
                click, or export a print-ready PDF before you travel.
              </p>
              <button type="button" className="btn-primary-light" onClick={() => navigatePage('plan')}>
                Open Trip Planner →
              </button>
            </div>
            <div className="go-phones" aria-hidden="true">
              <div className="go-phone">
                <span className="text-[10px] uppercase tracking-wider text-[#f0b37e] font-bold">Account</span>
                <h4 className="text-sm font-bold text-white mt-1 mb-2">Email Login</h4>
                <p className="text-[11px] text-[#9fa4b5] leading-relaxed">
                  Your saved trips stay synced to {user.email}.
                </p>
              </div>
              <div className="go-phone">
                <div className="ai-orb" style={{ width: 28, height: 28, marginBottom: 8 }} />
                <h4 className="text-sm font-bold text-white mb-1">AI Ready</h4>
                <p className="text-[11px] text-[#9fa4b5] leading-relaxed">
                  Day-by-day plans with Maps &amp; INR costs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Don't Forget To Tag Your Journey */}
        <section className="section-block no-print">
          <div className="section-center-head">
            <span className="section-pill">Memories &amp; Heritage</span>
            <h2>Don’t Forget To Tag Your Journey</h2>
            <p>Click any landmark below to explore its history, architecture, and story.</p>
          </div>
          <div className="strip-3d">
            {INSPIRE_PLACES.map((place, idx) => {
              const isSelected = selectedHistory === idx;
              return (
                <button
                  key={place.city}
                  type="button"
                  className={`strip-card ${isSelected ? 'active' : ''}`}
                  style={{ backgroundImage: `url("${place.image}")` }}
                  onClick={() => setSelectedHistory(isSelected ? null : idx)}
                >
                  <div>
                    <span>{place.title}</span>
                    <small className="strip-card-hint">
                      {isSelected ? 'Hide history' : 'Read history →'}
                    </small>
                  </div>
                </button>
              );
            })}
          </div>

          {selectedHistory !== null && INSPIRE_PLACES[selectedHistory] && (
            <div className="history-drawer" role="region" aria-label="Landmark history">
              <div
                className="history-drawer-media"
                style={{ backgroundImage: `url("${INSPIRE_PLACES[selectedHistory].image}")` }}
              />
              <div className="history-drawer-body">
                <div className="history-drawer-top">
                  <div>
                    <span className="section-pill" style={{ marginBottom: '.45rem' }}>
                      {INSPIRE_PLACES[selectedHistory].era}
                    </span>
                    <h3>{INSPIRE_PLACES[selectedHistory].title}</h3>
                    <p className="history-builder">{INSPIRE_PLACES[selectedHistory].builtBy}</p>
                  </div>
                  <button
                    type="button"
                    className="history-close-btn"
                    onClick={() => setSelectedHistory(null)}
                    aria-label="Close history"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="history-text">{INSPIRE_PLACES[selectedHistory].history}</p>

                <ul className="history-highlights">
                  {INSPIRE_PLACES[selectedHistory].highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#58c7b6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="history-actions">
                  <button
                    type="button"
                    className="btn-primary-light"
                    onClick={() => openPlannerWithDestination(INSPIRE_PLACES[selectedHistory].city)}
                  >
                    Plan trip to {INSPIRE_PLACES[selectedHistory].city} →
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Have Questions? FAQ */}
        <section className="section-block no-print" id="faq">
          <div className="section-center-head">
            <span className="section-pill"><HelpCircle className="w-3.5 h-3.5" /> FAQ</span>
            <h2>Have Questions?</h2>
            <p>Quick answers about planning, saving trips, and INR estimates with Wayfare.</p>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <Minus className="w-4 h-4 shrink-0" /> : <Plus className="w-4 h-4 shrink-0" />}
                  </button>
                  {isOpen && <div className="faq-body">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </section>
          </>
        )}
      </main>

      <footer className="touri-footer no-print">
        <div className="footer-inner">
          <div className="footer-cta-strip">
            <div>
              <h3>Travel Smarter, Plan Effortlessly</h3>
              <p>Craft personalized day-by-day itineraries with INR budgets, packing lists, and QR sharing.</p>
            </div>
            <button type="button" className="btn-primary-light" onClick={() => navigatePage('plan')}>
              Start Planning →
            </button>
          </div>

          <div className="footer-grid">
            <div className="footer-col">
              <div style={{ marginBottom: '.75rem' }}>
                <WayfareLogo />
              </div>
              <span>AI-powered travel planning with INR budgets, saved workspaces, and 3D heritage inspiration.</span>
              <span style={{ color: '#f0b37e', marginTop: '.6rem', fontWeight: 600 }}>Made by Abhijeet Sharma</span>
            </div>
            <div className="footer-col">
              <h4>Pages</h4>
              <button type="button" className="footer-link-btn" onClick={() => navigatePage('home')}>Home</button>
              <button type="button" className="footer-link-btn" onClick={() => navigatePage('plan')}>Plan Trip</button>
              <button type="button" className="footer-link-btn" onClick={() => navigatePage('itinerary')}>Itinerary</button>
              <button type="button" className="footer-link-btn" onClick={() => navigatePage('budget')}>Budget &amp; Currency</button>
              <button type="button" className="footer-link-btn" onClick={() => navigatePage('packing')}>Packing Checklist</button>
              <button type="button" className="footer-link-btn" onClick={() => navigatePage('share')}>Share &amp; QR</button>
            </div>
            <div className="footer-col">
              <h4>Popular Landmarks</h4>
              {INSPIRE_PLACES.map((place) => (
                <button
                  key={place.city}
                  type="button"
                  className="footer-link-btn"
                  onClick={() => openPlannerWithDestination(place.city)}
                >
                  {place.title}
                </button>
              ))}
            </div>
            <div className="footer-col">
              <h4>Workspace</h4>
              <span>Signed in: {user.email}</span>
              <button type="button" className="footer-link-btn" onClick={() => navigatePage('plan')}>
                Saved Trips ({savedTrips.length})
              </button>
              <button type="button" className="footer-link-btn" onClick={handleLogout} style={{ color: '#ff9f9f' }}>
                Log out
              </button>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <span>© {new Date().getFullYear()} Wayfare AI Trip Planner. All rights reserved.</span>
            <span>Built with Gemini AI</span>
          </div>
          <div className="footer-watermark" aria-hidden="true">wayfare</div>
        </div>
      </footer>

      {/* Install App (PWA) Instructions Modal */}
      {showInstallModal && (
        <div className="api-modal-backdrop no-print" role="dialog" aria-modal="true" aria-label="Install Wayfare App">
          <div className="api-modal-card">
            <div className="history-drawer-top">
              <div>
                <span className="section-pill" style={{ marginBottom: '.4rem' }}>Mobile &amp; Desktop App</span>
                <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#fff' }}>Install Wayfare App</h3>
              </div>
              <button
                type="button"
                className="history-close-btn"
                onClick={() => setShowInstallModal(false)}
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="essentials-list" style={{ marginTop: '1rem' }}>
              <div>
                <small>Android / Chrome / Edge</small>
                <span>Tap browser menu (⋮) → <strong>Install app</strong> or <strong>Add to Home screen</strong>.</span>
              </div>
              <div>
                <small>iPhone / iPad (Safari)</small>
                <span>Tap the <strong>Share</strong> icon (□↑) → scroll down and tap <strong>Add to Home Screen</strong>.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shareable Trip Card & QR Code Modal */}
      {showShareModal && itinerary && (
        <div className="api-modal-backdrop no-print" role="dialog" aria-modal="true" aria-label="Share Trip & QR Code">
          <div className="api-modal-card">
            <div className="history-drawer-top">
              <div>
                <span className="section-pill" style={{ marginBottom: '.4rem' }}>Share Trip</span>
                <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#fff' }}>Shareable Trip Card</h3>
              </div>
              <button
                type="button"
                className="history-close-btn"
                onClick={() => setShowShareModal(false)}
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="share-card-preview">
              <div className="share-card-info">
                <span className="saved-trip-meta">{tripDays} Days · {itinerary.destination}</span>
                <h4>{itinerary.tripTitle}</h4>
                <p>{formatCurrencyValue(itinerary.estimatedTotalCost, currency)}</p>
              </div>
              <div className="share-qr-box">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
                    `${itinerary.tripTitle} - ${itinerary.destination} (${tripDays} Days, ${itinerary.estimatedTotalCost}) | https://wayfare-ai-trip-planner.netlify.app`
                  )}`}
                  alt={`QR code for ${itinerary.tripTitle}`}
                  width="136"
                  height="136"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3">
              <span className="text-xs text-[#9fa4b5]">Scan QR on any phone to view summary</span>
              <button type="button" className="btn-primary-light" onClick={handleShareNativeOrCopy}>
                <Share2 className="w-4 h-4" />
                {shareCopied ? 'Copied!' : 'Share / Copy'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Send Itinerary to Email Modal */}
      {showEmailModal && itinerary && (
        <div className="api-modal-backdrop no-print" role="dialog" aria-modal="true" aria-label="Email Itinerary">
          <div className="api-modal-card">
            <div className="history-drawer-top">
              <div>
                <span className="section-pill" style={{ marginBottom: '.4rem' }}>Share Trip</span>
                <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#fff' }}>Send Itinerary to Email</h3>
              </div>
              <button
                type="button"
                className="history-close-btn"
                onClick={() => setShowEmailModal(false)}
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p style={{ margin: '.65rem 0 1rem', color: '#b7bccb', fontSize: '.82rem', lineHeight: 1.55 }}>
              Receive your full <strong>{itinerary.tripTitle}</strong> plan directly in your inbox.
            </p>
            <form onSubmit={handleSendItineraryEmail} className="login-form">
              <div className="login-field">
                <label htmlFor="itinerary-email-input">Recipient Email</label>
                <div className="login-input-wrap">
                  <Mail className="w-4 h-4 login-input-icon" />
                  <input
                    id="itinerary-email-input"
                    type="email"
                    value={emailRecipient}
                    onChange={(e) => setEmailRecipient(e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              {emailStatus && (
                <div
                  className={emailStatus.type === 'error' ? 'login-error' : 'otp-preview-box'}
                  style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}
                >
                  <span>{emailStatus.message}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <a
                  href={`mailto:${encodeURIComponent(emailRecipient.trim())}?subject=${encodeURIComponent(
                    `Wayfare Trip Plan: ${itinerary.tripTitle}`
                  )}&body=${encodeURIComponent(buildItineraryPlainText())}`}
                  className="booking-link-pill"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Open Mail App
                </a>
                <button type="submit" className="btn-primary-light" disabled={sendingEmail}>
                  {sendingEmail ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Email
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Reusable Activity Card Component
function ActivityCard({ period, icon: Icon, iconColor, activity, destination, currency = 'INR' }) {
  if (!activity) return null;
  const mapsQuery = encodeURIComponent(`${activity.place} ${destination || ''}`.trim());
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
  return (
    <div className="activity-card-dark flex-col sm:flex-row">
      <div className="flex sm:flex-col items-center sm:items-start gap-3 sm:w-28 shrink-0">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconColor}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-[#9fa4b5]">
          {period}
        </span>
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
          <h5 className="text-base sm:text-lg font-bold text-white">{activity.place}</h5>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#58c7b6] hover:text-white no-print"
          >
            Maps
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <p className="text-sm text-[#c5cad8] leading-relaxed mb-3">{activity.description}</p>
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#d8dce8]">
            <Clock className="w-3.5 h-3.5 text-[#f0b37e]" />
            {activity.duration}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#9ff0e3]">
            {formatCurrencyValue(activity.estimatedCost, currency)}
          </span>
        </div>
      </div>
    </div>
  );
}
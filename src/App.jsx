import React, { useState, useEffect, useRef } from 'react';
import {
  HeartHandshake, Menu, Waves, Bug, Siren, Biohazard, Cog, Search, Building,
  School, Hospital, FlaskConical, PhoneCall, Phone, Mail, Facebook, Twitter, Instagram, Sun, Moon
} from 'lucide-react';
import Chart from 'chart.js/auto';

// This component encapsulates the global styles. It's a common pattern for single-file components.
const GlobalStyles = () => (
  <style>{`
    /* Reset and base styles */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }

    html {
      scroll-behavior: smooth;
      overflow-x: hidden;
    }

    /* Hero section styles */
    .hero-bg {
      background-image: linear-gradient(to right, rgba(17, 24, 39, 0.8), rgba(17, 24, 39, 0.6)), 
                        url('https://placehold.co/1600x900/374151/e5e7eb?text=Bytecode');
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
    }

    /* Animations */
    @keyframes gradient-animation {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    .text-gradient {
      background: linear-gradient(270deg, #6366f1, #4f46e5, #3b82f6, #06b6d4);
      background-size: 200% 200%;
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: gradient-animation 6s ease infinite;
    }

    @keyframes fadeInDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .fade-in-down {
      animation: fadeInDown 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }

    /* Tab styles */
    .tab-button {
      transition: all 0.2s ease;
    }

    .tab-button.active {
      border-color: #4f46e5;
      color: #4f46e5;
      background-color: #eef2ff;
    }

    .tab-button:hover:not(.active) {
      background-color: #f3f4f6;
    }

    /* Chart styles */
    .chart-container {
      position: relative;
      width: 100%;
      max-width: 48rem;
      margin: 0 auto;
      height: 50vh;
      max-height: 450px;
      padding: 1rem;
      background-color: #ffffff;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    /* Responsive styles */
    @media (min-width: 768px) {
      .chart-container {
        max-height: 500px;
        padding: 1.5rem;
      }
    }

    /* Improve accessibility */
    @media (prefers-reduced-motion: reduce) {
      html {
        scroll-behavior: auto;
      }
      .text-gradient,
      .fade-in-down {
        animation: none;
      }
    }

    /* Reminder popup animations */
    @keyframes popup-in {
      from { opacity: 0; transform: translateY(12px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes popup-out {
      from { opacity: 1; transform: translateY(0) scale(1); }
      to { opacity: 0; transform: translateY(12px) scale(0.98); }
    }
    .reminder-popup { animation: popup-in 320ms cubic-bezier(0.2,0,0,1) forwards; }
    .reminder-popup.hide { animation: popup-out 220ms cubic-bezier(0.2,0,0,1) forwards; }
  `}</style>
);

// Data for the directory - easier to manage in React state
const initialDirectoryItems = [
    { id: 1, name: 'Panchayat Office', phone: '0480 286 0254', tel: 'tel:04802860254', Icon: Building, color: 'blue' },
    { id: 2, name: 'Govt. High School', phone: '+91 480 2869490', tel: 'tel:+914802869490', Icon: School, color: 'green' },
    { id: 3, name: 'Primary Health Clinic', phone: '097454 33704', tel: 'tel:09745433704', Icon: Hospital, color: 'red' },
    { id: 4, name: 'Medical Laboratory', phone: '062385 34304', tel: 'tel:06238534304', Icon: FlaskConical, color: 'purple' },
];

const App = () => {
  // Track number of events added
  const [eventCount, setEventCount] = useState(0);
  // Load eventCount from localStorage on mount
  useEffect(() => {
    try {
      const storedCount = localStorage.getItem('eventCount');
      if (storedCount) setEventCount(Number(storedCount));
    } catch {}
  }, []);
  // Last event state for hero and reload popup
  const [lastEvent, setLastEvent] = useState(null);
  // Load last event from localStorage on mount and show popup
  useEffect(() => {
    try {
      const stored = localStorage.getItem('lastEvent');
      if (stored) {
        const event = JSON.parse(stored);
        setLastEvent(event);
        setReminder(event);
        if (reminderTimerRef.current) clearTimeout(reminderTimerRef.current);
        reminderTimerRef.current = setTimeout(() => setReminder(null), 6000);
      }
    } catch {}
  }, []);
  // Popup state for reminders
  const [reminder, setReminder] = useState(null); // { name, date, time, desc }
  const reminderTimerRef = useRef(null);

  // Reminder popup component
  const ReminderPopup = ({ reminder, onClose }) => {
    if (!reminder) return null;
    return (
      <div className="fixed right-6 bottom-6 z-50 pointer-events-auto">
        <div className="reminder-popup bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-lg rounded-lg overflow-hidden w-80 transform transition-all duration-300 ease-out">
          <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex justify-between items-start">
            <div>
              <h4 className="font-semibold text-sm">{reminder.name}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-300 mt-1">{reminder.date}{reminder.time ? ` • ${reminder.time}` : ''}</p>
            </div>
            <button aria-label="Close reminder" onClick={onClose} className="ml-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">✕</button>
          </div>
          <div className="px-4 py-3 text-sm text-slate-700 dark:text-slate-300">{reminder.desc}</div>
        </div>
      </div>
    );
  };
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('snake');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredDirectory, setFilteredDirectory] = useState(initialDirectoryItems);
  const [darkMode, setDarkMode] = useState(false);

  // Read saved preference on mount and apply it immediately
  useEffect(() => {
    try {
      const stored = localStorage.getItem('theme');
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initial = stored === 'dark' || (stored == null && prefersDark);
      setDarkMode(initial);
      const html = document.documentElement;
      if (initial) html.classList.add('dark'); else html.classList.remove('dark');
    } catch {
      // localStorage may be unavailable in some environments — fall back to default
      const html = document.documentElement;
      html.classList.remove('dark');
    }
  }, []);

  // Keep html class in sync when darkMode changes
  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
      try { localStorage.setItem('theme', 'dark'); } catch {}
    } else {
      html.classList.remove('dark');
      try { localStorage.setItem('theme', 'light'); } catch {}
    }
  }, [darkMode]);

  // Toggle function wired to the button — updates class, state, and storage immediately
  const toggleDark = () => {
    const html = document.documentElement;
    const next = !darkMode;
    setDarkMode(next);
    if (next) {
      html.classList.add('dark');
      try { localStorage.setItem('theme', 'dark'); } catch {}
    } else {
      html.classList.remove('dark');
      try { localStorage.setItem('theme', 'light'); } catch {}
    }
    // also log for debugging in browser console
    // console.log('Theme toggled. darkMode:', next, 'html dark?', html.classList.contains('dark'));
  };

  // Report data state
  const [reportData, setReportData] = useState({
    mosquito: 0,
    snake: 0,
    bug: 0,
    accident: 0,
    disease: 0,
  });
  const [reportCount, setReportCount] = useState(0);

  const chartContainer = useRef(null);
  const chartInstance = useRef(null);

  // Effect for handling the chart
  useEffect(() => {
    if (chartContainer.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
      const ctx = chartContainer.current.getContext('2d');
      chartInstance.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Mosquito Issues', 'Snake Sightings', 'Portal Bugs', 'Accidents', 'Disease Outbreaks'],
          datasets: [{
            label: 'Number of Reports',
            data: [
              reportData.mosquito,
              reportData.snake,
              reportData.bug,
              reportData.accident,
              reportData.disease
            ],
            backgroundColor: [
              'rgba(34, 197, 94, 0.6)', 'rgba(239, 68, 68, 0.6)', 'rgba(100, 116, 139, 0.6)',
              'rgba(234, 179, 8, 0.6)', 'rgba(168, 85, 247, 0.6)'
            ],
            borderColor: [
              'rgba(22, 163, 74, 1)', 'rgba(220, 38, 38, 1)', 'rgba(51, 65, 85, 1)',
              'rgba(202, 138, 4, 1)', 'rgba(147, 51, 234, 1)'
            ],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: { beginAtZero: true, grid: { color: '#e2e8f0' }, ticks: { color: '#475569' } },
            x: { grid: { display: false }, ticks: { color: '#475569' } }
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#1e293b', titleColor: '#f1f5f9',
              bodyColor: '#cbd5e1', padding: 10, cornerRadius: 4,
            }
          }
        }
      });
    }
    // Cleanup function to destroy chart instance on component unmount
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [reportData]);

  // Effect for filtering the directory
  useEffect(() => {
    const results = initialDirectoryItems.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredDirectory(results);
  }, [searchTerm]);

  const reportTabs = [
    { id: 'snake', label: 'Snake Sighting', Icon: Waves, color: 'red' },
    { id: 'mosquito', label: 'Mosquito Issue', Icon: Bug, color: 'green' },
    { id: 'accident', label: 'Accident', Icon: Siren, color: 'yellow' },
    { id: 'disease', label: 'Disease', Icon: Biohazard, color: 'purple' },
    { id: 'bug', label: 'Portal Bug', Icon: Cog, color: 'slate' }
  ];

  return (
    <>
      <GlobalStyles />
      <div className={darkMode ? "dark bg-slate-900 text-white min-h-screen" : "text-slate-800 bg-white min-h-screen"}>
        <header className="bg-white dark:bg-slate-900 shadow-sm sticky top-0 z-50">
          <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
            <a href="#" className="text-2xl font-bold text-indigo-600 flex items-center">
              <HeartHandshake className="inline-block mr-2" />bytecode
            </a>
            <div className="flex items-center space-x-4">
              <button
                aria-label="Toggle dark mode"
                onClick={toggleDark}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none transition"
                style={{ fontSize: 20 }}
              >
                {darkMode ? (
                  <Sun className="w-5 h-5 text-yellow-400" />
                ) : (
                  <Moon className="w-5 h-5 text-slate-700" />
                )}
              </button>
              <div className="hidden md:flex space-x-7 items-center">
                <a href="#home" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition duration-300">Home</a>
                <a href="#about" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition duration-300">About</a>
                <a href="#insights" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition duration-300">Insights</a>
                <a href="#report" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition duration-300">Report</a>
                <a href="#directory" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition duration-300">Directory</a>
              </div>
              <div className="md:hidden">
                <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-600 dark:text-slate-300 focus:outline-none">
                  <Menu className="h-6 w-6" />
                </button>
              </div>
            </div>
          </nav>
          {isMobileMenuOpen && (
            <div className="md:hidden px-6 pb-4 border-t border-slate-200">
              <a href="#home" className="block py-2 text-slate-600 hover:text-indigo-600">Home</a>
              <a href="#about" className="block py-2 text-slate-600 hover:text-indigo-600">About</a>
              <a href="#insights" className="block py-2 text-slate-600 hover:text-indigo-600">Insights</a>
              <a href="#report" className="block py-2 text-slate-600 hover:text-indigo-600">Report</a>
              <a href="#directory" className="block py-2 text-slate-600 hover:text-indigo-600">Directory</a>
            </div>
          )}
        </header>

        <main>
          <section id="home" className="hero-bg text-white">
            <div className="container mx-auto px-6 pt-24 pb-16 text-center">
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 fade-in-down">
                <span className="block text-gradient">KONNATHUMKUNNU</span>
                <span className="block text-gradient text-3xl md:text-5xl mt-2">Village Portal</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-200 mb-12 max-w-3xl mx-auto fade-in-down" style={{ animationDelay: '0.2s' }}>
                Connecting our community. Sharing resources. Building a better tomorrow, together.
              </p>
              <div className="fade-in-down" style={{ animationDelay: '0.4s' }}>
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="bg-white/10 backdrop-blur-sm p-5 rounded-lg border border-white/20">
            <h3 className="text-2xl font-bold">{reportCount}</h3>
            <p className="text-slate-300">Active Reports</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-5 rounded-lg border border-white/20">
            <h3 className="text-2xl font-bold">4</h3>
            <p className="text-slate-300">Core Services</p>
          </div>
      {/* Reset button removed from the hero title card; reset is available under the event form */}
          <div className="bg-white/10 backdrop-blur-sm p-5 rounded-lg border border-white/20 cursor-pointer" onClick={() => {
            if (lastEvent) {
            setReminder(lastEvent);
            if (reminderTimerRef.current) clearTimeout(reminderTimerRef.current);
            reminderTimerRef.current = setTimeout(() => setReminder(null), 6000);
            }
          }}>
                        <h3 className="text-2xl font-bold">{eventCount}</h3>
                        <p className="text-slate-300">Upcoming Event</p>
                        {lastEvent && (
                          <p className="text-xs text-slate-200 mt-2">{lastEvent.name} — {lastEvent.date}{lastEvent.time ? ` • ${lastEvent.time}` : ''}</p>
                        )}
          </div>
        </div>
                {/* Removed Upcoming Event Form from home section as requested */}
              </div>
            </div>
          </section>

          <section id="about" className="py-20 bg-white dark:bg-slate-800">
              <div className="container mx-auto px-6">
                  <div className="text-center mb-16">
                      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">About Our Village</h2>
                      <p className="text-slate-600 dark:text-slate-300 mt-3 max-w-2xl mx-auto">This section provides key information about Konnathumkunnu. Here you can find details about our location and local governance, offering a brief introduction to our vibrant community.</p>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                      <div className="order-2 lg:order-1">
                          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">A Close-Knit Community</h3>
                          <p className="text-lg text-slate-700 dark:text-slate-300 mb-6">Konnathumkunnu is a peaceful and welcoming village known for its lush greenery and supportive residents. We are proud of our heritage and strive to create a thriving environment for all.</p>
                          <div className="grid grid-cols-2 gap-4 text-center">
                              <div className="bg-slate-100 dark:bg-slate-700 p-4 rounded-lg"><h4 className="font-semibold dark:text-white">PIN Code</h4><p className="text-slate-600 dark:text-slate-300">680683</p></div>
                              <div className="bg-slate-100 dark:bg-slate-700 p-4 rounded-lg"><h4 className="font-semibold dark:text-white">Panchayat</h4><p className="text-slate-600 dark:text-slate-300">Vellangallur</p></div>
                              <div className="bg-slate-100 dark:bg-slate-700 p-4 rounded-lg"><h4 className="font-semibold dark:text-white">District</h4><p className="text-slate-600 dark:text-slate-300">Thrissur</p></div>
                             <div className="bg-slate-100 dark:bg-slate-700 p-4 rounded-lg"><h4 className="font-semibold dark:text-white">State</h4><p className="text-slate-600 dark:text-slate-300">Kerala</p></div>
                          </div>
                      </div>
                      <div className="order-1 lg:order-2">
                          <img src="https://schoolwiki.in/images/thumb/8/83/23457-G.U.P.S.KONATHUKUNNU.jpg/350px-23457-G.U.P.S.KONATHUKUNNU.jpg" alt="Konnathumkunnu Village Scenery" className="rounded-lg shadow-lg w-full h-auto max-w-xs max-h-64 mx-auto" />
                      </div>
                  </div>
              </div>
          </section>

          <section id="insights" className="py-20 bg-white dark:bg-slate-800">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Community Insights</h2>
                    <p className="text-slate-600 dark:text-slate-300 mt-3 max-w-2xl mx-auto">This dashboard visualizes data from reports submitted by residents. It helps us understand the most pressing issues in our community, track trends, and allocate resources effectively. Hover over the bars for more details.</p>
                </div>
                <div className="bg-white dark:bg-slate-700 p-4 sm:p-8 rounded-lg shadow-md">
                    <div className="chart-container">
                        <canvas ref={chartContainer}></canvas>
                    </div>
                </div>
            </div>
          </section>

          <section id="report" className="py-20 bg-white dark:bg-slate-800">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Report an Issue</h2>
                    <p className="text-slate-600 dark:text-slate-300 mt-3 max-w-2xl mx-auto">Your reports are vital for maintaining the safety and well-being of our village. Use the tabs below to select the appropriate category and submit a report. Your contribution helps us address problems promptly.</p>
                </div>
                <div className="max-w-4xl mx-auto">
                    <div className="border-b border-slate-200 dark:border-slate-600 mb-6">
                        <nav className="flex flex-wrap -mb-px">
                            {reportTabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`tab-button text-sm sm:text-base whitespace-nowrap border-b-2 font-medium px-4 py-3 text-slate-500 dark:text-slate-300 hover:text-indigo-600 transition-colors ${activeTab === tab.id ? 'active' : ''}`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </nav>
                    </div>
                    <div>
                      {reportTabs.map(({ id, label, Icon, color }) => (
                        <div key={id} className={`report-panel bg-white dark:bg-slate-700 p-8 rounded-lg shadow-md ${activeTab === id ? '' : 'hidden'}`}>
                            <h3 className={`text-2xl font-semibold mb-4 flex items-center`}><Icon className={`mr-2 text-${color}-500`} />{label}</h3>
                            <form onSubmit={(e) => {
                              e.preventDefault();
                              setReportData(prev => ({
                                ...prev,
                                [id]: prev[id] + 1
                              }));
                              setReportCount(prev => prev + 1);
                              alert('Report submitted!');
                            }}>
                                <div className="mb-4"><label htmlFor={`${id}-location`} className="block font-medium mb-1">Location</label><input type="text" id={`${id}-location`} name="location" className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-slate-800 text-slate-800 dark:text-white" required /></div>
                                <div className="mb-4"><label htmlFor={`${id}-desc`} className="block font-medium mb-1">Description</label><textarea id={`${id}-desc`} name="description" rows="3" className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-slate-800 text-slate-800 dark:text-white"></textarea></div>
                                <div className="mb-6"><label htmlFor={`${id}-contact`} className="block font-medium mb-1">Contact (Optional)</label><input type="tel" id={`${id}-contact`} name="contact" className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-slate-800 text-slate-800 dark:text-white" /></div>
                                <button type="submit" className={`w-full bg-${color}-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-${color}-600 transition`}>Submit {label} Report</button>
                            </form>
                        </div>
                      ))}
                    </div>
                    {/* Upcoming Event Form with Password - now smaller and under report section */}
                    <div className="max-w-sm mx-auto mt-8 bg-white/90 dark:bg-slate-700/90 p-4 rounded shadow border border-slate-200 dark:border-slate-600">
                      <h3 className="text-lg font-bold mb-2 text-slate-800 dark:text-white">Add Upcoming Event</h3>
                      <form onSubmit={e => {
                        e.preventDefault();
                        const password = e.target.password.value;
                        if (password !== "123") {
                          alert("Incorrect password. Please enter the correct password to add an event.");
                          return;
                        }
                        const eventName = e.target.eventName.value;
                        const eventDate = e.target.eventDate.value;
                        const eventDesc = e.target.eventDesc.value;
                        const eventTime = e.target.eventTime ? e.target.eventTime.value : '';
                        const reminderData = { name: eventName, date: eventDate, time: eventTime, desc: eventDesc };
                        setReminder(reminderData);
                        setLastEvent(reminderData);
                        setEventCount(prev => {
                          const newCount = prev + 1;
                          try { localStorage.setItem('eventCount', String(newCount)); } catch {}
                          return newCount;
                        });
                        try { localStorage.setItem('lastEvent', JSON.stringify(reminderData)); } catch {}
                        // auto-dismiss after 6s
                        if (reminderTimerRef.current) clearTimeout(reminderTimerRef.current);
                        reminderTimerRef.current = setTimeout(() => setReminder(null), 6000);
                        e.target.reset();
                      }}>
                        <div className="mb-2">
                          <label htmlFor="eventName" className="block font-medium mb-1">Event Name</label>
                          <input type="text" id="eventName" name="eventName" className="w-full px-3 py-1 border border-slate-300 dark:border-slate-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-white" required />
                        </div>
                        <div className="mb-2">
                          <label htmlFor="eventDate" className="block font-medium mb-1">Event Date</label>
                          <input type="date" id="eventDate" name="eventDate" className="w-full px-3 py-1 border border-slate-300 dark:border-slate-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-white" required />
                        </div>
                        <div className="mb-2">
                          <label htmlFor="eventDesc" className="block font-medium mb-1">Description</label>
                          <textarea id="eventDesc" name="eventDesc" rows="2" className="w-full px-3 py-1 border border-slate-300 dark:border-slate-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-white" required></textarea>
                        </div>
                        <div className="mb-2">
                          <label htmlFor="eventTime" className="block font-medium mb-1">Time (optional)</label>
                          <input type="time" id="eventTime" name="eventTime" className="w-full px-3 py-1 border border-slate-300 dark:border-slate-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-white" />
                        </div>
                        <div className="mb-2">
                          <label htmlFor="password" className="block font-medium mb-1">Password</label>
                          <input type="password" id="password" name="password" className="w-full px-3 py-1 border border-slate-300 dark:border-slate-600 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-white" required />
                        </div>
                        <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded hover:bg-indigo-700 transition text-sm">Add Event</button>
                      </form>

                      {/* Reset Button */}
                      <div className="mt-4">
                        <form onSubmit={e => {
                          e.preventDefault();
                          const password = e.target.resetPassword.value;
                          if (password !== "123") {
                            alert("Incorrect password. Please enter the correct password to reset.");
                            return;
                          }
                          setReportCount(0);
                          setReportData({ mosquito: 0, snake: 0, bug: 0, accident: 0, disease: 0 });
                          setEventCount(0);
                          setLastEvent(null);
                          setReminder(null);
                          try {
                            localStorage.removeItem('eventCount');
                            localStorage.removeItem('lastEvent');
                          } catch {}
                          alert("Reports and events have been reset.");
                        }}>
                          <div className="mb-2">
                            <label htmlFor="resetPassword" className="block font-medium mb-1">Password</label>
                            <input type="password" id="resetPassword" name="resetPassword" className="w-full px-3 py-1 border border-slate-300 dark:border-slate-600 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-white" required />
                          </div>
                          <button type="submit" className="w-full bg-red-600 text-white font-bold py-2 px-4 rounded hover:bg-red-700 transition text-sm">Reset Reports & Events</button>
                        </form>
                      </div>
                    </div>
                    {/* Reminder popup mount */}
                    <ReminderPopup reminder={reminder} onClose={() => { setReminder(null); if (reminderTimerRef.current) clearTimeout(reminderTimerRef.current); }} />
                </div>
            </div>
          </section>
          
          <section id="directory" className="py-20 bg-white dark:bg-slate-800">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Community Directory</h2>
                    <p className="text-slate-600 dark:text-slate-300 mt-3 max-w-2xl mx-auto">This searchable directory provides quick access to important local contacts. Type in the search box to instantly filter the list and find the service you need.</p>
                </div>
                <div className="mb-8 max-w-xl mx-auto">
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 dark:text-slate-300"><Search /></span>
                        <input
                            type="text"
                            id="directory-search"
                            placeholder="Search for a service (e.g., School)"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full py-3 pl-12 pr-4 text-slate-700 dark:text-white bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                </div>
                <div id="directory-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {filteredDirectory.map(({ id, name, phone, tel, Icon, color }) => (
                         <div key={id} className="directory-item bg-white dark:bg-slate-700 p-6 rounded-lg shadow-md flex justify-between items-center">
                            <div className="flex items-center">
                                <div className={`bg-${color}-100 dark:bg-${color}-900 p-3 rounded-full mr-4`}><Icon className={`text-${color}-600 dark:text-${color}-300`} /></div>
                                <div>
                                    <h4 className="text-lg font-semibold dark:text-white">{name}</h4>
                                    <a href={tel} className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400">{phone}</a>
                                </div>
                            </div>
                            <a href={tel} className={`bg-${color}-500 text-white font-bold py-2 px-4 rounded-full hover:bg-${color}-600 text-sm flex items-center`}><PhoneCall className="h-4 w-4 mr-2" />Call</a>
                        </div>
                    ))}
                </div>
            </div>
          </section>
        </main>
        
        <footer id="contact" className="bg-slate-800 text-white">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    <div>
                        <h3 className="text-xl font-bold mb-4">bytecode</h3>
                        <p className="text-slate-400">Developed by students of Sahrdaya College of Engineering & Technology, Kodakara.</p>
                        <div className="mt-4">
                          <h4 className="text-lg font-semibold">Developers</h4>
                          <p className="text-slate-400 mt-1">Gautham Krishna C A</p>
                          <p className="text-slate-400 mt-1">Godwin Vincent</p>
                          <p className="text-slate-400 mt-1">Joe Erinjery</p>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-4">Contact Info</h3>
                        <ul className="text-slate-400 space-y-2">
                            <li className="flex items-center justify-center md:justify-start"><Phone className="mr-2 h-4 w-4" />9388748834</li>
                            <li className="flex items-center justify-center md:justify-start"><Mail className="mr-2 h-4 w-4" />bytecode.sahrdaya.ac.in</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                        <div className="flex space-x-4 justify-center md:justify-start">
                            <a href="#" className="text-slate-400 hover:text-white"><Facebook className="h-6 w-6" /></a>
                            <a href="#" className="text-slate-400 hover:text-white"><Twitter className="h-6 w-6" /></a>
                            <a href="#" className="text-slate-400 hover:text-white"><Instagram className="h-6 w-6" /></a>
                        </div>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-slate-700 text-center text-slate-500">
                    <p>&copy; 2025 bytecode Portal. All rights reserved.</p>
                </div>
            </div>
        </footer>
      </div>
    </>
  );
};

export default App;


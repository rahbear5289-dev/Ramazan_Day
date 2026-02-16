import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Smartphone, Server, Shield, Code, FileText } from 'lucide-react';

const Doc = () => {
    const [activeSection, setActiveSection] = useState('overview');

    const sections = [
        { id: 'overview', icon: BookOpen, title: 'Overview', color: 'emerald' },
        { id: 'features', icon: Smartphone, title: 'Features', color: 'blue' },
        { id: 'screens', icon: FileText, title: 'Screens', color: 'purple' },
        { id: 'tech', icon: Code, title: 'Tech Stack', color: 'indigo' },
        { id: 'api', icon: Server, title: 'API', color: 'orange' },
        { id: 'auth', icon: Shield, title: 'Authentication', color: 'red' }
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sections = document.querySelectorAll('[data-section]');
            let current = 'overview';

            sections.forEach((section) => {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 150) {
                    current = section.getAttribute('data-section');
                }
            });

            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.querySelector(`[data-section="${id}"]`);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-12 px-4 sticky top-0 z-40 shadow-lg">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Documentation</h1>
                    <p className="text-xl">Complete Product Requirements Document (PRD)</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
                {/* Sidebar Navigation */}
                <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-32 h-fit">
                    <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-emerald-100">
                        <h3 className="font-bold text-emerald-900 mb-4 text-lg">Contents</h3>
                        <nav className="space-y-2">
                            {sections.map((section) => (
                                <motion.button
                                    key={section.id}
                                    onClick={() => scrollToSection(section.id)}
                                    whileHover={{ x: 5 }}
                                    className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-all ${activeSection === section.id
                                            ? 'bg-emerald-100 text-emerald-700 font-bold border-l-4 border-emerald-600'
                                            : 'text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    <section.icon className="w-5 h-5" />
                                    {section.title}
                                </motion.button>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 space-y-12">
                    {/* Overview Section */}
                    <section data-section="overview" className="bg-white rounded-2xl shadow-lg p-8 border-2 border-emerald-100">
                        <div className="flex items-center gap-3 mb-6">
                            <BookOpen className="w-8 h-8 text-emerald-600" />
                            <h2 className="text-3xl font-bold text-emerald-900">Executive Summary</h2>
                        </div>
                        <div className="prose max-w-none text-gray-700">
                            <h3 className="text-2xl font-bold text-emerald-800 mb-3">App Overview</h3>
                            <p className="text-lg leading-relaxed mb-4">
                                A comprehensive Ramadan companion app designed to help Muslims observe Ramadan with
                                prayer times, fasting schedules, alarms, and productivity tools.
                            </p>
                            <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-r-lg my-6">
                                <p className="text-xl font-bold text-emerald-900 mb-2">Vision Statement</p>
                                <p className="text-lg italic">
                                    "The best Ramadan app in the world" - providing Muslims with an all-in-one solution
                                    for managing their spiritual and daily activities during the holy month of Ramadan.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Features Section */}
                    <section data-section="features" className="bg-white rounded-2xl shadow-lg p-8 border-2 border-blue-100">
                        <div className="flex items-center gap-3 mb-6">
                            <Smartphone className="w-8 h-8 text-blue-600" />
                            <h2 className="text-3xl font-bold text-blue-900">Core Features</h2>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                { title: 'Prayer Times', desc: 'Complete Ramadan schedule with accurate IST times for Mumbai' },
                                { title: 'Azan Notifications', desc: 'Automated prayer calls at exact times with audio playback' },
                                { title: 'Fasting Schedule', desc: '30-day Sehri & Iftar timetable with countdowns' },
                                { title: 'Custom Alarms', desc: 'Set alarms with customizable ringtone duration' },
                                { title: 'List Management', desc: 'CRUD operations for lists and notes' },
                                { title: 'Todo Management', desc: 'Task tracking with priorities and due dates' },
                                { title: 'Profile Settings', desc: 'Customize profile, theme, and notifications' },
                                { title: 'Dark/Light Mode', desc: 'Theme switching with auto-follow system option' }
                            ].map((feature, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="bg-blue-50 p-5 rounded-xl border border-blue-200"
                                >
                                    <h4 className="font-bold text-blue-900 mb-2 text-lg">✓ {feature.title}</h4>
                                    <p className="text-gray-700">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    {/* Screens Section */}
                    <section data-section="screens" className="bg-white rounded-2xl shadow-lg p-8 border-2 border-purple-100">
                        <div className="flex items-center gap-3 mb-6">
                            <FileText className="w-8 h-8 text-purple-600" />
                            <h2 className="text-3xl font-bold text-purple-900">Main Screens</h2>
                        </div>
                        <div className="space-y-6">
                            {[
                                {
                                    name: 'HOME',
                                    desc: 'Live IST clock, hero message, and 5 Islamic images gallery',
                                    items: ['Real-time India timezone clock', 'Islamic imagery carousel', 'App tagline display']
                                },
                                {
                                    name: 'ALL (Features Hub)',
                                    desc: '4 main feature buttons: Date, Namaze, Azan, Roza',
                                    items: ['Prayer Timetable (30 days)', 'Current Day Prayer Times', 'Azan Notifications', 'Sehri & Iftar Schedule']
                                },
                                {
                                    name: 'ALARM',
                                    desc: 'Create and manage custom alarms',
                                    items: ['Alarm creation form', 'Time/Date/Duration settings', 'Edit/Delete/Toggle functionality']
                                },
                                {
                                    name: 'LIST',
                                    desc: 'Two tabs: Lists and Todos with CRUD operations',
                                    items: ['List management with categories', 'Todo tasks with checkboxes', 'Local storage persistence']
                                },
                                {
                                    name: 'SETTINGS',
                                    desc: 'Profile editing and app preferences',
                                    items: ['Profile photo/name editing', 'Dark/Light mode toggle', 'Notification settings']
                                }
                            ].map((screen, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="bg-purple-50 p-6 rounded-xl border-l-4 border-purple-600"
                                >
                                    <h4 className="font-bold text-purple-900 text-xl mb-2">{screen.name}</h4>
                                    <p className="text-gray-700 mb-3">{screen.desc}</p>
                                    <ul className="space-y-1">
                                        {screen.items.map((item, i) => (
                                            <li key={i} className="text-gray-600 text-sm">• {item}</li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    {/* Tech Stack Section */}
                    <section data-section="tech" className="bg-white rounded-2xl shadow-lg p-8 border-2 border-indigo-100">
                        <div className="flex items-center gap-3 mb-6">
                            <Code className="w-8 h-8 text-indigo-600" />
                            <h2 className="text-3xl font-bold text-indigo-900">Technical Stack</h2>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-200">
                                <h4 className="font-bold text-indigo-900 mb-4 text-lg">Frontend</h4>
                                <ul className="space-y-2 text-gray-700">
                                    <li>• React Native (Expo)</li>
                                    <li>• Primary Color: Green</li>
                                    <li>• iOS & Android</li>
                                </ul>
                            </div>
                            <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-200">
                                <h4 className="font-bold text-indigo-900 mb-4 text-lg">Backend</h4>
                                <ul className="space-y-2 text-gray-700">
                                    <li>• Node.js</li>
                                    <li>• Express.js</li>
                                    <li>• MongoDB</li>
                                </ul>
                            </div>
                            <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-200">
                                <h4 className="font-bold text-indigo-900 mb-4 text-lg">Authentication</h4>
                                <ul className="space-y-2 text-gray-700">
                                    <li>• Clerk Auth</li>
                                    <li>• Email</li>
                                    <li>• Google/Facebook/GitHub</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* API Section */}
                    <section data-section="api" className="bg-white rounded-2xl shadow-lg p-8 border-2 border-orange-100">
                        <div className="flex items-center gap-3 mb-6">
                            <Server className="w-8 h-8 text-orange-600" />
                            <h2 className="text-3xl font-bold text-orange-900">API Endpoints</h2>
                        </div>
                        <div className="space-y-4">
                            {[
                                { category: 'Users', endpoints: ['POST /api/users', 'GET /api/users/:id', 'PUT /api/users/:id', 'DELETE /api/users/:id'] },
                                { category: 'Alarms', endpoints: ['POST /api/alarms', 'GET /api/alarms', 'PUT /api/alarms/:id', 'DELETE /api/alarms/:id', 'PATCH /api/alarms/:id/toggle'] },
                                { category: 'Lists', endpoints: ['POST /api/lists', 'GET /api/lists', 'PUT /api/lists/:id', 'DELETE /api/lists/:id'] },
                                { category: 'Todos', endpoints: ['POST /api/todos', 'GET /api/todos', 'PUT /api/todos/:id', 'DELETE /api/todos/:id', 'PATCH /api/todos/:id/complete'] },
                                { category: 'Prayer Times', endpoints: ['GET /api/prayer-times?location=Mumbai&year=2026', 'GET /api/prayer-times/current'] }
                            ].map((api, idx) => (
                                <div key={idx} className="bg-orange-50 p-5 rounded-xl border border-orange-200">
                                    <h4 className="font-bold text-orange-900 mb-3 text-lg">{api.category}</h4>
                                    <div className="space-y-2">
                                        {api.endpoints.map((endpoint, i) => (
                                            <code key={i} className="block bg-white px-3 py-2 rounded border border-orange-300 text-sm font-mono text-gray-700">
                                                {endpoint}
                                            </code>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Authentication Section */}
                    <section data-section="auth" className="bg-white rounded-2xl shadow-lg p-8 border-2 border-red-100">
                        <div className="flex items-center gap-3 mb-6">
                            <Shield className="w-8 h-8 text-red-600" />
                            <h2 className="text-3xl font-bold text-red-900">Authentication & Security</h2>
                        </div>
                        <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                            <h4 className="font-bold text-red-900 mb-4 text-lg">Clerk Authentication</h4>
                            <ul className="space-y-3 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <span className="text-red-600 font-bold">✓</span>
                                    <span><strong>Email & Password:</strong> Traditional authentication method</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-600 font-bold">✓</span>
                                    <span><strong>Google OAuth:</strong> Sign in with Google account</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-600 font-bold">✓</span>
                                    <span><strong>Facebook OAuth:</strong> Sign in with Facebook account</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-600 font-bold">✓</span>
                                    <span><strong>GitHub OAuth:</strong> Sign in with GitHub account</span>
                                </li>
                            </ul>
                            <div className="mt-6 p-4 bg-white rounded-lg border-2 border-red-300">
                                <p className="text-sm text-gray-700">
                                    <strong>Security Features:</strong> Encrypted data transmission (HTTPS/SSL), secure token-based auth,
                                    GDPR compliance, no sharing of personal information, secure storage of sensitive data.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Footer Note */}
                    <div className="bg-emerald-100 border-2 border-emerald-300 rounded-2xl p-6 text-center">
                        <p className="text-emerald-900 font-semibold">
                            For complete documentation, please refer to the PRD.md file in the project repository.
                        </p>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Doc;

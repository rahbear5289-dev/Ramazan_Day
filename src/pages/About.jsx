import { motion } from 'framer-motion';
import { Heart, Target, Users, Star } from 'lucide-react';

const About = () => {
    const values = [
        {
            icon: Heart,
            title: 'Spiritual Growth',
            description: 'Helping Muslims strengthen their connection with Allah during Ramadan'
        },
        {
            icon: Target,
            title: 'Precision & Accuracy',
            description: 'Exact prayer times and schedules based on authenticated Islamic sources'
        },
        {
            icon: Users,
            title: 'Community First',
            description: 'Built by Muslims, for Muslims, with love and dedication'
        },
        {
            icon: Star,
            title: 'Excellence',
            description: 'Committed to delivering the best Ramadan app experience'
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-emerald-50">
            {/* Header */}
            <section className="py-20 px-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h1 className="text-5xl md:text-6xl font-extrabold mb-6">About Ramadan App</h1>
                    <p className="text-xl md:text-2xl">
                        Your trusted companion for a blessed Ramadan
                    </p>
                </motion.div>
            </section>

            {/* Mission Section */}
            <section className="py-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-3xl shadow-2xl p-10 border-4 border-emerald-200"
                    >
                        <h2 className="text-4xl font-bold text-emerald-900 mb-6 text-center">
                            Our Mission
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed text-center mb-6">
                            To create <span className="font-bold text-emerald-700">"The Best Ramadan App in the World"</span> -
                            providing Muslims with an all-in-one solution for managing their spiritual and daily activities
                            during the holy month of Ramadan.
                        </p>
                        <p className="text-lg text-gray-700 leading-relaxed text-center">
                            We understand the importance of precision in prayer times, the significance of observing fasting
                            correctly, and the need for a comprehensive tool that respects Islamic traditions while embracing
                            modern technology.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-emerald-900 mb-12">
                        Our Values
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex gap-6 bg-white p-8 rounded-2xl shadow-lg 
                         hover:shadow-2xl transition-shadow border-2 border-emerald-100"
                            >
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                                        <value.icon className="w-8 h-8 text-emerald-600" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-emerald-900 mb-2">
                                        {value.title}
                                    </h3>
                                    <p className="text-gray-700">
                                        {value.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vision Section */}
            <section className="py-16 px-4 bg-emerald-50">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-bold text-emerald-900 mb-6">Our Vision</h2>
                        <p className="text-lg text-gray-700 leading-relaxed mb-8">
                            We envision a world where every Muslim has access to a comprehensive, reliable, and beautiful
                            digital companion for Ramadan. Our app combines accurate prayer times, customizable alarms,
                            productivity tools, and Islamic content to create a holistic experience.
                        </p>
                        <div className="text-3xl text-emerald-800 font-arabic mb-4" dir="rtl">
                            ٱلْحَمْدُ لِلَّٰهِ رَبِّ ٱلْعَٰلَمِينَ
                        </div>
                        <p className="text-gray-600 italic">
                            "All praise is due to Allah, Lord of the worlds"
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Tech Stack Section */}
            <section className="py-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-emerald-900 mb-8">
                        Built with Modern Technology
                    </h2>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl p-8 text-white"
                    >
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <h3 className="text-xl font-bold mb-3">Frontend</h3>
                                <ul className="space-y-2">
                                    <li>✓ React Native (Expo)</li>
                                    <li>✓ Modern UI/UX Design</li>
                                    <li>✓ Cross-platform Support</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-3">Backend</h3>
                                <ul className="space-y-2">
                                    <li>✓ Node.js & Express</li>
                                    <li>✓ MongoDB Database</li>
                                    <li>✓ Clerk Authentication</li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;

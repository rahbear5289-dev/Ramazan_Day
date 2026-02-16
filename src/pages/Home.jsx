import { motion } from 'framer-motion';
import { Moon, Clock, Bell, ListTodo, Settings } from 'lucide-react';

const Home = () => {
    const features = [
        {
            icon: Clock,
            title: 'Prayer Times',
            description: 'Accurate prayer times for Mumbai with complete Ramadan schedule'
        },
        {
            icon: Bell,
            title: 'Azan Notifications',
            description: 'Automated prayer call notifications at exact times'
        },
        {
            icon: Moon,
            title: 'Fasting Schedule',
            description: 'Complete Sehri and Iftar times for all 30 days'
        },
        {
            icon: ListTodo,
            title: 'Task Management',
            description: 'Organize your daily tasks and spiritual goals'
        },
        {
            icon: Settings,
            title: 'Customizable',
            description: 'Dark mode, notifications, and personalized settings'
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
            {/* Hero Section */}
            <section className="relative py-20 px-4 overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-6xl mx-auto text-center"
                >
                    <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="inline-block mb-6"
                    >
                        <Moon className="w-20 h-20 text-emerald-600" />
                    </motion.div>

                    <h1 className="text-6xl md:text-7xl font-extrabold text-emerald-900 mb-6 drop-shadow-lg">
                        Ramadan App
                    </h1>

                    <p className="text-2xl md:text-3xl text-emerald-700 font-bold mb-4">
                        The Best Ramadan App in the World
                    </p>

                    <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto">
                        Your ultimate companion for observing Ramadan with precision.
                        Prayer times, fasting schedules, alarms, and productivity tools - all in one place.
                    </p>

                    <motion.a
                        href="https://expo.dev/accounts/rahbear22/projects/ramdanday/builds/0fa96825-f994-4c84-b277-9bfebfea6f52"
                        target="_blank"
                        rel="noopener noreferrer"
                        download="RamadanApp.apk"
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block bg-emerald-600 text-white px-10 py-4 rounded-full text-xl font-bold 
                     shadow-[0_8px_0px_#065f46] hover:shadow-[0_12px_0px_#065f46] 
                     active:translate-y-2 active:shadow-[0_4px_0px_#065f46] 
                     transition-all duration-200 cursor-pointer"
                    >
                        Download Now
                    </motion.a>
                </motion.div>

                {/* Arabic Blessing */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="text-center mt-12"
                >
                    <p className="text-3xl text-emerald-800 font-arabic" dir="rtl">
                        بِسْمِ ٱللّٰهِ ٱلرَّحْمٰنِ ٱلرَّحِيْمِ
                    </p>
                </motion.div>
            </section>

            {/* Features Grid */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-emerald-900 mb-12">
                        Features
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                                className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-8 rounded-2xl 
                         border-2 border-emerald-200 transition-all duration-300"
                            >
                                <feature.icon className="w-12 h-12 text-emerald-600 mb-4" />
                                <h3 className="text-xl font-bold text-emerald-900 mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-700">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-r from-emerald-600 to-emerald-700">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center text-white"
                >
                    <h2 className="text-4xl font-bold mb-6">
                        Ready to Transform Your Ramadan Experience?
                    </h2>
                    <p className="text-xl mb-8">
                        Join thousands of Muslims using our app for a blessed Ramadan
                    </p>
                    <motion.a
                        href="https://expo.dev/accounts/rahbear22/projects/ramdanday/builds/0fa96825-f994-4c84-b277-9bfebfea6f52"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block bg-white text-emerald-700 px-12 py-4 rounded-full text-xl font-bold 
                     shadow-lg hover:shadow-2xl transition-all cursor-pointer"
                    >
                        Get Started Free
                    </motion.a>
                </motion.div>
            </section>
        </div>
    );
};

export default Home;

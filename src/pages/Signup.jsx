import { SignUp, useAuth } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import { Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const Signup = () => {
    const { isSignedIn, isLoaded } = useAuth();
    const navigate = useNavigate();

    // Redirect to home if already signed in
    useEffect(() => {
        if (isLoaded && isSignedIn) {
            navigate('/');
        }
    }, [isLoaded, isSignedIn, navigate]);

    if (!isLoaded) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-emerald-800">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">
                {/* Left Side - Branding */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-white hidden md:block"
                >
                    <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="mb-8"
                    >
                        <Moon className="w-24 h-24 text-emerald-200" />
                    </motion.div>

                    <h1 className="text-6xl font-extrabold mb-6 drop-shadow-2xl">
                        Join Us on<br />Ramadan App
                    </h1>

                    <p className="text-2xl mb-8 text-emerald-100">
                        Create your account and start your blessed journey
                    </p>

                    <div className="space-y-4 text-emerald-100">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-emerald-300 rounded-full"></div>
                            <p className="text-lg">Track your prayers and fasting</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-emerald-300 rounded-full"></div>
                            <p className="text-lg">Get timely Azan notifications</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-emerald-300 rounded-full"></div>
                            <p className="text-lg">Manage your spiritual goals</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-emerald-300 rounded-full"></div>
                            <p className="text-lg">Customize your experience</p>
                        </div>
                    </div>

                    <div className="mt-12 text-3xl text-emerald-200 font-arabic" dir="rtl">
                        بِسْمِ ٱللّٰهِ ٱلرَّحْمٰنِ ٱلرَّحِيْمِ
                    </div>
                </motion.div>

                {/* Right Side - SignUp Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex justify-center"
                >
                    <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md border-4 border-emerald-200">
                        <div className="text-center mb-6">
                            <h2 className="text-3xl font-bold text-emerald-900 mb-2">Create Account</h2>
                            <p className="text-gray-600">Start your Ramadan journey today</p>
                        </div>

                        {/* Clerk SignUp Component */}
                        <div className="flex justify-center">
                            <SignUp
                                appearance={{
                                    elements: {
                                        formButtonPrimary: 'bg-emerald-600 hover:bg-emerald-700',
                                        footerActionLink: 'text-emerald-600 hover:text-emerald-700',
                                        card: 'shadow-none'
                                    }
                                }}
                                routing="path"
                                path="/signup"
                                signInUrl="/login"
                                afterSignUpUrl="/"
                                forceRedirectUrl="/"
                            />
                        </div>

                        <div className="mt-8 text-center text-sm text-gray-600">
                            <p>Sign up with:</p>
                            <div className="flex justify-center gap-3 mt-3 flex-wrap">
                                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-semibold text-xs">
                                    Email
                                </span>
                                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-semibold text-xs">
                                    Google
                                </span>
                                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-semibold text-xs">
                                    Facebook
                                </span>
                                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-semibold text-xs">
                                    GitHub
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Mobile Branding */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden text-white text-center"
                >
                    <Moon className="w-16 h-16 mx-auto mb-4 text-emerald-200" />
                    <h1 className="text-4xl font-extrabold mb-3">Ramadan App</h1>
                    <p className="text-emerald-100">Join the best Ramadan companion</p>
                </motion.div>
            </div>
        </div>
    );
};

export default Signup;

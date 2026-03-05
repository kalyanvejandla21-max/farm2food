import React, { useEffect, useState } from 'react';
import splashImg from '../../assets/splash_image.jpeg';

const SplashScreen = ({ onFinish }) => {
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setFadeOut(true);
            setTimeout(onFinish, 800); // Wait for fade out animation
        }, 2000);

        return () => clearTimeout(timer);
    }, [onFinish]);

    return (
        <div className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-opacity duration-700 ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            <div className="max-w-2xl w-full px-8 flex flex-col items-center">
                {/* Image centered */}
                <div className={`w-full overflow-hidden rounded-[3rem] shadow-2xl border-8 border-white mb-12 transform transition-transform duration-1000 ${fadeOut ? 'scale-110' : 'scale-100'}`}>
                    <img src={splashImg} alt="Welcome" className="w-full h-auto object-cover" />
                </div>

                {/* Text centered at bottom */}
                <div className="text-center">
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4 animate-[bounce_2s_infinite]">
                        Welcome to <span className="text-emerald-600">Farm2Food</span>
                    </h1>
                    <div className="flex items-center justify-center gap-2">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Connecting Soil and Soul</span>
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse delay-75" />
                    </div>
                </div>

                {/* Progress bar for better UX */}
                <div className="w-48 h-1 bg-slate-100 rounded-full mt-12 overflow-hidden">
                    <div className="h-full bg-emerald-500 animate-[loading_2s_ease-in-out_forwards]" />
                </div>
            </div>

            <style>{`
                @keyframes loading {
                    from { width: 0%; }
                    to { width: 100%; }
                }
            `}</style>
        </div>
    );
};

export default SplashScreen;

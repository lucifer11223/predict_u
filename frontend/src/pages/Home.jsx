import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function GameHome() {
  const [text, setText] = useState("");
  const [isBooted, setIsBooted] = useState(false);
  const fullText = "SYSTEM.INITIALIZE_STUDENT_DEDUCTION_ENGINE...";

  // Typing effect for the "boot" sequence
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(interval);
        setTimeout(() => setIsBooted(true), 500);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 font-mono">
      {/* Terminal Window */}
      <div className="w-full max-w-2xl bg-gray-900 border border-cyan-900/50 rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.1)] overflow-hidden">
        
        {/* Terminal Header */}
        <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
          </div>
          <span className="text-xs text-gray-500 tracking-widest uppercase">Admin-Console-V1.0</span>
        </div>

        {/* Terminal Body */}
        <div className="p-6 md:p-10 space-y-6">
          <div className="space-y-2">
            <p className="text-cyan-500 text-sm md:text-base">
              {"> "} {text}
              <span className="animate-pulse">_</span>
            </p>
            
            {isBooted && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-700">
                <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                  GUESS <span className="text-cyan-400">THE BATCHMATE</span>
                </h1>
                <p className="text-gray-400 text-sm md:text-lg max-w-md">
                  Our algorithm will track down any student based on your answers. 
                  Think of a person, and let the system filter the noise.
                </p>
              </div>
            )}
          </div>

          {isBooted && (
            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-in zoom-in-95 duration-500 delay-300">
              <Link
                to="/guess"
                className="group relative px-8 py-3 bg-cyan-600 text-black font-bold rounded-sm overflow-hidden transition-all hover:bg-cyan-400 text-center"
              >
                <span className="relative z-10 text-sm md:text-base">INITIALIZE GAME</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform"></div>
              </Link>
              
            </div>
          )}

          {/* Decorative Terminal Stats */}
          {isBooted && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-8 border-t border-gray-800 text-[10px] md:text-xs text-gray-600 uppercase tracking-tighter">
              <div>Status: <span className="text-green-500">Online</span></div>
              <div>Database: <span className="text-cyan-500">Encrypted</span></div>
              <div className="hidden md:block">Node: <span className="text-gray-400">Patna-Unit-01</span></div>
            </div>
          )}
        </div>
      </div>

      {/* Background CRT Scanline Effect */}
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] z-[100]"></div>
    </div>
  );
}
import { useState, useEffect } from "react";

export default function Guess() {
  const [loading, setLoading] = useState(false);
  const [remainingCount, setRemainingCount] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [history, setHistory] = useState([]);
  const [result, setResult] = useState(null);
  const [candidates, setCandidates] = useState([]); // Reliable names list

  useEffect(() => { fetchNextQuestion([]); }, []);

  async function fetchNextQuestion(updatedHistory) {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/game/next-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ history: updatedHistory }),
      });
      const data = await res.json();

      if (data.finished) {
        setResult(data.student);
      } else {
        setCurrentQuestion(data.nextQuestion);
        setRemainingCount(data.remainingCount);
        setCandidates(data.reliableNames || []); // Update names list
      }
    } catch (err) { console.error("Link Failure"); }
    finally { setLoading(false); }
  }

  const handleAnswer = (isYes) => {
    let value;
    if (currentQuestion.key === "core.gender") value = isYes ? "F" : "M";
    else value = isYes ? "Y" : "N";

    const newHistory = [...history, { key: currentQuestion.key, value }];
    setHistory(newHistory);
    fetchNextQuestion(newHistory);
  };

  return (
    <div className="min-h-screen bg-black text-cyan-500 font-mono p-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-3xl border border-cyan-900 bg-black/90 shadow-2xl rounded-sm overflow-hidden">
        
        {/* Terminal Header */}
        <div className="bg-cyan-950/40 border-b border-cyan-900 px-4 py-2 flex justify-between text-[10px] tracking-widest uppercase font-bold">
          <span>Search_Engine: Active</span>
          <span className="animate-pulse">Pool_Size: {remainingCount}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 min-h-[400px]">
          
          {/* Left Panel: Reliable Names List */}
          <div className="border-r border-cyan-900/50 p-4 bg-black/50">
            <p className="text-[10px] text-cyan-700 mb-4 border-b border-cyan-900 pb-2 uppercase tracking-widest">Reliable_Matches</p>
            <div className="space-y-2 max-h-[350px] overflow-y-auto custom-scrollbar">
              {candidates.map((name, i) => (
                <div key={i} className="text-[11px] text-cyan-400/80 hover:text-white transition-colors truncate">
                  {">"} {name}
                </div>
              ))}
              {loading && <div className="text-[11px] animate-pulse">Scanning...</div>}
            </div>
          </div>

          {/* Right Panel: Game Interaction (Takes 2/3 space) */}
          <div className="md:col-span-2 p-6 md:p-10 flex flex-col justify-center">
            {!result ? (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div>
                  <p className="text-[10px] text-cyan-900 mb-2 tracking-[0.3em]">ANALYZING_TARGET_PARAMETERS</p>
                  <h1 className="text-xl md:text-3xl text-white font-bold leading-tight min-h-[80px]">
                    {loading ? "SEARCHING..." : currentQuestion?.label}
                  </h1>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => handleAnswer(true)} disabled={loading} className="border border-cyan-600 p-4 font-bold text-xs uppercase hover:bg-cyan-600 hover:text-black transition-all active:scale-95 disabled:opacity-20"> [ YES ] </button>
                  <button onClick={() => handleAnswer(false)} disabled={loading} className="border border-red-900 p-4 font-bold text-xs uppercase hover:bg-red-600 hover:text-white transition-all active:scale-95 disabled:opacity-20"> [ NO ] </button>
                </div>
              </div>
            ) : (
              /* Final Reveal */
              <div className="text-center animate-in zoom-in-95 duration-700">
                <div className="text-green-500 text-[10px] mb-4 tracking-[0.5em] font-bold">UNIQUE_TARGET_LOCKED</div>
                <h2 className="text-5xl font-black text-white mb-4 uppercase tracking-tighter">{result.name}</h2>
                <p className="text-cyan-800 text-xs mb-8">REGISTRATION: {result.id}</p>
                <button onClick={() => window.location.reload()} className="text-[10px] border-b border-cyan-900 text-gray-500 hover:text-cyan-400 uppercase tracking-widest">Terminate_Session</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #083344; border-radius: 10px; }
      `}</style>
    </div>
  );
}
import { useState, useEffect } from "react";
import TextDisplay from "./TextDisplay";
import Leaderboard from "./Leaderboard";
import { saveScore } from "../firebase";

const texts = [
   "React makes building interactive UIs simple and fast.",
   "Practice typing daily to increase your speed and accuracy.",
   "Tailwind CSS helps create beautiful interfaces quickly.",
   "Consistency beats intensity in learning new skills.",
];

export default function TypingTest() {
   const [textIndex, setTextIndex] = useState(0);
   const [input, setInput] = useState("");
   const [time, setTime] = useState(60);
   const [running, setRunning] = useState(false);
   const [started, setStarted] = useState(false);
   const [wpm, setWpm] = useState(0);

   const text = texts[textIndex];

   // ✅ TIMER
   useEffect(() => {
      if (!running || time === 0) return;

      const t = setInterval(() => {
         setTime((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(t);
   }, [running, time]);

   // ✅ WPM CALCULATION + AUTO NEXT TEXT
   useEffect(() => {
      if (!started) return;

      let correct = 0;

      input.split("").forEach((c, i) => {
         if (c === text[i]) correct++;
      });

      const words = correct / 5;
      const minutes = (60 - time) / 60 || 1 / 60;
      setWpm(Math.round(words / minutes));

      // next text when typing done
      if (input.length >= text.length && text.length > 0) {
         handleNextText();
      }
   }, [input, text, started]);

   // ✅ START TEST
   const startTest = () => {
      setStarted(true);
      setRunning(true);
      setTime(60);
      setInput("");
      setWpm(0);
   };

   // ✅ RESTART TEST
   const restartTest = () => {
      setStarted(false);
      setRunning(false);
      setTime(60);
      setInput("");
      setWpm(0);
   };

   // ✅ NEXT TEXT
   const handleNextText = async () => {
      setRunning(false);

      const name = prompt("Enter your name for leaderboard");
      if (name) await saveScore(name, wpm);

      setInput("");
      setTextIndex((i) => (i + 1) % texts.length);
      setTime(60);
      setStarted(false);
   };

   return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">

         {/* Main Card */}
         <div className="w-[750px] backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-10 text-white">

            {/* Title */}
            <h1 className="text-4xl font-bold text-center mb-8">
                Typing Speed Test
            </h1>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">

               <div className="bg-white/10 p-4 rounded-xl text-center">
                  <p className="text-sm opacity-70">Time</p>
                  <p className="text-2xl font-bold">{time}s</p>
               </div>

               <div className="bg-white/10 p-4 rounded-xl text-center">
                  <p className="text-sm opacity-70">Speed</p>
                  <p className="text-2xl font-bold">{wpm} WPM</p>
               </div>

               <div className="bg-white/10 p-4 rounded-xl text-center">
                  <p className="text-sm opacity-70">Progress</p>
                  <p className="text-2xl font-bold">
                     {Math.round((input.length / text.length) * 100 || 0)}%
                  </p>
               </div>

            </div>

            {/* Timer Progress Bar */}
            <div className="w-full h-3 bg-white/20 rounded-full mb-6 overflow-hidden">
               <div
                  className="h-full bg-gradient-to-r from-green-400 to-blue-400 transition-all duration-1000"
                  style={{ width: `${(time / 60) * 100}%` }}
               />
            </div>

            {/* Typing Text */}
            <div className="bg-black/20 border border-white/20 rounded-xl p-6 mb-6 text-lg leading-9 font-mono min-h-[140px]">
               <TextDisplay text={text} input={input} />
            </div>

            {/* Input */}
            <textarea
               value={input}
               disabled={!started || time === 0}
               onChange={(e) => setInput(e.target.value)}
               placeholder={started ? "Start typing here..." : "Click Start to begin"}
               className="w-full p-4 rounded-xl bg-white/20 border border-white/30 placeholder-white/60 focus:ring-2 focus:ring-white outline-none"
            />

            {/* Buttons */}
            <div className="flex gap-4 mt-6">
               {!started ? (
                  <button
                     onClick={startTest}
                     className="flex-1 py-4 rounded-xl font-semibold bg-gradient-to-r from-green-400 to-emerald-500 hover:scale-105 transition shadow-lg"
                  >
                      Start Test
                  </button>
               ) : (
                  <button
                     onClick={restartTest}
                     className="flex-1 py-4 rounded-xl font-semibold bg-gradient-to-r from-red-400 to-pink-500 hover:scale-105 transition shadow-lg"
                  >
                     Restart
                  </button>
               )}
            </div>

            {/* Leaderboard */}
            <div className="mt-8 bg-white/10 rounded-xl p-6">
               <Leaderboard />
            </div>

         </div>
      </div>
   );
}

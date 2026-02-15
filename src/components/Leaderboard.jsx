import { useEffect, useState } from "react";
import { getScores } from "../firebase";

export default function Leaderboard() {
   const [scores, setScores] = useState([]);

   useEffect(() => {
      loadScores();
   }, []);

   const loadScores = async () => {
      const data = await getScores();
      setScores(data.sort((a, b) => b.wpm - a.wpm).slice(0, 5));
   };

   return (
      <div className="mt-6">
         <h2 className="text-xl font-bold mb-2"> Leaderboard</h2>

         {scores.map((s, i) => (
            <div key={i} className="flex justify-between border-b py-1">
               <span>{s.name}</span>
               <span>{s.wpm} WPM</span>
            </div>
         ))}
      </div>
   );
}

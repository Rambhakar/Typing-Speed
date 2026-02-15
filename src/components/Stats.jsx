export default function Stats({ time, wpm }) {
   return (
      <div className="flex justify-between text-lg font-semibold mb-4">
         <p>⏱ {time}s</p>
         <p>⚡ {wpm} WPM</p>
      </div>
   );
}

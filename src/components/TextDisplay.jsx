export default function TextDisplay({ text, input }) {
   return (
      <div className="border rounded-xl p-6 text-lg leading-8 bg-gray-50 min-h-[140px] font-mono">

         {text.split("").map((char, index) => {
            let style = "text-gray-400";

            if (index < input.length) {
               style =
                  char === input[index]
                     ? "text-green-500 transition-all duration-150"
                     : "text-red-500 bg-red-100";
            }

            // cursor animation
            if (index === input.length) {
               style += " border-l-2 border-blue-500 animate-pulse";
            }

            return (
               <span key={index} className={style}>
                  {char}
               </span>
            );
         })}
      </div>
   );
}

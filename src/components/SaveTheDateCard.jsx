import React, { useState } from 'react';
import { Calendar, Sparkles, Check } from 'lucide-react';

export default function SaveTheDateCard({ saveTheDate }) {
  const [isRevealed, setIsRevealed] = useState(true);
  const [addedToCal, setAddedToCal] = useState(false);

  const handleAddToCalendar = () => {
    const { calendarEvent } = saveTheDate;
    if (!calendarEvent) return;

    // Google Calendar URL generator
    const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      calendarEvent.title
    )}&dates=${calendarEvent.startDate}/${calendarEvent.endDate}&details=${encodeURIComponent(
      calendarEvent.description
    )}&location=${encodeURIComponent(calendarEvent.location)}`;

    window.open(googleCalUrl, '_blank', 'noopener,noreferrer');
    setAddedToCal(true);
    setTimeout(() => setAddedToCal(false), 4000);
  };

  return (
    <div className="max-w-md mx-auto w-full px-2 py-4">
      <div className="relative h-44 sm:h-48 rounded-2xl overflow-hidden shadow-lg border border-[#5C1628] bg-[#2A0712] flex flex-col items-center justify-center text-center p-6 transition-all duration-300 hover:shadow-xl">
        {/* Decorative corner accents */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#D9A760]/50"></div>
        <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#D9A760]/50"></div>
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#D9A760]/50"></div>
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#D9A760]/50"></div>

        <div className="space-y-2 z-10">
          <p className="text-[10px] tracking-[0.3em] uppercase font-semibold text-[#D9A760]">
            {saveTheDate.title}
          </p>
          <p className="font-serif text-2xl sm:text-3xl md:text-4xl font-light text-[#FDF4EC] tracking-wide">
            {saveTheDate.displayDate}
          </p>

          <div className="pt-2">
            <button
              onClick={handleAddToCalendar}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider font-semibold border border-[#D9A760]/50 text-[#ECC485] bg-[#3D0B1A] hover:bg-[#8B122C] hover:text-white hover:border-[#D9A760] transition-colors duration-200"
            >
              {addedToCal ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Opened in Calendar</span>
                </>
              ) : (
                <>
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Add to Calendar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

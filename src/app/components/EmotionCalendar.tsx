import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

type EmotionTag = {
  text: string;
  color: string;
};

type CalendarDateProps = {
  date: number;
  emotions?: EmotionTag[];
  onClick: () => void;
  isToday?: boolean;
};

function CalendarDate({ date, emotions = [], onClick, isToday = false }: CalendarDateProps) {
  const hasEmotions = emotions.length > 0;
  
  return (
    <button
      onClick={onClick}
      className={`
        group relative w-full h-[120px] rounded-xl p-3
        transition-all duration-200 ease-in-out
        ${hasEmotions 
          ? "bg-gradient-to-br from-white to-gray-50 border-2 border-purple-200 shadow-sm hover:shadow-md hover:scale-[1.02]" 
          : "bg-white border-2 border-gray-100 hover:border-gray-300 hover:shadow-sm"
        }
        ${isToday ? "ring-2 ring-purple-400 ring-offset-2" : ""}
        flex flex-col
      `}
    >
      {/* Date Number */}
      <div className="flex items-center justify-between mb-2">
        <span className={`font-semibold ${isToday ? "text-purple-600" : hasEmotions ? "text-gray-800" : "text-gray-500"}`}>
          {date}
        </span>
        {hasEmotions && (
          <Sparkles className="w-4 h-4 text-purple-400" />
        )}
      </div>
      
      {/* Emotion Tags */}
      <div className="flex-1 flex flex-col gap-1.5 overflow-hidden">
        {emotions.slice(0, 2).map((emotion, index) => (
          <div
            key={index}
            className={`${emotion.color} rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-900 truncate shadow-sm`}
          >
            {emotion.text}
          </div>
        ))}
        {emotions.length > 2 && (
          <div className="text-[10px] text-gray-400 font-medium text-center">
            +{emotions.length - 2} more
          </div>
        )}
      </div>
      
      {/* Hover Effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-400/0 to-pink-400/0 group-hover:from-purple-400/5 group-hover:to-pink-400/5 transition-all duration-200 pointer-events-none" />
    </button>
  );
}

type EmotionCalendarProps = {
  currentDate: Date;
  diaryEntries: Record<string, {
    emotions: Array<{ text: string; color: string }>;
    diary?: string;
  }>;
  onDateClick: (date: number) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
};

export default function EmotionCalendar({
  currentDate,
  diaryEntries,
  onDateClick,
  onPrevMonth,
  onNextMonth,
}: EmotionCalendarProps) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  
  const monthNames = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
  
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
  const todayDate = today.getDate();
  
  // Build calendar grid
  const calendarDays = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null); // Empty cells
  }
  for (let date = 1; date <= daysInMonth; date++) {
    calendarDays.push(date);
  }
  
  return (
    <div className="w-full max-w-[1200px] mx-auto">
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-8 px-4">
        <button
          onClick={onPrevMonth}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border-2 border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 shadow-sm hover:shadow group"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600 group-hover:text-purple-600" />
          <span className="font-medium text-gray-700 group-hover:text-purple-600">이전</span>
        </button>
        
        <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border-2 border-purple-200 shadow-sm">
          <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
            {year}년 {monthNames[month]}
          </div>
        </div>
        
        <button
          onClick={onNextMonth}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border-2 border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 shadow-sm hover:shadow group"
        >
          <span className="font-medium text-gray-700 group-hover:text-purple-600">다음</span>
          <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-purple-600" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-3 mb-4">
          {["일", "월", "화", "수", "목", "금", "토"].map((day, index) => (
            <div
              key={day}
              className={`text-center font-bold py-3 rounded-lg ${
                index === 0 ? "text-red-500 bg-red-50" : 
                index === 6 ? "text-blue-500 bg-blue-50" : 
                "text-gray-600 bg-gray-50"
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Dates */}
        <div className="grid grid-cols-7 gap-3">
          {calendarDays.map((date, index) => {
            if (date === null) {
              return <div key={`empty-${index}`} className="h-[120px]" />;
            }
            
            const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
            const isToday = isCurrentMonth && date === todayDate;
            
            return (
              <CalendarDate
                key={date}
                date={date}
                emotions={diaryEntries[dateKey]?.emotions || []}
                onClick={() => onDateClick(date)}
                isToday={isToday}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
import { Calendar, Smile, BookOpen } from "lucide-react";

type DiaryListProps = {
  diaryEntries: Record<string, {
    emotions: Array<{ text: string; color: string }>;
    diary?: string;
  }>;
  onEntryClick: (dateKey: string) => void;
};

export default function DiaryList({ diaryEntries, onEntryClick }: DiaryListProps) {
  // Convert diary entries to array and sort by date (newest first)
  const sortedEntries = Object.entries(diaryEntries)
    .sort((a, b) => {
      const dateA = new Date(a[0]);
      const dateB = new Date(b[0]);
      return dateB.getTime() - dateA.getTime();
    })
    .filter(([_, entry]) => entry.diary || entry.emotions.length > 0);

  if (sortedEntries.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12">
        <div className="text-center">
          <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="font-bold text-xl text-gray-800 mb-2">작성된 일기가 없습니다</h3>
          <p className="text-gray-500">
            일기쓰기 메뉴에서 첫 번째 일기를 작성해보세요!
          </p>
        </div>
      </div>
    );
  }

  const formatDate = (dateKey: string) => {
    const date = new Date(dateKey);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const dayOfWeek = ['일', '월', '화', '수', '목', '금', '토'][date.getDay()];
    
    return {
      fullDate: `${year}년 ${month}월 ${day}일`,
      dayOfWeek: `${dayOfWeek}요일`,
      shortDate: `${year}.${String(month).padStart(2, '0')}.${String(day).padStart(2, '0')}`,
    };
  };

  const getTimeAgo = (dateKey: string) => {
    const date = new Date(dateKey);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return '오늘';
    if (diffDays === 1) return '어제';
    if (diffDays < 7) return `${diffDays}일 전`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)}주 전`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)}개월 전`;
    return `${Math.floor(diffDays / 365)}년 전`;
  };

  return (
    <div className="space-y-4">
      <div className="bg-white/60 backdrop-blur-sm border border-purple-200 rounded-2xl px-6 py-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">전체 일기</h3>
              <p className="text-sm text-gray-500">총 {sortedEntries.length}개의 일기</p>
            </div>
          </div>
          <div className="text-sm text-purple-600 font-semibold">
            최신순 정렬
          </div>
        </div>
      </div>

      {sortedEntries.map(([dateKey, entry]) => {
        const { fullDate, dayOfWeek, shortDate } = formatDate(dateKey);
        const timeAgo = getTimeAgo(dateKey);

        return (
          <div
            key={dateKey}
            onClick={() => onEntryClick(dateKey)}
            className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 hover:shadow-xl hover:border-purple-300 transition-all duration-200 cursor-pointer group"
          >
            <div className="flex items-start gap-4">
              {/* Date Badge */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-4 min-w-[80px] text-center group-hover:border-purple-400 transition-all">
                <div className="font-bold text-2xl text-purple-600">
                  {new Date(dateKey).getDate()}
                </div>
                <div className="text-xs text-gray-600 font-semibold mt-1">
                  {new Date(dateKey).getMonth() + 1}월
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">
                      {fullDate} <span className="text-gray-500 font-normal">({dayOfWeek})</span>
                    </h4>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      <span>{timeAgo}</span>
                    </div>
                  </div>
                </div>

                {/* Diary Text */}
                {entry.diary && (
                  <div className="mb-3">
                    <p className="text-gray-700 leading-relaxed line-clamp-2">
                      {entry.diary}
                    </p>
                  </div>
                )}

                {/* Emotions */}
                {entry.emotions.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {entry.emotions.map((emotion, index) => (
                      <span
                        key={index}
                        className={`${emotion.color} rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-900 inline-flex items-center gap-1`}
                      >
                        <Smile className="w-3 h-3" />
                        {emotion.text}
                      </span>
                    ))}
                  </div>
                )}

                {/* Empty state */}
                {!entry.diary && entry.emotions.length === 0 && (
                  <p className="text-gray-400 text-sm italic">내용이 없습니다</p>
                )}
              </div>

              {/* Arrow indicator */}
              <div className="text-gray-300 group-hover:text-purple-400 transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

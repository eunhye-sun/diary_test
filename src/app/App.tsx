import { useState, useEffect } from "react";
import EmotionCalendar from "./components/EmotionCalendar";
import WriteDiaryModal from "./components/WriteDiaryModal";
import DiaryList from "./components/DiaryList";
import { Calendar, BookHeart, Sparkles, PenLine, X, BookOpen, List } from "lucide-react";

type DiaryEntry = {
  [dateKey: string]: {
    emotions: Array<{ text: string; color: string }>;
    diary?: string;
  };
};

export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry>({});
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'calendar' | 'list'>('calendar');
  const [selectedDate, setSelectedDate] = useState<{
    year: number;
    month: number;
    day: number;
  } | null>(null);

  // Load diary entries from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("emotionDiary");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migration: convert old format to new format
        const migrated: DiaryEntry = {};
        Object.keys(parsed).forEach(key => {
          if (Array.isArray(parsed[key])) {
            // Old format: just emotions array
            migrated[key] = { emotions: parsed[key] };
          } else {
            // New format
            migrated[key] = parsed[key];
          }
        });
        setDiaryEntries(migrated);
      } catch (e) {
        console.error("Failed to load diary entries:", e);
      }
    } else {
      // Add dummy data for first-time users
      const dummyData: DiaryEntry = {
        "2024-12-15": {
          diary: "오늘은 정말 행복한 하루였다. 오랜만에 친구들을 만나서 맛있는 음식도 먹고 즐거운 시간을 보냈다.",
          emotions: [
            { text: "행복", color: "bg-yellow-300" },
            { text: "사랑", color: "bg-pink-300" },
          ],
        },
        "2024-12-14": {
          diary: "회사 일이 생각보다 잘 풀려서 뿌듯했다. 팀원들의 도움이 컸다.",
          emotions: [
            { text: "행복", color: "bg-yellow-300" },
            { text: "감사", color: "bg-amber-300" },
          ],
        },
        "2024-12-12": {
          diary: "비가 와서 우울한 날씨였지만, 집에서 좋아하는 영화를 보며 쉬었다.",
          emotions: [
            { text: "평온", color: "bg-green-300" },
            { text: "우울", color: "bg-indigo-300" },
          ],
        },
        "2024-12-10": {
          diary: "프로젝트 마감이 다가와서 스트레스를 많이 받았다. 하지만 끝까지 포기하지 않고 해냈다!",
          emotions: [
            { text: "화남", color: "bg-red-300" },
            { text: "흥분", color: "bg-orange-300" },
          ],
        },
        "2024-12-08": {
          diary: "새벽까지 작업하느라 피곤했지만, 결과물이 좋아서 만족스러웠다.",
          emotions: [
            { text: "행복", color: "bg-yellow-300" },
          ],
        },
        "2024-12-05": {
          diary: "가족들과 함께 저녁을 먹으며 따뜻한 시간을 보냈다. 감사한 하루.",
          emotions: [
            { text: "사랑", color: "bg-pink-300" },
            { text: "감사", color: "bg-amber-300" },
          ],
        },
        "2024-12-03": {
          diary: "아침 운동을 하고 나니 기분이 상쾌했다. 건강한 하루의 시작!",
          emotions: [
            { text: "행복", color: "bg-yellow-300" },
            { text: "평온", color: "bg-green-300" },
          ],
        },
        "2024-11-30": {
          diary: "월말이라 바빴지만, 한 달을 잘 마무리한 것 같아 뿌듯하다.",
          emotions: [
            { text: "감사", color: "bg-amber-300" },
          ],
        },
      };
      setDiaryEntries(dummyData);
      localStorage.setItem("emotionDiary", JSON.stringify(dummyData));
    }
  }, []);

  // Save diary entries to localStorage
  useEffect(() => {
    if (Object.keys(diaryEntries).length > 0) {
      localStorage.setItem("emotionDiary", JSON.stringify(diaryEntries));
    }
  }, [diaryEntries]);

  const handleDateClick = (day: number) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1;
    setSelectedDate({ year, month, day });
  };

  const handleSaveDiary = (emotions: Array<{ text: string; color: string }>) => {
    if (selectedDate) {
      const dateKey = `${selectedDate.year}-${String(selectedDate.month).padStart(2, "0")}-${String(
        selectedDate.day
      ).padStart(2, "0")}`;
      
      if (emotions.length === 0) {
        // Remove emotions but keep diary if exists
        const existing = diaryEntries[dateKey];
        if (existing?.diary) {
          setDiaryEntries((prev) => ({
            ...prev,
            [dateKey]: { ...existing, emotions: [] },
          }));
        } else {
          // Remove entry completely if no diary
          const newEntries = { ...diaryEntries };
          delete newEntries[dateKey];
          setDiaryEntries(newEntries);
        }
      } else {
        setDiaryEntries((prev) => ({
          ...prev,
          [dateKey]: {
            emotions,
            diary: prev[dateKey]?.diary,
          },
        }));
      }
    }
  };

  const handleSaveWriteDiary = (date: Date, diary: string, emotions: Array<{ text: string; color: string }>) => {
    const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
      date.getDate()
    ).padStart(2, "0")}`;
    
    setDiaryEntries((prev) => ({
      ...prev,
      [dateKey]: {
        emotions,
        diary,
      },
    }));
  };

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const getExistingEmotions = () => {
    if (!selectedDate) return [];
    const dateKey = `${selectedDate.year}-${String(selectedDate.month).padStart(2, "0")}-${String(
      selectedDate.day
    ).padStart(2, "0")}`;
    return diaryEntries[dateKey]?.emotions || [];
  };

  const getExistingDiary = () => {
    if (!selectedDate) return "";
    const dateKey = `${selectedDate.year}-${String(selectedDate.month).padStart(2, "0")}-${String(
      selectedDate.day
    ).padStart(2, "0")}`;
    return diaryEntries[dateKey]?.diary || "";
  };

  // Calculate statistics
  const totalEntries = Object.keys(diaryEntries).length;
  const totalEmotions = Object.values(diaryEntries).reduce(
    (sum, entry) => sum + entry.emotions.length,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2.5 rounded-xl shadow-lg">
                <BookHeart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-xl text-gray-800">감정일기</h1>
                <p className="text-xs text-gray-500">Emotion Diary</p>
              </div>
            </div>
            
            <nav className="flex items-center gap-6">
              <button 
                onClick={() => setCurrentView('calendar')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all duration-200 ${
                  currentView === 'calendar'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>캘린더</span>
              </button>
              <button 
                onClick={() => setCurrentView('list')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all duration-200 ${
                  currentView === 'list'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <List className="w-4 h-4" />
                <span>목록</span>
              </button>
              <button 
                onClick={() => setIsWriteModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-600 font-medium hover:bg-gray-100 transition-all duration-200"
              >
                <PenLine className="w-4 h-4" />
                <span>일기쓰기</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-600 font-medium hover:bg-gray-100 transition-all duration-200">
                <Sparkles className="w-4 h-4" />
                <span>통계</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm border border-purple-200 rounded-full px-5 py-2 mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-semibold text-purple-600">매일의 감정을 기록하세요</span>
          </div>
          
          <h2 className="font-bold text-4xl text-gray-800 mb-3">
            나의 감정 일기
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            하루의 감정을 색깔로 표현고, 마음을 돌아보는 시간을 가져보세요
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="bg-white rounded-2xl px-6 py-4 shadow-md border border-gray-200">
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                {totalEntries}
              </div>
              <div className="text-sm text-gray-500 font-medium">기록한 날</div>
            </div>
            <div className="bg-white rounded-2xl px-6 py-4 shadow-md border border-gray-200">
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                {totalEmotions}
              </div>
              <div className="text-sm text-gray-500 font-medium">총 감정 수</div>
            </div>
          </div>
        </div>

        {/* Calendar */}
        {currentView === 'calendar' && (
          <EmotionCalendar
            currentDate={currentDate}
            diaryEntries={diaryEntries}
            onDateClick={handleDateClick}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
          />
        )}

        {/* Diary List */}
        {currentView === 'list' && (
          <DiaryList
            diaryEntries={diaryEntries}
            onEntryClick={(dateKey) => {
              const date = new Date(dateKey);
              setSelectedDate({
                year: date.getFullYear(),
                month: date.getMonth() + 1,
                day: date.getDate(),
              });
            }}
          />
        )}

        {/* Selected Date Diary Detail */}
        {selectedDate && (
          <div className="mt-12 bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-2xl text-gray-800 mb-2">
                  {selectedDate.year}년 {selectedDate.month}월 {selectedDate.day}일
                </h3>
                <p className="text-gray-500">
                  {new Date(selectedDate.year, selectedDate.month - 1, selectedDate.day).toLocaleDateString('ko-KR', { weekday: 'long' })}
                </p>
              </div>
              <button
                onClick={() => setSelectedDate(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {(() => {
              const dateKey = `${selectedDate.year}-${String(selectedDate.month).padStart(2, "0")}-${String(selectedDate.day).padStart(2, "0")}`;
              const entry = diaryEntries[dateKey];

              if (!entry || (!entry.diary && entry.emotions.length === 0)) {
                return (
                  <div className="text-center py-12">
                    <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                      <BookOpen className="w-10 h-10 text-gray-400" />
                    </div>
                    <p className="text-gray-500 mb-4">이 날의 일기가 없습니다</p>
                    <button
                      onClick={() => setIsWriteModalOpen(true)}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl px-6 py-3 font-semibold hover:shadow-lg transition-all duration-200 inline-flex items-center gap-2"
                    >
                      <PenLine className="w-5 h-5" />
                      일기 작성하기
                    </button>
                  </div>
                );
              }

              return (
                <div>
                  {/* Diary Text */}
                  {entry.diary && (
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-1 h-5 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
                        <h4 className="font-bold text-gray-800">오늘의 일기</h4>
                      </div>
                      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
                        <p className="text-gray-800 leading-relaxed">
                          {entry.diary}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Emotions */}
                  {entry.emotions.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-1 h-5 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
                        <h4 className="font-bold text-gray-800">오늘의 감정</h4>
                        <span className="text-sm text-gray-500">({entry.emotions.length}개)</span>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {entry.emotions.map((emotion, index) => (
                          <div
                            key={index}
                            className={`${emotion.color} rounded-xl px-5 py-3 shadow-sm border-2 border-gray-900/10`}
                          >
                            <span className="font-semibold text-gray-900">
                              {emotion.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Edit Button */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <button
                      onClick={() => setIsWriteModalOpen(true)}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl px-6 py-3 font-semibold hover:shadow-lg transition-all duration-200 inline-flex items-center gap-2"
                    >
                      <PenLine className="w-5 h-5" />
                      수정하기
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Tips Section */}
        <div className="mt-12 bg-white/60 backdrop-blur-sm border border-gray-200 rounded-2xl p-8 shadow-sm">
          <h3 className="font-bold text-xl text-gray-800 mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-500" />
            감정 일기 작성 팁
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex gap-3">
              <div className="bg-purple-100 rounded-lg p-2 h-fit">
                <span className="text-2xl">📝</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">정직하게 기록하기</h4>
                <p className="text-sm text-gray-600">있는 그대로의 감정을 솔직하게 표현해보세요</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="bg-pink-100 rounded-lg p-2 h-fit">
                <span className="text-2xl">🎨</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">여러 감정 표현하기</h4>
                <p className="text-sm text-gray-600">하루에 여러 감정을 느낄 수 있어요</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="bg-blue-100 rounded-lg p-2 h-fit">
                <span className="text-2xl">💭</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">되돌아보기</h4>
                <p className="text-sm text-gray-600">과거 기록을 보며 변화를 확인하세요</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/60 backdrop-blur-sm border-t border-gray-200 mt-16">
        <div className="max-w-[1400px] mx-auto px-6 py-8 text-center">
          <p className="text-gray-500 text-sm">
            💜 감정일기와 함께 건강한 마음 관리를 시작하세요
          </p>
        </div>
      </footer>

      {/* Diary Modal */}
      <WriteDiaryModal
        isOpen={isWriteModalOpen}
        onClose={() => setIsWriteModalOpen(false)}
        selectedDate={selectedDate}
        onSave={handleSaveWriteDiary}
        existingEmotions={getExistingEmotions()}
        existingDiary={getExistingDiary()}
      />
    </div>
  );
}
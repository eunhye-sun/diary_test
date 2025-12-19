import { useState, useEffect } from "react";
import * as React from "react";
import { X, Save, Calendar, PenLine, Smile, Frown, Angry, Meh, Heart, Zap, CloudRain, Sun } from "lucide-react";

type WriteDiaryModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (date: Date, diary: string, emotions: Array<{ text: string; color: string }>) => void;
  selectedDate?: { year: number; month: number; day: number } | null;
  existingEmotions?: Array<{ text: string; color: string }>;
  existingDiary?: string;
};

const EMOTION_PRESETS = [
  { name: "행복", color: "bg-yellow-300", icon: Smile },
  { name: "슬픔", color: "bg-blue-300", icon: Frown },
  { name: "화남", color: "bg-red-300", icon: Angry },
  { name: "평온", color: "bg-green-300", icon: Meh },
  { name: "사랑", color: "bg-pink-300", icon: Heart },
  { name: "흥분", color: "bg-orange-300", icon: Zap },
  { name: "우울", color: "bg-indigo-300", icon: CloudRain },
  { name: "감사", color: "bg-amber-300", icon: Sun },
];

export default function WriteDiaryModal({ isOpen, onClose, onSave, selectedDate, existingEmotions = [], existingDiary = "" }: WriteDiaryModalProps) {
  if (!isOpen) return null;

  const initialDate = selectedDate ? new Date(selectedDate.year, selectedDate.month - 1, selectedDate.day) : new Date();
  const [currentDate, setCurrentDate] = useState(initialDate);
  const [diaryText, setDiaryText] = useState(existingDiary);
  const [selectedEmotions, setSelectedEmotions] = useState<Array<{ text: string; color: string }>>(existingEmotions);

  // Update state when props change
  useEffect(() => {
    if (isOpen) {
      const date = selectedDate ? new Date(selectedDate.year, selectedDate.month - 1, selectedDate.day) : new Date();
      setCurrentDate(date);
      setDiaryText(existingDiary);
      setSelectedEmotions(existingEmotions);
    }
  }, [isOpen, selectedDate, existingDiary, existingEmotions]);

  const handleToggleEmotion = (emotion: typeof EMOTION_PRESETS[0]) => {
    const exists = selectedEmotions.some(e => e.text === emotion.name);
    if (exists) {
      setSelectedEmotions(selectedEmotions.filter(e => e.text !== emotion.name));
    } else {
      setSelectedEmotions([...selectedEmotions, { text: emotion.name, color: emotion.color }]);
    }
  };

  const handleSave = () => {
    if (diaryText.trim() || selectedEmotions.length > 0) {
      onSave(currentDate, diaryText.trim(), selectedEmotions);
      // Reset form
      setDiaryText("");
      setSelectedEmotions([]);
      setCurrentDate(new Date());
      onClose();
    }
  };

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getDayOfWeek = (date: Date) => {
    const days = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];
    return days[date.getDay()];
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl max-w-[800px] w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-6 rounded-t-3xl">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2">
                  <PenLine className="w-6 h-6" />
                </div>
                <h2 className="font-bold text-2xl">
                  일기 쓰기
                </h2>
              </div>
              <p className="text-white/90 text-sm">
                오늘 하루를 기록해보세요 ✨
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-all duration-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-8">
          {/* Date Selection */}
          <div className="mb-8">
            <label className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
              <Calendar className="w-5 h-5 text-purple-500" />
              날짜 선택
            </label>
            <div className="mt-3 flex items-center gap-3">
              <input
                type="date"
                value={formatDate(currentDate)}
                onChange={(e) => setCurrentDate(new Date(e.target.value))}
                className="flex-1 border-2 border-gray-300 rounded-xl px-4 py-3 font-medium focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all"
              />
              <div className="bg-purple-50 border-2 border-purple-200 rounded-xl px-5 py-3">
                <span className="font-semibold text-purple-600">
                  {getDayOfWeek(currentDate)}
                </span>
              </div>
            </div>
          </div>

          {/* Diary Text */}
          <div className="mb-8">
            <label className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
              <PenLine className="w-5 h-5 text-purple-500" />
              오늘의 한줄 일기
            </label>
            <textarea
              value={diaryText}
              onChange={(e) => setDiaryText(e.target.value)}
              placeholder="오늘 하루는 어떠셨나요? 한줄로 표현해보세요..."
              className="w-full border-2 border-gray-300 rounded-xl px-4 py-4 font-medium focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all resize-none h-32"
              maxLength={200}
            />
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-gray-500">
                💡 간단한 문장으로 오늘의 하루를 표현해보세요
              </p>
              <p className="text-xs text-gray-400">
                {diaryText.length} / 200
              </p>
            </div>
          </div>

          {/* Emotions Selection */}
          <div className="mb-8">
            <label className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
              <Smile className="w-5 h-5 text-purple-500" />
              오늘의 감정 선택
              {selectedEmotions.length > 0 && (
                <span className="text-sm font-normal text-purple-600">
                  ({selectedEmotions.length}개 선택)
                </span>
              )}
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {EMOTION_PRESETS.map((emotion) => {
                const Icon = emotion.icon;
                const isSelected = selectedEmotions.some(e => e.text === emotion.name);
                return (
                  <button
                    key={emotion.name}
                    onClick={() => handleToggleEmotion(emotion)}
                    className={`
                      rounded-xl px-4 py-4
                      flex flex-col items-center gap-2
                      border-2 transition-all duration-200
                      ${isSelected 
                        ? `${emotion.color} border-gray-900/30 shadow-md scale-105` 
                        : "bg-gray-50 border-gray-200 hover:border-purple-300 hover:bg-purple-50"
                      }
                    `}
                  >
                    <Icon className={`w-6 h-6 ${isSelected ? "text-gray-800" : "text-gray-500"}`} />
                    <span className={`font-semibold text-sm ${isSelected ? "text-gray-900" : "text-gray-600"}`}>
                      {emotion.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preview */}
          {(diaryText.trim() || selectedEmotions.length > 0) && (
            <div className="mb-8 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl p-6">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-500" />
                미리보기
              </h3>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-sm text-gray-500 mb-2">
                  {currentDate.getFullYear()}년 {currentDate.getMonth() + 1}월 {currentDate.getDate()}일
                </div>
                {diaryText.trim() && (
                  <p className="text-gray-800 mb-3 font-medium">
                    {diaryText}
                  </p>
                )}
                {selectedEmotions.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedEmotions.map((emotion, index) => (
                      <span
                        key={index}
                        className={`${emotion.color} rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-900`}
                      >
                        {emotion.text}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t-2 border-gray-100">
            <button
              onClick={onClose}
              className="flex-1 border-2 border-gray-300 rounded-xl px-6 py-4 font-bold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200"
            >
              취소
            </button>
            <button
              onClick={handleSave}
              disabled={!diaryText.trim() && selectedEmotions.length === 0}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl px-6 py-4 font-bold hover:shadow-lg hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <Save className="w-5 h-5" />
              저장하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Sparkles({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}
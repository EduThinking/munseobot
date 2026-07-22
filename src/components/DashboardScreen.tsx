import React, { useState } from 'react';
import { DocumentItem, ScreenType } from '../types';

interface DashboardScreenProps {
  documents: DocumentItem[];
  onSelectDocument: (doc: DocumentItem) => void;
  onOpenNewModal: () => void;
  onAnalyzeLink: (urlOrTitle: string) => void;
  activeScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  onToggleStar: (docId: string, e: React.MouseEvent) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  documents,
  onSelectDocument,
  onOpenNewModal,
  onAnalyzeLink,
  activeScreen,
  onNavigate,
  onToggleStar,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) {
      onOpenNewModal();
      return;
    }
    setIsSubmitting(true);
    await onAnalyzeLink(inputValue.trim());
    setInputValue('');
    setIsSubmitting(false);
  };

  const getDocIcon = (type: DocumentItem['type']) => {
    switch (type) {
      case 'pdf':
        return 'edit_note';
      case 'youtube':
        return 'movie_edit';
      case 'blog':
      case 'link':
        return 'link';
      default:
        return 'description';
    }
  };

  const getBadgeStyle = (color: DocumentItem['statusBadgeColor']) => {
    switch (color) {
      case 'mint':
        return 'bg-[#7AFCB9] text-[#151c22]';
      case 'yellow':
        return 'bg-[#FFF275] text-[#151c22]';
      case 'gray':
      default:
        return 'bg-gray-200 text-gray-700';
    }
  };

  return (
    <div className="text-[#151c22] min-h-screen pb-36 overflow-x-hidden bg-[#FAF9F6]">
      {/* Top App Bar */}
      <header className="w-full top-0 sticky z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-gray-100">
        <div className="flex items-center justify-between px-4 py-4 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#7AFCB9] rounded-full flex items-center justify-center hand-drawn-border-sm rotate-3">
              <span className="material-symbols-outlined text-[#151c22]">face</span>
            </div>
            <h1 className="font-bold text-xl md:text-2xl tracking-tighter">
              안녕! 오늘 뭐 배워볼까?
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => alert('새로운 요약 통지 및 알림이 없습니다.')}
              className="w-10 h-10 rounded-full bg-[#FFF275] flex items-center justify-center hand-drawn-border-sm -rotate-3 hover:scale-105 transition-transform cursor-pointer"
              title="알림"
            >
              <span className="material-symbols-outlined text-[#151c22] text-xl">
                notifications_active
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 mt-4 space-y-8">
        {/* Hero / Upload Section */}
        <section className="relative">
          <div className="post-it-pink p-6 rounded-3xl hand-drawn-border tilt-right relative z-10">
            <h2 className="text-2xl font-extrabold mb-1 text-white">
              새로운 지식 집어넣기! 🧠
            </h2>
            <p className="text-white/90 text-sm mb-4">
              유튜브, 블로그, PDF... 뭐든 좋아요!
            </p>
            <form onSubmit={handleQuickSubmit} className="flex flex-col gap-3">
              <div className="relative">
                <input
                  className="w-full bg-white/30 border-2 border-white/60 rounded-2xl py-4 px-6 text-white placeholder:text-white/80 outline-none focus:bg-white/40 transition-all font-medium text-base"
                  placeholder="링크를 여기에 툭 던져주세요"
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-white text-[#151c22] py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-md cursor-pointer disabled:opacity-70"
                >
                  <span className="material-symbols-outlined text-[#2f6a3f]">
                    {isSubmitting ? 'progress_activity' : 'auto_awesome'}
                  </span>
                  <span>{isSubmitting ? 'AI 요약 중...' : '학습 시작!'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Decorative collage element */}
          <div className="absolute -top-4 -right-2 w-20 h-20 post-it-yellow rounded-lg hand-drawn-border -rotate-12 -z-10 flex items-center justify-center hidden sm:flex">
            <span className="material-symbols-outlined text-4xl">lightbulb</span>
          </div>
        </section>

        {/* Stats Asymmetric Grid */}
        <section className="grid grid-cols-2 gap-4 md:gap-6 pt-2">
          <div className="post-it-yellow p-5 rounded-2xl hand-drawn-border tilt-left flex flex-col justify-between h-40">
            <span className="material-symbols-outlined text-3xl">auto_stories</span>
            <div>
              <div className="text-3xl md:text-4xl font-black">{documents.length}개</div>
              <div className="text-xs font-bold leading-tight">
                이번 주에 정리한<br />똑똑한 생각들
              </div>
            </div>
          </div>
          <div className="post-it-mint p-5 rounded-[2rem] hand-drawn-border tilt-right flex flex-col justify-between h-48 -mt-8">
            <span className="material-symbols-outlined text-3xl">psychology</span>
            <div>
              <div className="text-3xl md:text-4xl font-black">84%</div>
              <div className="text-xs font-bold leading-tight">
                내 머릿속의 다락방<br />정리 효율성
              </div>
            </div>
          </div>
        </section>

        {/* Recent List */}
        <section className="space-y-4 pt-2">
          <div className="flex items-end justify-between px-2">
            <h2 className="text-xl font-black italic flex items-center gap-2">
              <span>최근의 기록들</span>
              <span className="text-2xl">📂</span>
            </h2>
            <button
              onClick={() => onNavigate('vault')}
              className="text-xs font-bold underline cursor-pointer hover:text-[#2f6a3f]"
            >
              다 보러가기
            </button>
          </div>

          <div className="space-y-4">
            {documents.map((doc, idx) => {
              const tiltClass = idx % 2 === 0 ? 'tilt-right' : 'tilt-left';
              const iconName = getDocIcon(doc.type);
              const badgeStyle = getBadgeStyle(doc.statusBadgeColor);

              return (
                <div
                  key={doc.id}
                  onClick={() => onSelectDocument(doc)}
                  className={`bg-white p-4 rounded-xl hand-drawn-border ${tiltClass} flex items-center gap-4 relative cursor-pointer hover:scale-[1.01] transition-transform group`}
                >
                  <div className="w-12 h-12 bg-[#FF7EB9]/20 rounded-lg flex items-center justify-center shrink-0 border-2 border-dashed border-[#FF7EB9]">
                    <span className="material-symbols-outlined text-[#FF7EB9] text-2xl">
                      {iconName}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-base truncate group-hover:text-[#2f6a3f] transition-colors">
                      {doc.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${badgeStyle}`}>
                        {doc.statusBadgeText}
                      </span>
                      <span className="text-[10px] text-gray-500 font-bold">
                        {doc.updatedAtRelative}
                      </span>
                      {doc.tags && doc.tags.length > 0 && (
                        <span className="text-[10px] text-[#2f6a3f] font-semibold">
                          {doc.tags[0]}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Favorite Star badge */}
                  <button
                    type="button"
                    onClick={(e) => onToggleStar(doc.id, e)}
                    className={`absolute -right-2 -top-2 w-8 h-8 rounded-full border-2 border-black flex items-center justify-center transition-transform hover:scale-110 cursor-pointer ${
                      doc.isStarred ? 'bg-[#FFF275]' : 'bg-white'
                    }`}
                    title={doc.isStarred ? '즐겨찾기 해제' : '즐겨찾기 추가'}
                  >
                    <span className={`material-symbols-outlined text-sm ${doc.isStarred ? 'fill text-amber-600' : 'text-gray-400'}`}>
                      star
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Floating Oversized 'Splat' FAB */}
      <button
        onClick={onOpenNewModal}
        type="button"
        className="fixed bottom-24 right-5 w-16 h-16 sm:w-20 sm:h-20 post-it-yellow splat-shape hand-drawn-border shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 group cursor-pointer"
        title="새 문서 추가"
      >
        <span className="material-symbols-outlined text-3xl sm:text-4xl group-hover:rotate-180 transition-transform duration-500 text-[#151c22]">
          add
        </span>
      </button>

      {/* Bottom Nav Bar */}
      <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-50 flex justify-around items-center px-4 py-3 bg-[#151c22] rounded-[2rem] shadow-2xl text-white">
        <button
          onClick={() => onNavigate('dashboard')}
          className={`flex flex-col items-center justify-center cursor-pointer ${
            activeScreen === 'dashboard' ? 'text-[#7AFCB9] scale-110' : 'text-white/60 hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined">house</span>
          <span className="text-[10px] font-bold">홈</span>
        </button>

        <button
          onClick={() => onNavigate('search')}
          className={`flex flex-col items-center justify-center cursor-pointer ${
            activeScreen === 'search' ? 'text-[#FF7EB9] scale-110' : 'text-white/60 hover:text-[#FF7EB9]'
          }`}
        >
          <span className="material-symbols-outlined">search</span>
          <span className="text-[10px] font-bold">검색</span>
        </button>

        <button
          onClick={() => onNavigate('vault')}
          className={`flex flex-col items-center justify-center cursor-pointer ${
            activeScreen === 'vault' ? 'text-[#FFF275] scale-110' : 'text-white/60 hover:text-[#FFF275]'
          }`}
        >
          <span className="material-symbols-outlined">folder_shared</span>
          <span className="text-[10px] font-bold">내 창고</span>
        </button>

        <button
          onClick={() => onNavigate('settings')}
          className={`flex flex-col items-center justify-center cursor-pointer ${
            activeScreen === 'settings' ? 'text-[#7AFCB9] scale-110' : 'text-white/60 hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="text-[10px] font-bold">설정</span>
        </button>
      </nav>
    </div>
  );
};

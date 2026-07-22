import React, { useState } from 'react';
import { DocumentItem } from '../types';

interface DetailScreenProps {
  document: DocumentItem;
  onBack: () => void;
  onOpenFolderModal: () => void;
  onDeleteDocument: (docId: string) => void;
  onOpenChatWithQuestion: (initialQuestion?: string) => void;
  onUpdateTags?: (docId: string, tags: string[]) => void;
}

export const DetailScreen: React.FC<DetailScreenProps> = ({
  document,
  onBack,
  onOpenFolderModal,
  onDeleteDocument,
  onOpenChatWithQuestion,
}) => {
  const [copied, setCopied] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  const handleCopySummary = () => {
    const textToCopy = `${document.title}\n\n[3줄 요약]\n` + document.summary.map((s, i) => `${i + 1}. ${s}`).join('\n');
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('문서 요약 링크가 클립보드에 복사되었습니다!');
  };

  return (
    <div className="bg-[#f6f9ff] text-[#151c22] min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="bg-white/90 backdrop-blur-md w-full top-0 sticky z-40 border-b border-[#e2e9f1] shadow-sm">
        <div className="flex items-center justify-between px-4 md:px-6 py-3 w-full max-w-[1200px] mx-auto">
          <button
            onClick={onBack}
            type="button"
            className="flex items-center gap-2 active:scale-95 duration-200 cursor-pointer text-[#2f6a3f] hover:opacity-80"
          >
            <span className="material-symbols-outlined text-[28px]">arrow_back</span>
            <h1 className="font-bold text-xl md:text-2xl tracking-tight text-[#2f6a3f]">
              문서 정리봇
            </h1>
          </button>
          <div className="flex items-center gap-4 relative">
            <button
              onClick={handleShare}
              type="button"
              className="material-symbols-outlined text-[#414940] hover:text-[#2f6a3f] transition-colors cursor-pointer"
              title="공유하기"
            >
              share
            </button>
            <button
              onClick={() => setShowMoreMenu(!showMoreMenu)}
              type="button"
              className="material-symbols-outlined text-[#414940] hover:text-[#2f6a3f] transition-colors cursor-pointer"
              title="더보기"
            >
              more_vert
            </button>

            {/* Dropdown menu */}
            {showMoreMenu && (
              <div className="absolute right-0 top-10 bg-white border border-[#dce3ec] rounded-xl shadow-lg p-2 w-40 z-50 flex flex-col gap-1">
                <button
                  onClick={() => {
                    setShowMoreMenu(false);
                    onOpenFolderModal();
                  }}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-[#151c22] hover:bg-[#eef4fd] rounded-lg w-full text-left cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">drive_file_move</span>
                  <span>폴더 이동</span>
                </button>
                <button
                  onClick={() => {
                    setShowMoreMenu(false);
                    handleCopySummary();
                  }}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-[#151c22] hover:bg-[#eef4fd] rounded-lg w-full text-left cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">content_copy</span>
                  <span>요약 복사</span>
                </button>
                <button
                  onClick={() => {
                    setShowMoreMenu(false);
                    if (confirm('정말 이 문서를 삭제하시겠습니까?')) {
                      onDeleteDocument(document.id);
                    }
                  }}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg w-full text-left cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">delete</span>
                  <span>문서 삭제</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 md:px-6 py-6">
        {/* Hero Header: Document Identity */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-start gap-4">
            <div className="bg-[#b2f2bb] p-4 rounded-2xl flex items-center justify-center card-shadow shrink-0">
              <span className="material-symbols-outlined text-[#367044] text-[40px]">
                {document.type === 'pdf' ? 'description' : document.type === 'youtube' ? 'movie' : 'link'}
              </span>
            </div>
            <div>
              <h2 className="font-bold text-xl md:text-2xl text-[#151c22] mb-2 leading-snug">
                {document.title}
              </h2>
              <div className="flex flex-wrap gap-2 items-center">
                <span className="bg-[#dce3ec] px-3 py-1 rounded-full text-[13px] font-semibold text-[#414940] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">schedule</span>{' '}
                  {document.createdAt}
                </span>

                <button
                  onClick={onOpenFolderModal}
                  type="button"
                  className="bg-[#fdd6a7] text-[#785c35] px-3 py-1 rounded-full text-[13px] font-semibold flex items-center gap-1 hover:opacity-90 transition-opacity cursor-pointer"
                >
                  #{document.folder || '미지정'}{' '}
                  <span className="material-symbols-outlined text-[14px]">edit</span>
                </button>

                {document.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#efe3b0] text-[#6d653c] px-3 py-1 rounded-full text-[13px] font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Layout for Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Primary Summary Card */}
          <section className="lg:col-span-8 flex flex-col gap-6">
            <div className="bg-white p-6 md:p-8 rounded-2xl border-t-[4px] border-[#2f6a3f] card-shadow relative overflow-hidden">
              {/* Background Accent */}
              <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                <span className="material-symbols-outlined text-[140px]">smart_toy</span>
              </div>

              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-[#2f6a3f] text-[28px] fill">
                  auto_awesome
                </span>
                <h3 className="font-bold text-xl text-[#151c22]">3줄 요약</h3>
              </div>

              <ul className="space-y-4">
                {document.summary.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2f6a3f] mt-2 shrink-0" />
                    <p className="text-base md:text-lg text-[#414940] leading-relaxed">
                      {bullet}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-4 border-t border-[#c0c9be] flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#765933] text-[20px]">
                    thumb_up
                  </span>
                  <span className="text-[13px] font-semibold text-[#414940]">
                    요약이 마음에 드시나요?
                  </span>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                  <button
                    onClick={handleCopySummary}
                    type="button"
                    className="flex-1 md:flex-none bg-[#e2e9f1] px-4 py-2.5 rounded-xl text-[13px] font-semibold text-[#414940] hover-bounce press-effect cursor-pointer text-center"
                  >
                    {copied ? '✓ 복사됨!' : '복사하기'}
                  </button>
                  <a
                    href={document.originalUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 md:flex-none bg-[#2f6a3f] text-white px-4 py-2.5 rounded-xl text-[13px] font-semibold hover-bounce press-effect flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">open_in_new</span>{' '}
                    원본 보기
                  </a>
                </div>
              </div>
            </div>

            {/* Additional Analysis / Insights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl card-shadow hover-bounce transition-transform">
                <div className="flex items-center gap-2 mb-3 text-[#765933]">
                  <span className="material-symbols-outlined">key</span>
                  <h4 className="font-bold text-lg">주요 키워드</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {document.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="bg-[#fdd6a7]/30 text-[#765933] px-3 py-1 rounded-lg text-[13px] font-semibold"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div
                onClick={() => onOpenChatWithQuestion(document.recommendedQuestion.replace(/^"|"$/g, ''))}
                className="bg-white p-6 rounded-2xl card-shadow hover-bounce transition-transform cursor-pointer border-2 border-transparent hover:border-[#b2f2bb]"
              >
                <div className="flex items-center gap-2 mb-3 text-[#665f36]">
                  <span className="material-symbols-outlined">lightbulb</span>
                  <h4 className="font-bold text-lg">추천 질문 (클릭시 질문)</h4>
                </div>
                <p className="text-base text-[#414940] italic font-medium">
                  {document.recommendedQuestion}
                </p>
              </div>
            </div>
          </section>

          {/* Sidebar: Meta Information & Bot Context */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            {/* Visual Preview Card */}
            <div className="bg-white rounded-2xl card-shadow overflow-hidden group border border-[#dce3ec]">
              <div className="h-44 relative bg-gray-100 overflow-hidden">
                <img
                  src={
                    document.previewImageUrl ||
                    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
                  }
                  alt={document.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <span className="text-white text-[13px] font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[18px]">zoom_in</span> 미리보기
                  </span>
                </div>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#414940]">파일 형식</span>
                  <span className="text-[13px] font-bold text-[#151c22]">
                    {document.fileSize || 'PDF'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#414940]">위치</span>
                  <span className="text-[13px] font-bold text-[#151c22]">
                    {document.location || 'Google Drive'}
                  </span>
                </div>
              </div>
            </div>

            {/* Assistant Persona Card */}
            <div className="bg-[#b2f2bb]/30 p-6 rounded-2xl border-2 border-[#b2f2bb] flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm relative">
                <span className="material-symbols-outlined text-[#2f6a3f] text-[40px] fill">
                  face
                </span>
                <div className="absolute -top-1 -right-1 bg-[#2f6a3f] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  AI
                </div>
              </div>
              <h4 className="font-bold text-lg text-[#367044] mb-1">정리봇의 한마디</h4>
              <p className="text-sm text-[#367044] opacity-90 mb-4 leading-relaxed">
                {document.botComment}
              </p>
              <button
                onClick={() => onOpenChatWithQuestion()}
                type="button"
                className="w-full bg-white text-[#2f6a3f] border-2 border-[#2f6a3f] py-2.5 rounded-xl font-semibold text-sm hover:bg-[#2f6a3f] hover:text-white transition-all press-effect cursor-pointer"
              >
                봇에게 질문하기
              </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-[#eef4fd] p-4 rounded-2xl flex flex-col gap-2">
              <button
                onClick={onOpenFolderModal}
                type="button"
                className="flex items-center justify-between p-3 bg-white rounded-xl hover:bg-[#b2f2bb]/20 transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#414940] group-hover:text-[#2f6a3f]">
                    drive_file_move
                  </span>
                  <span className="text-sm font-semibold text-[#151c22]">폴더 이동</span>
                </div>
                <span className="material-symbols-outlined text-[#414940] text-[18px]">
                  chevron_right
                </span>
              </button>

              <button
                onClick={() => {
                  if (confirm('문서를 정말 삭제하시겠습니까?')) {
                    onDeleteDocument(document.id);
                  }
                }}
                type="button"
                className="flex items-center justify-between p-3 bg-white rounded-xl hover:bg-red-50 transition-colors text-red-600 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined">delete</span>
                  <span className="text-sm font-semibold">문서 삭제</span>
                </div>
              </button>
            </div>
          </aside>
        </div>
      </main>

      {/* Floating Action Button for AI Chat */}
      <button
        onClick={() => onOpenChatWithQuestion()}
        type="button"
        className="fixed right-6 bottom-6 z-40 bg-[#2f6a3f] text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer"
        title="정리봇과 대화하기"
      >
        <span className="material-symbols-outlined text-[32px] fill">chat</span>
      </button>
    </div>
  );
};

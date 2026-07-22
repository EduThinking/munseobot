import React, { useState } from 'react';

interface NewDocModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string, urlOrContent: string, category: string) => Promise<void>;
}

export const NewDocModal: React.FC<NewDocModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [urlOrContent, setUrlOrContent] = useState('');
  const [category, setCategory] = useState('업무');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !urlOrContent.trim()) {
      alert('문서 제목이나 URL/내용을 입력해 주세요.');
      return;
    }
    setLoading(true);
    await onSubmit(title || urlOrContent, urlOrContent, category);
    setLoading(false);
    setTitle('');
    setUrlOrContent('');
    onClose();
  };

  const applyPreset = (presetTitle: string, presetCategory: string, presetContent: string) => {
    setTitle(presetTitle);
    setCategory(presetCategory);
    setUrlOrContent(presetContent);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-5 border-4 border-[#151c22] shadow-[8px_8px_0px_#151c22] relative animate-in fade-in zoom-in-95">
        <button
          onClick={onClose}
          type="button"
          className="absolute right-5 top-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center cursor-pointer text-gray-700"
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#FF7EB9] rounded-2xl flex items-center justify-center hand-drawn-border-sm rotate-3">
            <span className="material-symbols-outlined text-[#151c22] text-2xl">auto_awesome</span>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#151c22]">새 문서 집어넣기 🧠</h2>
            <p className="text-xs text-gray-500">AI 정리봇이 빠르게 3줄 요약과 키워드를 만들어드려요!</p>
          </div>
        </div>

        {/* Presets for quick test */}
        <div className="space-y-1.5">
          <p className="text-xs font-bold text-gray-400">⚡ 예시 빠른 테스트 선택</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyPreset('2024년 4분기 실적보고서.pdf', '업무', '2024년 4분기 매출은 전년 대비 18% 증가한 340억 원을 기록하였으며, 영농 자동화 소프트웨어 매출 확대가 실적을 견인했습니다.')}
              className="px-2.5 py-1 bg-[#b2f2bb]/40 hover:bg-[#b2f2bb] text-[#367044] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              📄 4분기 실적보고서
            </button>
            <button
              type="button"
              onClick={() => applyPreset('AI 에이전트 개발 모범사례 강좌', '학습', 'https://youtube.com/watch?v=sample-agent-tutorial')}
              className="px-2.5 py-1 bg-[#fdd6a7]/40 hover:bg-[#fdd6a7] text-[#785c35] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              🎬 AI 에이전트 유튜브
            </button>
            <button
              type="button"
              onClick={() => applyPreset('글로벌 IT 테크 트렌드 분석', '아이디어', 'https://techblog.com/2026-tech-insights')}
              className="px-2.5 py-1 bg-[#efe3b0]/40 hover:bg-[#efe3b0] text-[#6d653c] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              🌐 IT 트렌드 블로그
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">문서 제목</label>
            <input
              type="text"
              placeholder="예: 2024년 하반기 마케팅 전략.pdf"
              className="w-full bg-[#f6f9ff] border-2 border-[#151c22] rounded-xl px-4 py-2.5 text-sm font-medium outline-none focus:bg-white"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">URL 링크 또는 텍스트 내용</label>
            <textarea
              rows={3}
              placeholder="링크 주소를 붙여넣거나 정리할 본문 텍스트를 입력하세요"
              className="w-full bg-[#f6f9ff] border-2 border-[#151c22] rounded-xl px-4 py-2.5 text-sm font-medium outline-none focus:bg-white resize-none"
              value={urlOrContent}
              onChange={(e) => setUrlOrContent(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">보관할 폴더 선택</label>
            <select
              className="w-full bg-[#f6f9ff] border-2 border-[#151c22] rounded-xl px-4 py-2.5 text-sm font-bold outline-none cursor-pointer"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="업무">📁 업무</option>
              <option value="아이디어">💡 아이디어</option>
              <option value="학습">📚 학습</option>
              <option value="개인">👤 개인</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#b2f2bb] text-[#367044] font-bold py-3 rounded-2xl border-2 border-[#151c22] shadow-[4px_4px_0px_#151c22] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#151c22] transition-all cursor-pointer disabled:opacity-70 flex items-center justify-center gap-2 text-base"
          >
            <span className="material-symbols-outlined">
              {loading ? 'progress_activity' : 'smart_toy'}
            </span>
            <span>{loading ? 'AI 문서 요약 생성 중...' : '학습 & 3줄 요약 시작!'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

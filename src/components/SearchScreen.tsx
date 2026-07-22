import React, { useState } from 'react';
import { DocumentItem } from '../types';

interface SearchScreenProps {
  documents: DocumentItem[];
  onSelectDocument: (doc: DocumentItem) => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({ documents, onSelectDocument }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = Array.from(new Set(documents.flatMap((d) => [...d.tags, ...d.keywords])));

  const results = documents.filter((doc) => {
    const matchesQuery =
      !searchTerm.trim() ||
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.summary.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
      doc.keywords.some((k) => k.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesTag = !selectedTag || doc.tags.includes(selectedTag) || doc.keywords.includes(selectedTag);

    return matchesQuery && matchesTag;
  });

  return (
    <div className="bg-[#FAF9F6] text-[#151c22] min-h-screen pb-32">
      <header className="bg-white sticky top-0 z-40 border-b border-[#e2e9f1] px-4 py-4">
        <div className="max-w-[1200px] mx-auto flex items-center gap-3">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-3 text-gray-400">
              search
            </span>
            <input
              type="text"
              className="w-full bg-[#f6f9ff] border-2 border-[#151c22] rounded-xl py-2.5 pl-10 pr-4 text-base font-medium outline-none focus:bg-white transition-all"
              placeholder="문서 제목, 키워드, 요약 내용 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 py-6 space-y-6">
        {/* Popular Tags */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            인기 키워드 태그
          </h3>
          <div className="flex flex-wrap gap-2">
            {selectedTag && (
              <button
                onClick={() => setSelectedTag(null)}
                className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
              >
                전체 해제 ✕
              </button>
            )}
            {allTags.slice(0, 8).map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-[#2f6a3f] text-white shadow'
                    : 'bg-white text-[#414940] border border-[#dce3ec] hover:border-[#2f6a3f]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[#151c22]">
            검색 결과 ({results.length}건)
          </h3>

          {results.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl border-2 border-dashed border-[#dce3ec] text-center space-y-2">
              <span className="material-symbols-outlined text-4xl text-gray-300">search_off</span>
              <p className="text-gray-500 text-sm font-medium">검색 결과가 없습니다.</p>
            </div>
          ) : (
            results.map((doc) => (
              <div
                key={doc.id}
                onClick={() => onSelectDocument(doc)}
                className="bg-white p-4 rounded-xl border border-[#dce3ec] hover:border-[#151c22] hover:shadow-md transition-all cursor-pointer flex items-center gap-4"
              >
                <div className="w-10 h-10 bg-[#b2f2bb]/30 rounded-lg flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[#2f6a3f]">description</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-base text-[#151c22] truncate">{doc.title}</h4>
                  <p className="text-xs text-gray-500 truncate">{doc.summary[0]}</p>
                </div>
                <span className="material-symbols-outlined text-gray-400">chevron_right</span>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

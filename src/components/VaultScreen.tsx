import React, { useState } from 'react';
import { DocumentItem, ScreenType } from '../types';

interface VaultScreenProps {
  documents: DocumentItem[];
  onSelectDocument: (doc: DocumentItem) => void;
  onNavigate: (screen: ScreenType) => void;
  onToggleStar: (docId: string, e: React.MouseEvent) => void;
}

export const VaultScreen: React.FC<VaultScreenProps> = ({
  documents,
  onSelectDocument,
  onNavigate,
  onToggleStar,
}) => {
  const [selectedFolder, setSelectedFolder] = useState<string>('전체');

  const folders = ['전체', '즐겨찾기', '업무', '아이디어', '학습', '개인'];

  const filteredDocs = documents.filter((doc) => {
    if (selectedFolder === '전체') return true;
    if (selectedFolder === '즐겨찾기') return doc.isStarred;
    return doc.folder === selectedFolder;
  });

  return (
    <div className="bg-[#FAF9F6] text-[#151c22] min-h-screen pb-32">
      {/* Header */}
      <header className="bg-white sticky top-0 z-40 border-b border-[#e2e9f1] px-4 py-4">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-[#FFF275] rounded-full flex items-center justify-center hand-drawn-border-sm">
              <span className="material-symbols-outlined text-[#151c22]">folder_shared</span>
            </div>
            <h1 className="font-bold text-xl text-[#151c22]">내 창고 (문서 보관함)</h1>
          </div>
          <span className="text-sm font-semibold text-[#414940]">
            총 {filteredDocs.length}개
          </span>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 py-6 space-y-6">
        {/* Folder Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {folders.map((folder) => (
            <button
              key={folder}
              onClick={() => setSelectedFolder(folder)}
              type="button"
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedFolder === folder
                  ? 'bg-[#151c22] text-[#FFF275] shadow-md scale-105'
                  : 'bg-white text-[#414940] border border-[#dce3ec] hover:bg-[#eef4fd]'
              }`}
            >
              {folder === '즐겨찾기' ? '⭐ 즐겨찾기' : folder}
            </button>
          ))}
        </div>

        {/* Document List */}
        {filteredDocs.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border-2 border-dashed border-[#dce3ec] text-center space-y-3">
            <span className="material-symbols-outlined text-5xl text-gray-300">folder_open</span>
            <p className="text-gray-500 font-medium">선택한 폴더에 문서가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDocs.map((doc) => (
              <div
                key={doc.id}
                onClick={() => onSelectDocument(doc)}
                className="bg-white p-5 rounded-2xl border-2 border-[#151c22] shadow-[4px_4px_0px_#151c22] hover:-translate-y-1 transition-transform cursor-pointer flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className="bg-[#b2f2bb] text-[#367044] text-xs font-bold px-2.5 py-1 rounded-md">
                      #{doc.folder || '일반'}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => onToggleStar(doc.id, e)}
                      className="text-gray-400 hover:text-amber-500 cursor-pointer"
                    >
                      <span className={`material-symbols-outlined text-xl ${doc.isStarred ? 'fill text-amber-500' : ''}`}>
                        star
                      </span>
                    </button>
                  </div>
                  <h3 className="font-bold text-lg text-[#151c22] line-clamp-2">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {doc.summary[0]}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100">
                  <span>{doc.createdAt}</span>
                  <span className="font-semibold text-[#2f6a3f]">3줄 요약 보기 &gt;</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

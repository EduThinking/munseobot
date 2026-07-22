import React, { useState } from 'react';

interface FolderMoveModalProps {
  isOpen: boolean;
  currentFolder?: string;
  onClose: () => void;
  onMoveFolder: (targetFolder: string) => void;
}

export const FolderMoveModal: React.FC<FolderMoveModalProps> = ({
  isOpen,
  currentFolder = '업무',
  onClose,
  onMoveFolder,
}) => {
  const [selected, setSelected] = useState(currentFolder);

  if (!isOpen) return null;

  const folders = [
    { name: '업무', icon: 'work', color: 'bg-[#b2f2bb]' },
    { name: '아이디어', icon: 'lightbulb', color: 'bg-[#fdd6a7]' },
    { name: '학습', icon: 'school', color: 'bg-[#efe3b0]' },
    { name: '개인', icon: 'person', color: 'bg-[#dce3ec]' },
    { name: '보관함', icon: 'archive', color: 'bg-gray-200' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 border-4 border-[#151c22] shadow-[8px_8px_0px_#151c22] relative animate-in fade-in zoom-in-95">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg text-[#151c22] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#2f6a3f]">drive_file_move</span>
            <span>폴더 이동하기</span>
          </h3>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>

        <p className="text-xs text-gray-500">문서를 보관할 대상 폴더를 선택해주세요.</p>

        <div className="space-y-2">
          {folders.map((f) => (
            <button
              key={f.name}
              onClick={() => setSelected(f.name)}
              className={`w-full p-3 rounded-xl border-2 transition-all flex items-center justify-between cursor-pointer ${
                selected === f.name
                  ? 'border-[#151c22] bg-[#f6f9ff] shadow-[2px_2px_0px_#151c22]'
                  : 'border-[#dce3ec] hover:border-gray-400'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 ${f.color} rounded-lg flex items-center justify-center`}>
                  <span className="material-symbols-outlined text-sm text-[#151c22]">{f.icon}</span>
                </div>
                <span className="font-bold text-sm text-[#151c22]">{f.name}</span>
              </div>
              {selected === f.name && (
                <span className="material-symbols-outlined text-[#2f6a3f] text-base font-bold">
                  check_circle
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="pt-2 flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 bg-gray-100 text-gray-700 font-bold text-sm rounded-xl hover:bg-gray-200 transition-colors cursor-pointer"
          >
            취소
          </button>
          <button
            onClick={() => {
              onMoveFolder(selected);
              onClose();
            }}
            className="flex-1 py-2.5 bg-[#b2f2bb] text-[#367044] font-bold text-sm rounded-xl border-2 border-[#151c22] shadow-[2px_2px_0px_#151c22] hover:bg-[#96d5a0] transition-colors cursor-pointer"
          >
            이동하기
          </button>
        </div>
      </div>
    </div>
  );
};

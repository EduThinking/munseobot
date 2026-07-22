import React, { useState, useEffect } from 'react';
import { DocumentItem, ScreenType, User } from './types';
import { INITIAL_DOCUMENTS } from './data/initialDocs';
import { LoginScreen } from './components/LoginScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { DetailScreen } from './components/DetailScreen';
import { VaultScreen } from './components/VaultScreen';
import { SearchScreen } from './components/SearchScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { NewDocModal } from './components/NewDocModal';
import { FolderMoveModal } from './components/FolderMoveModal';
import { ChatModal } from './components/ChatModal';

const STORAGE_KEY_DOCS = 'document_sorting_bot_docs_v1';
const STORAGE_KEY_USER = 'document_sorting_bot_user_v1';

export default function App() {
  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_USER);
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return { isLoggedIn: true, name: '김정리', email: 'joeun0926@gmail.com', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' };
  });

  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_DOCS);
    if (saved) {
      try { return JSON.parse(saved); } catch {}
    }
    return INITIAL_DOCUMENTS;
  });

  const [activeScreen, setActiveScreen] = useState<ScreenType>('dashboard');
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(documents[0] || null);

  // Modals
  const [isNewDocModalOpen, setIsNewDocModalOpen] = useState(false);
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [chatInitialQuestion, setChatInitialQuestion] = useState('');

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_DOCS, JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
  }, [user]);

  const handleLoginSuccess = (newUser: User) => {
    setUser(newUser);
    setActiveScreen('dashboard');
  };

  const handleGuestAccess = () => {
    setUser({ isLoggedIn: false, name: '게스트', email: '', isGuest: true });
    setActiveScreen('dashboard');
  };

  const handleLogout = () => {
    setUser({ isLoggedIn: false, name: '', email: '' });
    setActiveScreen('login');
  };

  const handleSelectDocument = (doc: DocumentItem) => {
    setSelectedDoc(doc);
    setActiveScreen('detail');
  };

  const handleToggleStar = (docId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDocuments((prev) =>
      prev.map((d) => (d.id === docId ? { ...d, isStarred: !d.isStarred } : d))
    );
    if (selectedDoc && selectedDoc.id === docId) {
      setSelectedDoc((prev) => (prev ? { ...prev, isStarred: !prev.isStarred } : null));
    }
  };

  const handleMoveFolder = (targetFolder: string) => {
    if (!selectedDoc) return;
    const updatedDocs = documents.map((d) =>
      d.id === selectedDoc.id ? { ...d, folder: targetFolder, tags: [`#${targetFolder}`, ...d.tags.filter(t => !t.startsWith('#'))] } : d
    );
    setDocuments(updatedDocs);
    setSelectedDoc((prev) => (prev ? { ...prev, folder: targetFolder } : null));
  };

  const handleDeleteDocument = (docId: string) => {
    const filtered = documents.filter((d) => d.id !== docId);
    setDocuments(filtered);
    if (selectedDoc?.id === docId) {
      setSelectedDoc(filtered[0] || null);
      setActiveScreen('dashboard');
    }
  };

  const handleCreateDocument = async (title: string, urlOrContent: string, category: string) => {
    let summary: string[] = [
      `${title}에 대한 AI 요약 분석 결과입니다.`,
      `주요 내용이 3줄로 핵심 정리되었습니다.`,
      `관련 항목을 바로 확인하고 답변 기능을 활용해 보세요.`
    ];
    let keywords = [`#${category}`, '#문서요약', '#스마트분석', '#정리봇'];
    let recommendedQuestion = `"${title}의 핵심 내용에 대해 더 질문하기"`;
    let botComment = `"정리봇이 이 문서를 ${category} 폴더에 정돈해 두었어요!"`;

    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, urlOrContent, category }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.summary) summary = data.summary;
        if (data.keywords) keywords = data.keywords;
        if (data.recommendedQuestion) recommendedQuestion = data.recommendedQuestion;
        if (data.botComment) botComment = data.botComment;
      }
    } catch (err) {
      console.warn('API Summarize fetch failed, using built-in structure:', err);
    }

    const isYoutube = urlOrContent.includes('youtube') || urlOrContent.includes('youtu.be');
    const isBlog = urlOrContent.includes('blog') || urlOrContent.includes('velog');

    const newDoc: DocumentItem = {
      id: `doc-${Date.now()}`,
      title: title.trim() || '새로운 요약 문서.pdf',
      type: isYoutube ? 'youtube' : isBlog ? 'blog' : 'pdf',
      fileSize: isYoutube ? '동영상' : '1.5 MB',
      location: isYoutube ? 'YouTube' : 'Google Drive',
      createdAt: new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
      updatedAtRelative: '방금 전',
      tags: [`#${category}`, ...keywords.slice(0, 2)],
      status: '요약완료',
      statusBadgeText: '3줄 요약 완료',
      statusBadgeColor: 'mint',
      isStarred: false,
      folder: category || '일반',
      previewImageUrl: isYoutube
        ? 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
        : 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      originalUrl: urlOrContent.startsWith('http') ? urlOrContent : 'https://google.com',
      summary,
      keywords,
      recommendedQuestion,
      botComment,
    };

    setDocuments((prev) => [newDoc, ...prev]);
    setSelectedDoc(newDoc);
    setActiveScreen('detail');
  };

  const handleOpenChatWithQuestion = (q?: string) => {
    setChatInitialQuestion(q || '');
    setIsChatModalOpen(true);
  };

  const handleResetData = () => {
    if (confirm('샘플 문서 데이터로 초기화하시겠습니까?')) {
      setDocuments(INITIAL_DOCUMENTS);
      setSelectedDoc(INITIAL_DOCUMENTS[0]);
      localStorage.removeItem(STORAGE_KEY_DOCS);
      alert('데이터가 초기화되었습니다.');
    }
  };

  return (
    <div className="min-h-screen font-['Plus_Jakarta_Sans',sans-serif]">
      {/* View routing */}
      {activeScreen === 'login' && (
        <LoginScreen
          onLoginSuccess={handleLoginSuccess}
          onGuestAccess={handleGuestAccess}
        />
      )}

      {activeScreen === 'dashboard' && (
        <DashboardScreen
          documents={documents}
          onSelectDocument={handleSelectDocument}
          onOpenNewModal={() => setIsNewDocModalOpen(true)}
          onAnalyzeLink={(link) => handleCreateDocument(link, link, '업무')}
          activeScreen={activeScreen}
          onNavigate={(screen) => setActiveScreen(screen)}
          onToggleStar={handleToggleStar}
        />
      )}

      {activeScreen === 'detail' && selectedDoc && (
        <DetailScreen
          document={selectedDoc}
          onBack={() => setActiveScreen('dashboard')}
          onOpenFolderModal={() => setIsFolderModalOpen(true)}
          onDeleteDocument={handleDeleteDocument}
          onOpenChatWithQuestion={handleOpenChatWithQuestion}
        />
      )}

      {activeScreen === 'vault' && (
        <VaultScreen
          documents={documents}
          onSelectDocument={handleSelectDocument}
          onNavigate={(screen) => setActiveScreen(screen)}
          onToggleStar={handleToggleStar}
        />
      )}

      {activeScreen === 'search' && (
        <SearchScreen
          documents={documents}
          onSelectDocument={handleSelectDocument}
        />
      )}

      {activeScreen === 'settings' && (
        <SettingsScreen
          user={user}
          onLogout={handleLogout}
          onResetData={handleResetData}
        />
      )}

      {/* Global Bottom Navigation bar when on Vault, Search, or Settings views */}
      {(activeScreen === 'vault' || activeScreen === 'search' || activeScreen === 'settings') && (
        <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-50 flex justify-around items-center px-4 py-3 bg-[#151c22] rounded-[2rem] shadow-2xl text-white">
          <button
            onClick={() => setActiveScreen('dashboard')}
            className={`flex flex-col items-center justify-center cursor-pointer ${
              activeScreen === 'dashboard' ? 'text-[#7AFCB9] scale-110' : 'text-white/60 hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined">house</span>
            <span className="text-[10px] font-bold">홈</span>
          </button>

          <button
            onClick={() => setActiveScreen('search')}
            className={`flex flex-col items-center justify-center cursor-pointer ${
              activeScreen === 'search' ? 'text-[#FF7EB9] scale-110' : 'text-white/60 hover:text-[#FF7EB9]'
            }`}
          >
            <span className="material-symbols-outlined">search</span>
            <span className="text-[10px] font-bold">검색</span>
          </button>

          <button
            onClick={() => setActiveScreen('vault')}
            className={`flex flex-col items-center justify-center cursor-pointer ${
              activeScreen === 'vault' ? 'text-[#FFF275] scale-110' : 'text-white/60 hover:text-[#FFF275]'
            }`}
          >
            <span className="material-symbols-outlined">folder_shared</span>
            <span className="text-[10px] font-bold">내 창고</span>
          </button>

          <button
            onClick={() => setActiveScreen('settings')}
            className={`flex flex-col items-center justify-center cursor-pointer ${
              activeScreen === 'settings' ? 'text-[#7AFCB9] scale-110' : 'text-white/60 hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="text-[10px] font-bold">설정</span>
          </button>
        </nav>
      )}

      {/* Modals */}
      <NewDocModal
        isOpen={isNewDocModalOpen}
        onClose={() => setIsNewDocModalOpen(false)}
        onSubmit={handleCreateDocument}
      />

      <FolderMoveModal
        isOpen={isFolderModalOpen}
        currentFolder={selectedDoc?.folder}
        onClose={() => setIsFolderModalOpen(false)}
        onMoveFolder={handleMoveFolder}
      />

      {selectedDoc && (
        <ChatModal
          isOpen={isChatModalOpen}
          document={selectedDoc}
          initialQuestion={chatInitialQuestion}
          onClose={() => setIsChatModalOpen(false)}
        />
      )}
    </div>
  );
}

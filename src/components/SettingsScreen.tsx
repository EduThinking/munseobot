import React from 'react';
import { User } from '../types';

interface SettingsScreenProps {
  user: User;
  onLogout: () => void;
  onResetData: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ user, onLogout, onResetData }) => {
  return (
    <div className="bg-[#FAF9F6] text-[#151c22] min-h-screen pb-32">
      <header className="bg-white sticky top-0 z-40 border-b border-[#e2e9f1] px-4 py-4">
        <div className="max-w-[1200px] mx-auto flex items-center gap-2">
          <div className="w-9 h-9 bg-[#b2f2bb] rounded-full flex items-center justify-center hand-drawn-border-sm">
            <span className="material-symbols-outlined text-[#151c22]">settings</span>
          </div>
          <h1 className="font-bold text-xl text-[#151c22]">설정 및 정보</h1>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 py-6 space-y-6">
        {/* User Profile Card */}
        <div className="bg-white p-6 rounded-2xl border-2 border-[#151c22] shadow-[4px_4px_0px_#151c22] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#b2f2bb] rounded-full overflow-hidden flex items-center justify-center border-2 border-[#151c22]">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span className="material-symbols-outlined text-2xl text-[#2f6a3f]">person</span>
              )}
            </div>
            <div>
              <h2 className="font-bold text-lg text-[#151c22]">
                {user.name} {user.isGuest && '(게스트 모드)'}
              </h2>
              <p className="text-sm text-gray-500">{user.email || '게스트 사용자'}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            type="button"
            className="px-4 py-2 bg-red-50 text-red-600 rounded-xl font-bold text-sm hover:bg-red-100 transition-colors cursor-pointer"
          >
            {user.isGuest ? '로그인하기' : '로그아웃'}
          </button>
        </div>

        {/* Bot Character Settings */}
        <div className="bg-white p-6 rounded-2xl border border-[#dce3ec] space-y-4">
          <h3 className="font-bold text-base text-[#151c22] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#2f6a3f]">smart_toy</span>
            <span>정리봇 환경 설정</span>
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <div>
                <p className="font-semibold text-sm">3줄 요약 자동 생성</p>
                <p className="text-xs text-gray-400">링크 입력 시 AI가 3줄 요약을 자동 추출합니다.</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-[#2f6a3f]" />
            </div>

            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <div>
                <p className="font-semibold text-sm">정리봇 한마디 팁 활성화</p>
                <p className="text-xs text-gray-400">요약 화면에서 AI 정리봇의 핵심 조언을 표시합니다.</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-[#2f6a3f]" />
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white p-6 rounded-2xl border border-[#dce3ec] space-y-4">
          <h3 className="font-bold text-base text-[#151c22] flex items-center gap-2">
            <span className="material-symbols-outlined text-gray-700">database</span>
            <span>데이터 관리</span>
          </h3>
          <button
            onClick={onResetData}
            type="button"
            className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm transition-colors cursor-pointer flex justify-between items-center"
          >
            <span>샘플 문서 데이터 초기화</span>
            <span className="material-symbols-outlined text-base">restart_alt</span>
          </button>
        </div>

        {/* App Info */}
        <div className="text-center text-xs text-gray-400 space-y-1">
          <p className="font-bold text-gray-500">문서 정리봇 (Document Sorting Bot) v1.0.0</p>
          <p>© 2026 Document Sorting Bot. AI Studio Powered.</p>
        </div>
      </main>
    </div>
  );
};

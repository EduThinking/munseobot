import React, { useState } from 'react';
import { User } from '../types';

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
  onGuestAccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onGuestAccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focused, setFocused] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      alert('이메일 주소를 입력해주세요.');
      return;
    }
    onLoginSuccess({
      isLoggedIn: true,
      name: email.split('@')[0] || '사용자',
      email: email,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    });
  };

  const handleGoogleLogin = () => {
    onLoginSuccess({
      isLoggedIn: true,
      name: '김정리',
      email: 'joeun0926@gmail.com',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    });
  };

  return (
    <div className="bg-[#f6f9ff] text-[#151c22] min-h-screen flex flex-col items-center justify-center p-4 md:p-6 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-[#b2f2bb]/20 rounded-full blur-[100px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-[#fdd6a7]/20 rounded-full blur-[100px]" />
      </div>

      {/* Login Container */}
      <main className="w-full max-w-[440px] z-10 my-auto">
        {/* Identity & Header */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className={`floating-bot mb-3 p-6 bg-white rounded-[32px] soft-shadow border-2 border-[#b2f2bb] transition-transform duration-300 ${focused ? 'scale-110 rotate-3' : ''}`}>
            <span className="material-symbols-outlined text-[48px] text-[#2f6a3f]">smart_toy</span>
          </div>
          <h1 className="font-bold text-[24px] leading-[32px] md:text-[32px] md:leading-[40px] text-[#151c22] mb-1 tracking-tight">
            반가워요!<br className="md:hidden" /> 로그인이 필요해요
          </h1>
          <p className="text-[16px] text-[#414940] max-w-[280px]">
            문서 정리봇과 함께 더 똑똑한 문서 관리를 시작해보세요.
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white p-6 md:p-8 rounded-[24px] card-shadow border-t-4 border-[#2f6a3f]">
          {/* Social Login */}
          <button
            onClick={handleGoogleLogin}
            type="button"
            className="w-full flex items-center justify-center gap-3 bg-white border-2 border-[#dce3ec] py-3 px-4 rounded-xl hover-bounce active-press transition-all duration-200 group cursor-pointer"
          >
            <img
              alt="Google Logo"
              className="w-6 h-6 object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxMWmasNIYfn5JfuOtk85jp0rinAmbNJaDMRERI4Yo3gwJ0XQg55CTH2mmcUO4PYy_7lhN343WaEtY_uwrQRGsxDvUDpqImf2eEj_H9Vd7CBaDPwFIU8IkT1A4fIOH8881EbqJ1XkhM_p9sZsIHt0MP2k2uo5dYrVb0HRgTux3L6jtoYzcI7PUqyY6Zar_RxDMfoKOQoH-uPBwqSWIEoRmZa0RCIk9wJbefCoJAJSVvYlqIzPRZ1G5"
            />
            <span className="font-semibold text-[18px] text-[#414940] group-hover:text-[#151c22]">
              구글로 로그인하기
            </span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="h-[1px] flex-1 bg-[#dce3ec]" />
            <span className="text-[13px] font-semibold text-[#c0c9be]">또는</span>
            <div className="h-[1px] flex-1 bg-[#dce3ec]" />
          </div>

          {/* Email Login (Secondary) */}
          <form className="space-y-3" onSubmit={handleEmailSubmit}>
            <div>
              <input
                className="w-full bg-[#E9ECEF] border-none focus:ring-2 focus:ring-[#2f6a3f] focus:bg-white rounded-xl py-3 px-4 text-[16px] outline-none transition-all"
                placeholder="이메일 주소"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
              />
            </div>
            <div>
              <input
                className="w-full bg-[#E9ECEF] border-none focus:ring-2 focus:ring-[#2f6a3f] focus:bg-white rounded-xl py-3 px-4 text-[16px] outline-none transition-all"
                placeholder="비밀번호"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
              />
            </div>
            <button
              className="w-full bg-[#b2f2bb] text-[#367044] font-semibold text-[18px] py-3 rounded-xl hover-bounce active-press mt-2 transition-all cursor-pointer"
              type="submit"
            >
              로그인
            </button>
          </form>

          {/* Helper Links */}
          <div className="flex justify-between items-center mt-6 pt-2 border-t border-[#f0f4f9]">
            <button
              type="button"
              onClick={() => alert('회원가입은 이메일 로그인 제출 시 자동 처리되거나 구글 로그인을 이용하실 수 있습니다.')}
              className="text-[13px] font-semibold text-[#414940] hover:text-[#2f6a3f] transition-colors underline underline-offset-4 decoration-[#c0c9be] cursor-pointer"
            >
              회원가입
            </button>
            <button
              type="button"
              onClick={() => alert('등록된 이메일로 비밀번호 재설정 링크를 전송해 드립니다.')}
              className="text-[13px] font-semibold text-[#414940] hover:text-[#2f6a3f] transition-colors cursor-pointer"
            >
              비밀번호 찾기
            </button>
          </div>
        </div>

        {/* Guest Access */}
        <div className="mt-8 text-center">
          <button
            onClick={onGuestAccess}
            className="inline-flex items-center gap-1 font-semibold text-[20px] text-[#2f6a3f] hover:opacity-80 transition-opacity group cursor-pointer"
          >
            <span>둘러보기</span>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
              chevron_right
            </span>
          </button>
          <p className="text-[13px] font-semibold text-[#717970] mt-1">
            로그인 없이 기능을 미리 체험해 볼 수 있습니다.
          </p>
        </div>
      </main>
    </div>
  );
};

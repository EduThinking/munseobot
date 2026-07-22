import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, DocumentItem } from '../types';

interface ChatModalProps {
  isOpen: boolean;
  document: DocumentItem;
  initialQuestion?: string;
  onClose: () => void;
}

export const ChatModal: React.FC<ChatModalProps> = ({
  isOpen,
  document,
  initialQuestion = '',
  onClose,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setMessages([
        {
          id: 'msg-init',
          sender: 'bot',
          text: `안녕하세요! 문서 정리봇이에요. 🤖\n[${document.title}] 문서에 대해 무엇이든 편하게 물어보세요!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);

      if (initialQuestion) {
        handleSendMessage(initialQuestion);
      }
    }
  }, [isOpen, document.id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const question = textToSend || input;
    if (!question.trim() || isSending) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: question.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsSending(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentTitle: document.title,
          documentSummary: document.summary,
          userQuestion: question.trim(),
        }),
      });

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.reply || '답변을 불러오지 못했어요. 잠시 후 다시 질문해주세요!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'bot',
          text: '네트워크 연결 오류가 발생했습니다. 다시 시도해주세요!',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-[#FAF9F6] w-full max-w-lg h-[85vh] sm:h-[650px] rounded-t-3xl sm:rounded-3xl border-t-4 sm:border-4 border-[#151c22] shadow-[8px_8px_0px_#151c22] flex flex-col relative overflow-hidden animate-in slide-in-from-bottom-full sm:zoom-in-95">
        {/* Header */}
        <div className="bg-white p-4 border-b-2 border-[#151c22] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#b2f2bb] rounded-full flex items-center justify-center border-2 border-[#151c22] shadow-[2px_2px_0px_#151c22]">
              <span className="material-symbols-outlined text-[#2f6a3f] fill">smart_toy</span>
            </div>
            <div>
              <h3 className="font-bold text-base text-[#151c22]">정리봇 AI Q&amp;A</h3>
              <p className="text-xs text-gray-500 truncate max-w-[220px]">{document.title}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'bot' && (
                <div className="w-8 h-8 bg-[#b2f2bb] rounded-full flex items-center justify-center shrink-0 border border-[#151c22]">
                  <span className="material-symbols-outlined text-xs text-[#2f6a3f] fill">face</span>
                </div>
              )}
              <div className={`max-w-[80%] space-y-1 ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`p-3.5 rounded-2xl text-sm leading-relaxed font-medium ${
                    m.sender === 'user'
                      ? 'bg-[#151c22] text-white rounded-tr-none'
                      : 'bg-white text-[#151c22] border-2 border-[#151c22] shadow-[2px_2px_0px_#151c22] rounded-tl-none'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.text}</p>
                </div>
                <span className="text-[10px] text-gray-400 block px-1">{m.timestamp}</span>
              </div>
            </div>
          ))}

          {isSending && (
            <div className="flex gap-2.5 items-center text-xs text-gray-500 italic bg-white p-3 rounded-2xl border border-gray-200 w-fit">
              <span className="material-symbols-outlined text-base animate-spin text-[#2f6a3f]">
                progress_activity
              </span>
              <span>정리봇이 문서 데이터를 생각하고 있어요...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Quick Prompts */}
        <div className="px-4 py-2 bg-white/60 border-t border-gray-200 flex gap-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => handleSendMessage('가장 중요한 숫자 수치만 뽑아서 정리해줘')}
            className="px-3 py-1 bg-white border border-[#dce3ec] rounded-full text-xs font-semibold whitespace-nowrap hover:bg-[#b2f2bb]/30 cursor-pointer text-[#2f6a3f]"
          >
            📊 수치만 정리해줘
          </button>
          <button
            onClick={() => handleSendMessage('하반기 주요 실행 과제는 뭐야?')}
            className="px-3 py-1 bg-white border border-[#dce3ec] rounded-full text-xs font-semibold whitespace-nowrap hover:bg-[#fdd6a7]/30 cursor-pointer text-[#785c35]"
          >
            🎯 실행 과제 정리
          </button>
          <button
            onClick={() => handleSendMessage('한 줄 요약 총평을 작성해줘')}
            className="px-3 py-1 bg-white border border-[#dce3ec] rounded-full text-xs font-semibold whitespace-nowrap hover:bg-[#efe3b0]/30 cursor-pointer text-[#6d653c]"
          >
            💡 한 줄 총평
          </button>
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 bg-white border-t-2 border-[#151c22] flex gap-2"
        >
          <input
            type="text"
            className="flex-1 bg-[#f6f9ff] border-2 border-[#151c22] rounded-xl px-4 py-2.5 text-sm font-medium outline-none focus:bg-white"
            placeholder="문서에 대해 질문하기..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isSending}
          />
          <button
            type="submit"
            disabled={isSending || !input.trim()}
            className="bg-[#b2f2bb] text-[#367044] px-4 rounded-xl border-2 border-[#151c22] shadow-[2px_2px_0px_#151c22] font-bold text-sm hover:bg-[#96d5a0] transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-base">send</span>
          </button>
        </form>
      </div>
    </div>
  );
};

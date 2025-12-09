import React, { useState, useRef, useEffect } from 'react';
import { Send, Scale, FileText, Briefcase, Users, Home, Plus, Paperclip, Loader2, Menu, Sparkles, MessageSquare, X } from 'lucide-react';
import { LegalCategory, Message } from './types';
import { CATEGORY_LABELS, SAMPLE_QUESTIONS } from './constants';
import { sendMessageToGemini } from './services/geminiService';
import { ChatMessage } from './components/ChatMessage';
import { LegalDisclaimer } from './components/LegalDisclaimer';

const App: React.FC = () => {
  // State
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attachment, setAttachment] = useState<string | null>(null); // Base64 string
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 128)}px`;
    }
  }, [input]);

  // Handle send
  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if ((!textToSend.trim() && !attachment) || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: new Date(),
      attachment: attachment ? { type: 'image', data: attachment } : undefined
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setAttachment(null);
    setIsLoading(true);
    
    // Reset height
    if (textareaRef.current) textareaRef.current.style.height = 'auto';

    // Call API
    const responseText = await sendMessageToGemini(
      [...messages, userMessage], // Pass updated history
      textToSend, 
      attachment || undefined
    );

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      content: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMessage]);
    setIsLoading(false);
  };

  // Handle file select
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const base64Data = base64String.split(',')[1];
        setAttachment(base64Data);
      };
      reader.readAsDataURL(file);
    }
  };

  const startNewChat = () => {
    setMessages([]);
    setAttachment(null);
    setInput('');
    setIsSidebarOpen(false);
  };

  const handleQuickStart = (category: LegalCategory) => {
    handleSend(SAMPLE_QUESTIONS[category]);
  };

  // Render Sidebar
  const Sidebar = () => (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar Content */}
      <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900/95 backdrop-blur-xl text-white transform transition-transform duration-300 ease-in-out border-r border-slate-800 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 shadow-2xl md:shadow-none`}>
        <div className="p-5 border-b border-slate-800/50 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-white">
            <div className="bg-gradient-to-tr from-amber-500 to-orange-600 p-1.5 rounded-lg">
              <Scale size={20} className="text-white" />
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">LegalAI</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-slate-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-4 flex flex-col h-[calc(100%-70px)]">
          <button 
            onClick={startNewChat}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white p-3.5 rounded-xl transition-all shadow-lg shadow-blue-900/20 font-medium mb-8 group"
          >
            <Plus size={18} className="group-hover:rotate-90 transition-transform" />
            Yangi Suhbat
          </button>

          <div className="flex-1 overflow-y-auto">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-1">Tezkor Yordam</h3>
            <div className="space-y-1">
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => {
                    handleQuickStart(key as LegalCategory);
                    setIsSidebarOpen(false);
                  }}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-sm transition-all text-slate-400 hover:text-white hover:bg-white/5 text-left group"
                >
                  <div className={`p-1.5 rounded-lg bg-slate-800 group-hover:bg-slate-700 transition-colors ${
                     key === LegalCategory.CONTRACT ? 'text-blue-400' :
                     key === LegalCategory.DOCUMENT ? 'text-green-400' :
                     key === LegalCategory.FAMILY ? 'text-pink-400' :
                     key === LegalCategory.PROPERTY ? 'text-amber-400' :
                     key === LegalCategory.LABOR ? 'text-purple-400' :
                     'text-teal-400'
                  }`}>
                    {key === LegalCategory.CONTRACT && <FileText size={14} />}
                    {key === LegalCategory.DOCUMENT && <FileText size={14} />}
                    {key === LegalCategory.FAMILY && <Users size={14} />}
                    {key === LegalCategory.PROPERTY && <Home size={14} />}
                    {key === LegalCategory.LABOR && <Briefcase size={14} />}
                    {key === LegalCategory.GENERAL && <Scale size={14} />}
                  </div>
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div className="mt-auto pt-6 border-t border-slate-800/50 text-xs text-slate-500 text-center">
            &copy; 2025 LegalAI Uzbekistan
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative bg-white">
        {/* Header - Transparent/Glass */}
        <header className="absolute top-0 left-0 right-0 h-16 flex items-center justify-between px-4 z-20 md:px-8">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)} 
              className="md:hidden p-2 rounded-lg bg-white/80 backdrop-blur shadow-sm border border-slate-200 text-slate-600"
            >
              <Menu size={20} />
            </button>
            <h1 className={`font-semibold text-slate-800 transition-opacity duration-300 ${messages.length === 0 ? 'opacity-0' : 'opacity-100'}`}>
              Huquqiy Maslahatchi
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <LegalDisclaimer />
          </div>
        </header>

        {/* Chat Area */}
        <main className="flex-1 overflow-hidden flex flex-col relative bg-gradient-to-b from-slate-50 to-white">
          <div className="flex-1 overflow-y-auto scrollbar-hide">
            <div className="max-w-4xl mx-auto px-4 md:px-8 pb-32 pt-20">
              
              {/* Empty State / Welcome Screen */}
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
                  <div className="mb-6 p-4 rounded-full bg-blue-50 border border-blue-100 shadow-sm">
                    <Scale size={48} className="text-blue-600" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                    Assalomu alaykum!
                  </h2>
                  <p className="text-slate-600 text-lg max-w-xl mb-12 leading-relaxed">
                    Men O'zbekiston qonunchiligi bo'yicha sun'iy intellekt yordamchisiman. 
                    Sizga qanday yordam bera olaman?
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl px-2">
                    {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                      <button
                        key={key}
                        onClick={() => handleQuickStart(key as LegalCategory)}
                        className="flex flex-col items-start p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 group text-left"
                      >
                        <div className="mb-3 p-2 rounded-lg bg-slate-50 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                          {key === LegalCategory.CONTRACT && <FileText size={20} />}
                          {key === LegalCategory.DOCUMENT && <FileText size={20} />}
                          {key === LegalCategory.FAMILY && <Users size={20} />}
                          {key === LegalCategory.PROPERTY && <Home size={20} />}
                          {key === LegalCategory.LABOR && <Briefcase size={20} />}
                          {key === LegalCategory.GENERAL && <Sparkles size={20} />}
                        </div>
                        <span className="font-semibold text-slate-800 text-sm">{label}</span>
                        <span className="text-xs text-slate-400 mt-1 line-clamp-2">
                          {key === LegalCategory.CONTRACT ? "Shartnomalarni tekshirish va xavflar." :
                           key === LegalCategory.DOCUMENT ? "Ariza va hujjatlar tayyorlash." :
                           key === LegalCategory.GENERAL ? "Umumiy huquqiy savollar." :
                           "Huquqiy maslahat oling."}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                // Chat Messages
                <div className="space-y-6">
                  {messages.map((msg) => (
                    <ChatMessage key={msg.id} message={msg} />
                  ))}
                  
                  {isLoading && (
                    <div className="flex justify-start animate-pulse">
                      <div className="flex items-center gap-2 bg-white px-5 py-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm">
                        <Loader2 className="animate-spin text-blue-500" size={18} />
                        <span className="text-slate-500 text-sm font-medium">O'ylanmoqda...</span>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} className="h-4" />
                </div>
              )}
            </div>
          </div>

          {/* Input Area - Floating & Persistent */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white to-transparent pt-10 pb-6 px-4 z-10">
            <div className="max-w-3xl mx-auto">
              {attachment && (
                <div className="mb-3 inline-flex items-center gap-2 bg-white border border-slate-200 px-3 py-1.5 rounded-full text-xs font-medium text-slate-700 shadow-sm animate-slide-up">
                  <FileText size={14} className="text-blue-500" />
                  <span>Rasm biriktirildi</span>
                  <button onClick={() => setAttachment(null)} className="ml-1 p-0.5 hover:bg-slate-100 rounded-full text-slate-400 hover:text-red-500 transition-colors">
                    <X size={14} />
                  </button>
                </div>
              )}
              
              <div className="relative flex items-end gap-2 bg-white border border-slate-300 shadow-xl shadow-slate-200/50 rounded-2xl p-3 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all duration-300">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="p-3 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                  title="Hujjat rasmini yuklash"
                >
                  <Paperclip size={22} />
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileSelect}
                />
                
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Shartnoma matni, savol yoki muammo..."
                  className="flex-1 bg-transparent border-none focus:ring-0 resize-none max-h-32 min-h-[3rem] py-3 px-2 text-slate-800 placeholder:text-slate-400 text-base leading-relaxed scrollbar-hide"
                  rows={1}
                />
                
                <button 
                  onClick={() => handleSend()}
                  disabled={(!input.trim() && !attachment) || isLoading}
                  className={`p-3 rounded-xl mb-0.5 ${
                    (!input.trim() && !attachment) || isLoading 
                    ? 'bg-slate-100 text-slate-300 cursor-not-allowed' 
                    : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-600/20 active:scale-95'
                  } transition-all duration-200`}
                >
                  {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                </button>
              </div>
              <p className="text-center text-[11px] text-slate-400 mt-3 font-medium">
                LegalAI yuridik maslahat o'rnini bosmaydi. Muhim qarorlar uchun advokatga murojaat qiling.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
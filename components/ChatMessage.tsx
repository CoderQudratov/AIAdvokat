import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../types';
import { Bot, User, FileText } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex w-full group ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[95%] md:max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'} gap-3 items-end`}>
        
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center mb-1 shadow-sm ${
          isUser 
            ? 'bg-gradient-to-br from-blue-500 to-indigo-600' 
            : 'bg-gradient-to-br from-emerald-500 to-teal-600'
        }`}>
          {isUser ? <User size={16} className="text-white" /> : <Bot size={16} className="text-white" />}
        </div>

        {/* Bubble */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div className={`px-5 py-3.5 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed ${
            isUser 
              ? 'bg-blue-600 text-white rounded-br-none shadow-blue-900/10' 
              : 'bg-white border border-slate-100 text-slate-700 rounded-bl-none shadow-slate-200/50'
          }`}>
            
            {/* Attachment Preview */}
            {message.attachment && (
              <div className="mb-4 rounded-xl overflow-hidden bg-black/5 border border-black/5">
                <img 
                  src={`data:image/jpeg;base64,${message.attachment.data}`} 
                  alt="Yuklangan hujjat" 
                  className="max-h-60 object-cover w-full"
                />
                <div className={`flex items-center gap-2 p-2 text-xs font-medium ${isUser ? 'text-blue-100' : 'text-slate-500'}`}>
                  <FileText size={14} />
                  <span>Ilova qilingan rasm</span>
                </div>
              </div>
            )}

            {/* Text Content */}
            <div className={`prose prose-sm max-w-none ${
              isUser 
                ? 'prose-invert prose-headings:text-white prose-a:text-blue-200' 
                : 'prose-slate prose-headings:text-slate-800 prose-a:text-blue-600'
            }`}>
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          </div>
          <span className="text-[10px] text-slate-300 mt-1.5 px-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
};
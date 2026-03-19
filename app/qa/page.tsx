'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Network, ChevronRight } from 'lucide-react';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  graphData?: {
    nodes: string[];
    edges: { source: string; target: string; label: string }[];
  };
}

export default function QAPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: '您好！我是基于 LLM 和 GraphRAG 技术的智能问答助手。您可以向我提问关于知识图谱和事理图谱中的任何问题，例如：“中东冲突会对哪些产业造成影响？”',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate API response
    setTimeout(() => {
      const assistantMsg: Message = {
        id: Date.now() + 1,
        role: 'assistant',
        content: '根据图谱检索结果，中东冲突加剧会导致原油供应链受阻，进而导致原油价格上涨。原油作为基础能源，其价格上涨将增加下游化工企业和交通运输业的成本。',
        graphData: {
          nodes: ['中东冲突', '原油供应链', '原油价格', '化工企业', '交通运输业'],
          edges: [
            { source: '中东冲突', target: '原油供应链', label: '影响' },
            { source: '原油供应链', target: '原油价格', label: '导致上涨' },
            { source: '原油价格', target: '化工企业', label: '增加成本' },
            { source: '原油价格', target: '交通运输业', label: '增加成本' },
          ],
        },
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <div className="h-full flex flex-col bg-slate-50">
      <div className="px-8 py-6 border-b border-slate-200 bg-white shrink-0 flex items-center gap-3">
        <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">智能问答</h1>
          <p className="text-sm text-slate-500 mt-1">基于 LLM + GraphRAG 技术，提供自然语言问答交互与图谱证据溯源。</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${
                msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-indigo-600'
              }`}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={`flex flex-col gap-2 max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-sm' 
                    : 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm'
                }`}>
                  {msg.content}
                </div>
                
                {msg.graphData && (
                  <div className="w-full mt-2 p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                    <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Network className="w-4 h-4 text-indigo-500" />
                      图谱检索证据 (GraphRAG)
                    </h4>
                    <div className="space-y-2">
                      {msg.graphData.edges.map((edge, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                          <span className="font-medium text-slate-800 px-2 py-1 bg-white rounded border border-slate-200 shadow-sm">{edge.source}</span>
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                          <span className="text-indigo-600 font-medium text-xs px-1.5 py-0.5 bg-indigo-50 rounded">{edge.label}</span>
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                          <span className="font-medium text-slate-800 px-2 py-1 bg-white rounded border border-slate-200 shadow-sm">{edge.target}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-4">
              <div className="shrink-0 w-10 h-10 rounded-full bg-white border border-slate-200 text-indigo-600 flex items-center justify-center shadow-sm">
                <Bot className="w-5 h-5" />
              </div>
              <div className="px-5 py-4 rounded-2xl bg-white border border-slate-200 rounded-tl-sm shadow-sm flex items-center gap-1.5">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="p-6 bg-white border-t border-slate-200 shrink-0">
        <div className="max-w-4xl mx-auto relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="输入您的问题，例如：中东冲突会对哪些产业造成影响？"
            className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm shadow-sm"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="absolute right-2 p-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-indigo-600/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="max-w-4xl mx-auto mt-3 text-center">
          <p className="text-xs text-slate-400">AI 生成的内容可能存在误差，请结合图谱证据进行核实。</p>
        </div>
      </div>
    </div>
  );
}

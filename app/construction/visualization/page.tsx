'use client';

import { FileText, Network, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const mockData = [
  {
    id: 1,
    title: '2026年全球原油市场展望',
    content: '近期中东地区冲突加剧，导致原油供应链受阻，预计下季度原油价格将上涨10%。',
    results: [
      { type: '知识', h: '中东冲突', r: '影响', t: '原油供应链' },
      { type: '事理', e1: '中东冲突加剧', r: '导致', e2: '供应链受阻' },
      { type: '事理', e1: '供应链受阻', r: '导致', e2: '价格上涨10%' },
    ]
  },
  {
    id: 2,
    title: '新能源汽车供应链分析',
    content: '随着新能源汽车销量激增，碳酸锂需求大幅上升，上游矿产企业正在扩大产能。',
    results: [
      { type: '知识', h: '新能源汽车', r: '需求', t: '碳酸锂' },
      { type: '事理', e1: '销量激增', r: '导致', e2: '需求上升' },
    ]
  }
];

export default function VisualizationPage() {
  const [selectedId, setSelectedId] = useState(1);
  const selectedData = mockData.find(d => d.id === selectedId);

  return (
    <div className="h-full flex flex-col">
      <div className="px-8 py-6 border-b border-slate-200 bg-white shrink-0">
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">流程可视化</h1>
        <p className="text-sm text-slate-500 mt-1">支持展示当日研报、资讯等数据的可视化抽取结果。</p>
      </div>
      
      <div className="flex-1 overflow-hidden flex p-8 gap-8">
        {/* Left Panel: Data List */}
        <div className="w-1/2 flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h3 className="font-medium text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-500" />
              源数据列表
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {mockData.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selectedId === item.id 
                    ? 'border-indigo-500 bg-indigo-50/50 shadow-sm shadow-indigo-500/10' 
                    : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                }`}
              >
                <h4 className="font-medium text-slate-900 mb-2">{item.title}</h4>
                <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{item.content}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Right Panel: Extraction Results */}
        <div className="w-1/2 flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h3 className="font-medium text-slate-900 flex items-center gap-2">
              <Network className="w-4 h-4 text-emerald-500" />
              抽取结果摘要
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-6">
            {selectedData ? (
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-slate-500 mb-3 uppercase tracking-wider">源文本</h4>
                  <div className="p-4 bg-slate-50 rounded-lg text-sm text-slate-700 leading-relaxed border border-slate-100">
                    {selectedData.content}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-slate-500 mb-3 uppercase tracking-wider">抽取的三元组/五元组</h4>
                  <div className="space-y-3">
                    {selectedData.results.map((res, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg bg-white hover:border-indigo-200 transition-colors">
                        <span className={`shrink-0 px-2 py-1 rounded text-xs font-medium ${
                          res.type === '知识' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {res.type}
                        </span>
                        
                        {res.type === '知识' ? (
                          <div className="flex items-center gap-2 text-sm text-slate-700 flex-1">
                            <span className="font-medium px-2 py-1 bg-slate-100 rounded">{res.h}</span>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                            <span className="text-indigo-600 font-medium">{res.r}</span>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                            <span className="font-medium px-2 py-1 bg-slate-100 rounded">{res.t}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-sm text-slate-700 flex-1">
                            <span className="font-medium px-2 py-1 bg-slate-100 rounded">{res.e1}</span>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                            <span className="text-amber-600 font-medium">{res.r}</span>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                            <span className="font-medium px-2 py-1 bg-slate-100 rounded">{res.e2}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400">
                请选择左侧数据查看结果
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

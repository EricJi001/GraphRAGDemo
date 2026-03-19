'use client';

import { useState } from 'react';
import { Play, CheckCircle2, XCircle, BarChart3, Database } from 'lucide-react';

export default function AlgorithmReviewPage() {
  const [isExecuting, setIsExecuting] = useState(false);
  const [hasExecuted, setHasExecuted] = useState(false);

  const handleExecute = () => {
    setIsExecuting(true);
    setTimeout(() => {
      setIsExecuting(false);
      setHasExecuted(true);
    }, 1500);
  };

  const metrics = [
    { label: 'TP (真阳性)', value: '850', color: 'text-emerald-600' },
    { label: 'TN (真阴性)', value: '120', color: 'text-emerald-600' },
    { label: 'FP (假阳性)', value: '45', color: 'text-rose-600' },
    { label: 'FN (假阴性)', value: '30', color: 'text-rose-600' },
    { label: 'Precision (精确率)', value: '94.9%', color: 'text-indigo-600' },
    { label: 'Recall (召回率)', value: '96.5%', color: 'text-indigo-600' },
    { label: 'F1 Score', value: '95.7%', color: 'text-indigo-600' },
  ];

  const mockData = [
    { id: 1, h: '中东冲突', r: '影响', t: '原油供应链', acc: '0.95', comp: '0.98', status: '通过' },
    { id: 2, h: '新能源汽车', r: '需求', t: '碳酸锂', acc: '0.92', comp: '0.90', status: '通过' },
    { id: 3, h: '央行', r: '发布', t: '降息政策', acc: '0.98', comp: '0.99', status: '通过' },
    { id: 4, h: '大宗商品', r: '相关', t: '流动性', acc: '0.65', comp: '0.70', status: '不通过' },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="px-8 py-6 border-b border-slate-200 bg-white shrink-0 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">算法复核</h1>
          <p className="text-sm text-slate-500 mt-1">对每日抽取的图谱数据进行自动质量判定，评估准确性与完整性。</p>
        </div>
        <button
          onClick={handleExecute}
          disabled={isExecuting}
          className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white rounded-lg transition-all shadow-sm ${
            isExecuting 
              ? 'bg-indigo-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20'
          }`}
        >
          {isExecuting ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Play className="w-4 h-4" />
          )}
          {isExecuting ? '正在执行复核...' : '执行算法复核'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        {hasExecuted ? (
          <>
            {/* Metrics Section */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-500" />
                <h3 className="font-medium text-slate-900">整体质量指标</h3>
              </div>
              <div className="p-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {metrics.map((m, i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex flex-col items-center justify-center text-center">
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">{m.label}</span>
                    <span className={`text-2xl font-semibold ${m.color}`}>{m.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Data Table Section */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-medium text-slate-900">复核明细数据</h3>
                </div>
                <span className="text-xs text-slate-500">执行成功，已自动存入 MySQL 和 Neo4j 数据库</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3 font-medium">头实体/前置事件</th>
                      <th className="px-6 py-3 font-medium">关系</th>
                      <th className="px-6 py-3 font-medium">尾实体/后置事件</th>
                      <th className="px-6 py-3 font-medium">准确性得分</th>
                      <th className="px-6 py-3 font-medium">完整性得分</th>
                      <th className="px-6 py-3 font-medium">复核结果</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {mockData.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-700">{row.h}</td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded-md text-xs">{row.r}</span>
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-700">{row.t}</td>
                        <td className="px-6 py-4 font-mono text-xs">{row.acc}</td>
                        <td className="px-6 py-4 font-mono text-xs">{row.comp}</td>
                        <td className="px-6 py-4">
                          {row.status === '通过' ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 border border-emerald-200">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              通过
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-100 text-rose-700 border border-rose-200">
                              <XCircle className="w-3.5 h-3.5" />
                              不通过
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
            <BarChart3 className="w-16 h-16 text-slate-300 mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">等待执行算法复核</h3>
            <p className="text-sm text-slate-500 max-w-md">
              点击右上角的“执行算法复核”按钮，系统将自动判定三元组是否符合质量要求，并计算准确率、召回率等核心指标。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

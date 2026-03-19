'use client';

import { useState } from 'react';
import { CheckCircle, XCircle, UserCheck, AlertCircle } from 'lucide-react';

export default function ManualReviewPage() {
  const [data, setData] = useState(
    Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      h: `实体A_${i + 1}`,
      r: `关系_${i + 1}`,
      t: `实体B_${i + 1}`,
      type: i % 2 === 0 ? '知识' : '事理',
      status: '待复核',
    }))
  );

  const handlePass = (id: number) => {
    setData(data.map(d => d.id === id ? { ...d, status: '已通过' } : d));
  };

  const handleReject = (id: number) => {
    setData(data.map(d => d.id === id ? { ...d, status: '未通过' } : d));
  };

  const pendingCount = data.filter(d => d.status === '待复核').length;

  return (
    <div className="h-full flex flex-col">
      <div className="px-8 py-6 border-b border-slate-200 bg-white shrink-0 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">人工复核</h1>
          <p className="text-sm text-slate-500 mt-1">对算法自动审核后的数据进行二次核查，确保图谱质量。</p>
        </div>
        <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 px-4 py-2 rounded-lg text-amber-700">
          <AlertCircle className="w-5 h-5" />
          <span className="text-sm font-medium">剩余待复核：{pendingCount} 条</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-indigo-500" />
            <h3 className="font-medium text-slate-900">随机抽取 20 条算法审核后数据</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3 font-medium">类型</th>
                  <th className="px-6 py-3 font-medium">头实体/前置事件</th>
                  <th className="px-6 py-3 font-medium">关系</th>
                  <th className="px-6 py-3 font-medium">尾实体/后置事件</th>
                  <th className="px-6 py-3 font-medium">状态</th>
                  <th className="px-6 py-3 font-medium text-right">人工操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.map((row) => (
                  <tr key={row.id} className={`transition-colors ${row.status !== '待复核' ? 'bg-slate-50/50 opacity-70' : 'hover:bg-slate-50'}`}>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        row.type === '知识' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {row.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-700">{row.h}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded-md text-xs">{row.r}</span>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-700">{row.t}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                        row.status === '已通过' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' :
                        row.status === '未通过' ? 'bg-rose-100 text-rose-700 border-rose-200' :
                        'bg-slate-100 text-slate-600 border-slate-200'
                      }`}>
                        {row.status === '已通过' && <CheckCircle className="w-3.5 h-3.5" />}
                        {row.status === '未通过' && <XCircle className="w-3.5 h-3.5" />}
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {row.status === '待复核' ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handlePass(row.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md hover:bg-emerald-100 transition-colors"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            人工复核通过
                          </button>
                          <button
                            onClick={() => handleReject(row.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-md hover:bg-rose-100 transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            驳回
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 italic">已处理</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

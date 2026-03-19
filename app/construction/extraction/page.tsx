'use client';

import { useState } from 'react';
import { Tabs } from '@/components/ui/Tabs';
import { Database, Filter, Tag, GitMerge, FileText, CheckCircle2, Network } from 'lucide-react';

export default function ExtractionPage() {
  const [knowledgeFiltered, setKnowledgeFiltered] = useState(false);
  const [eventFiltered, setEventFiltered] = useState(false);
  const [fused, setFused] = useState(false);

  const tabs = [
    {
      id: 'data-access',
      label: '接入数据展示',
      content: (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-slate-900 flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-500" />
              多模态接入数据
            </h3>
            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm font-medium">
              共 3 篇研报
            </span>
          </div>
          {[
            { id: 1, title: '2026年全球原油市场展望', summary: '分析了中东地缘政治对原油价格的影响。', content: '近期中东地区冲突加剧，导致原油供应链受阻，预计下季度原油价格将上涨10%。' },
            { id: 2, title: '新能源汽车供应链分析', summary: '探讨了锂电池原材料的供需关系。', content: '随着新能源汽车销量激增，碳酸锂需求大幅上升，上游矿产企业正在扩大产能。' },
            { id: 3, title: '宏观经济政策解读', summary: '央行降息对大宗商品市场的影响。', content: '为刺激经济增长，央行宣布降息0.5个百分点，此举将提升市场流动性，利好大宗商品。' },
          ].map((item) => (
            <div key={item.id} className="p-5 border border-slate-200 rounded-xl bg-white hover:border-indigo-300 transition-colors">
              <h4 className="text-base font-semibold text-slate-900 mb-2 flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-400" />
                {item.title}
              </h4>
              <p className="text-sm text-slate-600 mb-3"><span className="font-medium text-slate-700">摘要：</span>{item.summary}</p>
              <div className="p-3 bg-slate-50 rounded-lg text-sm text-slate-600 leading-relaxed">
                {item.content}
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'knowledge-extraction',
      label: '知识图谱抽取和筛选',
      content: (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-slate-900">知识五元组抽取结果</h3>
            <button
              onClick={() => setKnowledgeFiltered(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-600/20"
            >
              <Filter className="w-4 h-4" />
              知识图谱筛选
            </button>
          </div>
          
          {knowledgeFiltered && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-3 text-emerald-700">
              <CheckCircle2 className="w-5 h-5" />
              <span>筛选完成！共保留 12 条高质量知识五元组。</span>
            </div>
          )}

          <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-medium">头实体</th>
                  <th className="px-6 py-3 font-medium">关系</th>
                  <th className="px-6 py-3 font-medium">尾实体</th>
                  <th className="px-6 py-3 font-medium">时间</th>
                  <th className="px-6 py-3 font-medium">置信度</th>
                  <th className="px-6 py-3 font-medium">状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { h: '中东冲突', r: '影响', t: '原油供应链', time: '2026-03', conf: '0.95', status: '合格' },
                  { h: '新能源汽车', r: '需求', t: '碳酸锂', time: '2026-03', conf: '0.92', status: '合格' },
                  { h: '央行', r: '发布', t: '降息政策', time: '2026-03', conf: '0.98', status: '合格' },
                  { h: '大宗商品', r: '相关', t: '流动性', time: '2026-03', conf: '0.65', status: knowledgeFiltered ? '已过滤' : '待筛选' },
                ].map((row, i) => (
                  <tr key={i} className={row.status === '已过滤' ? 'bg-slate-50 opacity-50' : 'hover:bg-slate-50/50'}>
                    <td className="px-6 py-4">{row.h}</td>
                    <td className="px-6 py-4"><span className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded-md text-xs">{row.r}</span></td>
                    <td className="px-6 py-4">{row.t}</td>
                    <td className="px-6 py-4 font-mono text-xs">{row.time}</td>
                    <td className="px-6 py-4">{row.conf}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        row.status === '合格' ? 'bg-emerald-100 text-emerald-700' :
                        row.status === '已过滤' ? 'bg-slate-200 text-slate-600' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ),
    },
    {
      id: 'event-extraction',
      label: '事理图谱抽取和标签',
      content: (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-slate-900">事理五元组抽取与打标</h3>
            <button
              onClick={() => setEventFiltered(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-600/20"
            >
              <Tag className="w-4 h-4" />
              事理图谱打标与筛选
            </button>
          </div>

          {eventFiltered && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-3 text-emerald-700">
              <CheckCircle2 className="w-5 h-5" />
              <span>打标与筛选完成！已为事件分配标准分类标签。</span>
            </div>
          )}

          <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-medium">前置事件</th>
                  <th className="px-6 py-3 font-medium">逻辑关系</th>
                  <th className="px-6 py-3 font-medium">后置事件</th>
                  <th className="px-6 py-3 font-medium">发生时间</th>
                  <th className="px-6 py-3 font-medium">事件标签</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { e1: '中东地区冲突加剧', r: '导致', e2: '原油供应链受阻', time: '近期', tag: eventFiltered ? '地缘政治事件' : '-' },
                  { e1: '原油供应链受阻', r: '导致', e2: '原油价格上涨10%', time: '下季度', tag: eventFiltered ? '市场波动事件' : '-' },
                  { e1: '央行宣布降息', r: '顺承', e2: '市场流动性提升', time: '2026-03', tag: eventFiltered ? '宏观政策事件' : '-' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4">{row.e1}</td>
                    <td className="px-6 py-4"><span className="px-2 py-1 bg-amber-50 text-amber-700 rounded-md text-xs">{row.r}</span></td>
                    <td className="px-6 py-4">{row.e2}</td>
                    <td className="px-6 py-4 font-mono text-xs">{row.time}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                        row.tag !== '-' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'text-slate-400'
                      }`}>
                        {row.tag}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ),
    },
    {
      id: 'graph-fusion',
      label: '图谱的融合',
      content: (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-slate-900">知识与事理图谱对齐与融合</h3>
            <button
              onClick={() => setFused(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-600/20"
            >
              <GitMerge className="w-4 h-4" />
              图谱对齐与融合
            </button>
          </div>

          {fused ? (
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 border border-slate-200 rounded-xl bg-white">
                <h4 className="font-medium text-slate-900 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  融合统计
                </h4>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex justify-between border-b border-slate-100 pb-2">
                    <span>对齐实体数量</span>
                    <span className="font-mono font-medium text-slate-900">1,245</span>
                  </li>
                  <li className="flex justify-between border-b border-slate-100 pb-2">
                    <span>对齐事件数量</span>
                    <span className="font-mono font-medium text-slate-900">856</span>
                  </li>
                  <li className="flex justify-between border-b border-slate-100 pb-2">
                    <span>新增跨图谱边</span>
                    <span className="font-mono font-medium text-slate-900">432</span>
                  </li>
                  <li className="flex justify-between pt-1">
                    <span>融合置信度阈值</span>
                    <span className="font-mono font-medium text-slate-900">0.85</span>
                  </li>
                </ul>
              </div>
              <div className="p-6 border border-slate-200 rounded-xl bg-slate-50 flex items-center justify-center">
                <div className="text-center">
                  <Network className="w-12 h-12 text-indigo-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-600">融合后的图谱已准备好进行可视化与存储</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 flex flex-col items-center justify-center text-center">
              <GitMerge className="w-12 h-12 text-slate-300 mb-4" />
              <h4 className="text-base font-medium text-slate-900 mb-1">等待执行融合</h4>
              <p className="text-sm text-slate-500 max-w-sm">点击上方按钮，将抽取出的知识图谱与事理图谱进行实体对齐和逻辑融合。</p>
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="px-8 py-6 border-b border-slate-200 bg-white">
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">抽取与融合</h1>
        <p className="text-sm text-slate-500 mt-1">将研报等多模态信息自动处理为符合图谱规范的五元组数据，并进行对齐融合。</p>
      </div>
      <div className="flex-1 overflow-hidden p-8">
        <Tabs tabs={tabs} className="bg-white rounded-xl shadow-sm border border-slate-200" />
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { HardDrive, Plus, Upload, Search, Database, FileJson, Table, Network } from 'lucide-react';
import { Dialog } from '@/components/ui/Dialog';
import ReactECharts from 'echarts-for-react';

export default function StoragePage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'graph'>('table');
  const [formData, setFormData] = useState({ h: '', r: '', t: '', type: '知识' });
  const [data, setData] = useState([
    { id: 1, type: '知识', h: '中东冲突', r: '影响', t: '原油供应链', source: '算法复核', time: '2026-03-19 10:00' },
    { id: 2, type: '事理', h: '销量激增', r: '导致', t: '需求上升', source: '人工复核', time: '2026-03-19 11:30' },
    { id: 3, type: '知识', h: '央行', r: '发布', t: '降息政策', source: '算法复核', time: '2026-03-19 14:15' },
  ]);

  const handleSave = () => {
    setData([
      {
        id: Date.now(),
        type: formData.type,
        h: formData.h,
        r: formData.r,
        t: formData.t,
        source: '手动新增',
        time: new Date().toLocaleString('zh-CN', { hour12: false }).slice(0, 16).replace(/\//g, '-'),
      },
      ...data,
    ]);
    setIsDialogOpen(false);
    setFormData({ h: '', r: '', t: '', type: '知识' });
  };

  // Mock data for Neo4j style graph
  const graphNodes = [
    { id: '0', name: '中东冲突', symbolSize: 50, itemStyle: { color: '#f59e0b' } },
    { id: '1', name: '原油供应链', symbolSize: 40, itemStyle: { color: '#f59e0b' } },
    { id: '2', name: '原油价格', symbolSize: 40, itemStyle: { color: '#f59e0b' } },
    { id: '3', name: '销量激增', symbolSize: 40, itemStyle: { color: '#f59e0b' } },
    { id: '4', name: '需求上升', symbolSize: 40, itemStyle: { color: '#f59e0b' } },
    { id: '5', name: '央行', symbolSize: 60, itemStyle: { color: '#3b82f6' } },
    { id: '6', name: '降息政策', symbolSize: 50, itemStyle: { color: '#3b82f6' } },
    { id: '7', name: '碳酸锂', symbolSize: 40, itemStyle: { color: '#3b82f6' } },
    { id: '8', name: '新能源汽车', symbolSize: 50, itemStyle: { color: '#3b82f6' } },
    { id: '9', name: '宏观经济', symbolSize: 60, itemStyle: { color: '#3b82f6' } },
  ];

  const graphEdges = [
    { source: '0', target: '1', value: '影响' },
    { source: '1', target: '2', value: '导致' },
    { source: '3', target: '4', value: '导致' },
    { source: '5', target: '6', value: '发布' },
    { source: '8', target: '7', value: '需求' },
    { source: '6', target: '9', value: '影响' },
    { source: '2', target: '9', value: '影响' },
  ];

  const graphOption = {
    tooltip: {},
    animationDurationUpdate: 1500,
    animationEasingUpdate: 'quinticInOut',
    series: [
      {
        type: 'graph',
        layout: 'force',
        data: graphNodes,
        links: graphEdges,
        roam: true,
        label: {
          show: true,
          position: 'right',
          formatter: '{b}'
        },
        labelLayout: {
          hideOverlap: true
        },
        force: {
          repulsion: 1000,
          edgeLength: [100, 200]
        },
        edgeSymbol: ['none', 'arrow'],
        edgeSymbolSize: [4, 10],
        edgeLabel: {
          show: true,
          formatter: '{c}',
          fontSize: 12
        },
        lineStyle: {
          color: 'source',
          curveness: 0.3,
          width: 2
        }
      }
    ]
  };

  return (
      <div className="h-full flex flex-col">
        <div className="px-8 py-6 border-b border-slate-200 bg-white shrink-0">
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">图谱存储</h1>
          <p className="text-sm text-slate-500 mt-1">管理已通过质量控制流程的五元组数据，支持手动新增和批量导入。</p>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <HardDrive className="w-5 h-5 text-indigo-500" />
                  <h3>核心图谱库</h3>
                </div>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                      type="text"
                      placeholder="搜索实体或关系..."
                      className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-64 transition-all bg-white"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex bg-slate-100 p-1 rounded-lg mr-2">
                  <button
                      onClick={() => setViewMode('table')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                          viewMode === 'table' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                      }`}
                  >
                    <Table className="w-4 h-4" />
                    表格视图
                  </button>
                  <button
                      onClick={() => setViewMode('graph')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                          viewMode === 'graph' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                      }`}
                  >
                    <Network className="w-4 h-4" />
                    图谱视图
                  </button>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                  <Upload className="w-4 h-4" />
                  批量导入
                </button>
                <button
                    onClick={() => setIsDialogOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-600/20"
                >
                  <Plus className="w-4 h-4" />
                  新增五元组
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto relative">
              {viewMode === 'table' ? (
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50 text-slate-500 sticky top-0 border-b border-slate-200 z-10">
                    <tr>
                      <th className="px-6 py-3 font-medium">类型</th>
                      <th className="px-6 py-3 font-medium">头实体/前置事件</th>
                      <th className="px-6 py-3 font-medium">关系</th>
                      <th className="px-6 py-3 font-medium">尾实体/后置事件</th>
                      <th className="px-6 py-3 font-medium">数据来源</th>
                      <th className="px-6 py-3 font-medium">入库时间</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                    {data.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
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
                        <span className="flex items-center gap-1.5 text-xs text-slate-500">
                          {row.source === '算法复核' ? <Database className="w-3.5 h-3.5" /> : <FileJson className="w-3.5 h-3.5" />}
                          {row.source}
                        </span>
                          </td>
                          <td className="px-6 py-4 font-mono text-xs text-slate-500">{row.time}</td>
                        </tr>
                    ))}
                    </tbody>
                  </table>
              ) : (
                  <div className="absolute inset-0 p-4">
                    <ReactECharts option={graphOption} style={{ height: '100%', width: '100%' }} />
                  </div>
              )}
            </div>
          </div>
        </div>

        <Dialog
            open={isDialogOpen}
            onOpenChange={setIsDialogOpen}
            title="新增五元组"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">类型</label>
              <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white"
              >
                <option value="知识">知识图谱</option>
                <option value="事理">事理图谱</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">头实体 / 前置事件</label>
              <input
                  type="text"
                  value={formData.h}
                  onChange={(e) => setFormData({ ...formData, h: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  placeholder="请输入..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">关系</label>
              <input
                  type="text"
                  value={formData.r}
                  onChange={(e) => setFormData({ ...formData, r: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  placeholder="请输入..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">尾实体 / 后置事件</label>
              <input
                  type="text"
                  value={formData.t}
                  onChange={(e) => setFormData({ ...formData, t: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  placeholder="请输入..."
              />
            </div>
            <div className="pt-4 flex items-center justify-end gap-3">
              <button
                  onClick={() => setIsDialogOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                取消
              </button>
              <button
                  onClick={handleSave}
                  disabled={!formData.h || !formData.r || !formData.t}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                保存入库
              </button>
            </div>
          </div>
        </Dialog>
      </div>
  );
}

'use client';

import { useState } from 'react';
import { Tabs } from '@/components/ui/Tabs';
import { Dialog } from '@/components/ui/Dialog';
import { Plus, Upload, Search, Edit2, Trash2 } from 'lucide-react';

interface Column {
  key: string;
  label: string;
}

interface OntologyTabContentProps {
  title: string;
  columns: Column[];
  initialData: any[];
}

function OntologyTabContent({ title, columns, initialData }: OntologyTabContentProps) {
  const [data, setData] = useState(initialData);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});

  const handleOpenDialog = (item?: any) => {
    setEditingItem(item || null);
    setFormData(item || {});
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      setData(data.map((d) => (d.id === editingItem.id ? { ...d, ...formData } : d)));
    } else {
      setData([{ id: Date.now().toString(), ...formData }, ...data]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这条记录吗？')) {
      setData(data.filter((d) => d.id !== id));
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="搜索..."
            className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-64 transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <Upload className="w-4 h-4" />
            批量导入
          </button>
          <button
            onClick={() => handleOpenDialog()}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-600/20"
          >
            <Plus className="w-4 h-4" />
            新增{title}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-slate-500 sticky top-0 border-b border-slate-200">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-6 py-3 font-medium">
                  {col.label}
                </th>
              ))}
              <th className="px-6 py-3 font-medium text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="px-6 py-4">
                    {row[col.key]}
                  </td>
                ))}
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => handleOpenDialog(row)}
                      className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
                      title="编辑"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(row.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      title="删除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="px-6 py-12 text-center text-slate-500">
                  暂无数据
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Dialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title={editingItem ? `编辑${title}` : `新增${title}`}
      >
        <div className="space-y-4">
          {columns.map((col) => (
            <div key={col.key}>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {col.label}
              </label>
              <input
                type="text"
                value={formData[col.key] || ''}
                onChange={(e) => setFormData({ ...formData, [col.key]: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                placeholder={`请输入${col.label}`}
              />
            </div>
          ))}
          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              onClick={() => setIsDialogOpen(false)}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              取消
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-600/20"
            >
              保存
            </button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}

export default function OntologyPage() {
  const tabs = [
    {
      id: 'knowledge-type',
      label: '知识类型库',
      content: (
        <OntologyTabContent
          title="知识类型"
          columns={[
            { key: 'name', label: '名称' },
            { key: 'category1', label: '类别1' },
            { key: 'category2', label: '类别2' },
          ]}
          initialData={[
            { id: '1', name: '原油', category1: '商品', category2: '能源' },
            { id: '2', name: '黄金', category1: '商品', category2: '贵金属' },
          ]}
        />
      ),
    },
    {
      id: 'knowledge-relation',
      label: '知识关系库',
      content: (
        <OntologyTabContent
          title="知识关系"
          columns={[
            { key: 'name', label: '关系名称' },
            { key: 'sourceType', label: '源实体类型' },
            { key: 'targetType', label: '目标实体类型' },
            { key: 'description', label: '描述' },
          ]}
          initialData={[
            { id: '1', name: '上游是', sourceType: '商品', targetType: '商品', description: '产业链上游关系' },
            { id: '2', name: '替代品是', sourceType: '商品', targetType: '商品', description: '商品替代关系' },
          ]}
        />
      ),
    },
    {
      id: 'knowledge-property',
      label: '知识属性库',
      content: (
        <OntologyTabContent
          title="知识属性"
          columns={[
            { key: 'entityType', label: '实体类型' },
            { key: 'propertyName', label: '属性名称' },
            { key: 'dataType', label: '数据类型' },
          ]}
          initialData={[
            { id: '1', entityType: '原油', propertyName: '产地', dataType: '文本' },
            { id: '2', entityType: '原油', propertyName: 'API度', dataType: '数值' },
          ]}
        />
      ),
    },
    {
      id: 'event-type',
      label: '事理类型库',
      content: (
        <OntologyTabContent
          title="事理类型"
          columns={[
            { key: 'name', label: '事件名称' },
            { key: 'category', label: '事件分类' },
            { key: 'description', label: '描述' },
          ]}
          initialData={[
            { id: '1', name: '地缘政治事件', category: '宏观事件', description: '国家间政治冲突或合作' },
            { id: '2', name: '自然灾害事件', category: '突发事件', description: '地震、台风等自然灾害' },
          ]}
        />
      ),
    },
    {
      id: 'event-relation',
      label: '事理关系库',
      content: (
        <OntologyTabContent
          title="事理关系"
          columns={[
            { key: 'name', label: '关系名称' },
            { key: 'logicType', label: '逻辑类型' },
            { key: 'description', label: '描述' },
          ]}
          initialData={[
            { id: '1', name: '导致', logicType: '因果关系', description: '前置事件导致后置事件' },
            { id: '2', name: '顺承', logicType: '时序关系', description: '事件按时间先后发生' },
            { id: '3', name: '条件', logicType: '条件关系', description: '前置事件是后置事件的条件' },
          ]}
        />
      ),
    },
    {
      id: 'event-property',
      label: '事理属性库',
      content: (
        <OntologyTabContent
          title="事理属性"
          columns={[
            { key: 'eventType', label: '事件类型' },
            { key: 'propertyName', label: '属性名称' },
            { key: 'dataType', label: '数据类型' },
          ]}
          initialData={[
            { id: '1', eventType: '通用事件', propertyName: '发生时间', dataType: '日期时间' },
            { id: '2', eventType: '通用事件', propertyName: '涉及主体', dataType: '实体引用' },
            { id: '3', eventType: '通用事件', propertyName: '影响程度', dataType: '枚举(高/中/低)' },
          ]}
        />
      ),
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="px-8 py-6 border-b border-slate-200 bg-white">
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">知识本体管理</h1>
        <p className="text-sm text-slate-500 mt-1">定义和管理知识图谱与事理图谱的本体结构，包括类型、关系和属性。</p>
      </div>
      <div className="flex-1 overflow-hidden p-8">
        <Tabs tabs={tabs} className="bg-white rounded-xl shadow-sm border border-slate-200" />
      </div>
    </div>
  );
}

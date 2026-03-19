'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Database,
  GitMerge,
  CheckCircle,
  HardDrive,
  MessageSquare,
  ChevronDown,
  ChevronRight,
  Network
} from 'lucide-react';
import { useState } from 'react';

const menuItems = [
  {
    title: '知识本体',
    icon: Database,
    href: '/ontology',
  },
  {
    title: '图谱构建',
    icon: GitMerge,
    subItems: [
      { title: '抽取与融合', href: '/construction/extraction' },
      { title: '流程可视化', href: '/construction/visualization' },
    ],
  },
  {
    title: '质量控制流程',
    icon: CheckCircle,
    subItems: [
      { title: '算法复核', href: '/quality/algorithm' },
      { title: '人工复核', href: '/quality/manual' },
    ],
  },
  {
    title: '图谱存储',
    icon: HardDrive,
    href: '/storage',
  },
  {
    title: '智能问答',
    icon: MessageSquare,
    href: '/qa',
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    '图谱构建': true,
    '质量控制流程': true,
  });

  const toggleMenu = (title: string) => {
    setOpenMenus((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800 shrink-0">
      <div className="p-4 flex items-center gap-3 text-white border-b border-slate-800">
        <Network className="w-6 h-6 text-indigo-400" />
        <span className="font-semibold text-lg tracking-tight">图谱系统平台</span>
      </div>
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {menuItems.map((item) => {
            const isActive = item.href === pathname || (item.href === '/ontology' && pathname === '/');
            const hasSubItems = !!item.subItems;
            const isOpen = openMenus[item.title];

            return (
              <li key={item.title}>
                {hasSubItems ? (
                  <div>
                    <button
                      onClick={() => toggleMenu(item.title)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-md hover:bg-slate-800 hover:text-white transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5" />
                        <span>{item.title}</span>
                      </div>
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </button>
                    {isOpen && (
                      <ul className="mt-1 space-y-1 pl-10 pr-2">
                        {item.subItems?.map((sub) => {
                          const isSubActive = pathname === sub.href;
                          return (
                            <li key={sub.title}>
                              <Link
                                href={sub.href}
                                className={cn(
                                  "block px-3 py-2 rounded-md text-sm transition-colors",
                                  isSubActive
                                    ? "bg-indigo-600/20 text-indigo-400 font-medium"
                                    : "hover:bg-slate-800 hover:text-white"
                                )}
                              >
                                {sub.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
                      isActive
                        ? "bg-indigo-600 text-white font-medium"
                        : "hover:bg-slate-800 hover:text-white"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.title}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

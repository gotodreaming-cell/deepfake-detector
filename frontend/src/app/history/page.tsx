'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { tasks } from '@/lib/api';

interface Task {
  id: string;
  file_path: string;
  file_type: string;
  status: string;
  created_at: string;
  result?: {
    is_fake: boolean;
    confidence: number;
  };
}

export default function History() {
  const [taskList, setTaskList] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await tasks.list(1, 20);
        setTaskList(data.tasks);
      } catch (err) {
        console.error('Failed to fetch tasks:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">🛡️</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">深度伪造检测</span>
          </Link>
          <Link href="/upload" className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all">
            新检测
          </Link>
        </div>
      </header>

      {/* History List */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">检测历史</h2>

        {loading ? (
          <p className="text-center text-gray-500">加载中...</p>
        ) : taskList.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">暂无检测记录</p>
            <Link href="/upload" className="text-blue-600 hover:underline">
              开始第一次检测
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {taskList.map((task) => (
              <Link
                key={task.id}
                href={`/result/${task.id}`}
                className="block bg-white rounded-lg shadow p-4 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                      {task.file_type === 'video' ? '🎬' : '🖼️'}
                    </div>
                    <div>
                      <p className="font-medium">
                        {task.file_path.split('/').pop()}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(task.created_at).toLocaleString('zh-CN')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {task.status === 'completed' && task.result && (
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        task.result.is_fake
                          ? 'bg-red-100 text-red-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {task.result.is_fake ? '伪造' : '真实'}
                      </span>
                    )}
                    {task.status === 'pending' && (
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                        等待中
                      </span>
                    )}
                    {task.status === 'processing' && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                        处理中
                      </span>
                    )}
                    <span className="text-gray-400">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { tasks } from '@/lib/api';

interface TaskResult {
  id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  result?: {
    is_fake: boolean;
    confidence: number;
    detection_type: string;
    details: Record<string, any>;
  };
}

export default function ResultPage({ params }: { params: { id: string } }) {
  const [task, setTask] = useState<TaskResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const data = await tasks.get(params.id);
        setTask(data);

        // Poll if still processing
        if (data.status === 'pending' || data.status === 'processing') {
          setTimeout(() => {
            tasks.get(params.id).then(setTask).catch(console.error);
          }, 2000);
        }
      } catch (err) {
        console.error('Failed to fetch task:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">加载中...</p>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">任务未找到</p>
      </div>
    );
  }

  const isComplete = task.status === 'completed';
  const result = task.result;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">🛡️</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">深度伪造检测</span>
          </Link>
        </div>
      </header>

      {/* Result */}
      <main className="max-w-2xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6 text-center">检测结果</h2>

        {task.status === 'pending' || task.status === 'processing' ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-gray-600">分析中...</p>
          </div>
        ) : task.status === 'failed' ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <p className="text-red-500">检测失败，请重试</p>
            <Link href="/upload" className="mt-4 inline-block text-blue-600 hover:underline">
              重新检测
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-8">
            {/* Verdict */}
            <div className="text-center mb-8">
              <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full ${
                result?.is_fake ? 'bg-red-100' : 'bg-green-100'
              }`}>
                <span className={`text-4xl ${result?.is_fake ? '❌' : '✅'}`} />
              </div>
              <h3 className={`text-2xl font-bold mt-4 ${result?.is_fake ? 'text-red-600' : 'text-green-600'}`}>
                {result?.is_fake ? '检测到深度伪造！' : '内容真实'}
              </h3>
            </div>

            {/* Confidence */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>置信度</span>
                <span>{((result?.confidence || 0) * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className={`h-4 rounded-full ${result?.is_fake ? 'bg-red-500' : 'bg-green-500'}`}
                  style={{ width: `${(result?.confidence || 0) * 100}%` }}
                />
              </div>
            </div>

            {/* Details */}
            <div className="border-t pt-6">
              <h4 className="font-semibold mb-2">详细信息</h4>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-600">类型:</dt>
                  <dd className="font-medium">{result?.detection_type}</dd>
                </div>
                {result?.details && Object.entries(result.details).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <dt className="text-gray-600">{key}:</dt>
                    <dd className="font-medium">{String(value)}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Actions */}
            <div className="mt-8 flex gap-4 justify-center">
              <Link
                href="/upload"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                新检测
              </Link>
              <Link
                href="/history"
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                查看历史
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

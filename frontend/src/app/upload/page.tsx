'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { upload, tasks } from '@/lib/api';

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const router = useRouter();

  const handleFile = useCallback((file: File) => {
    setFile(file);
    if (file.type.startsWith('image/')) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);

    try {
      const uploadResult = await upload.file(file);
      const task = await tasks.create(uploadResult.file_path, uploadResult.file_type);
      router.push(`/result/${task.id}`);
    } catch (err) {
      console.error('Upload failed:', err);
      alert('上传失败，请重试');
    } finally {
      setUploading(false);
    }
  };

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
          <div className="flex items-center gap-4">
            <Link href="/history" className="px-4 py-2 text-gray-600 hover:text-blue-600 font-medium transition">
              历史记录
            </Link>
            <Link href="/" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
              返回首页
            </Link>
          </div>
        </div>
      </header>

      {/* Upload Area */}
      <main className="max-w-2xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6 text-center">上传文件进行检测</h2>

        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-12 text-center transition ${
            dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
          }`}
        >
          {preview ? (
            <img src={preview} alt="预览" className="max-h-64 mx-auto rounded-lg" />
          ) : (
            <div className="text-gray-500">
              <p className="mb-2">拖拽文件到此处</p>
              <p className="text-sm">或</p>
            </div>
          )}

          <input
            type="file"
            accept="image/*,video/*"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="mt-4"
          />
        </div>

        {file && (
          <div className="mt-4 text-center">
            <p className="text-gray-600 mb-4">已选择: {file.name}</p>
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-50"
            >
              {uploading ? '上传中...' : '开始检测'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

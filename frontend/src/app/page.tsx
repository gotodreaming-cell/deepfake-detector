'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">🛡️</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              深度伪造检测
            </h1>
          </div>
          <nav className="flex gap-3">
            <Link
              href="/login"
              className="px-5 py-2.5 text-gray-600 hover:text-blue-600 font-medium transition"
            >
              登录
            </Link>
            <Link
              href="/register"
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all"
            >
              免费注册
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                AI 驱动的深度伪造检测
              </div>
              <h2 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                <span className="text-gray-900">智能识别</span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  深度伪造内容
                </span>
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                使用先进的人工智能技术，快速准确地检测图片和视频中的深度伪造内容。
                保护您的信息安全，辨别虚假信息。
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/upload"
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-500/25 hover:-translate-y-0.5 transition-all"
                >
                  开始免费检测
                </Link>
                <Link
                  href="/login"
                  className="px-8 py-4 bg-white text-gray-700 text-lg font-semibold rounded-xl border-2 border-gray-200 hover:border-blue-300 hover:text-blue-600 transition"
                >
                  登录已有账号
                </Link>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">
                      ✅
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">人脸检测</p>
                      <p className="text-sm text-gray-500">识别换脸和表情操纵</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                      🖼️
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">图像取证</p>
                      <p className="text-sm text-gray-500">检测图像篡改和合成</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl">
                      🎬
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">视频分析</p>
                      <p className="text-sm text-gray-500">逐帧深度伪造检测</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">为什么选择我们</h3>
              <p className="text-gray-600 text-lg">专业的深度伪造检测解决方案</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 rounded-2xl bg-gradient-to-b from-blue-50 to-white border border-blue-100">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
                  🚀
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">快速准确</h4>
                <p className="text-gray-600">几秒钟内获得检测结果，准确率高达 95%</p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-gradient-to-b from-purple-50 to-white border border-purple-100">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
                  🔒
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">安全隐私</h4>
                <p className="text-gray-600">您的文件仅用于检测，不会被保存或分享</p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-gradient-to-b from-green-50 to-white border border-green-100">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
                  💡
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">简单易用</h4>
                <p className="text-gray-600">拖拽上传，无需复杂操作即可完成检测</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">🛡️</span>
              </div>
              <span className="text-white font-semibold">深度伪造检测平台</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2026 深度伪造检测平台. 使用 AI 技术守护真实.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

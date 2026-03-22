# Deepfake Detector Platform

深度伪造检测平台 - 面向普通用户的图像/视频深度伪造检测系统。

## 技术栈

- **前端**: Next.js 14 + Tailwind CSS + TypeScript
- **后端**: Python + FastAPI
- **AI服务**: Python + FastAPI (Mock)
- **数据库**: SQLite (开发) / MySQL (生产)

## 项目结构

```
deepfake-detector/
├── frontend/           # Next.js 前端
├── backend/            # FastAPI 后端
├── ai-service/         # AI 检测微服务
└── README.md
```

## 快速开始

### 1. 启动后端

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 2. 启动AI服务

```bash
cd ai-service
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

### 3. 启动前端

```bash
cd frontend
npm install
npm run dev
```

访问:
- 前端: http://localhost:3000
- 后端API: http://localhost:8000
- AI服务: http://localhost:8001
- API文档: http://localhost:8000/docs

## 功能

- [x] 用户注册/登录
- [x] 图片/视频上传
- [x] 深度伪造检测任务
- [x] 检测结果展示
- [x] 历史记录

## 待完成

- [ ] 真实AI模型集成
- [ ] 微信小程序接入
- [ ] 生产环境部署配置

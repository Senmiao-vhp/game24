# 24点游戏 (Game24)

一个基于 Web 的 24 点小游戏，支持多人在线排行榜。

## 功能特点

- 🎮 **经典游戏**：使用四个数字通过加减乘除计算得到 24
- 📈 **难度递增**：随着关卡提升，数字范围逐渐扩大
- 🔢 **分数运算**：支持分数显示（分子在上分母在下格式）
- 👥 **用户系统**：注册、登录、关卡进度保存
- 🏆 **共通排行榜**：所有用户共用的排行榜系统
- 🔒 **管理员权限**：管理员账号可查看答案
- 📱 **响应式设计**：适配不同屏幕尺寸
- 💾 **持久登录**：刷新页面保持登录状态

## 游戏规则

1. 系统随机生成四个数字
2. 通过点击数字和运算符进行组合计算
3. 每次选择两个数字和一个运算符进行运算
4. 最终得到结果为 24 即为过关
5. 每个关卡的数字是固定的（使用关卡号作为随机种子）

### 难度等级

游戏难度随关卡递增：

| 关卡范围 | 数字范围 |
|----------|----------|
| 1-20 | 1-9 |
| 21-50 | 1-13 |
| 51-100 | 1-19 |
| 100+ | 1-29 |

## 安装与运行

### 前端运行（直接打开）
```bash
# 直接在浏览器中打开 index.html
open index.html
```

### 后端运行（需要 Node.js）
```bash
cd backend
npm install
npm start
# 服务运行在 http://localhost:8000
```

## 技术栈

- **前端**: HTML5 + CSS3 + JavaScript (ES6+)
- **后端**: Node.js + Express
- **数据库**: JSON 文件存储（lowdb 风格）
- **密码加密**: bcrypt

## 项目结构

```
game24/
├── index.html          # 游戏主界面
├── backend/
│   ├── server.js       # 后端服务器
│   ├── package.json    # 依赖配置
│   └── db.json         # 用户数据（自动生成）
├── game24.py           # Python 算法实现
└── README.md           # 项目说明
```

## API 接口

| 接口 | 方法 | 描述 |
|------|------|------|
| `/api/register` | POST | 用户注册 |
| `/api/login` | POST | 用户登录 |
| `/api/update-level` | POST | 更新关卡 |
| `/api/leaderboard` | GET | 获取排行榜 |
| `/api/user/:username` | GET | 获取用户信息 |

## 使用说明

### 注册
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{"username": "player1", "password": "123456"}'
```

### 登录
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username": "player1", "password": "123456"}'
```

### 查看排行榜
```bash
curl http://localhost:8000/api/leaderboard
```

## 管理员账号

用户名: `admin`  
密码: 注册时设置

管理员登录后可查看每关的答案。

## 开发说明

1. **修改端口**: 修改 `backend/server.js` 中的 `PORT` 变量
2. **添加新功能**: 在 `index.html` 的 `<script>` 标签中添加代码
3. **修改算法**: 修改 `index.html` 中的 `solve24` 函数

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

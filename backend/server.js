const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

const DB_FILE = path.join(__dirname, 'db.json');

function loadDb() {
    if (fs.existsSync(DB_FILE)) {
        const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
        if (!data.levelStars) data.levelStars = {};
        return data;
    }
    return { users: [], levelStars: {} };
}

function saveDb(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

app.post('/api/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        const db = loadDb();
        const existingUser = db.users.find(u => u.username === username);
        
        if (existingUser) {
            return res.status(400).json({ message: '用户名已存在' });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        db.users.push({ 
            username, 
            password: hashedPassword, 
            level: 1,
            createdAt: new Date().toISOString()
        });
        saveDb(db);
        
        res.json({ message: '注册成功', user: { username, level: 1 } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: '服务器错误' });
    }
});

app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const db = loadDb();
        const user = db.users.find(u => u.username === username);
        
        if (!user) {
            return res.status(400).json({ message: '用户不存在' });
        }
        
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: '密码错误' });
        }
        
        res.json({ message: '登录成功', user: { username: user.username, level: user.level } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: '服务器错误' });
    }
});

app.post('/api/update-level', (req, res) => {
    try {
        const { username, level } = req.body;
        const db = loadDb();
        const user = db.users.find(u => u.username === username);
        
        if (!user) {
            return res.status(400).json({ message: '用户不存在' });
        }
        
        if (level > user.level) {
            user.level = level;
            saveDb(db);
            res.json({ message: '关卡更新成功', user: { username, level } });
        } else {
            res.json({ message: '关卡未更新', user: { username, level: user.level } });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: '服务器错误' });
    }
});

app.get('/api/level-stars', (req, res) => {
    try {
        const db = loadDb();
        res.json(db.levelStars || {});
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: '服务器错误' });
    }
});

app.post('/api/set-level-star', (req, res) => {
    try {
        const { level, stars } = req.body;
        
        if (!level || stars < 0 || stars > 5) {
            return res.status(400).json({ message: '参数错误' });
        }
        
        const db = loadDb();
        if (!db.levelStars) db.levelStars = {};
        
        if (stars === 0) {
            delete db.levelStars[level];
        } else {
            db.levelStars[level] = stars;
        }
        
        saveDb(db);
        
        const sortedLevels = Object.entries(db.levelStars || {})
            .sort((a, b) => a[1] - b[1])
            .map(item => ({ level: parseInt(item[0]), stars: item[1] }));
        
        res.json({ message: '设置成功', levelStars: db.levelStars, sortedLevels });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: '服务器错误' });
    }
});

app.get('/api/sorted-levels', (req, res) => {
    try {
        const db = loadDb();
        const sortedLevels = Object.entries(db.levelStars || {})
            .sort((a, b) => a[1] - b[1])
            .map(item => ({ level: parseInt(item[0]), stars: item[1] }));
        res.json(sortedLevels);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: '服务器错误' });
    }
});

app.get('/api/leaderboard', (req, res) => {
    try {
        const db = loadDb();
        const sortedUsers = [...db.users]
            .filter(u => u.username !== 'admin')
            .sort((a, b) => b.level - a.level)
            .slice(0, 50)
            .map(u => ({ username: u.username, level: u.level }));
        
        res.json(sortedUsers);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: '服务器错误' });
    }
});

app.get('/api/user/:username', (req, res) => {
    try {
        const db = loadDb();
        const user = db.users.find(u => u.username === req.params.username);
        if (!user) {
            return res.status(400).json({ message: '用户不存在' });
        }
        res.json({ username: user.username, level: user.level });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: '服务器错误' });
    }
});

app.use(express.static(path.join(__dirname, '..')));

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
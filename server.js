const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 静态文件服务
app.use(express.static(path.join(__dirname, 'public')));
app.use('/backend', express.static(path.join(__dirname)));

// 数据文件路径
const DATA_FILE = path.join(process.env.DATA_DIR || __dirname, 'data.json');

// 初始化数据文件
function initDataFile() {
  if (!fs.existsSync(DATA_FILE)) {
    const initialData = {
      activationCodes: [],
      customers: []
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
  }
}

// 读取数据
function readData() {
  initDataFile();
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

// 写入数据
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// 生成激活码
function generateActivationCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) {
    if (i > 0) code += '-';
    for (let j = 0; j < 4; j++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  }
  return code;
}

// API 路由

// 生成激活码
app.post('/api/activation/generate', (req, res) => {
  try {
    const { count = 1, type = 'standard', expiresDays = 365 } = req.body;
    const data = readData();
    const codes = [];
    
    for (let i = 0; i < count; i++) {
      let code;
      let isUnique = false;
      
      // 确保激活码唯一
      while (!isUnique) {
        code = generateActivationCode();
        const existing = data.activationCodes.find(c => c.code === code);
        if (!existing) {
          isUnique = true;
        }
      }
      
      const activationCode = {
        code,
        type,
        used: false,
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + expiresDays * 24 * 60 * 60 * 1000).toISOString()
      };
      
      data.activationCodes.unshift(activationCode);
      codes.push(code);
    }
    
    writeData(data);
    
    res.json({
      success: true,
      message: `成功生成 ${codes.length} 个激活码`,
      codes
    });
  } catch (error) {
    console.error('生成激活码失败:', error);
    res.json({ success: false, message: '生成激活码失败' });
  }
});

// 验证激活码
app.post('/api/activation/verify', (req, res) => {
  try {
    const { code, deviceId, phone } = req.body;
    
    if (!code) {
      return res.json({ success: false, message: '请输入激活码' });
    }
    
    const data = readData();
    const activationCode = data.activationCodes.find(c => c.code.toUpperCase() === code.toUpperCase());
    
    if (!activationCode) {
      return res.json({ success: false, message: '激活码无效' });
    }
    
    if (activationCode.used) {
      return res.json({ success: false, message: '激活码已使用' });
    }
    
    // 检查是否过期
    if (activationCode.expiresAt && new Date(activationCode.expiresAt) < new Date()) {
      return res.json({ success: false, message: '激活码已过期' });
    }
    
    // 标记为已使用
    activationCode.used = true;
    activationCode.usedAt = new Date().toISOString();
    activationCode.deviceId = deviceId;
    activationCode.phone = phone;
    
    writeData(data);
    
    res.json({ success: true, message: '激活成功' });
  } catch (error) {
    console.error('验证激活码失败:', error);
    res.json({ success: false, message: '验证激活码失败' });
  }
});

// 获取激活码列表
app.get('/api/activation/list', (req, res) => {
  try {
    const data = readData();
    res.json({
      success: true,
      codes: data.activationCodes
    });
  } catch (error) {
    console.error('获取激活码列表失败:', error);
    res.json({ success: false, message: '获取激活码列表失败' });
  }
});

// 获取统计信息
app.get('/api/activation/stats', (req, res) => {
  try {
    const data = readData();
    const total = data.activationCodes.length;
    const used = data.activationCodes.filter(c => c.used).length;
    const unused = total - used;
    
    res.json({
      success: true,
      stats: {
        total,
        used,
        unused
      }
    });
  } catch (error) {
    console.error('获取统计信息失败:', error);
    res.json({ success: false, message: '获取统计信息失败' });
  }
});

// 添加客户
app.post('/api/customer/add', (req, res) => {
  try {
    const { name, contact, package: pkg, code } = req.body;
    
    if (!name || !contact) {
      return res.json({ success: false, message: '请填写客户姓名和联系方式' });
    }
    
    const data = readData();
    const customer = {
      id: Date.now(),
      name,
      contact,
      package: pkg || 'permanent',
      code,
      purchaseDate: new Date().toLocaleDateString('zh-CN'),
      status: 'unused'
    };
    
    data.customers.unshift(customer);
    writeData(data);
    
    res.json({
      success: true,
      message: '客户添加成功',
      customer
    });
  } catch (error) {
    console.error('添加客户失败:', error);
    res.json({ success: false, message: '添加客户失败' });
  }
});

// 获取客户列表
app.get('/api/customer/list', (req, res) => {
  try {
    const data = readData();
    res.json({
      success: true,
      customers: data.customers
    });
  } catch (error) {
    console.error('获取客户列表失败:', error);
    res.json({ success: false, message: '获取客户列表失败' });
  }
});

// 更新客户状态
app.put('/api/customer/:id/status', (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const data = readData();
    const customer = data.customers.find(c => c.id == id);
    
    if (!customer) {
      return res.json({ success: false, message: '客户不存在' });
    }
    
    customer.status = status;
    writeData(data);
    
    res.json({
      success: true,
      message: '状态更新成功'
    });
  } catch (error) {
    console.error('更新客户状态失败:', error);
    res.json({ success: false, message: '更新客户状态失败' });
  }
});

// 删除客户
app.delete('/api/customer/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    const data = readData();
    data.customers = data.customers.filter(c => c.id != id);
    writeData(data);
    
    res.json({
      success: true,
      message: '客户删除成功'
    });
  } catch (error) {
    console.error('删除客户失败:', error);
    res.json({ success: false, message: '删除客户失败' });
  }
});

// 启动服务器
initDataFile();
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`后台管理页面: http://localhost:${PORT}/backend/admin.html`);
  console.log(`客户管理页面: http://localhost:${PORT}/backend/customer-manager.html`);
});

require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const cors = require('cors');
const Registration = require('./models/Registration');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB connect
async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('กรุณาตั้งค่า MONGO_URI ในไฟล์ .env');
    process.exit(1);
  }
  await mongoose.connect(uri);
  console.log('MongoDB connected');
}
connectDB().catch(err => {
  console.error('เชื่อมต่อฐานข้อมูลล้มเหลว:', err.message);
  process.exit(1);
});

app.post('/api/check', async (req, res) => {
  try {
    const { citizenId } = req.body;
    if (!/^\d{13}$/.test(citizenId)) {
      return res.status(400).json({ error: 'เลขบัตรประชาชนไม่ถูกต้อง' });
    }
    const data = await Registration.findOne({ citizenId });
    if (!data) {
      return res.status(404).json({ error: 'ไม่พบข้อมูลการลงทะเบียน' });
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'เกิดข้อผิดพลาด', detail: err.message });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

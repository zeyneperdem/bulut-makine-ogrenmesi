const express = require('express');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(express.json()); // Gelen JSON verilerini okuyabilmek için

// 1. AWS RDS PostgreSQL Bağlantı Havuzu (Pool) Ayarı
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 5432,
  ssl: { rejectUnauthorized: false } // AWS RDS güvenli bağlantısı için zorunludur
});

// Test Bağlantısı: Veritabanına bağlanabiliyor muyuz kontrol edelim
pool.connect((err, client, release) => {
  if (err) {
    return console.error('AWS RDS bağlantı hatası:', err.stack);
  }
  console.log('AWS RDS PostgreSQL veritabanına başarıyla bağlandı!');
  release();
});

// Tabloyu otomatik oluşturma fonksiyonu
const createTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS analiz_tablosu (
        id SERIAL PRIMARY KEY,
        parametre1 FLOAT NOT NULL,
        parametre2 FLOAT NOT NULL,
        sonuc FLOAT NOT NULL,
        tarih TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("PostgreSQL 'analiz_tablosu' başarıyla oluşturuldu veya zaten var.");
  } catch (err) {
    console.error("Tablo oluşturulurken bir hata meydana geldi:", err);
  }
};

// Fonksiyonu tetikleyin
createTable();

// 2. Veri Ekleme Rotası (POST API)
// Yapay zeka modeli için toplanan verileri AWS'e kaydeder
app.post('/api/veri-ekle', async (req, res) => {
  try {
    const { ozellik1, ozellik2, hedef_etiket } = req.body;
    
    const query = 'INSERT INTO analiz_tablosu (parametre1, parametre2, sonuc) VALUES ($1, $2, $3) RETURNING *';
    const values = [ozellik1, ozellik2, hedef_etiket];
    
    const result = await pool.query(query, values);
    res.status(201).json({ success: true, insertedData: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Veri kaydedilirken bir hata oluştu.' });
  }
});

// 3. API'ı Başlatma
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend API sunucusu ${PORT} portunda çalışıyor.`);
});
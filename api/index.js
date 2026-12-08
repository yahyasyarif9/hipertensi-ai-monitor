// Main API entry point for Vercel Serverless
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

// Import routes dari server
import aiRoutes from '../server/src/routes/ai.routes.js';
import medRoutes from '../server/routes/medRoutes.js';
import readingRoutes from '../server/routes/readingRoutes.js';
import authRoutes from '../server/routes/authRoutes.js';
import iotRoutes from '../server/routes/iot.js';
import { createIotRepository } from '../server/repositories/iotRepository.js';

dotenv.config();

const app = express();
const prisma = new PrismaClient();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api', (req, res) => {
  res.json({
    status: 'OK',
    message: 'API Sistem Pemantauan Hipertensi Berbasis AI - Running on Vercel!',
  });
});

// Demo patient endpoint
app.get('/api/demo-patient', async (req, res) => {
  try {
    let user = await prisma.user.findUnique({
      where: { email: 'budi.demo@hipertensi.id' },
      include: {
        medications: { include: { schedules: true } },
      },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          nama: 'Budi Santoso',
          email: 'budi.demo@hipertensi.id',
          usia: 54,
          tinggi_cm: 168,
          riwayat_penyakit: 'Hipertensi Esensial sejak 2023',
          gaya_hidup: 'Kurang olahraga, sering begadang, suka makanan asin',
          medications: {
            create: {
              nama_obat: 'Amlodipine',
              dosis: '5 mg',
              schedules: {
                create: [{ jam_minum: '08:00' }, { jam_minum: '20:00' }],
              },
            },
          },
        },
        include: {
          medications: { include: { schedules: true } },
        },
      });
    }

    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Register routes
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/meds', medRoutes);
app.use('/api', medRoutes); // for side-effects
app.use('/api/iot', iotRoutes(createIotRepository(prisma)));
app.use('/api', readingRoutes);

// Export for Vercel
export default app;

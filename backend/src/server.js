import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import app from './app.js';
import { checkDatabaseConnection } from './config/supabase.js';
import bcrypt from 'bcryptjs';

const hash = await bcrypt.hash('123456', 10);

console.log(hash);

dotenv.config();

const PORT = process.env.PORT || 3000;

// Serve static frontend build if present
const distPath = path.resolve(process.cwd(), 'dist');
app.use(express.static(distPath));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/api-docs')) {
    return next();
  }
  const indexPath = path.join(distPath, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.status(404).send('NoolNest Express API Server is running.');
    }
  });
});

app.listen(PORT, '0.0.0.0', async () => {
  const dbStatus = await checkDatabaseConnection();

  console.log('========================================');
  console.log('ONLINE BOOK STORE BACKEND');
  console.log('========================================');
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`Swagger: http://localhost:${PORT}/api-docs`);
  if (dbStatus.connected) {
    console.log('Database: Connected to Supabase');
  } else {
    console.log('Database: Connection Failed');
    if (dbStatus.error) {
      console.log(`Error: ${dbStatus.error}`);
    }
  }
  console.log('========================================');
});

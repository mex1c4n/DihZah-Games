import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function setupFontObfuscation(app, publicPath = 'public') {
  const mappingsPath = path.join(__dirname, publicPath);
  
  app.get('/plusjakartasans-obf-mappings.json', (req, res) => {
    const filePath = path.join(mappingsPath, 'plusjakartasans-obf-mappings.json');
    if (fs.existsSync(filePath)) {
      res.sendFile(filePath);
    } else {
      res.status(404).json({ error: 'Mappings not found' });
    }
  });
  
  app.get('/plusjakartasans-obf-reverse-mappings.json', (req, res) => {
    const filePath = path.join(mappingsPath, 'plusjakartasans-obf-reverse-mappings.json');
    if (fs.existsSync(filePath)) {
      res.sendFile(filePath);
    } else {
      res.status(404).json({ error: 'Reverse mappings not found' });
    }
  });
  
  const fontsPath = path.join(__dirname, publicPath, 'fonts');
  if (fs.existsSync(fontsPath)) {
    app.use('/fonts', express.static(fontsPath, {
      setHeaders: (res, path) => {
        if (path.endsWith('.woff') || path.endsWith('.woff2')) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          res.setHeader('Access-Control-Allow-Origin', '*');
        }
      }
    }));
  }
  
  console.log('[FONT OBFUSCATION] Middleware loaded');
}

export default setupFontObfuscation;
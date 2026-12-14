import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sciezkaSentencji = path.join(__dirname, '..', 'dane', 'sentencje.json');

async function wczytajSentencje() {
  const tekst = await fs.readFile(sciezkaSentencji, 'utf8');
  return JSON.parse(tekst);
}

const trasy = express.Router();

trasy.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'test.html'));
});

trasy.get('/api/powitanie', (req, res) => {
  res.send('Witaj z Expressa!');
});

trasy.get('/api/sentencje', async (req, res) => {
  const sentencje = await wczytajSentencje();
  res.json(sentencje);
});

trasy.get('/api/sentencje/:numer', async (req, res) => {
  const sentencje = await wczytajSentencje();
  const tekst = sentencje[Number(req.params.numer)];
  if (tekst === undefined) {
    res.status(404).json({ blad: 'Nie ma sentencji o takim numerze' });
    return;
  }
  res.json({ tekst });
});

trasy.get('/api/losowa', async (req, res) => { 
const sentencje = await wczytajSentencje(); 
const numer = Math.floor(Math.random() * sentencje.length); 
res.json({ numer, tekst: sentencje[numer] }); 
}); 

export default trasy;
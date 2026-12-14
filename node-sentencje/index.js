import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const app = express();

async function wczytajSentencje() {
  const filePath = path.join(__dirname, '..', 'dane', 'sentencje.json');
  const tekst = await fs.readFile(filePath, 'utf8');
  return JSON.parse(tekst);
}

app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  console.log(`2. serwer: przyszło żądanie ${req.method} ${req.url}`);
  res.on('finish', () => {
    console.log(`3. serwer: odpowiedź wysłana, status ${res.statusCode}`);
  });
  next();
});

// Obsługa strony głównej `/` (lub zmień 'test.html' na 'strona.html', jeśli ma to być szablon z ../szablony)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'test.html'));
});

app.get('/api/powitanie', (req, res) => {
  res.send('Witaj z Expressa!');
});

app.get('/api/sentencje', async (req, res) => {
  const sentencje = await wczytajSentencje();
  res.json(sentencje);
});

app.get('/api/sentencje/:numer', async (req, res) => {
  const sentencje = await wczytajSentencje();
  const tekst = sentencje[Number(req.params.numer)];
  if (tekst === undefined) {
    res.status(404).json({ blad: 'Nie ma sentencji o takim numerze' });
    return;
  }
  res.json({ tekst });
});

const server = app.listen(PORT);

server.on('listening', () => {
  console.log(`Serwer działa: http://localhost:${PORT}/`);
});
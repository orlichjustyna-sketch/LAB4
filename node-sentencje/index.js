import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { sledzenie } from './lib/sledzenie.js';
import trasy from './lib/trasy.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const app = express();

app.use(express.static(path.join(__dirname, 'public')));
app.use(sledzenie);
app.use(trasy);

const server = app.listen(PORT);

server.on('listening', () => {
  console.log(`Serwer działa: http://localhost:${PORT}/`);
});
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || process.env.API_PORT || 4000);
const JWT_SECRET = process.env.JWT_SECRET || 'algopath-local-development-secret-change-before-deployment';
const DB_FILE = path.join(__dirname, 'data', 'users.json');
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));

async function readUsers() {
  try { return JSON.parse(await fs.readFile(DB_FILE, 'utf8')); }
  catch { return []; }
}
async function writeUsers(users) {
  await fs.mkdir(path.dirname(DB_FILE), { recursive: true });
  await fs.writeFile(DB_FILE, JSON.stringify(users, null, 2));
}
function publicUser(user) { return { id: user.id, name: user.name, email: user.email }; }
function createToken(user) { return jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' }); }
async function requireAuth(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ message: 'Please sign in to continue.' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const users = await readUsers();
    const user = users.find(item => item.id === payload.sub);
    if (!user) return res.status(401).json({ message: 'Account not found. Please sign in again.' });
    req.user = user;
    next();
  } catch { return res.status(401).json({ message: 'Your session expired. Please sign in again.' }); }
}

app.post('/api/auth/register', async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  if (name.length < 2) return res.status(400).json({ message: 'Enter a name with at least 2 characters.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email address.' });
  if (password.length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
  const users = await readUsers();
  if (users.some(user => user.email === email)) return res.status(409).json({ message: 'An account with this email already exists. Sign in instead.' });
  const user = { id: randomUUID(), name, email, passwordHash: await bcrypt.hash(password, 12), createdAt: new Date().toISOString() };
  users.push(user);
  await writeUsers(users);
  return res.status(201).json({ token: createToken(user), user: publicUser(user) });
});

app.post('/api/auth/login', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const users = await readUsers();
  const user = users.find(item => item.email === email);
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) return res.status(401).json({ message: 'Email or password is incorrect.' });
  return res.json({ token: createToken(user), user: publicUser(user) });
});

app.get('/api/auth/me', requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'AlgoPath API' }));

app.listen(PORT, () => console.log(`AlgoPath API listening on http://localhost:${PORT}`));

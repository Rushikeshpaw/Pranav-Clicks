import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.join(process.cwd(), 'pranav-clicks.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

export default db;

export interface Client {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  client_code: string;
  event_date: string | null;
  event_type: string | null;
  package_type: string | null;
  created_at: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  description: string | null;
  category: string;
  file_name: string;
  file_type: string;
  thumbnail_url: string | null;
  embed_url: string | null;
  is_featured: number;
  is_approved: number;
  view_count: number;
  created_at: string;
}

export interface Review {
  id: number;
  client_name: string;
  client_avatar: string | null;
  content: string;
  rating: number;
  video_id: number | null;
  is_approved: number;
  created_at: string;
}

export interface Booking {
  id: number;
  client_name: string;
  client_email: string | null;
  client_phone: string;
  event_date: string;
  event_type: string;
  package_type: string;
  message: string | null;
  status: string;
  created_at: string;
}

export interface ClientUpload {
  id: number;
  client_id: number;
  file_name: string;
  file_type: string;
  file_url: string;
  uploaded_at: string;
}

export interface QRCode {
  id: number;
  client_id: number;
  token: string;
  file_id: number | null;
  qr_url: string | null;
  expires_at: string;
  created_at: string;
}

export interface Setting {
  key: string;
  value: string;
}

export interface AdminUser {
  id: number;
  username: string;
  password_hash: string;
  created_at: string;
}

// Site Settings
export function getSetting(key: string): string | undefined {
  const setting = db.prepare('SELECT value FROM settings WHERE key = ?').get(key) as Setting | undefined;
  return setting?.value;
}

export function getAllSettings(): Record<string, string> {
  const settings = db.prepare('SELECT key, value FROM settings').all() as Setting[];
  return settings.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {});
}

export function setSetting(key: string, value: string): void {
  db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').run(key, value);
}

// Portfolio
export function getPortfolio(category?: string, approvedOnly = true): PortfolioItem[] {
  let query = 'SELECT * FROM portfolio_items';
  const params: string[] = [];

  if (approvedOnly || category) {
    query += ' WHERE';
    if (approvedOnly) {
      query += ' is_approved = 1';
      params.push('1');
    }
    if (approvedOnly && category && category !== 'all') {
      query += ' AND';
    }
    if (category && category !== 'all') {
      query += ' category = ?';
      params.push(category);
    }
  }

  query += ' ORDER BY created_at DESC';

  if (category && category !== 'all' && !approvedOnly) {
    return db.prepare(query).all(category) as PortfolioItem[];
  }
  if (category && category !== 'all') {
    return db.prepare(query).all(1, category) as PortfolioItem[];
  }
  return db.prepare(query).all() as PortfolioItem[];
}

export function getFeaturedPortfolio(): PortfolioItem[] {
  return db.prepare('SELECT * FROM portfolio_items WHERE is_featured = 1 AND is_approved = 1 ORDER BY created_at DESC').all() as PortfolioItem[];
}

export function getPortfolioById(id: number): PortfolioItem | undefined {
  return db.prepare('SELECT * FROM portfolio_items WHERE id = ?').get(id) as PortfolioItem | undefined;
}

export function createPortfolioItem(item: Omit<PortfolioItem, 'id' | 'created_at' | 'view_count'>): PortfolioItem {
  const stmt = db.prepare(`
    INSERT INTO portfolio_items (title, description, category, file_name, file_type, thumbnail_url, embed_url, is_featured, is_approved)
    VALUES (@title, @description, @category, @file_name, @file_type, @thumbnail_url, @embed_url, @is_featured, @is_approved)
  `);
  const result = stmt.run(item);
  return db.prepare('SELECT * FROM portfolio_items WHERE id = ?').get(result.lastInsertRowid) as PortfolioItem;
}

export function updatePortfolioApproval(id: number, approved: boolean): void {
  db.prepare('UPDATE portfolio_items SET is_approved = ? WHERE id = ?').run(approved ? 1 : 0, id);
}

// Reviews
export function getReviews(approvedOnly = true): Review[] {
  if (approvedOnly) {
    return db.prepare('SELECT * FROM reviews WHERE is_approved = 1 ORDER BY created_at DESC').all() as Review[];
  }
  return db.prepare('SELECT * FROM reviews ORDER BY created_at DESC').all() as Review[];
}

export function createReview(review: Omit<Review, 'id' | 'created_at' | 'is_approved'>): Review {
  const stmt = db.prepare(`
    INSERT INTO reviews (client_name, client_avatar, content, rating, video_id)
    VALUES (@client_name, @client_avatar, @content, @rating, @video_id)
  `);
  const result = stmt.run(review);
  return db.prepare('SELECT * FROM reviews WHERE id = ?').get(result.lastInsertRowid) as Review;
}

export function updateReviewApproval(id: number, approved: boolean): void {
  db.prepare('UPDATE reviews SET is_approved = ? WHERE id = ?').run(approved ? 1 : 0, id);
}

// Bookings
export function createBooking(booking: Omit<Booking, 'id' | 'created_at' | 'status'>): Booking {
  const stmt = db.prepare(`
    INSERT INTO bookings (client_name, client_email, client_phone, event_date, event_type, package_type, message)
    VALUES (@client_name, @client_email, @client_phone, @event_date, @event_type, @package_type, @message)
  `);
  const result = stmt.run(booking);
  return db.prepare('SELECT * FROM bookings WHERE id = ?').get(result.lastInsertRowid) as Booking;
}

export function getBookings(): Booking[] {
  return db.prepare('SELECT * FROM bookings ORDER BY created_at DESC').all() as Booking[];
}

export function updateBookingStatus(id: number, status: string): void {
  db.prepare('UPDATE bookings SET status = ? WHERE id = ?').run(status, id);
}

// Clients
export function getClientByCode(code: string): Client | undefined {
  return db.prepare('SELECT * FROM clients WHERE client_code = ?').get(code) as Client | undefined;
}

export function getClientById(id: number): Client | undefined {
  return db.prepare('SELECT * FROM clients WHERE id = ?').get(id) as Client | undefined;
}

export function createClient(client: Omit<Client, 'id' | 'created_at'>): Client {
  const stmt = db.prepare(`
    INSERT INTO clients (name, email, phone, client_code, event_date, event_type, package_type)
    VALUES (@name, @email, @phone, @client_code, @event_date, @event_type, @package_type)
  `);
  const result = stmt.run(client);
  return db.prepare('SELECT * FROM clients WHERE id = ?').get(result.lastInsertRowid) as Client;
}

// Client Uploads
export function getClientUploads(clientId: number): ClientUpload[] {
  return db.prepare('SELECT * FROM client_uploads WHERE client_id = ? ORDER BY uploaded_at DESC').all(clientId) as ClientUpload[];
}

export function createClientUpload(clientId: number, fileName: string, fileType: string, fileUrl: string): ClientUpload {
  const stmt = db.prepare(`
    INSERT INTO client_uploads (client_id, file_name, file_type, file_url)
    VALUES (?, ?, ?, ?)
  `);
  const result = stmt.run(clientId, fileName, fileType, fileUrl);
  return db.prepare('SELECT * FROM client_uploads WHERE id = ?').get(result.lastInsertRowid) as ClientUpload;
}

// QR Codes
export function createQRCode(clientId: number, token: string, fileId?: number, qrUrl?: string, expiresAt?: string): QRCode {
  const expires = expiresAt || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  const stmt = db.prepare(`
    INSERT INTO qr_codes (client_id, token, file_id, qr_url, expires_at)
    VALUES (?, ?, ?, ?, ?)
  `);
  const result = stmt.run(clientId, token, fileId || null, qrUrl || null, expires);
  return db.prepare('SELECT * FROM qr_codes WHERE id = ?').get(result.lastInsertRowid) as QRCode;
}

export function getQRCodeByToken(token: string): (QRCode & { client: Client }) | undefined {
  const qrCode = db.prepare('SELECT * FROM qr_codes WHERE token = ?').get(token) as QRCode | undefined;
  if (!qrCode) return undefined;

  const client = db.prepare('SELECT * FROM clients WHERE id = ?').get(qrCode.client_id) as Client;
  return { ...qrCode, client };
}

export function getQRCodeByFileId(fileId: number): QRCode | undefined {
  return db.prepare('SELECT * FROM qr_codes WHERE file_id = ? AND expires_at > datetime("now")').get(fileId) as QRCode | undefined;
}

// Admin
export function verifyAdmin(username: string, password: string): AdminUser | undefined {
  const admin = db.prepare('SELECT * FROM admin_users WHERE username = ?').get(username) as AdminUser | undefined;
  if (!admin) return undefined;

  const bcrypt = require('bcryptjs');
  if (bcrypt.compareSync(password, admin.password_hash)) {
    return admin;
  }
  return undefined;
}

export function getAdminById(id: number): AdminUser | undefined {
  return db.prepare('SELECT * FROM admin_users WHERE id = ?').get(id) as AdminUser | undefined;
}

// Portfolio Files
export interface PortfolioFile {
  id: number;
  file_name: string;
  original_name: string;
  file_type: string;
  file_size: number | null;
  mime_type: string | null;
  created_at: string;
}

export function getPortfolioFiles(): PortfolioFile[] {
  return db.prepare('SELECT * FROM portfolio_files ORDER BY created_at DESC').all() as PortfolioFile[];
}

export function createPortfolioFile(file: Omit<PortfolioFile, 'id' | 'created_at'>): PortfolioFile {
  const stmt = db.prepare(`
    INSERT INTO portfolio_files (file_name, original_name, file_type, file_size, mime_type)
    VALUES (@file_name, @original_name, @file_type, @file_size, @mime_type)
  `);
  const result = stmt.run(file);
  return db.prepare('SELECT * FROM portfolio_files WHERE id = ?').get(result.lastInsertRowid) as PortfolioFile;
}

export function getPortfolioFileById(id: number): PortfolioFile | undefined {
  return db.prepare('SELECT * FROM portfolio_files WHERE id = ?').get(id) as PortfolioFile | undefined;
}
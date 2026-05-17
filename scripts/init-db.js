const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, '..', 'pranav-clicks.db');
const db = new Database(dbPath);

// Enable WAL mode
db.pragma('journal_mode = WAL');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS clients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    client_code TEXT UNIQUE NOT NULL,
    event_date TEXT,
    event_type TEXT,
    package_type TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS portfolio_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    file_name TEXT NOT NULL,
    file_type TEXT NOT NULL,
    thumbnail_url TEXT,
    embed_url TEXT,
    is_featured INTEGER DEFAULT 0,
    is_approved INTEGER DEFAULT 0,
    view_count INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_name TEXT NOT NULL,
    client_avatar TEXT,
    content TEXT NOT NULL,
    rating INTEGER DEFAULT 5,
    video_id INTEGER,
    is_approved INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_name TEXT NOT NULL,
    client_email TEXT,
    client_phone TEXT NOT NULL,
    event_date TEXT NOT NULL,
    event_type TEXT NOT NULL,
    package_type TEXT NOT NULL,
    message TEXT,
    status TEXT DEFAULT 'pending',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS client_uploads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER NOT NULL,
    file_name TEXT NOT NULL,
    file_type TEXT NOT NULL,
    file_url TEXT NOT NULL,
    uploaded_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id)
  );

  CREATE TABLE IF NOT EXISTS qr_codes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER NOT NULL,
    token TEXT UNIQUE NOT NULL,
    file_id INTEGER,
    qr_url TEXT,
    expires_at TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id)
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS portfolio_files (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    file_name TEXT NOT NULL,
    original_name TEXT NOT NULL,
    file_type TEXT NOT NULL,
    file_size INTEGER,
    mime_type TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed initial settings
const existingSettings = db.prepare('SELECT COUNT(*) as count FROM settings').get();
if (existingSettings.count === 0) {
  const insertSetting = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?)');

  insertSetting.run('site_name', 'Pranav Clicks');
  insertSetting.run('tagline', 'Capturing Love Stories');
  insertSetting.run('phone', '+91 7498065536');
  insertSetting.run('email', 'pranavclicks008@gmail.com');
  insertSetting.run('address', 'Nanded, Maharashtra, India');
  insertSetting.run('instagram', 'pranav_clicks_008');
  insertSetting.run('facebook', 'PranavClicks');
  insertSetting.run('youtube', '@PranavClicks');
  insertSetting.run('whatsapp', '+91 7498065536');
  insertSetting.run('logo_url', '/assets/logo.png');
  insertSetting.run('hero_video_url', '');
}

// Seed admin user (default: pranav / pranav123)
const existingAdmin = db.prepare('SELECT COUNT(*) as count FROM admin_users').get();
if (existingAdmin.count === 0) {
  const bcrypt = require('bcryptjs');
  const passwordHash = bcrypt.hashSync('pranav123', 10);
  db.prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)').run('pranav', passwordHash);
}

// Seed portfolio items from public/portfolio folder
const portfolioDir = path.join(__dirname, '..', 'public', 'portfolio');
const existingPortfolio = db.prepare('SELECT COUNT(*) as count FROM portfolio_items').get();

if (existingPortfolio.count === 0 && fs.existsSync(portfolioDir)) {
  const files = fs.readdirSync(portfolioDir).filter(f => f.endsWith('.mp4'));
  const insertPortfolio = db.prepare(`
    INSERT INTO portfolio_items (title, description, category, file_name, file_type, is_featured, is_approved)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const categories = ['wedding', 'pre-wedding', 'reception', 'other'];
  files.forEach((file, index) => {
    insertPortfolio.run(
      `Wedding Film ${index + 1}`,
      `Beautiful wedding moments captured`,
      categories[index % categories.length],
      file,
      'video',
      index < 3 ? 1 : 0,
      1
    );
  });
}

// Seed sample reviews
const existingReviews = db.prepare('SELECT COUNT(*) as count FROM reviews').get();
if (existingReviews.count === 0) {
  const insertReview = db.prepare(`
    INSERT INTO reviews (client_name, client_avatar, content, rating, is_approved)
    VALUES (?, ?, ?, ?, ?)
  `);

  insertReview.run(
    'Priya & Rahul',
    null,
    'Amazing work! The team captured our special day perfectly. Highly recommend for anyone looking for quality wedding videography.',
    5,
    1
  );

  insertReview.run(
    'Ananya & Vikram',
    null,
    'Absolutely stunning results! The pre-wedding shoot was magical. Thank you for preserving our memories so beautifully!',
    5,
    1
  );

  insertReview.run(
    'Sneha & Karan',
    null,
    'Best decision we made! The drone shots were breathtaking. Will treasure these videos forever.',
    5,
    1
  );
}

console.log('Database initialized successfully!');
db.close();
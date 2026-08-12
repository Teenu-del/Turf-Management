import Database from 'better-sqlite3';
import path from 'path';

// Connect or create local SQL database file (turf_database.sqlite)
const db = new Database('turf_database.sqlite');

// Initialize SQL Tables
console.log('🗄️ Initializing Turf SQL Database Schema...');

db.exec(`
  CREATE TABLE IF NOT EXISTS players (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    sport TEXT NOT NULL,
    role TEXT,
    batting_style TEXT,
    bowling_style TEXT,
    cric_heroes_verified INTEGER DEFAULT 0,
    cric_heroes_id TEXT,
    stars REAL DEFAULT 3.0,
    status TEXT DEFAULT 'IN',
    payment_status TEXT DEFAULT 'PENDING',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS slots (
    id TEXT PRIMARY KEY,
    turf_name TEXT NOT NULL,
    day TEXT NOT NULL,
    time TEXT NOT NULL,
    status TEXT DEFAULT 'Available',
    booked_by TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS matches (
    id TEXT PRIMARY KEY,
    team_a_score TEXT,
    team_b_score TEXT,
    winner TEXT,
    potm_id TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

console.log('✅ SQL Database Tables Created (players, slots, matches)!');

// Database API helper methods

// 1. Insert new player into SQL Database
export function insertPlayer(player) {
  const stmt = db.prepare(`
    INSERT INTO players (id, name, phone, sport, role, batting_style, bowling_style, cric_heroes_verified, cric_heroes_id, stars, status, payment_status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    player.id || 'p-' + Date.now(),
    player.name,
    player.phone,
    player.sport,
    player.role || 'Player',
    player.battingStyle || '',
    player.bowlingStyle || '',
    player.cricHeroesRegistered ? 1 : 0,
    player.cricHeroesId || '',
    player.stars || 3.0,
    player.status || 'IN',
    player.paymentStatus || 'PENDING'
  );
}

// 2. Fetch all players from SQL Database
export function getAllPlayers() {
  const stmt = db.prepare('SELECT * FROM players ORDER BY stars DESC');
  return stmt.all();
}

// 3. Update player status (IN / OUT)
export function updatePlayerStatus(playerId, status) {
  const stmt = db.prepare('UPDATE players SET status = ? WHERE id = ?');
  stmt.run(status, playerId);
}

// 4. Update player rating
export function updatePlayerRating(playerId, newStars) {
  const stmt = db.prepare('UPDATE players SET stars = ? WHERE id = ?');
  stmt.run(newStars, playerId);
}

// 5. Seed initial players if database is empty
const count = db.prepare('SELECT COUNT(*) as count FROM players').get().count;
if (count === 0) {
  console.log('🌱 Seeding initial player data into SQL Database...');
  insertPlayer({ id: 'p1', name: 'Rahul Sharma', phone: '9876543210', sport: 'Cricket', role: 'All-Rounder', stars: 4.8, cricHeroesRegistered: true, cricHeroesId: 'CH-8921' });
  insertPlayer({ id: 'p2', name: 'Vikram Verma', phone: '9822111223', sport: 'Cricket', role: 'Batsman', stars: 4.2, cricHeroesRegistered: true, cricHeroesId: 'CH-4410' });
  insertPlayer({ id: 'p3', name: 'Arjun Nair', phone: '9711233445', sport: 'Cricket', role: 'Bowler', stars: 4.6, cricHeroesRegistered: true, cricHeroesId: 'CH-7731' });
  insertPlayer({ id: 'p4', name: 'Karthik Raja', phone: '9944566778', sport: 'Cricket', role: 'All-Rounder', stars: 3.9, cricHeroesRegistered: true, cricHeroesId: 'CH-1092' });
  insertPlayer({ id: 'p5', name: 'Deepak Patel', phone: '9311277889', sport: 'Cricket', role: 'Bowler', stars: 4.1, cricHeroesRegistered: true, cricHeroesId: 'CH-5119' });
  insertPlayer({ id: 'p6', name: 'Mohd Rizwan', phone: '9899000112', sport: 'Cricket', role: 'All-Rounder', stars: 4.9, cricHeroesRegistered: true, cricHeroesId: 'CH-9901' });
}

export default db;

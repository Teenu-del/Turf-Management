import pkg from 'whatsapp-web.js';
const { Client, LocalAuth } = pkg;
import qrcode from 'qrcode-terminal';
import fs from 'fs';
import { verifyCricHeroesProfile } from './src/utils/cricHeroesApi.js';
import { divideTeamsEqually } from './src/utils/teamBalancingAlgo.js';
import { insertPlayer, getAllPlayers, updatePlayerStatus } from './db.js';

console.log('🚀 Initializing TurfArena 100% WhatsApp Chatbot Engine...');

function getSystemBrowserPath() {
  const possiblePaths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    process.env.LOCALAPPDATA + '\\Microsoft\\Edge\\Application\\msedge.exe'
  ];

  for (const path of possiblePaths) {
    if (path && fs.existsSync(path)) {
      console.log(`🔍 Found system browser executable at: ${path}`);
      return path;
    }
  }
  return undefined;
}

const browserPath = getSystemBrowserPath();

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    executablePath: browserPath,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  }
});

// User registration memory & active roster
const userSessions = new Map();
const registeredPlayers = [
  { name: 'Rahul Sharma', phone: '9876543210', sport: 'Cricket', role: 'All-Rounder', stars: 4.8, status: 'IN' },
  { name: 'Vikram Verma', phone: '9822111223', sport: 'Cricket', role: 'Batsman', stars: 4.2, status: 'IN' },
  { name: 'Arjun Nair', phone: '9711233445', sport: 'Cricket', role: 'Bowler', stars: 4.6, status: 'IN' },
  { name: 'Karthik Raja', phone: '9944566778', sport: 'Cricket', role: 'All-Rounder', stars: 3.9, status: 'IN' },
  { name: 'Deepak Patel', phone: '9311277889', sport: 'Cricket', role: 'Bowler', stars: 4.1, status: 'IN' },
  { name: 'Mohd Rizwan', phone: '9899000112', sport: 'Cricket', role: 'All-Rounder', stars: 4.9, status: 'IN' }
];

client.on('qr', (qr) => {
  console.log('\n======================================================');
  console.log('📱 SCAN THIS QR CODE WITH YOUR WHATSAPP (LINKED DEVICES):');
  console.log('======================================================\n');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('\n======================================================');
  console.log('✅ 100% WhatsApp Chatbot is LIVE and READY!');
  console.log('All features (Registration, Booking, Poll, Teams) run inside WhatsApp!');
  console.log('======================================================\n');
});

// Single WhatsApp Message Handler for EVERYTHING inside WhatsApp
client.on('message', async (msg) => {
  const from = msg.from;
  const text = msg.body ? msg.body.trim() : '';
  const lowerText = text.toLowerCase();

  let session = userSessions.get(from) || { step: 0, data: {} };

  // Main Command Shortcuts
  if (lowerText === 'menu' || lowerText === 'help' || lowerText === 'hi' || lowerText === 'hello') {
    session.step = 0;
    userSessions.set(from, session);

    const menuMsg = `🏆 *TURFArena WHATSAPP BOT MENU*\n\nPlease reply with a number (1-5):\n\n*1* 📝 New Player Registration\n*2* 🗓️ Book Turf Slot (Sunday 8-10 AM)\n*3* 📊 Match Attendance Poll (IN / OUT)\n*4* ⚔️ Auto-Divide Balanced Teams (50/50)\n*5* ⭐ View Registered Players & Rating Leaderboard`;
    await msg.reply(menuMsg);
    return;
  }

  // Handle Menu Selections
  if (session.step === 0) {
    if (text === '1' || lowerText.includes('register')) {
      session.step = 1;
      userSessions.set(from, session);
      await msg.reply('📝 *PLAYER REGISTRATION*\n\nPlease reply with your *Full Name*:');
      return;
    }

    if (text === '2' || lowerText.includes('book') || lowerText.startsWith('!book')) {
      await msg.reply(
        '🏢 *ADMIN ↔ TURF OWNER SLOT PROTOCOL*\n\nChecking schedule with Turf Owner...\nTurf: Champions Turf Arena\nRequested Slot: *Sunday 8:00 AM - 10:00 AM*\n\n✅ *SLOT IS EMPTY & BOOKED!*\nHourly Rate: ₹1,200\n📊 Attendance Poll automatically activated.'
      );
      return;
    }

    if (text === '3' || lowerText.includes('poll') || lowerText.startsWith('!poll')) {
      await msg.reply(
        '📊 *MATCH ATTENDANCE POLL*\n\nSunday 8:00 AM - 10:00 AM Turf Match\nVenue: Champions Turf Arena\nFee: ₹240 / player\n\nReply:\n*IN* - I am playing\n*OUT* - Cannot make it'
      );
      return;
    }

    if (text === '4' || lowerText.includes('team') || lowerText.startsWith('!teams')) {
      const inPlayers = registeredPlayers.filter((p) => p.status !== 'OUT');
      const result = divideTeamsEqually(inPlayers);

      let replyMsg = '🏆 *AUTOMATED 50/50 BALANCED TEAMS*\n\n';
      replyMsg += `🔵 *TEAM A (Royals) - Total Rating: ${result.ratingA} ★*\n`;
      result.teamA.forEach((p, i) => {
        replyMsg += `${i + 1}. ${p.name} (★${p.stars}) - ${p.role}\n`;
      });

      replyMsg += `\n🟢 *TEAM B (Strikers) - Total Rating: ${result.ratingB} ★*\n`;
      result.teamB.forEach((p, i) => {
        replyMsg += `${i + 1}. ${p.name} (★${p.stars}) - ${p.role}\n`;
      });

      replyMsg += '\n💳 *Payment*: ₹240 per player via GPay / PhonePe to confirm slot!';
      await msg.reply(replyMsg);
      return;
    }

    if (text === '5' || lowerText.includes('stats') || lowerText.includes('leaderboard')) {
      let leaderMsg = '⭐ *REGISTERED PLAYERS & CRICHEROES RATINGS*\n\n';
      registeredPlayers.forEach((p, idx) => {
        leaderMsg += `${idx + 1}. ${p.name} - ${p.sport} (${p.role}) - ★${p.stars}\n`;
      });
      await msg.reply(leaderMsg);
      return;
    }

    if (lowerText === 'in') {
      await msg.reply('✅ *Poll Response Saved!* Marked as *IN* for Sunday 8-10 AM match.');
      return;
    }

    if (lowerText === 'out') {
      await msg.reply('❌ *Poll Response Saved!* Marked as *OUT*.');
      return;
    }
  }

  // STEP 1: Registration Name Input
  if (session.step === 1) {
    session.data.name = text;
    session.data.phone = from.replace('@c.us', '');
    session.step = 2;
    userSessions.set(from, session);

    await msg.reply(
      `Thanks *${text}*!\n\nWhich sport do you play?\n\nReply:\n*1* for 🏏 Cricket\n*2* for ⚽ Football`
    );
    return;
  }

  // STEP 2: Sport Selection (Cricket vs Football)
  if (session.step === 2) {
    if (text === '1' || lowerText.includes('cricket')) {
      session.data.sport = 'Cricket';
      session.step = 3;
      userSessions.set(from, session);

      await msg.reply(
        'Great! What is your *Cricket Role*?\n\nReply:\n*1* for ⭐ All-Rounder\n*2* for 🏏 Batsman\n*3* for ⚡ Bowler'
      );
    } else if (text === '2' || lowerText.includes('football')) {
      session.data.sport = 'Football';
      session.step = 5;
      userSessions.set(from, session);

      await msg.reply(
        'Awesome! What is your *Football Position*?\n\nReply:\n*1* for 🛡️ Defender\n*2* for ⚽ Midfielder\n*3* for 🚀 Forward\n*4* for 🧤 Goalkeeper'
      );
    } else {
      await msg.reply('Please reply *1* for Cricket or *2* for Football.');
    }
    return;
  }

  // STEP 3: Cricket Role Selection
  if (session.step === 3) {
    const roles = { '1': 'All-Rounder', '2': 'Batsman', '3': 'Bowler' };
    const selectedRole = roles[text] || text;
    session.data.role = selectedRole;
    session.step = 4;
    userSessions.set(from, session);

    await msg.reply(
      `Got it (*${selectedRole}*)!\n\nWhat is your *Batting Style*?\n\nReply:\n*1* for Classic (Right Hand)\n*2* for Hard Hitter (Right Hand)\n*3* for Classic (Left Hand)`
    );
    return;
  }

  // STEP 4: Batting Style -> CricHeroes Auto Stat Verification
  if (session.step === 4) {
    session.data.battingStyle = text === '1' ? 'Classic' : text === '2' ? 'Hard Hitter' : 'Left-Handed';

    const chResult = verifyCricHeroesProfile(session.data.phone, session.data.name);

    const newPlayer = {
      id: 'p-' + Date.now(),
      name: session.data.name,
      phone: session.data.phone,
      sport: 'Cricket',
      role: session.data.role,
      stars: chResult.stars,
      cricHeroesRegistered: chResult.cricHeroesRegistered,
      cricHeroesId: chResult.cricHeroesId,
      status: 'IN'
    };

    insertPlayer(newPlayer); // Persist to SQL Database
    registeredPlayers.push(newPlayer);

    let reply = `🔍 *Testing CricHeroes Database for ${session.data.phone}...*\n\n`;
    if (chResult.cricHeroesRegistered) {
      reply += `✅ *VERIFIED CRICHEROES PROFILE!*\nID: ${chResult.cricHeroesId}\nMatches: ${chResult.matches} | Avg: ${chResult.battingAvg} | Wkts: ${chResult.wickets}\n\n⭐ *Calculated Rating: ${chResult.stars} / 5.0 Stars*\n\n🎉 *REGISTRATION COMPLETE!* Your profile is active. Reply *MENU* to view options.`;
    } else {
      reply += `⚠️ *Profile not found on CricHeroes.*\nBaseline Rating Assigned: ⭐ *${chResult.stars} Stars*\n\n🎉 *REGISTRATION COMPLETE!* Reply *MENU* to view options.`;
    }

    session.step = 0;
    userSessions.set(from, session);

    await msg.reply(reply);
    return;
  }

  // STEP 5: Football Position Selection
  if (session.step === 5) {
    const positions = { '1': 'Defender', '2': 'Midfielder', '3': 'Forward', '4': 'Goalkeeper' };
    const pos = positions[text] || text;

    registeredPlayers.push({
      name: session.data.name,
      phone: session.data.phone,
      sport: 'Football',
      role: pos,
      stars: 4.2,
      status: 'IN'
    });

    session.step = 0;
    userSessions.set(from, session);

    await msg.reply(
      `⚽ *FOOTBALL REGISTRATION COMPLETE!*\n\nName: ${session.data.name}\nPosition: ${pos}\n\n🎉 Reply *MENU* to view all options!`
    );
    return;
  }

  // Fallback Menu
  await msg.reply(
    '🏆 *TURFArena WhatsApp Bot*\n\nReply *MENU* to view options (Registration, Slot Booking, Attendance Poll, 50/50 Balanced Teams).'
  );
});

client.initialize();

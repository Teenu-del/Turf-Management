const fs = require('fs');
const path = require('path');

const slidesData = [
  {
    title: "TurfArena - System Overview",
    subtitle: "Automated WhatsApp Chatbot & Turf Management System",
    bullets: [
      "All-in-One system for managing sports turf bookings, player statistics, and revenue.",
      "Integrates directly into WhatsApp so players and ground owners need no extra mobile apps.",
      "Built specifically for Cricket and Football matches."
    ]
  },
  {
    title: "Common Problems Solved",
    subtitle: "Eliminating Daily Operational Friction",
    bullets: [
      "Endless Phone Calls: Turf owners spend hours answering availability calls. TurfArena automates replies 24/7.",
      "Unbalanced Teams: Manual team selection causes 10-0 blowouts. TurfArena splits teams 50/50 evenly.",
      "Payment Friction: Organizers struggle to collect rent from 10-14 players. TurfArena tracks PAID vs PENDING.",
      "Fake Ratings: Players self-declare skill levels. TurfArena syncs official CricHeroes & FootyStats data."
    ]
  },
  {
    title: "Main System Features",
    subtitle: "Core Capabilities & Workflows",
    bullets: [
      "WhatsApp Chatbot Engine: Type 'HI' to view open slots, book grounds, and get instant booking confirmations.",
      "CricHeroes & FootyStats Sync: Official batting average, bowling economy, goals scored, and pass accuracy.",
      "50/50 Smart Team Balancer: Automatically balances player positions and ratings into Team A and Team B.",
      "Auto Cost Split & Payment Badges: Divides ground rent per player with green PAID and red PENDING badges."
    ]
  },
  {
    title: "Turf Owner & Player Benefits",
    subtitle: "Delivering Value to All Stakeholders",
    bullets: [
      "Turf Owners: Zero missed bookings during peak hours, automated slot availability, and income analytics.",
      "Players & Captains: Book in 10 seconds via WhatsApp, enjoy fair matches, and track share payments easily."
    ]
  },
  {
    title: "Future Expansion Roadmap",
    subtitle: "Next Steps for Platform Growth",
    bullets: [
      "Instant UPI QR Payments: Auto-verify payments via UPI payment webhooks.",
      "AI Video Highlights: Automatic video clipping of goals and wickets from turf cameras.",
      "Multi-Turf Portal: Scaling platform support to hundreds of sports turfs across cities."
    ]
  }
];

// Generate PowerPoint HTML/XML format that PowerPoint opens natively as a presentation
let xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="PowerPoint.Show"?>
<html xmlns:v="urn:schemas-microsoft-com:vml"
xmlns:o="urn:schemas-microsoft-com:office:office"
xmlns:p="urn:schemas-microsoft-com:office:powerpoint"
xmlns:oa="urn:schemas-microsoft-com:office:activation"
xmlns="http://www.w3.org/TR/REC-html40">

<head>
<meta http-equiv=Content-Type content="text/html; charset=utf-8">
<meta name=ProgId content=PowerPoint.Slide>
<meta name=Generator content="TurfArena Generator">
<title>TurfArena Presentation</title>
<style>
  body { font-family: Arial, sans-serif; background-color: #0d1117; color: #ffffff; margin: 0; padding: 20px; }
  .slide-box { background-color: #161b22; border: 2px solid #30363d; border-radius: 12px; padding: 30px; margin-bottom: 30px; page-break-after: always; }
  h1 { color: #2ea44f; font-size: 28px; margin-bottom: 5px; }
  h2 { color: #8b949e; font-size: 18px; margin-top: 0; margin-bottom: 20px; border-bottom: 1px solid #30363d; padding-bottom: 10px; }
  ul { line-height: 1.8; font-size: 16px; color: #e6edf3; }
  li { margin-bottom: 12px; }
  .img-box { margin-top: 20px; text-align: center; }
  .img-box img { max-width: 100%; height: auto; border-radius: 8px; border: 1px solid #30363d; }
  .footer { font-size: 12px; color: #8b949e; margin-top: 20px; text-align: right; }
</style>
</head>

<body>
`;

slidesData.forEach((s, idx) => {
  xmlContent += `
  <div class="slide-box">
    <h1>Slide ${idx + 1}: ${s.title}</h1>
    <h2>${s.subtitle}</h2>
    <ul>
      ${s.bullets.map(b => `<li>${b}</li>`).join('\n      ')}
    </ul>
    ${idx === 2 ? `
    <div class="img-box">
      <img src="whatsapp_bot_chat.jpg" alt="WhatsApp Bot Chat Interface Output">
    </div>` : ''}
    <div class="footer">TurfArena System Presentation • Slide ${idx + 1} of ${slidesData.length}</div>
  </div>
  `;
});

xmlContent += `
</body>
</html>
`;

const outputPath = path.join(__dirname, 'TurfArena_Presentation.xml');
fs.writeFileSync(outputPath, xmlContent, 'utf-8');
console.log('PowerPoint XML presentation file written to:', outputPath);

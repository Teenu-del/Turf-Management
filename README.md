# TurfArena - WhatsApp Chatbot & Turf Management System

A full-stack interactive web application simulating a WhatsApp Chatbot for Turf Registration, CricHeroes Stat Verification, Automated Slot Booking, 50/50 Team Balancer, Match Scorecards, and Revenue Analytics.

---

## 🚀 How to Open and Run in VS Code

### Method 1: Opening directly from VS Code
1. Open **Visual Studio Code**.
2. Click **File** ➔ **Open Folder...** (or press `Ctrl + K, Ctrl + O`).
3. Navigate to and select: `C:\Users\ELCOT\Desktop\Turf management`.
4. Open the VS Code terminal:
   - Shortcut: `Ctrl + ~` (or `Ctrl + Shift + \``)
   - Menu: **Terminal** ➔ **New Terminal**
5. Start the development server by running:
   ```bash
   npm run dev
   ```
6. Open your browser to: **`http://localhost:5173/`**

---

### Method 2: Launching from Terminal / Command Prompt
1. Open Command Prompt or PowerShell in your terminal.
2. Run:
   ```bash
   code "C:\Users\ELCOT\Desktop\Turf management"
   ```
3. Inside VS Code terminal, run:
   ```bash
   npm run dev
   ```

---

## 📱 How to Run the Real WhatsApp Bot (Connect your WhatsApp)

1. Open VS Code terminal (`Ctrl + ~`).
2. Run the command:
   ```bash
   npm run bot
   ```
3. A **QR code** will appear directly in your VS Code terminal output!
4. Open WhatsApp on your phone:
   - Go to **Settings** ➔ **Linked Devices** ➔ **Link a Device**.
   - Scan the QR code in the VS Code terminal.
5. Your WhatsApp is now connected! Anyone who sends **`HI`** to your WhatsApp number will interact with the real Turf Registration Bot!

---

## 🛠️ Available Scripts
- `npm run dev`: Starts the web application dashboard at `http://localhost:5173/`
- `npm run bot`: Connects real WhatsApp account & runs automated WhatsApp bot
- `npm run build`: Bundles the app for production

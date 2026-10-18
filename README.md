# ⚡ ApexHabit OS
### *The Superhuman Habit Tracker & Anti-Procrastination Operating System*

> **Turn procrastination into relentless execution.** Built as a Progressive Web App (PWA) with tactile dopamine mechanics, calendar integration, lock-screen phone notifications, and the exact monthly spreadsheet master grid from your productivity protocol.

---

## 🎯 Project Name Rationale: ApexHabit OS

After evaluating names like *NeuroForge*, *KaizenFlow*, and *HyperTrack*, **ApexHabit OS** was chosen because:
1. **Psychological Framing**: Procrastinators don't need another passive checklist; they need an **Operating System (OS)** that removes cognitive friction and decision paralysis.
2. **"Apex" Mindset**: Signals peak human performance, shifting identity from a "recovering procrastinator" to someone functioning at the highest level.
3. **Dual Superpowers**: Bridges the bird's-eye **Monthly Master Grid** (exact replication of your Google Sheet) with high-intensity **Superhuman Focus** execution.

---

## 🚀 Key Features

### 1. 📊 Monthly Master Grid (Spreadsheet Elevation)
- **Faithful Replication**: Directly reproduces your reference Google Sheet with **Week 1 to Week 5 color bands** (Rose, Yellow, Peach, Green, Blue).
- **Interactive Daily Progress Chart**: Visual bar graph dynamically displaying your completion percentage across all 30/31 days of the month.
- **Daily Checkbox Matrix**: 1-click completion for any day with instant recalculations.
- **Monthly Progress Statistics**: Real-time tracking of **GOAL**, **PERCENTAGE**, and **COUNT** per habit.

### 2. ⚡ Anti-Procrastination "PANIC / UNSTUCK" Circuit
- **Phase 1: 4-7-8 Physiological Reset**: Interactive expanding breathwork animation that down-regulates amygdala cortisol hijack.
- **Phase 2: The 2-Minute Rule Starter**: Shrinks intimidating tasks into friction-free micro-steps (e.g. *"Read just 1 page"*, *"Write 3 sentences"*, *"Fill 1 glass of water"*).
- **Phase 3: 120-Second Sprint**: Live countdown with optional **40Hz Gamma wave** audio stimulation to kickstart momentum.

### 3. 🧠 Built-In Focus Timer & Ambient Generator (100% Offline)
- Direct link to timed habits (30m Reading, 25m Writing, 15m Speaking, 45m Client Hunting).
- Web Audio API synthesizer for:
  - **Brown Noise**: Deep calming frequency for ADHD and overactive minds.
  - **40Hz Binaural Beats**: Gamma wave stimulation for peak focus and alertness.
- Tibetan singing bowl bell on completion.

### 4. 📅 Smart Calendar Integration
- **1-Click Google Calendar Sync**: Generates instant pre-filled daily recurring events with micro-step descriptions and notification triggers.
- **Export .ics Calendar Feed**: Download standard RFC 5545 `.ics` file for automatic import into **Apple Calendar (iPhone/Mac)**, **Google Calendar**, and **Outlook** with active 10-minute alarms (`VALARM`).
- **Visual Time-Blocking View**: Chronological daily schedule from morning routine to evening wind-down.

### 5. 📱 Phone Notifications & PWA Support
- **Progressive Web App**: Install directly on iOS (Safari: *Share &rarr; Add to Home Screen*) or Android (Chrome: *Install App*).
- **Web Push Notifications**: Lock-screen alerts with test notification dispatch button and customizable morning, midday, and evening triggers.

### 6. 🎮 Gamified Dopamine Rewards
- Real-time XP tracking (+50 XP per habit, +75 XP for sprints, +200 XP for 100% daily conquest).
- Levels: *Dopamine Detective* &rarr; *Momentum Builder* &rarr; *Disciplined Monk* &rarr; *Focus Machine* &rarr; *Apex Superhuman*.
- **Streak Shields**: 2 monthly streak freezes to protect your streak from accidental breaks and eliminate the "relapse effect".

---

## 📋 Preloaded Habit Protocol

| # | Protocol | Category | Mode | Target / Details |
|---|---|---|---|---|
| **1** | Wake up at 7:30 AM | Morning | Checkbox | 07:30 AM anchor |
| **2** | No activity for 10 mins after waking up | Mindfulness | Timer | 10 mins silence (zero phone) |
| **3** | Drink one glass of water after waking up | Morning | Checkbox | 500ml hydration |
| **4** | Make my bed | Morning | Checkbox | First discipline win |
| **5** | Listen to an English podcast | Skill | Timer | 20 mins active listening |
| **6** | Writing practice (English) | Skill | Timer | 25 mins deliberate practice |
| **7** | Speaking practice (English) | Skill | Timer | 15 mins vocal shadowing |
| **8** | Read a book for 30 minutes | Skill | Timer | 30 mins deep reading |
| **9** | English grammar | Skill | Timer | 20 mins structure & syntax |
| **10** | Client Hunting | Career | Timer | 45 mins outreach & sales |
| **11** | No masturbation | Fortitude | Checkbox | Dopamine retention streak |
| **12** | Only 1 cigarette | Health | Counter | Harm reduction limit (&le; 1) |

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run production build & verify
npm run build
```

---

## 🚀 Vercel Initial Deployment Guide

### Option A: 1-Click Deployment via Vercel CLI

```bash
# 1. Install Vercel CLI (if not already installed)
npm i -g vercel

# 2. Deploy directly from the project directory
vercel

# Follow prompts:
# ? Set up and deploy? [Y]
# ? Which scope do you want to deploy to? (Your account)
# ? Link to existing project? [N]
# ? What's your project's name? apexhabit-os
# ? In which directory is your code located? ./
# Vercel will automatically detect Vite and outputDirectory: dist using vercel.json!
```

### Option B: Deploy via GitHub (Recommended for automatic CI/CD)

1. Create a new repository on [GitHub](https://github.com/new).
2. Push this local repository to GitHub:
   ```bash
   git remote add origin https://github.com/<your-username>/apexhabit-os.git
   git branch -M main
   git push -u origin main
   ```
3. Go to [Vercel Dashboard](https://vercel.com/new).
4. Click **Import** next to your `apexhabit-os` repository.
5. Vercel will read `vercel.json` automatically. Click **Deploy**.
6. Your app is live with SSL, global CDN, and PWA capabilities!

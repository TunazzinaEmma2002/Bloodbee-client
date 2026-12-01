<div align="center">

# 🐝 BloodBee

### Join the Hive. Save a Life.

A blood donation platform for Bangladesh that connects donors, patients, blood banks and organizations in one place.

[**Live Website**](https://bloodbee-client.vercel.app) · [**API Server**](https://bloodbee-server.vercel.app) · [**Server Repository**](https://github.com/TunazzinaEmma2002/Bloodbee-server)

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel)

</div>

---

## 👩‍💻 Our Team

This is a group project built by three students.

| | Name | Contribution |
|---|---|---|
| 🐝 | **Tunazzina Rahman** | _write your part here_ |
| 🐝 | **Nabila Nusrat** | _write your part here_ |
| 🐝 | **Farhana Bashir** | _write your part here_ |

---

## ✨ What is BloodBee?

In an emergency, families search Facebook groups and call random numbers. Information is scattered and unverified.
BloodBee puts **donors, blood requests, blood banks and donation campaigns** in one searchable website, with accounts and an admin who verifies donors and payments.

### Four types of users

| Role | What they can do |
|---|---|
| **Donor** | Register with blood group and area, appear in search, respond to requests, earn Honey Points, get thank-you notes and ratings |
| **Needs blood** | Post blood requests, see available donors, contact them (phone is shown after login), close the request when done |
| **Organization** | Create donation campaigns with a banner photo and manage them |
| **Admin** | Verify payments and donors, record real donations (+50 Honey Points), manage blood banks and users |

### Features

- 🔐 Register and login (JWT stored in an **HTTPOnly cookie**, passwords hashed with bcrypt)
- 🔎 Find donors by name, blood group, district and area. Phone numbers are hidden until login
- 🚨 Blood requests with an urgent flag and an "I'm Available" button
- 📣 Donation campaigns with banner upload and one-click registration
- 🏥 Blood bank directory
- 🖼️ Gallery and profile photo upload (ImgBB)
- 💛 Honey Points reward system, thank-you notes and ratings
- 💸 Support the platform with **bKash / Nagad** (Send Money + TrxID, verified by an admin)
- 🛡️ Admin panel for payments, users and blood banks
- 🌙 Dark and light mode, saved in the browser
- 🩸 Blood-drop click effect, heartbeat line and animated live counters (respects reduced-motion)
- 📱 Responsive on phone, tablet and desktop

---

## 🧱 Tech Stack

| Part | Technology |
|---|---|
| Client | Next.js 16 (App Router), React 19, plain CSS |
| Server | Node.js, Express 5 ([separate repo](https://github.com/TunazzinaEmma2002/Bloodbee-server)) |
| Database | MongoDB Atlas |
| Auth | bcrypt + JWT (HTTPOnly cookie) |
| Images | ImgBB API |
| Hosting | Vercel (client and server are two projects) |

### How the client talks to the server

```
Browser → Next.js client → /api/proxy → Express server → MongoDB Atlas
                         ↘ /api/upload → ImgBB (returns an image link)
```

The browser only calls its own Next.js domain. `/api/proxy` reads the login cookie and adds an `Authorization` header before forwarding the request, so there are no CORS or cross-site cookie problems.

---

## 🚀 Run it locally

You need Node.js 18+ and the running server (see the server repository).

```bash
git clone https://github.com/TunazzinaEmma2002/Bloodbee-client.git
cd Bloodbee-client
npm install
cp .env.example .env.local     # then fill the values below
npm run dev                    # http://localhost:3000
```

### Environment variables (`.env.local`)

| Key | Example | Meaning |
|---|---|---|
| `SERVER_URL` | `http://localhost:5000` | Address of the Express server (no trailing `/`) |
| `IMGBB_KEY` | `your_imgbb_key` | Free key from [api.imgbb.com](https://api.imgbb.com). Used on the server side only |

> `.env.local` is in `.gitignore`. Never push secrets to GitHub.

---

## 🔑 Demo accounts

These accounts are sample data on the live site. Password for all of them: **`BloodBee123`**

| Role | Login |
|---|---|
| Donor | `rahim@bloodbee.bd` |
| Donor | `ayesha@bloodbee.bd` |
| Needs blood | `user@bloodbee.bd` |
| Organization | `org@bloodbee.bd` |
| Admin | _kept private. Ask the team for access._ |

---

## 💳 About the payment flow

Real bKash and Nagad payment gateways need a registered business (merchant account). Until then we use the normal **Send Money** flow:

1. The supporter sends money to the platform's bKash or Nagad number.
2. They copy the **TrxID** from the confirmation SMS and submit it on the Support page.
3. The server validates it and rejects duplicate TrxIDs.
4. An admin compares it with the SMS and presses **Verify**. Only verified payments count in the total raised.

---

## 📁 Project structure

```
app/
  page.js              Home (hero, live stats, featured donors)
  donors/  requests/  campaigns/  banks/  gallery/  donate/  location/
  login/  register/  dashboard/  admin/
  api/
    auth/              login, register, logout (set/clear the cookie)
    proxy/[...path]/   forwards requests to the Express server
    upload/            sends images to ImgBB
components/            Header, Footer, DonorCard, RequestCard, ImageUpload, effects
lib/                   api helper, hooks
```

---

## 🛠️ Tools and acknowledgements

- Original static front end (HTML, CSS, JavaScript) designed by the team.
- The full-stack version was developed with the help of an AI assistant (Claude by Anthropic). The team set up the database and deployments, tested the features and prepared the project documentation.
- Icons by Font Awesome, fonts by Google Fonts (Baloo 2, Work Sans), image hosting by ImgBB.

---

## 🔮 Future work

- Phone (OTP) verification and password reset
- SMS or push alert to matching donors when a request is posted
- Map with distance search
- Real bKash / Nagad gateway
- Change-password page

---

<div align="center">

Made with 🐝 and ❤️ in Bangladesh by **Tunazzina Rahman**, **Nabila Nusrat** and **Farhana Bashir**

</div>

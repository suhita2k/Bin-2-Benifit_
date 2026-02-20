# 🌍 Bin 2 Benefit (B2B)

<div align="center">

![B2B Logo](https://img.shields.io/badge/B2B-Bin%202%20Benefit-22c55e?style=for-the-badge&logo=recycle&logoColor=white)

### **Smart Waste Reward & Collection Ecosystem**

*"Recycle Smart. Earn Green. Live Clean."*

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Architecture](#-architecture) • [API](#-api-documentation) • [Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Vision](#-vision)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
- [Database Schema](#-database-schema)
- [API Documentation](#-api-documentation)
- [User Roles](#-user-roles)
- [Screenshots](#-screenshots)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🌟 Overview

**Bin 2 Benefit (B2B)** is a comprehensive, production-grade, scalable web platform that transforms urban waste management into a reward-driven, data-powered, intelligent digital ecosystem. 

The platform combines **sustainability, AI, IoT, governance, rewards, and automation** to create the future of urban waste management, making it perfect for smart city initiatives.

### Key Highlights

- 🎯 **QR-based waste disposal** with instant credit rewards
- 📍 **Live GPS tracking** of waste bins and collectors
- 🧠 **AI-ready architecture** for waste classification
- 💰 **Digital wallet** with redeemable rewards
- 📊 **Real-time analytics** and ESG dashboards
- 🔐 **Multi-role access control** (Citizen, Moderator, Collector, Admin)

---

## 🎯 Vision

> Create a smart city–ready ecosystem that transforms waste into **data, rewards, automation, and impact**, combining sustainability, technology, governance, and citizen participation into one unified digital platform.

---

## ✨ Features

### 👤 For Citizens (Users)

| Feature | Description |
|---------|-------------|
| 📱 **QR Scan** | Scan EcoBin QR codes to log waste disposal |
| 💳 **Digital Wallet** | Earn and manage green credits |
| 🎁 **Rewards Store** | Redeem credits for vouchers and coupons |
| 📊 **Impact Dashboard** | Track personal environmental impact |
| 🏆 **Green Badges** | Earn achievements for sustainable behavior |
| 🌱 **Carbon Footprint** | Monitor CO₂ savings from recycling |
| 📜 **Transaction History** | Complete disposal and reward history |

### 🔍 For Moderators (Field Officers)

| Feature | Description |
|---------|-------------|
| ✅ **Verification Panel** | Validate user transactions |
| 🚨 **Fraud Detection** | Monitor suspicious activities |
| 📈 **Area Analytics** | Zone-wise performance metrics |
| 📋 **Report Generation** | Export operational reports |
| 🗑️ **Bin Management** | Monitor bin status in assigned zones |
| 📝 **Audit Logs** | Complete activity trail |

### 🚛 For Collectors (Waste Pickup Agents)

| Feature | Description |
|---------|-------------|
| 🗺️ **Live Map View** | Real-time bin locations with Leaflet maps |
| 📍 **GPS Navigation** | Smart routing to bins |
| 🔔 **Smart Alerts** | Priority notifications for full bins |
| 📋 **Task Management** | Assigned collection tasks |
| 📸 **Proof System** | Photo and QR verification |
| ⏰ **Shift Panel** | Schedule and duty management |
| 🛣️ **Route Optimization** | Efficient collection paths |

### 🧠 For Administrators

| Feature | Description |
|---------|-------------|
| 📊 **System Dashboard** | Complete platform overview |
| 👥 **User Management** | CRUD for all user roles |
| 🗑️ **Bin Management** | Monitor all EcoBins citywide |
| 💰 **Credit Policies** | Configure reward economy |
| 📈 **Analytics** | Advanced metrics and charts |
| 🔐 **Access Control** | Role-based permissions |
| 📋 **System Logs** | Real-time activity monitoring |
| ⚙️ **Settings** | Platform configuration |

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| ![React](https://img.shields.io/badge/-React%2018-61DAFB?style=flat-square&logo=react&logoColor=black) | UI Framework |
| ![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) | Type Safety |
| ![Tailwind CSS](https://img.shields.io/badge/-Tailwind%20CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white) | Styling |
| ![Vite](https://img.shields.io/badge/-Vite-646CFF?style=flat-square&logo=vite&logoColor=white) | Build Tool |
| ![Zustand](https://img.shields.io/badge/-Zustand-433D37?style=flat-square) | State Management |
| ![React Router](https://img.shields.io/badge/-React%20Router-CA4245?style=flat-square&logo=react-router&logoColor=white) | Routing |
| ![Recharts](https://img.shields.io/badge/-Recharts-22B5BF?style=flat-square) | Data Visualization |
| ![Leaflet](https://img.shields.io/badge/-Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white) | Interactive Maps |
| ![Lucide](https://img.shields.io/badge/-Lucide%20Icons-F56565?style=flat-square) | Icon Library |

### Backend (Recommended Stack)

| Technology | Purpose |
|------------|---------|
| ![Node.js](https://img.shields.io/badge/-Node.js-339933?style=flat-square&logo=node.js&logoColor=white) | Runtime |
| ![Express](https://img.shields.io/badge/-Express.js-000000?style=flat-square&logo=express&logoColor=white) | API Framework |
| ![MongoDB](https://img.shields.io/badge/-MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white) | Database |
| ![JWT](https://img.shields.io/badge/-JWT-000000?style=flat-square&logo=json-web-tokens&logoColor=white) | Authentication |
| ![Socket.IO](https://img.shields.io/badge/-Socket.IO-010101?style=flat-square&logo=socket.io&logoColor=white) | Real-time Updates |
| ![Redis](https://img.shields.io/badge/-Redis-DC382D?style=flat-square&logo=redis&logoColor=white) | Caching |

### Infrastructure

| Technology | Purpose |
|------------|---------|
| ![Docker](https://img.shields.io/badge/-Docker-2496ED?style=flat-square&logo=docker&logoColor=white) | Containerization |
| ![Nginx](https://img.shields.io/badge/-Nginx-009639?style=flat-square&logo=nginx&logoColor=white) | Reverse Proxy |
| ![AWS](https://img.shields.io/badge/-AWS-232F3E?style=flat-square&logo=amazon-aws&logoColor=white) | Cloud Hosting |
| ![GitHub Actions](https://img.shields.io/badge/-GitHub%20Actions-2088FF?style=flat-square&logo=github-actions&logoColor=white) | CI/CD |

---

## 🚀 Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/bin2benefit.git

# Navigate to project directory
cd bin2benefit

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000/api
VITE_MAP_TILE_URL=https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png
VITE_DEFAULT_LAT=19.0760
VITE_DEFAULT_LNG=72.8777
```

---

## 📖 Usage

### Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| 👤 Citizen | `user@b2b.com` | `demo123` |
| 🔍 Moderator | `moderator@b2b.com` | `demo123` |
| 🚛 Collector | `collector@b2b.com` | `demo123` |
| 🧠 Admin | `admin@b2b.com` | `demo123` |

### User Workflow

```
1. Register/Login as Citizen
2. Find nearest EcoBin
3. Scan QR Code on bin
4. Select waste type
5. Earn green credits
6. Redeem rewards from store
```

### Collector Workflow

```
1. Login as Collector
2. View assigned bins on map
3. Navigate to full bins
4. Collect waste
5. Upload proof (photo + QR)
6. Mark bin as collected
```

---

## 📁 Project Structure

```
bin2benefit/
├── 📁 public/
│   └── vite.svg
├── 📁 src/
│   ├── 📁 components/
│   │   └── SharedComponents.tsx    # Reusable UI components
│   ├── 📁 pages/
│   │   ├── AuthPages.tsx           # Login/Register pages
│   │   ├── UserPages.tsx           # Citizen dashboard pages
│   │   ├── ModeratorPages.tsx      # Moderator dashboard pages
│   │   ├── CollectorPages.tsx      # Collector dashboard pages
│   │   └── AdminPages.tsx          # Admin dashboard pages
│   ├── 📁 store/
│   │   └── store.ts                # Zustand state management
│   ├── 📁 types/
│   │   └── index.ts                # TypeScript interfaces
│   ├── 📁 data/
│   │   └── mockData.ts             # Demo data
│   ├── App.tsx                     # Main application component
│   ├── main.tsx                    # Entry point
│   └── index.css                   # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🏗️ Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐│
│  │   Citizen   │  │  Moderator  │  │  Collector  │  │  Admin  ││
│  │     App     │  │     App     │  │     App     │  │   App   ││
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └────┬────┘│
└─────────┼────────────────┼────────────────┼──────────────┼──────┘
          │                │                │              │
          └────────────────┴────────────────┴──────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                        API GATEWAY                               │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                    Authentication Layer                      ││
│  │                    (JWT + Role-based)                        ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SERVICE LAYER                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────────┐│
│  │   User   │  │   Bin    │  │  Reward  │  │    Collection    ││
│  │ Service  │  │ Service  │  │ Service  │  │     Service      ││
│  └──────────┘  └──────────┘  └──────────┘  └──────────────────┘│
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────────┐│
│  │Analytics │  │  Fraud   │  │  Wallet  │  │   Notification   ││
│  │ Service  │  │ Service  │  │ Service  │  │     Service      ││
│  └──────────┘  └──────────┘  └──────────┘  └──────────────────┘│
└─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                       DATA LAYER                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │   MongoDB    │  │    Redis     │  │   File Storage       │  │
│  │  (Primary)   │  │   (Cache)    │  │   (S3/CloudStorage)  │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────────┐│
│  │  Google  │  │   IoT    │  │ Payment  │  │    SMS/Email     ││
│  │   Maps   │  │ Sensors  │  │ Gateway  │  │     Service      ││
│  └──────────┘  └──────────┘  └──────────┘  └──────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

### Smart Bin Flow

```
┌────────────┐     ┌────────────┐     ┌────────────┐     ┌────────────┐
│  Bin Full  │────▶│   Server   │────▶│   Alert    │────▶│  Collector │
│  (Sensor)  │     │   Update   │     │  Trigger   │     │  Notified  │
└────────────┘     └────────────┘     └────────────┘     └─────┬──────┘
                                                               │
┌────────────┐     ┌────────────┐     ┌────────────┐          │
│  Analytics │◀────│   Status   │◀────│    QR      │◀─────────┘
│   Update   │     │   Update   │     │  Verify    │
└────────────┘     └────────────┘     └────────────┘
```

---

## 🗃️ Database Schema

### Entity Relationship Diagram

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│      USERS      │       │   TRANSACTIONS  │       │      BINS       │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id (PK)         │──────▶│ id (PK)         │◀──────│ id (PK)         │
│ name            │       │ user_id (FK)    │       │ name            │
│ email           │       │ bin_id (FK)     │       │ location        │
│ password        │       │ waste_type      │       │ latitude        │
│ role            │       │ weight          │       │ longitude       │
│ credits         │       │ credits_earned  │       │ fill_level      │
│ total_recycled  │       │ timestamp       │       │ status          │
│ carbon_saved    │       │ status          │       │ last_collected  │
│ created_at      │       │ verified_by     │       │ assigned_zone   │
└─────────────────┘       └─────────────────┘       └─────────────────┘
         │                                                   │
         │                                                   │
         ▼                                                   ▼
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│     REWARDS     │       │   REDEMPTIONS   │       │   COLLECTORS    │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id (PK)         │◀──────│ id (PK)         │       │ id (PK)         │
│ name            │       │ user_id (FK)    │       │ user_id (FK)    │
│ description     │       │ reward_id (FK)  │       │ assigned_zone   │
│ credit_cost     │       │ credits_used    │       │ vehicle_id      │
│ category        │       │ timestamp       │       │ live_location   │
│ stock           │       │ status          │       │ duty_status     │
│ image_url       │       └─────────────────┘       │ shift_start     │
│ active          │                                 │ shift_end       │
└─────────────────┘                                 └─────────────────┘
```

### Collections/Tables

#### Users
```typescript
{
  id: ObjectId,
  name: string,
  email: string,
  password: string (hashed),
  role: 'user' | 'moderator' | 'collector' | 'admin',
  credits: number,
  totalRecycled: number,
  carbonSaved: number,
  badges: string[],
  createdAt: Date,
  updatedAt: Date
}
```

#### Bins
```typescript
{
  id: ObjectId,
  name: string,
  location: {
    address: string,
    latitude: number,
    longitude: number
  },
  fillLevel: number,
  status: 'active' | 'maintenance' | 'offline',
  lastCollected: Date,
  assignedZone: string,
  assignedCollector: ObjectId
}
```

#### Transactions
```typescript
{
  id: ObjectId,
  userId: ObjectId,
  binId: ObjectId,
  wasteType: 'plastic' | 'paper' | 'glass' | 'metal' | 'organic' | 'ewaste',
  weight: number,
  creditsEarned: number,
  timestamp: Date,
  status: 'pending' | 'verified' | 'rejected',
  verifiedBy: ObjectId
}
```

---

## 📡 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/logout` | User logout |
| POST | `/api/auth/refresh` | Refresh JWT token |
| GET | `/api/auth/me` | Get current user |

### User Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/profile` | Get user profile |
| PUT | `/api/users/profile` | Update profile |
| GET | `/api/users/wallet` | Get wallet balance |
| GET | `/api/users/transactions` | Get transaction history |
| GET | `/api/users/badges` | Get earned badges |

### Bin Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/bins` | Get all bins |
| GET | `/api/bins/:id` | Get bin details |
| POST | `/api/bins/scan` | Scan bin QR |
| POST | `/api/bins/dispose` | Record disposal |
| PUT | `/api/bins/:id/status` | Update bin status |

### Reward Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/rewards` | Get all rewards |
| GET | `/api/rewards/:id` | Get reward details |
| POST | `/api/rewards/redeem` | Redeem reward |
| GET | `/api/rewards/history` | Redemption history |

### Collector Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/collector/tasks` | Get assigned tasks |
| PUT | `/api/collector/tasks/:id` | Update task status |
| POST | `/api/collector/collect` | Mark bin collected |
| POST | `/api/collector/proof` | Upload collection proof |
| PUT | `/api/collector/location` | Update live location |

### Admin Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/users` | Get all users |
| POST | `/api/admin/users` | Create user |
| PUT | `/api/admin/users/:id` | Update user |
| DELETE | `/api/admin/users/:id` | Delete user |
| GET | `/api/admin/analytics` | Get system analytics |
| GET | `/api/admin/logs` | Get system logs |

---

## 👥 User Roles

### Role Hierarchy

```
                    ┌─────────────────┐
                    │      ADMIN      │
                    │  (Full Access)  │
                    └────────┬────────┘
                             │
            ┌────────────────┼────────────────┐
            ▼                ▼                ▼
    ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
    │  MODERATOR   │ │  COLLECTOR   │ │    USER      │
    │ (Supervisor) │ │   (Agent)    │ │  (Citizen)   │
    └──────────────┘ └──────────────┘ └──────────────┘
```

### Permission Matrix

| Permission | User | Moderator | Collector | Admin |
|------------|:----:|:---------:|:---------:|:-----:|
| Scan Bins | ✅ | ❌ | ❌ | ❌ |
| Earn Credits | ✅ | ❌ | ❌ | ❌ |
| Redeem Rewards | ✅ | ❌ | ❌ | ❌ |
| Verify Transactions | ❌ | ✅ | ❌ | ✅ |
| Fraud Detection | ❌ | ✅ | ❌ | ✅ |
| View Map | ❌ | ✅ | ✅ | ✅ |
| Collect Waste | ❌ | ❌ | ✅ | ❌ |
| Upload Proof | ❌ | ❌ | ✅ | ❌ |
| Manage Users | ❌ | ❌ | ❌ | ✅ |
| Manage Bins | ❌ | ❌ | ❌ | ✅ |
| System Settings | ❌ | ❌ | ❌ | ✅ |
| View Analytics | ❌ | ✅ | ❌ | ✅ |

---

## 📸 Screenshots

### User Dashboard
```
┌──────────────────────────────────────────────────────────────┐
│  🌍 B2B                                    👤 John Doe   🔔  │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│   ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐       │
│   │  2,450  │  │  156kg  │  │  78kg   │  │   12    │       │
│   │ Credits │  │Recycled │  │CO₂ Saved│  │ Badges  │       │
│   └─────────┘  └─────────┘  └─────────┘  └─────────┘       │
│                                                              │
│   📊 Impact Overview          🎯 Recent Activity            │
│   ┌─────────────────────┐    ┌─────────────────────┐       │
│   │  [Chart]            │    │  • Plastic +10 ⭐   │       │
│   │                     │    │  • Paper +15 ⭐     │       │
│   │                     │    │  • Glass +20 ⭐     │       │
│   └─────────────────────┘    └─────────────────────┘       │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Collector Map View
```
┌──────────────────────────────────────────────────────────────┐
│  🚛 Collection Map                              Live 🔴      │
├──────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────────┐ │
│  │                                                        │ │
│  │      🟢 Bin-001          🔴 Bin-003                   │ │
│  │                   🟡 Bin-002                          │ │
│  │                                                        │ │
│  │              🚛 You                                    │ │
│  │                    ╲                                   │ │
│  │                     ╲─────▶ 🔴 Bin-004               │ │
│  │                                                        │ │
│  │  ┌──────────────┐                                     │ │
│  │  │ 🟢 < 50%     │                                     │ │
│  │  │ 🟡 50-80%    │                                     │ │
│  │  │ 🔴 > 80%     │                                     │ │
│  │  └──────────────┘                                     │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
```

---

## 🗺️ Roadmap

### Phase 1: MVP ✅
- [x] Multi-role authentication
- [x] User dashboard & wallet
- [x] QR bin scanning
- [x] Reward system
- [x] Collector map view
- [x] Admin dashboard

### Phase 2: Enhancement 🚧
- [ ] Real IoT sensor integration
- [ ] Push notifications
- [ ] Payment gateway integration
- [ ] Mobile app (React Native)
- [ ] Advanced analytics

### Phase 3: AI/ML 📋
- [ ] AI waste classification
- [ ] Predictive overflow detection
- [ ] Smart route optimization
- [ ] Fraud detection ML model
- [ ] Carbon footprint AI

### Phase 4: Scale 📋
- [ ] Multi-city support
- [ ] Government API integration
- [ ] ESG reporting
- [ ] Digital twin model
- [ ] Blockchain rewards

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit** your changes
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push** to the branch
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open** a Pull Request

### Contribution Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 Bin 2 Benefit

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 📞 Contact

**Project Team**

- 📧 Email: contact@bin2benefit.com
- 🌐 Website: [www.bin2benefit.com](https://www.bin2benefit.com)
- 💼 LinkedIn: [Bin 2 Benefit](https://linkedin.com/company/bin2benefit)
- 🐦 Twitter: [@bin2benefit](https://twitter.com/bin2benefit)

---

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI Framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Leaflet](https://leafletjs.com/) - Interactive Maps
- [Recharts](https://recharts.org/) - Charts
- [Lucide Icons](https://lucide.dev/) - Icons
- [OpenStreetMap](https://www.openstreetmap.org/) - Map Data

---

<div align="center">

### 🌍 *"Recycle Smart. Earn Green. Live Clean."*

Made with 💚 for a sustainable future

[![Star](https://img.shields.io/github/stars/yourusername/bin2benefit?style=social)](https://github.com/yourusername/bin2benefit)

</div>

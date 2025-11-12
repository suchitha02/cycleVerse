# 🚴‍♂️ Bicycle Customization & Community Platform

A comprehensive microservices-based bicycle customization and community platform featuring 2D/3D bike builders, marketplace, challenges, and social features.

## 🌟 Features

- **2D Bike Builder** - Interactive canvas-based bike customization
- **3D Bike Viewer** - Three.js powered 3D visualization
- **Marketplace** - Buy and sell bike parts
- **Challenges System** - Cycling competitions and events
- **Community Gallery** - Share and showcase custom builds
- **User Profiles** - Rider showcase and social features
- **Subscription Management** - Tiered access control
- **Authentication** - Secure JWT-based auth system

## 🏗️ Architecture

This project uses a microservices architecture with 10 independent applications:

| Application               | Port | Technology        | Purpose             |
| ------------------------- | ---- | ----------------- | ------------------- |
| Home Page Main            | 8080 | React + Vite      | Main landing page   |
| 2D Preview Client         | 3000 | React + Canvas    | Bike customizer     |
| 2D Preview Server         | 5001 | Node.js + Express | Backend API         |
| 3D Preview                | 5173 | Vite + Three.js   | 3D bike viewer      |
| Design Resync             | 8081 | React + Vite      | Auth & subscription |
| Pedal Pulse Challenges    | 8082 | React + Vite      | Challenges system   |
| Maintenance (Marketplace) | 8083 | React + Vite      | Bike marketplace    |
| Cycle Sculpt Studio       | 8084 | React + Vite      | Gallery system      |
| About                     | 8085 | React + Vite      | Company information |
| Arvind Cyclist Hub        | 8086 | React + Vite      | Riders showcase     |

## 🛠️ Technology Stack

### Frontend

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Shadcn/UI** - Component library
- **Three.js** - 3D graphics
- **Canvas API** - 2D rendering
- **React Router** - Navigation
- **Axios** - HTTP client

### Backend

- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin support

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn
- Git

## 🚀 Quick Start

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd endsem
```

### 2. Install dependencies for all applications

#### Backend Server

```bash
cd 2D_preview/server
npm install
```

#### 2D Preview Client

```bash
cd 2D_preview/client
npm install --legacy-peer-deps
```

#### All other applications

```bash
cd home_page_main && npm install
cd ../3D_preview && npm install
cd ../design-resync-main && npm install
cd ../pedal-pulse-challenges-main && npm install
cd ../maintanence && npm install
cd ../cycle-sculpt-studio-main && npm install
cd ../about && npm install
cd ../arvind-cyclist-hub-main/arvind-cyclist-hub-main && npm install
```

### 3. Configure environment variables

Create a `.env` file in `2D_preview/server/`:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/bike-builder
JWT_SECRET=your-secret-key-here
CLIENT_URL=http://localhost:3000
```

### 4. Start MongoDB

```bash
# If using local MongoDB
mongod
```

### 5. Start all applications

You can start each application individually or use the provided batch script:

#### Using batch script (Windows)

```bash
cd 2D_preview
start-2d-preview.bat
```

#### Manual start (all platforms)

**Backend Server:**

```bash
cd 2D_preview/server
npm start
```

**2D Preview Client:**

```bash
cd 2D_preview/client
npm start
```

**Home Page Main:**

```bash
cd home_page_main
npm run dev
```

**3D Preview:**

```bash
cd 3D_preview
npm run dev -- --port 5173
```

**Other Applications:**

```bash
cd design-resync-main && npm run dev
cd pedal-pulse-challenges-main && npm run dev
cd maintanence && npm run dev
cd cycle-sculpt-studio-main && npm run dev
cd about && npm run dev
cd arvind-cyclist-hub-main/arvind-cyclist-hub-main && npm run dev -- --port 8086
```

## 🌐 Access Points

Once all services are running:

- **Main Landing Page**: http://localhost:8080/
- **2D Bike Builder**: http://localhost:3000/
- **3D Bike Viewer**: http://localhost:5173/
- **API Health Check**: http://localhost:5001/api/health
- **Design Resync**: http://localhost:8081/
- **Challenges**: http://localhost:8082/
- **Marketplace**: http://localhost:8083/
- **Gallery**: http://localhost:8084/
- **About**: http://localhost:8085/
- **Cyclist Hub**: http://localhost:8086/

## 📁 Project Structure

```
endsem/
├── 2D_preview/
│   ├── client/          # React bike builder
│   └── server/          # Express API
├── 3D_preview/          # Three.js 3D viewer
├── home_page_main/      # Main landing page
├── design-resync-main/  # Auth & subscriptions
├── pedal-pulse-challenges-main/  # Challenges
├── maintanence/         # Marketplace
├── cycle-sculpt-studio-main/     # Gallery
├── about/               # About page
├── arvind-cyclist-hub-main/      # Riders showcase
├── bike_in_loop/        # Animations
└── README.md
```

## 🔧 Development

### Running tests

```bash
cd 2D_preview/server
npm test
```

### Building for production

```bash
# Each application
npm run build
```

### Linting

```bash
npm run lint
```

## 📊 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Bike Parts

- `GET /api/parts` - Get all parts
- `GET /api/parts/:id` - Get part by ID
- `POST /api/parts` - Create new part (admin)

### Builds

- `GET /api/builds` - Get all builds
- `POST /api/builds` - Create new build
- `PUT /api/builds/:id` - Update build
- `DELETE /api/builds/:id` - Delete build

### Subscriptions

- `GET /api/subscriptions` - Get subscription plans
- `POST /api/subscriptions/subscribe` - Subscribe to plan

### Challenges

- `GET /api/challenges` - Get all challenges
- `POST /api/challenges/:id/join` - Join challenge

### Community

- `GET /api/community/posts` - Get community posts
- `POST /api/community/posts` - Create post

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- React team for the amazing framework
- Three.js community for 3D graphics support
- MongoDB team for the database
- All contributors and testers

## 📞 Support

For support, email your-email@example.com or open an issue in the repository.

---

Made with ❤️ by the Bicycle Platform Team

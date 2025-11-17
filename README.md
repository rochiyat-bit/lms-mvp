# LMS - Learning Management System MVP

Sistem Manajemen Pembelajaran (LMS) modern yang dibangun dengan Next.js App Router, PostgreSQL, dan Sequelize ORM. Mendukung konten video dan teks dengan pelacakan progress per pengguna.

## 🚀 Fitur Utama

- **Authentication**: Sistem login dan registrasi dengan JWT
- **Course Management**: Menampilkan dan mengelola kursus
- **Multi-Content Type**: Dukungan untuk konten video dan teks
- **Progress Tracking**: Pelacakan progress pembelajaran per pengguna
- **Responsive Design**: UI responsif dengan Tailwind CSS
- **Video Player**: Integrasi react-player untuk streaming video
- **Server Components**: Menggunakan Next.js App Router dengan React Server Components

## 📋 Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens) dengan jose
- **Password Hashing**: bcryptjs
- **Video Player**: react-player

## 📦 Struktur Proyek

```
lms-mvp/
├── app/                      # Next.js App Router
│   ├── api/                  # API Routes
│   │   ├── auth/            # Authentication endpoints
│   │   ├── courses/         # Course endpoints
│   │   ├── lessons/         # Lesson endpoints
│   │   └── progress/        # Progress tracking endpoints
│   ├── courses/             # Course pages
│   ├── dashboard/           # Dashboard page
│   ├── lessons/             # Lesson viewer pages
│   ├── login/               # Login page
│   └── register/            # Register page
├── components/              # React components
│   ├── layout/             # Layout components (Navbar)
│   └── ui/                 # UI components (CourseCard)
├── database/               # Database configuration
│   ├── config/            # Sequelize config
│   ├── migrations/        # Database migrations
│   ├── models/            # Sequelize models
│   └── seeders/           # Database seeders
└── lib/                   # Utility libraries
    └── auth/              # Authentication utilities
```

## 🛠️ Prerequisites

Pastikan Anda telah menginstall:

- Node.js 18+
- PostgreSQL 12+
- npm atau yarn

## ⚙️ Instalasi

### 1. Clone Repository

```bash
git clone <repository-url>
cd lms-mvp
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Database

Buat database PostgreSQL:

```bash
# Login ke PostgreSQL
psql -U postgres

# Buat database
CREATE DATABASE lms_development;

# Keluar dari PostgreSQL
\q
```

### 4. Konfigurasi Environment Variables

Copy file `.env.example` ke `.env` dan sesuaikan konfigurasi:

```bash
cp .env.example .env
```

Edit `.env`:

```env
# Database Configuration
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=lms_development
DB_HOST=localhost
DB_PORT=5432

# NextAuth Configuration
NEXTAUTH_SECRET=your-secret-key-min-32-characters
NEXTAUTH_URL=http://localhost:3000

# Application
NODE_ENV=development
```

### 5. Jalankan Migrations dan Seeders

```bash
# Jalankan migrations
npm run db:migrate

# Jalankan seeders
npm run db:seed
```

### 6. Jalankan Development Server

```bash
npm run dev
```

Buka browser dan akses `http://localhost:3000`

## 👤 Demo Credentials

Setelah menjalankan seeders, gunakan kredensial berikut untuk login:

**Admin:**
- Email: admin@lms.com
- Password: password123

**Students:**
- Email: john@example.com / Password: password123
- Email: jane@example.com / Password: password123
- Email: bob@example.com / Password: password123

## 📚 Database Schema

### Users
- `id`: Primary key
- `name`: Nama lengkap
- `email`: Email (unique)
- `password`: Password (hashed)
- `role`: student | admin

### Courses
- `id`: Primary key
- `title`: Judul kursus
- `description`: Deskripsi kursus
- `thumbnail`: URL thumbnail
- `duration`: Durasi total (menit)
- `level`: beginner | intermediate | advanced

### Lessons
- `id`: Primary key
- `courseId`: Foreign key ke courses
- `title`: Judul lesson
- `description`: Deskripsi lesson
- `type`: video | text
- `content`: URL video atau konten HTML/Markdown
- `duration`: Durasi (menit)
- `order`: Urutan lesson

### UserProgress
- `id`: Primary key
- `userId`: Foreign key ke users
- `lessonId`: Foreign key ke lessons
- `courseId`: Foreign key ke courses
- `completed`: Boolean
- `progress`: Persentase (0-100)
- `lastWatchedAt`: Timestamp terakhir ditonton

## 🔌 API Documentation

### Authentication

#### POST /api/auth/register
Register user baru.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### POST /api/auth/login
Login user.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### POST /api/auth/logout
Logout user.

#### GET /api/auth/session
Mendapatkan session user saat ini.

### Courses

#### GET /api/courses
Mendapatkan semua kursus (requires auth).

#### GET /api/courses/[id]
Mendapatkan detail kursus dengan lessons dan progress (requires auth).

### Lessons

#### GET /api/lessons/[id]
Mendapatkan detail lesson dengan navigation (requires auth).

### Progress

#### POST /api/progress
Update progress user (requires auth).

**Request:**
```json
{
  "lessonId": 1,
  "progress": 50,
  "completed": false
}
```

#### GET /api/progress?courseId=1
Mendapatkan progress user untuk course tertentu (requires auth).

## 🗄️ Database Commands

```bash
# Jalankan migrations
npm run db:migrate

# Undo last migration
npm run db:migrate:undo

# Jalankan semua seeders
npm run db:seed

# Undo semua seeders
npm run db:seed:undo

# Reset database (undo migrations, migrate, seed)
npm run db:reset

# Setup database dari awal (create db, migrate, seed)
npm run db:setup
```

## 🚀 Production Deployment

### Persiapan

1. **Set Environment Variables untuk Production**

```env
NODE_ENV=production
DB_USERNAME=your_production_db_user
DB_PASSWORD=your_production_db_password
DB_NAME=your_production_db_name
DB_HOST=your_production_db_host
DB_PORT=5432

NEXTAUTH_SECRET=your-production-secret-min-32-chars
NEXTAUTH_URL=https://your-domain.com
```

2. **Build Application**

```bash
npm run build
```

3. **Jalankan Migrations di Production**

```bash
NODE_ENV=production npm run db:migrate
NODE_ENV=production npm run db:seed
```

4. **Start Production Server**

```bash
npm run start
```

### Deployment ke Vercel

1. Push kode ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Tambahkan PostgreSQL database (Vercel Postgres atau external)
4. Set environment variables di Vercel dashboard
5. Deploy!

**Catatan**: Jangan lupa jalankan migrations setelah deploy.

### Deployment ke VPS (Ubuntu/Debian)

```bash
# Install dependencies
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs postgresql postgresql-contrib
sudo npm install -g pm2

# Setup PostgreSQL
sudo -u postgres psql
CREATE DATABASE lms_production;
CREATE USER lms_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE lms_production TO lms_user;
\q

# Clone dan setup
cd /var/www
git clone <your-repo-url> lms
cd lms
npm install
npm run build

# Setup environment
cp .env.example .env
# Edit .env dengan konfigurasi production

# Jalankan migrations
npm run db:migrate
npm run db:seed

# Setup PM2
pm2 start npm --name "lms" -- start
pm2 startup
pm2 save
```

## 🧪 Testing Checklist

- [ ] Register new user
- [ ] Login dengan credentials
- [ ] Browse courses di dashboard
- [ ] View course details dan lessons
- [ ] Play video lesson
- [ ] Read text lesson
- [ ] Mark lesson as complete
- [ ] Verify progress tracking
- [ ] Navigate between lessons
- [ ] Logout

## 🐛 Troubleshooting

**Database Connection Error:**
```bash
# Check PostgreSQL status
sudo systemctl status postgresql
# Check credentials di .env
```

**Migration Error:**
```bash
npm run db:migrate:undo
npm run db:migrate
```

**Port Already in Use:**
```bash
lsof -ti:3000 | xargs kill -9
# Or use different port
PORT=3001 npm run dev
```

## 📝 Development Notes

### Menambah Course Baru
Tambahkan data di seeder atau manual via database. Upload thumbnail ke CDN atau public folder.

### Menambah Lesson Baru
Buat entry di tabel lessons. Untuk video: masukkan YouTube/Vimeo URL. Untuk text: masukkan HTML/Markdown.

## 📄 License

This project is licensed under the MIT License.

---

**Note**: Ini adalah MVP. Untuk production yang lebih robust, pertimbangkan:
- Unit & Integration tests
- File upload system
- Admin dashboard
- Email verification
- Password reset
- Rate limiting
- Enhanced security
- Monitoring & logging
- CDN untuk static assets
- Caching layer (Redis)

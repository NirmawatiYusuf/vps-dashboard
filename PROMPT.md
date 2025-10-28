Buatkan satu aplikasi web fullstack (frontend + backend) berbasis React + Node.js/Express untuk **dashboard monitoring VPS real-time** yang berjalan langsung di server VPS dengan IP publik (contoh: http://103.252.116.203). Jangan gunakan data mock, semua data harus real dari sistem VPS. 

Aplikasi ini harus menampilkan status CPU, RAM, Disk, uptime, hostname, serta menyediakan fitur login, koneksi SSH terminal melalui browser, dan preview website yang sedang berjalan di VPS.

Struktur aplikasi mencakup frontend (React + Tailwind) dan backend (Node.js + Express + WebSocket). Semua fitur harus berjalan dalam satu server VPS. Detail lengkap berikut wajib diimplementasikan:

1️⃣ Login Sistem:
- Halaman login (/login) dengan input email dan password.
- Endpoint login: POST /api/auth/login
- Jika sukses, kembalikan token JWT dan data user.
- Token disimpan di sessionStorage, dikirim pada semua request API dan WebSocket (query param ?token=...).
- Validasi token dengan middleware authMiddleware.
- Gunakan JWT sederhana dari jsonwebtoken.
- Hardcoded user: email: admin@vps.local, password: admin123.
- JWT expired 12 jam.
- Tambahkan rate limit (5x percobaan/menit per IP).

2️⃣ Monitoring VPS (Real Data):
- Data diambil langsung dari sistem VPS menggunakan library systeminformation dan os.
- Endpoint REST: GET /api/metrics
  Response JSON:
  {
    "cpu": 25.3,
    "ram": { "used": 3.4, "total": 8 },
    "disk": { "used": 48.1, "total": 100 },
    "uptime": 123456,
    "hostname": "vps-server"
  }
- WebSocket /ws/metrics mengirim update setiap 1 detik dengan format sama.
- Gunakan systeminformation.currentLoad(), systeminformation.mem(), dan systeminformation.fsSize() untuk ambil data real.
- Jika WS terputus, frontend auto reconnect.

3️⃣ Preview Website:
- Tab “Preview Website” menampilkan iframe dua URL:
  - http://103.252.116.203:8080/
  - http://103.252.116.203:7575/dashboard
- Tampilkan tombol Refresh iframe dan Open in New Tab.
- Jika iframe diblokir, tampilkan tombol open manual.

4️⃣ SSH Terminal via Browser:
- Gunakan xterm.js untuk terminal di React frontend.
- Backend menyediakan WebSocket /ws/ssh untuk proxy SSH.
- Gunakan library ssh2 + node-pty.
- User dapat isi host (default localhost), port (default 22), username, dan password/private key.
- Backend membuat koneksi SSH dan meneruskan input/output via WS.
- Jangan kirim password SSH ke client-side.
- Semua koneksi WS diverifikasi token JWT.

5️⃣ Keamanan:
- Semua endpoint (kecuali /api/auth/login) wajib token JWT.
- Gunakan HTTPS & WSS untuk mode production.
- Gunakan helmet, cors, express-rate-limit di backend.
- Middleware auth wajib validasi JWT baik di REST maupun WS.

6️⃣ Frontend (React + Tailwind):
- Dashboard utama menampilkan 3 kartu real-time:
  - CPU Usage (% + grafik mini)
  - RAM Usage (used/total)
  - Disk Usage (used/total)
- Data diperbarui via WebSocket /ws/metrics setiap detik.
- Navbar menampilkan nama user, waktu lokal, dan tombol logout.
- Panel kanan memiliki tab untuk “Preview Website” dan “SSH Terminal”.
- Gunakan React Router optional.
- Gunakan Tailwind CSS untuk tampilan bersih dan responsive.
- Implementasikan reconnect otomatis untuk WS.
- Tambahkan dark/light mode opsional.

7️⃣ Backend (Node.js + Express):
Struktur folder backend:
  /server.js
  /api/auth.js
  /api/metrics.js
  /ws/metrics.js
  /ws/ssh.js
  /middleware/auth.js

Isi tiap file:
- server.js: jalankan Express + HTTP + WebSocket server (port 3000), gunakan helmet, cors, express-rate-limit, morgan, dan serve frontend build.
- auth.js: endpoint POST /api/auth/login validasi user hardcoded, kembalikan JWT token.
- metrics.js: endpoint GET /api/metrics ambil data real dari VPS (CPU, RAM, Disk, uptime, hostname) menggunakan systeminformation.
- ws/metrics.js: WebSocketServer path /ws/metrics, kirim data real tiap 1 detik ke client yang sudah autentikasi JWT.
- ws/ssh.js: WebSocketServer path /ws/ssh, gunakan node-pty + ssh2 untuk komunikasi SSH real-time, autentikasi JWT.
- middleware/auth.js: validasi JWT dari header Authorization atau query param token.

8️⃣ Environment Variables:
  JWT_SECRET (untuk sign JWT)
  SSH_ALLOWED_HOSTS (opsional)
  PORT (default 3000)

9️⃣ Deployment:
- Jalankan backend dan frontend di VPS yang sama.
- Base URL API dan WS: http://103.252.116.203:3000/
- Preview iframe akan menampilkan:
  http://103.252.116.203:8080/
  http://103.252.116.203:7575/dashboard
- Jalankan build React lalu serve di Express (app.use(express.static('dist'))).

10️⃣ Output akhir:
- Hasilkan dua folder:
  /frontend → React + Tailwind SPA Dashboard
  /backend → Express + WebSocket server dengan JWT & SSH
- Keduanya langsung terhubung otomatis tanpa data mock, menampilkan data asli dari VPS secara real-time, siap deploy.

Gunakan bahasa pemrograman JavaScript full (tidak TypeScript). Pastikan seluruh sistem bisa dijalankan langsung di VPS dengan perintah:
  cd backend && npm install && node server.js
  cd frontend && npm install && npm run build

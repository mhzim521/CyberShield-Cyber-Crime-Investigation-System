# CyberShield — Windows Run Guide

## 1. Database
1. Start XAMPP and start **MySQL**.
2. Open phpMyAdmin: http://localhost/phpmyadmin/
3. Import `Server/database.sql`.

## 2. Backend
PowerShell:
```powershell
cd "C:\Users\HP\OneDrive\Videos\Cyber\CyberShield_Cyber_Crime_Investigation_System\Server"
npm install
npm run dev
```
Expected: `CyberShield API running on http://localhost:5000`

## 3. Create admin
Open another PowerShell:
```powershell
cd "C:\Users\HP\OneDrive\Videos\Cyber\CyberShield_Cyber_Crime_Investigation_System\Server"
npm run seed:admin
```
Login: `admin@cybershield.local` / `Admin@123`

## 4. Frontend
Open another PowerShell:
```powershell
cd "C:\Users\HP\OneDrive\Videos\Cyber\CyberShield_Cyber_Crime_Investigation_System\Client"
npm install
npm run dev
```
Open: http://localhost:5173/

## 5. If a previous broken login is cached
F12 -> Console:
```js
localStorage.clear(); location.href = "/login";
```

Do not run `npm install` from the project root. Run it inside `Client` and `Server` separately.

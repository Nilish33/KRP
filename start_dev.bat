@echo off
cd C:\Users\asus\Documents\KRP
npm run generate:public
timeout 5 vite --host 127.0.0.1 --port 4173 single-build >NUL 2>&1
echo Done
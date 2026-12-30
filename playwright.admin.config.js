import { defineConfig, devices } from '@playwright/test';
const binary=process.env.CHROMIUM_PATH;
export default defineConfig({
  testDir:'./tests/admin', workers:1, timeout:45000,
  use:{baseURL:'http://127.0.0.1:5179',...devices['Desktop Chrome'],
    ...(binary ? {launchOptions:{executablePath:binary,args:['--no-sandbox','--disable-dev-shm-usage']}} : {})},
  webServer:{command:'npm run dev -- --host 127.0.0.1 --port 5179 --strictPort',url:'http://127.0.0.1:5179',
    env:{VITE_USE_FIREBASE_EMULATORS:'true'},reuseExistingServer:false},
});

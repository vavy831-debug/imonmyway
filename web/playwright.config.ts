import {defineConfig} from '@playwright/test';
export default defineConfig({
 testDir:'./tests',
 use:{baseURL:'http://127.0.0.1:3090',headless:true,launchOptions:process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']}:{},viewport:{width:1440,height:1000},reducedMotion:'reduce'},
 webServer:{command:'npm start -- --hostname 127.0.0.1 --port 3090',url:'http://127.0.0.1:3090',reuseExistingServer:true},
});

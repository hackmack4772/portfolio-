import { chromium } from 'playwright';
const binary=process.env.CHROMIUM_PATH;
const browser=await chromium.launch(binary?{executablePath:binary,args:['--no-sandbox','--disable-dev-shm-usage']}:{});
try{
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  await page.addInitScript(()=>sessionStorage.setItem('portfolio:retryAfter',String(Date.now()+600_000)));
  await page.goto(process.env.PROFILE_URL || 'http://127.0.0.1:5173');
  await page.getByRole('heading',{level:1}).waitFor();
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  const measure=async()=>{
    await cdp.send('HeapProfiler.collectGarbage');
    const {metrics}=await cdp.send('Performance.getMetrics');
    return Object.fromEntries(metrics.filter(m=>['JSHeapUsedSize','Nodes','JSEventListeners','Documents'].includes(m.name)).map(m=>[m.name,m.value]));
  };
  const before=await measure();
  const nav=page.getByRole('navigation',{name:'Primary',exact:true});
  for(let i=0;i<10;i++){
    await nav.getByRole('link',{name:'Projects',exact:true}).click();
    const button=page.getByRole('button',{name:/View details/}).first();
    await button.click();
    await page.keyboard.press('Escape');
    await nav.getByRole('link',{name:'Home',exact:true}).click();
  }
  const after=await measure();
  const samples=await page.evaluate(()=>window.__portfolioProfile || []);
  console.log(JSON.stringify({before,after,commits:samples.length,meanCommitMs:samples.length?samples.reduce((v,s)=>v+s.actualDuration,0)/samples.length:null,maxCommitMs:samples.length?Math.max(...samples.map(s=>s.actualDuration)):null,samples},null,2));
} finally {await browser.close();}

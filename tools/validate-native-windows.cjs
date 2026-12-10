// Public standard Windows runner: accepts only the already compiled distribution installer.
// No checkout of Meridian, signing key or distribution token exists on this runner.
const fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),net=require('node:net'),assert=require('node:assert/strict'),{spawn}=require('node:child_process');
const {_electron:electron}=require('playwright'),REPO='Armahan/world-transport-releases';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function run(file,args){return new Promise((resolve,reject)=>{const p=spawn(file,args,{stdio:'inherit'}),timer=setTimeout(()=>{p.kill();reject(Error('Installer timed out'));},180000);p.on('error',reject);p.on('exit',c=>{clearTimeout(timer);c===0?resolve():reject(Error('Installer exit '+c));});});}
async function main(){
 const event=JSON.parse(await fs.readFile(process.env.GITHUB_EVENT_PATH,'utf8')),p=event.client_payload||JSON.parse(await fs.readFile('native-validation-request.json','utf8')),version=p?.version;
 if(!/^\d+\.\d+\.\d+$/.test(version)||p.tag!=='v'+version+'-beta'||!/^[a-f0-9]{64}$/.test(p.sha256))throw Error('Invalid validation request');
 const token=process.env.GH_TOKEN,headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json'};
 const r=await fetch('https://api.github.com/repos/'+REPO+'/releases?per_page=20',{headers});if(!r.ok)throw Error('Release list HTTP '+r.status);const release=(await r.json()).find(x=>x.tag_name===p.tag);if(!release)throw Error('Draft release unavailable in authenticated release list');if(!release.draft)throw Error('Only unpublished draft installers may be validated');
 const asset=release.assets.find(a=>a.name==='World-Transport-'+version+'-win-x64.exe');if(!asset||asset.size>1024**3)throw Error('Installer missing/oversized');
 const body=await fetch(asset.url,{headers:{...headers,Accept:'application/octet-stream'}});if(!body.ok)throw Error('Installer download HTTP '+body.status);const bytes=Buffer.from(await body.arrayBuffer()),sha=crypto.createHash('sha256').update(bytes).digest('hex');assert.equal(sha,p.sha256);
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'wt-native-validation-')),installer=path.join(dir,'setup.exe'),install=path.join(dir,'installed');await fs.writeFile(installer,bytes);await run(installer,['/S','/D='+install]);
 const exe=path.join(install,'World Transport.exe'),asar=path.join(install,'resources/app.asar');await fs.access(exe);await fs.access(asar);
 const data=path.join(process.env.APPDATA,'World Transport'),sentinel=path.join(data,'native-validation-preserve.txt');await fs.mkdir(data,{recursive:true});await fs.writeFile(sentinel,'keep saves');
 // Re-running the same setup repairs a deliberately missing application file and retains data.
 await fs.unlink(asar);await run(installer,['/S','/D='+install]);await fs.access(asar);assert.equal(await fs.readFile(sentinel,'utf8'),'keep saves');
 const profile=path.join(dir,'profile');await fs.mkdir(profile);const port=await new Promise(r=>{const s=net.createServer();s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>r(p));});});let app;
 const launch=async hold=>electron.launch({executablePath:exe,args:['--ignore-gpu-blocklist','--enable-unsafe-swiftshader'],timeout:90000,env:{...process.env,WT_TEST_PROFILE:profile,WT_TEST_PORT:String(port),WT_TEST_HEADLESS:'1',WT_TEST_HOLD_LAUNCHER:hold?'1':'0',WT_CONTENT_AUTOCHECK:'0',WT_UI_AUTOCHECK:'0'}});
 try{
  app=await launch(true);const page=app.windows()[0]||await app.waitForEvent('window',{timeout:120000});page.on('pageerror',e=>console.log('Renderer error:',e.message));await page.waitForFunction(()=>typeof WTContentUpdateClient==='function'&&typeof client!=='undefined'&&client.running,null,{timeout:90000});assert.equal(await page.locator('#mdBoot').count(),1);assert.equal(await page.locator('.landscape,.scenery').count(),0);
  const status=await page.evaluate(()=>worldTransportDesktop.content('status'));await page.evaluate(()=>worldTransportDesktop.content('preferences',{automatic:false}));await app.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows()[0].show());assert.equal(status.launcherVersion,version);console.log('Installer, repair, unified UI and privileges verified');assert(status.capabilities.freshRefs&&status.capabilities.prefetch);
  await page.evaluate(async()=>{let denied=false;try{await worldTransportDesktop.content('ready');}catch{denied=true;}if(!denied)throw Error('UI obtained game-ready privilege');});
  await page.evaluate(()=>{void worldTransportDesktop.content('play')});await page.waitForFunction(()=>window.__WT_TEST__&&document.getElementById('mdBoot')?.hidden,null,{timeout:120000});await page.evaluate(()=>localStorage.setItem('native-validation-save','preserved'));await app.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows()[0].webContents.session.flushStorageData());await app.close();app=null;
  app=await launch(false);const again=app.windows()[0]||await app.waitForEvent('window',{timeout:120000});await again.waitForFunction(()=>window.__WT_TEST__&&document.getElementById('mdBoot')?.hidden,null,{timeout:120000});assert.equal(await again.evaluate(()=>localStorage.getItem('native-validation-save')),'preserved');await app.close();app=null;
 }finally{await app?.close().catch(()=>{});}
 const uninstaller=(await fs.readdir(install)).find(n=>/uninstall.*\.exe$/i.test(n));assert(uninstaller);await run(path.join(install,uninstaller),['/S']);await wait(3000);await assert.rejects(fs.access(exe));assert.equal(await fs.readFile(sentinel,'utf8'),'keep saves');await fs.unlink(sentinel);
 const report=Buffer.from(JSON.stringify({passed:true,version,source:p.source,installerSha256:sha,installed:true,repairedMissingAsar:true,gameStarted:true,unifiedLoading:true,uiPrivilegeRestricted:true,savesPreserved:true,uninstalled:true,platform:process.platform,arch:process.arch,completedAt:new Date().toISOString()},null,2));
 const existing=release.assets.find(a=>a.name==='VALIDATION-win-x64.json');if(existing)await fetch('https://api.github.com/repos/'+REPO+'/releases/assets/'+existing.id,{method:'DELETE',headers});
 const uploaded=await fetch('https://uploads.github.com/repos/'+REPO+'/releases/'+release.id+'/assets?name=VALIDATION-win-x64.json',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','Content-Length':String(report.length)},body:report});if(!uploaded.ok)throw Error('Validation report upload HTTP '+uploaded.status);console.log(report.toString());
}
main().catch(e=>{console.error(e.stack);process.exitCode=1});

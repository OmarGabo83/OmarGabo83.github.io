// Optional Google sign-in + Firestore progress sync + anonymous aggregate counters.
// Reuses Omar"s existing Firebase project (same public web config as his other apps).
// Assumption: Firestore rules allow each signed-in user their own users/{uid}/** docs.
// If rules block roadmap docs or counters, everything falls back to guest/local mode.
const FIREBASE_CONFIG={"apiKey": "AIzaSyAyHwdPMDQ1IUR61HIjEWC2GuppZh1P34I", "authDomain": "thabat-omar-d0b55.firebaseapp.com", "projectId": "thabat-omar-d0b55", "storageBucket": "thabat-omar-d0b55.firebasestorage.app", "messagingSenderId": "475555056828", "appId": "1:475555056828:web:12ee4dbfebc467851814b9"};
const $=s=>document.querySelector(s);
const statusEl=$("#syncStatus"),inBtn=$("#syncSignIn"),outBtn=$("#syncSignOut");
let ctx=null,user=null,saveTimer=null;
function setStatus(t){if(statusEl)statusEl.textContent=t}
async function init(){
  try{
    const base="https://www.gstatic.com/firebasejs/10.12.2/";
    const [appM,authM,fsM]=await Promise.all([import(base+"firebase-app.js"),import(base+"firebase-auth.js"),import(base+"firebase-firestore.js")]);
    const app=appM.initializeApp(FIREBASE_CONFIG);
    ctx={auth:authM.getAuth(app),db:fsM.getFirestore(app),authM,fsM};
    countEvent("pageview");
    authM.onAuthStateChanged(ctx.auth,async u=>{
      user=u;
      if(inBtn)inBtn.hidden=!!u; if(outBtn)outBtn.hidden=!u;
      if(u){setStatus("Signed in — syncing your progress…");await pullMerge();}
      else setStatus("Guest mode — progress saved on this device. Sign in to sync across devices.");
    });
  }catch(e){setStatus("Sync unavailable right now — guest mode still works, progress saved on this device.");}
}
function progressRef(){return ctx.fsM.doc(ctx.db,"users",user.uid,"roadmap","progress")}
async function pullMerge(){
  try{
    const snap=await ctx.fsM.getDoc(progressRef());
    const cloud=snap.exists()?(snap.data().progress||{}):{};
    const local=window.__roadmapProgress?window.__roadmapProgress():{};
    const merged={...cloud,...local};
    if(window.__roadmapApplyProgress)window.__roadmapApplyProgress(merged);
    await ctx.fsM.setDoc(progressRef(),{progress:merged,updatedAt:Date.now()},{merge:true});
    setStatus("Signed in — progress synced across your devices.");
  }catch(e){setStatus("Signed in, but cloud sync is blocked by database rules — progress still saved on this device. Export a backup code to move it manually.");}
}
async function push(p){
  if(!ctx||!user)return;
  clearTimeout(saveTimer);
  saveTimer=setTimeout(async()=>{try{await ctx.fsM.setDoc(progressRef(),{progress:p,updatedAt:Date.now()},{merge:true});setStatus("Signed in — progress synced across your devices.");}catch(e){setStatus("Cloud sync blocked — progress saved on this device only.");}},600);
}
async function countEvent(event,track){
  // Anonymous aggregate counters only: no personal data, no identifiers.
  if(!ctx)return;
  try{
    const ref=ctx.fsM.doc(ctx.db,"roadmapStats","global");
    const field=track?event+"_"+track:event;
    await ctx.fsM.setDoc(ref,{[field]:ctx.fsM.increment(1)},{merge:true});
  }catch(e){/* rules likely owner-only: counters silently skipped, nothing fake shown */}
}
window.addEventListener("roadmap-progress",e=>push(e.detail));
window.addEventListener("roadmap-analytics",e=>countEvent(e.detail.event,e.detail.track));
if(inBtn)inBtn.addEventListener("click",async()=>{
  if(!ctx){setStatus("Sync is still loading — try again in a moment.");return}
  try{await ctx.authM.signInWithPopup(ctx.auth,new ctx.authM.GoogleAuthProvider());}
  catch(e){setStatus("Sign-in did not complete — guest mode still works, progress saved on this device.");}
});
if(outBtn)outBtn.addEventListener("click",async()=>{try{await ctx.authM.signOut(ctx.auth)}catch(e){}});
init();

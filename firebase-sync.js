import {FIREBASE_CONFIG as cfg} from './firebase-config.js';
export const configured=!!(cfg.apiKey&&cfg.projectId&&cfg.appId&&cfg.authDomain);
let account=null,auth,api,db,fs,stop,status='Guest · this browser only',epoch=0,rev=-1,receive,notify;
let pending=null,writing=false,timer,blocked=false;
export function getSyncStatus(){return {configured,user:account?.email,uid:account?.uid,syncStatus:status}}
function show(s){
 status=s+(account?' · '+account.email:'');notify(getSyncStatus());
 const avatar=document.querySelector('.avatar');avatar.title=status;
 avatar.style.outline='2px solid '+(s.startsWith('Error')?'#ff647d':account?s==='Synced'?'#46e2bf':'#ffca74':'transparent');
}
function fail(e){blocked=true;show('Error · '+e.message+' · Export work before reloading.')}
function watch(user){
 const gen=++epoch;
 stop?.();clearTimeout(timer);pending=null;writing=false;blocked=false;
 account=user;rev=-1;
 if(!user){show('Guest · sign in to sync');receive(null,true);return}
 show('Connecting');receive({},true);
 const ref=fs.doc(db,'students',user.uid);
 stop=fs.onSnapshot(ref,{includeMetadataChanges:true},snap=>{
  if(gen!==epoch||snap.metadata.hasPendingWrites||snap.metadata.fromCache||blocked)return;
  const data=snap.data(),next=data?.rev||0;
  if(next<=rev)return;
  if(data&&(data.schema!==4||data.state?.schema!==4))return fail(Error('Unexpected record version'));
  if(writing||pending){if(!writing)fail(Error('A newer save is available on another device'));return}
  const first=rev<0;rev=next;show(data?'Synced':'Connected · ready to study');
  receive(data?.state||{},first);
 },e=>{if(gen===epoch)fail(e)});
}
export async function initializeCloud(onReceive,onStatus){
 receive=onReceive;notify=onStatus;if(!configured)return false;
 try{
 const base='https://www.gstatic.com/firebasejs/11.10.0/firebase-';
 const [sdk,a,f]=await Promise.all(['app','auth','firestore'].map(name=>import(base+name+'.js')));
 const app=sdk.initializeApp(cfg);api=a;fs=f;auth=a.getAuth(app);db=f.getFirestore(app);
 await api.setPersistence(auth,api.browserSessionPersistence);
 api.onAuthStateChanged(auth,watch);return true;
 }catch(e){show('Error · '+e.message);return false}
}
async function flush(){
 if(!pending||writing||blocked||!account||rev<0)return;
 const gen=epoch,s=pending,expected=rev+1;
 const ref=fs.doc(db,'students',account.uid);writing=true;pending=null;
 try{
 await fs.runTransaction(db,async tx=>{
   const doc=await tx.get(ref);
   if((doc.data()?.rev||0)!==expected-1)throw Error('A newer save exists on another device');
   tx.set(ref,{state:s,schema:4,rev:expected,updatedAt:s.updatedAt});
 });
 if(gen!==epoch)return;
 rev=expected;writing=false;
 if(pending)flush();else show('Synced');
 }catch(e){if(gen===epoch){writing=false;fail(e)}}
}
export function queueCloudSave(s){
 if(!account||blocked||rev<0)return;
 pending=JSON.parse(JSON.stringify(s));show('Saving');clearTimeout(timer);timer=setTimeout(flush,400);
}
export async function cloudSignIn(email,password,create){
 if(!auth)throw Error('Cloud service is not ready.');
 return (create?api.createUserWithEmailAndPassword:api.signInWithEmailAndPassword)(auth,email,password);
}
export async function cloudSignOut(){
 if((blocked||pending||writing)&&!confirm('Some changes may be unsaved. Sign out and discard unsaved changes?'))return;
 return api.signOut(auth);
}
window.addEventListener('beforeunload',e=>{if(writing||pending||blocked){e.preventDefault();e.returnValue=''}});

import {firebaseConfig,adminUid} from './firebase-config.js';
const base='https://www.gstatic.com/firebasejs/13.4.0/';
export const configured=Boolean(firebaseConfig?.apiKey&&firebaseConfig?.projectId&&firebaseConfig?.appId&&adminUid);
let conn;
export async function connect(){
 if(!configured)throw Error('Antakya Firebase kurulumu henüz tamamlanmadı.');
 if(!conn)conn=(async()=>{const [a,f]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-firestore.js')]);const app=a.initializeApp(firebaseConfig);const db=f.getFirestore(app);return {app,f,ref:f.doc(db,'menu','prices')};})();return conn;
}
export async function listenPrices(next,error){const {f,ref}=await connect();return f.onSnapshot(ref,{includeMetadataChanges:true},s=>{if(s.exists())next(s.data().prices,s.metadata.fromCache);},error);}
export async function readPrices(){const {f,ref}=await connect();const s=await f.getDocFromServer(ref);return s.exists()?s.data().prices:null;}
export async function writePrices(prices){const {f,ref}=await connect();await f.setDoc(ref,{prices});}

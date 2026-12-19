/* 하렌 | 수익보드 — 정적 웹(GitHub Pages) 데이터 어댑터: Firebase JS SDK 로 /studio/haren 직접 연동 */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getDatabase, ref, onValue, update } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAoLmjazHdzR8gxSgrPdV3KcrsX_5YA7Uk",
  authDomain: "siu-studio-ef3ef.firebaseapp.com",
  databaseURL: "https://siu-studio-ef3ef-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "siu-studio-ef3ef",
  storageBucket: "siu-studio-ef3ef.firebasestorage.app",
  messagingSenderId: "842457562484",
  appId: "1:842457562484:web:0a62afce218952c2c68021"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const rootRef = ref(db, "studio/haren");

let latest = null;
let firstResolve = null;
const firstPromise = new Promise((resolve) => { firstResolve = resolve; });
const listeners = new Set();

function normalize(snap) {
  const v = snap.val();
  if (!v || typeof v !== "object") {
    return { ok: true, connected: true, updated: null, board: null, actions: {}, ddays: {} };
  }
  return {
    ok: true,
    connected: true,
    updated: v.updated || null,
    board: (v.board && typeof v.board === "object") ? v.board : null,
    actions: (v.actions && typeof v.actions === "object") ? v.actions : {},
    ddays: (v.ddays && typeof v.ddays === "object") ? v.ddays : {}
  };
}

function emit(payload) {
  latest = payload;
  if (firstResolve) { const fn = firstResolve; firstResolve = null; fn(payload); }
  listeners.forEach((cb) => { try { cb(payload); } catch (e) { /* ignore */ } });
}

onValue(
  rootRef,
  (snap) => { emit(normalize(snap)); },
  () => { emit({ ok: false, connected: false, updated: null, board: null, actions: {}, ddays: {} }); }
);

window.HB = {
  mode: "firebase",
  initial: null,
  async load() {
    if (latest) return latest;
    return await Promise.race([
      firstPromise,
      new Promise((resolve) => setTimeout(() => resolve(latest), 6000))
    ]);
  },
  async setAction(id, state) {
    const ts = Date.now();
    await update(ref(db, "studio/haren/actions/" + id), { state, ts });
    await update(rootRef, { updated: ts }).catch(() => {});
    return { ok: true, id, state, ts };
  },
  async setDday(id, patch) {
    const ts = Date.now();
    await update(ref(db, "studio/haren/ddays/" + id), Object.assign({}, patch, { ts }));
    await update(rootRef, { updated: ts }).catch(() => {});
    return { ok: true, id, ts };
  },
  subscribe(fn) {
    listeners.add(fn);
    if (latest) fn(latest);
    return () => listeners.delete(fn);
  }
};

window.dispatchEvent(new Event("hb-ready"));

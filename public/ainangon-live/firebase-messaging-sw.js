// public/firebase-messaging-sw.js — Firebase Cloud Messaging (web push).
// =============================================================================
// Background-message service worker for Ainangon.
//
// DELIVERY PATH
//   The browser runs exactly ONE service worker per scope, and the
//   offline-first root worker (public/sw.js) owns the root scope "/". So
//   this file is NOT registered by itself — public/sw.js importScripts()s
//   it at evaluation time, which makes the root worker gain the FCM
//   background handlers and lets the push subscription stay bound to the
//   registration the app already controls (see PwaBootstrap and
//   src/lib/ainangon/push.ts — getToken receives that registration).
//
// MESSAGES
//   onBackgroundMessage: messages that arrive while no app tab is visible
//   are shown as native OS notifications (title, body, icon, data.url).
//   Data-only messages are surfaced through the same handler — send
//   payload.data.title / payload.data.body when you emit them.
//
//   notificationclick: focuses an already-open tab at the target URL if
//   one exists, otherwise opens a new window at it, falling back to the
//   panel root.
//
// CONFIG
//   The Firebase web config is public by design (it identifies the
//   project, it authorises nothing — access is gated by Firebase rules
//   and authorized domains). authDomain is not consumed by Cloud
//   Messaging, so the default value is kept here on purpose.
// =============================================================================

importScripts("https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCOdMG_wlaMBepTPPXbuFchMkULb5KO6C8",
  authDomain: "ainangon.firebaseapp.com",
  projectId: "ainangon",
  storageBucket: "ainangon.firebasestorage.app",
  messagingSenderId: "366626897989",
  appId: "1:366626897989:web:0561196547c1026b97e32c",
  measurementId: "G-GHHLCXDD84",
});

const messaging = firebase.messaging();

const DEFAULT_TITLE = "Ainangon";
const DEFAULT_ICON = "/icons/icon-192x192.png";
const DEFAULT_URL = "/app";

messaging.onBackgroundMessage((payload) => {
  // Notification messages carry payload.notification; data-only messages
  // carry everything inside payload.data — support both.
  const note = payload.notification || {};
  const data = payload.data || {};
  const title = note.title || data.title || DEFAULT_TITLE;
  const body = note.body || data.body || "";
  const url = data.url || note.click_action || DEFAULT_URL;

  return self.registration.showNotification(title, {
    body,
    icon: note.icon || DEFAULT_ICON,
    badge: DEFAULT_ICON,
    // One tag per message kind: a newer message replaces the older card
    // but still re-alerts (renotify), so hearing reminders never stack.
    tag: data.tag || "ainangon-push",
    renotify: true,
    data: { url },
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const raw = (event.notification.data && event.notification.data.url) || DEFAULT_URL;
  let target;
  try {
    target = new URL(raw, self.location.origin).href;
  } catch {
    target = new URL(DEFAULT_URL, self.location.origin).href;
  }

  event.waitUntil(
    (async () => {
      // Focus an existing window already showing the target; otherwise
      // open a fresh one. (Clients outside this worker's scope are not
      // matched — the root worker owns "/" so the whole app is in scope.)
      const tabs = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      });
      for (const tab of tabs) {
        if ("focus" in tab && tab.url === target) {
          return tab.focus();
        }
      }
      return self.clients.openWindow(target);
    })(),
  );
});

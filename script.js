import { db } from "./firebase-config.js";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Set Footer Year
const yearEl = document.getElementById("current-year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburger.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

// Close Notification Bar
const closeNotif = document.getElementById("close-notification");
const notifBar = document.getElementById("live-notification-bar");
if (closeNotif && notifBar) {
  closeNotif.addEventListener("click", () => {
    notifBar.classList.add("hidden");
  });
}

// Helper: Extract YouTube Embed URL
function getYouTubeEmbedUrl(url) {
  if (!url) return "";
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : "";
}

// 1. Load Live Notification
async function loadNotification() {
  const notifText = document.getElementById("live-notification-text");
  if (!notifBar || !notifText) return;
  try {
    const snap = await getDoc(doc(db, "notification", "live"));
    if (snap.exists() && snap.data().active && snap.data().text) {
      notifText.textContent = snap.data().text;
      notifBar.classList.remove("hidden");
    } else {
      notifBar.classList.add("hidden");
    }
  } catch (err) {
    console.error("Notification load error:", err);
  }
}

// 2. Load Videos
async function loadVideos() {
  const container = document.getElementById("videos-container");
  if (!container) return;
  try {
    const q = query(collection(db, "videos"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) {
      container.innerHTML = `<div class="empty-state"><i class="fa-brands fa-youtube"></i><p>No videos added yet.</p></div>`;
      return;
    }
    container.innerHTML = "";
    snap.forEach((docSnap) => {
      const v = docSnap.data();
      const embedUrl = getYouTubeEmbedUrl(v.url);
      const card = document.createElement("div");
      card.className = "media-card";
      card.innerHTML = `
        <div class="video-thumb-wrap">
          ${embedUrl ? `<iframe src="${embedUrl}" title="${v.title || "Video"}" allowfullscreen loading="lazy"></iframe>` : ""}
        </div>
        <div class="card-body">
          <h3 class="card-title">${v.title || "Untitled Video"}</h3>
          <div class="card-footer">
            <a href="${v.url || "#"}" target="_blank" rel="noopener" class="btn btn-outline-gold btn-sm">
              <i class="fa-brands fa-youtube"></i> Watch on YouTube
            </a>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    console.error("Videos load error:", err);
    container.innerHTML = `<div class="empty-state"><i class="fa-brands fa-youtube"></i><p>Unable to load videos.</p></div>`;
  }
}

// 3. Load Job Notifications
async function loadJobs() {
  const container = document.getElementById("jobs-container");
  if (!container) return;
  try {
    const q = query(collection(db, "jobs"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) {
      container.innerHTML = `<div class="empty-state"><i class="fa-solid fa-briefcase"></i><p>No job notifications yet.</p></div>`;
      return;
    }
    container.innerHTML = "";
    snap.forEach((docSnap) => {
      const j = docSnap.data();
      const card = document.createElement("div");
      card.className = "job-card";
      card.innerHTML = `
        <div class="job-info">
          <h3>${j.title || "Untitled Job"}</h3>
          ${j.lastDate ? `<p class="job-date"><i class="fa-regular fa-calendar"></i> Last Date: ${j.lastDate}</p>` : ""}
        </div>
        <a href="${j.applyLink || "#"}" target="_blank" rel="noopener" class="btn btn-gold btn-sm">
          Apply Now <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    console.error("Jobs load error:", err);
    container.innerHTML = `<div class="empty-state"><i class="fa-solid fa-briefcase"></i><p>Unable to load job notifications.</p></div>`;
  }
}

// 4. Load Study Material PDFs
async function loadPdfs() {
  const container = document.getElementById("pdfs-container");
  if (!container) return;
  try {
    const q = query(collection(db, "pdfs"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) {
      container.innerHTML = `<div class="empty-state"><i class="fa-solid fa-file-pdf"></i><p>No study material PDFs yet.</p></div>`;
      return;
    }
    container.innerHTML = "";
    snap.forEach((docSnap) => {
      const p = docSnap.data();
      const card = document.createElement("div");
      card.className = "media-card";
      card.innerHTML = `
        <div class="card-body">
          <div class="pdf-icon-box"><i class="fa-solid fa-file-pdf"></i></div>
          <h3 class="card-title">${p.title || "Untitled PDF"}</h3>
          <div class="card-footer">
            <a href="${p.driveLink || "#"}" target="_blank" rel="noopener" class="btn btn-gold btn-sm">
              <i class="fa-solid fa-download"></i> Open / Download
            </a>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    console.error("PDFs load error:", err);
    container.innerHTML = `<div class="empty-state"><i class="fa-solid fa-file-pdf"></i><p>Unable to load PDFs.</p></div>`;
  }
}

// Initialize all dynamic sections
loadNotification();
loadVideos();
loadJobs();
loadPdfs();loadPdfs();

// GitHub me is file ka naam rakhein: script.js
import { db } from "./firebase-config.js";
import { collection, getDocs, doc, getDoc, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Footer Year
const yearEl = document.getElementById("current-year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// Mobile Hamburger Menu Toggle
const hamburgerBtn = document.getElementById("hamburger-btn");
const hamburgerIcon = document.getElementById("hamburger-icon");
const mobileMenu = document.getElementById("mobile-menu");

if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener("click", () => {
        const isOpen = mobileMenu.classList.toggle("open");
        if (hamburgerIcon) {
            hamburgerIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
        }
    });

    document.querySelectorAll(".mobile-link").forEach((link) => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("open");
            if (hamburgerIcon) {
                hamburgerIcon.className = "fa-solid fa-bars";
            }
        });
    });
}

// Helper: YouTube URL se Embed URL banana
function getYouTubeEmbedUrl(url) {
    try {
        if (!url) return "";
        let videoId = "";
        if (url.includes("youtu.be/")) {
            videoId = url.split("youtu.be/")[1].split(/[?&]/)[0];
        } else if (url.includes("watch?v=")) {
            videoId = url.split("watch?v=")[1].split(/[?&]/)[0];
        } else if (url.includes("/embed/")) {
            return url;
        }
        return videoId ? `https://www.youtube.com/embed/${videoId}` : "";
    } catch {
        return "";
    }
}

// 1. Live Notification Load karein (collection: notification, doc: live)
async function loadNotification() {
    const bar = document.getElementById("live-notification-bar");
    const textEl = document.getElementById("live-notification-text");
    if (!bar || !textEl) return;

    try {
        const snap = await getDoc(doc(db, "notification", "live"));
        if (snap.exists()) {
            const data = snap.data();
            if (data.active && data.text) {
                textEl.textContent = data.text;
                bar.classList.remove("hidden");
            }
        }
    } catch (error) {
        console.error("Notification load error:", error);
    }
}

// 2. Latest Videos Load karein (collection: videos)
async function loadVideos() {
    const grid = document.getElementById("videos-grid");
    if (!grid) return;

    try {
        const q = query(collection(db, "videos"), orderBy("createdAt", "desc"));
        const snap = await getDocs(q);

        if (snap.empty) {
            grid.innerHTML = `<div class="empty-state"><i class="fa-brands fa-youtube"></i><p>Abhi koi video add nahi kiya gaya hai.</p></div>`;
            return;
        }

        grid.innerHTML = "";
        snap.forEach((docSnap) => {
            const video = docSnap.data();
            const embedUrl = getYouTubeEmbedUrl(video.url);
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                ${embedUrl ? `<iframe class="video-frame" src="${embedUrl}" title="${video.title || 'Video'}" allowfullscreen loading="lazy"></iframe>` : ""}
                <div class="card-body">
                    <h3 class="card-title">${video.title || "ReasonIQ99 Video"}</h3>
                    <a href="${video.url || "#"}" target="_blank" rel="noopener noreferrer" class="card-action">
                        <i class="fa-brands fa-youtube"></i> YouTube pe dekhein
                    </a>
                </div>
            `;
            grid.appendChild(card);
        });
    } catch (error) {
        console.error("Videos load error:", error);
        grid.innerHTML = `<div class="empty-state"><p>Videos load karne me dikkat aayi. Firebase config check karein.</p></div>`;
    }
}

// 3. Job Notifications Load karein (collection: jobs)
async function loadJobs() {
    const list = document.getElementById("jobs-list");
    if (!list) return;

    try {
        const q = query(collection(db, "jobs"), orderBy("createdAt", "desc"));
        const snap = await getDocs(q);

        if (snap.empty) {
            list.innerHTML = `<div class="empty-state"><i class="fa-solid fa-briefcase"></i><p>Abhi koi job notification nahi hai.</p></div>`;
            return;
        }

        list.innerHTML = "";
        snap.forEach((docSnap) => {
            const job = docSnap.data();
            const item = document.createElement("div");
            item.className = "job-item";
            item.innerHTML = `
                <div>
                    <h3 class="job-title">${job.title || "Job Update"}</h3>
                    <p class="job-date"><i class="fa-regular fa-calendar"></i> Last Date: ${job.lastDate || "N/A"}</p>
                </div>
                <a href="${job.applyLink || "#"}" target="_blank" rel="noopener noreferrer" class="card-action">
                    Apply Now <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            `;
            list.appendChild(item);
        });
    } catch (error) {
        console.error("Jobs load error:", error);
        list.innerHTML = `<div class="empty-state"><p>Job updates load karne me dikkat aayi. Firebase config check karein.</p></div>`;
    }
}

// 4. Study Material PDFs Load karein (collection: pdfs)
async function loadPdfs() {
    const grid = document.getElementById("pdfs-grid");
    if (!grid) return;

    try {
        const q = query(collection(db, "pdfs"), orderBy("createdAt", "desc"));
        const snap = await getDocs(q);

        if (snap.empty) {
            grid.innerHTML = `<div class="empty-state"><i class="fa-solid fa-file-pdf"></i><p>Abhi koi study material PDF add nahi hua hai.</p></div>`;
            return;
        }

        grid.innerHTML = "";
        snap.forEach((docSnap) => {
            const pdf = docSnap.data();
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <div class="card-body">
                    <h3 class="card-title"><i class="fa-solid fa-file-pdf accent-gold"></i> ${pdf.title || "Study Material PDF"}</h3>
                    <p class="card-meta">Google Drive PDF Notes</p>
                    <a href="${pdf.driveLink || "#"}" target="_blank" rel="noopener noreferrer" class="card-action">
                        <i class="fa-solid fa-download"></i> Open / Download PDF
                    </a>
                </div>
            `;
            grid.appendChild(card);
        });
    } catch (error) {
        console.error("PDFs load error:", error);
        grid.innerHTML = `<div class="empty-state"><p>PDF notes load karne me dikkat aayi. Firebase config check karein.</p></div>`;
    }
}

// Page load hone par data fetch karein
loadNotification();
loadVideos();
loadJobs();
loadPdfs();
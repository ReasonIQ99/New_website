// GitHub me is file ka naam rakhein: admin.js
import { auth, db } from "./firebase-config.js";
import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    setDoc,
    getDoc,
    query,
    orderBy,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const loginSection = document.getElementById("login-section");
const dashboardSection = document.getElementById("dashboard-section");
const loginForm = document.getElementById("login-form");
const loginStatus = document.getElementById("login-status");
const logoutBtn = document.getElementById("logout-btn");

function setStatus(id, message, isError = false) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = message;
    el.className = `status-msg ${isError ? "status-error" : "status-success"}`;
    setTimeout(() => {
        el.textContent = "";
    }, 3500);
}

// Auth State Observer
onAuthStateChanged(auth, (user) => {
    if (user) {
        loginSection.classList.add("hidden");
        dashboardSection.classList.remove("hidden");
        loadAllAdminData();
    } else {
        loginSection.classList.remove("hidden");
        dashboardSection.classList.add("hidden");
    }
});

// Admin Login
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("admin-email").value.trim();
    const password = document.getElementById("admin-password").value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        setStatus("login-status", "Login successful!");
    } catch (error) {
        console.error(error);
        setStatus("login-status", error.code + ": " + error.message, true);
    }
});

// Logout
logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
});

// 1. Live Notification Save
document.getElementById("notification-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const active = document.getElementById("notif-active").checked;
    const text = document.getElementById("notif-text").value.trim();

    try {
        await setDoc(doc(db, "notification", "live"), {
            active,
            text,
            updatedAt: serverTimestamp()
        });
        setStatus("notif-status", "Live notification updated!");
    } catch (error) {
        console.error(error);
        setStatus("notif-status", "Save karne me error aaya.", true);
    }
});

// 2. Add Video
document.getElementById("video-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("video-title").value.trim();
    const url = document.getElementById("video-url").value.trim();

    try {
        await addDoc(collection(db, "videos"), {
            title,
            url,
            createdAt: serverTimestamp()
        });
        e.target.reset();
        setStatus("video-status", "Video published!");
        loadAdminList("videos", "admin-videos-list");
    } catch (error) {
        console.error(error);
        setStatus("video-status", "Video add nahi hua.", true);
    }
});

// 3. Add Job
document.getElementById("job-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("job-title").value.trim();
    const lastDate = document.getElementById("job-date").value.trim();
    const applyLink = document.getElementById("job-link").value.trim();

    try {
        await addDoc(collection(db, "jobs"), {
            title,
            lastDate,
            applyLink,
            createdAt: serverTimestamp()
        });
        e.target.reset();
        setStatus("job-status", "Job notification published!");
        loadAdminList("jobs", "admin-jobs-list");
    } catch (error) {
        console.error(error);
        setStatus("job-status", "Job add nahi hua.", true);
    }
});

// 4. Add PDF
document.getElementById("pdf-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("pdf-title").value.trim();
    const driveLink = document.getElementById("pdf-link").value.trim();

    try {
        await addDoc(collection(db, "pdfs"), {
            title,
            driveLink,
            createdAt: serverTimestamp()
        });
        e.target.reset();
        setStatus("pdf-status", "PDF published!");
        loadAdminList("pdfs", "admin-pdfs-list");
    } catch (error) {
        console.error(error);
        setStatus("pdf-status", "PDF add nahi hua.", true);
    }
});

// Existing Live Notification Load
async function loadAdminNotification() {
    try {
        const snap = await getDoc(doc(db, "notification", "live"));
        if (snap.exists()) {
            const data = snap.data();
            document.getElementById("notif-active").checked = Boolean(data.active);
            document.getElementById("notif-text").value = data.text || "";
        }
    } catch (error) {
        console.error(error);
    }
}

// Generic List Loader with Delete Button
async function loadAdminList(collectionName, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    try {
        const q = query(collection(db, collectionName), orderBy("createdAt", "desc"));
        const snap = await getDocs(q);

        if (snap.empty) {
            container.innerHTML = `<p style="color:#94a3b8;font-size:13px;">Abhi kuch add nahi kiya gaya.</p>`;
            return;
        }

        container.innerHTML = "";
        snap.forEach((docSnap) => {
            const item = docSnap.data();
            const row = document.createElement("div");
            row.className = "admin-list-item";
            row.innerHTML = `
                <span style="word-break:break-word;">${item.title || "Untitled"}</span>
                <button class="btn-danger" data-id="${docSnap.id}">Delete</button>
            `;
            row.querySelector("button").addEventListener("click", async () => {
                await deleteDoc(doc(db, collectionName, docSnap.id));
                loadAdminList(collectionName, containerId);
            });
            container.appendChild(row);
        });
    } catch (error) {
        console.error(error);
        container.innerHTML = `<p style="color:#fca5a5;font-size:13px;">Load error.</p>`;
    }
}

function loadAllAdminData() {
    loadAdminNotification();
    loadAdminList("videos", "admin-videos-list");
    loadAdminList("jobs", "admin-jobs-list");
    loadAdminList("pdfs", "admin-pdfs-list");
}

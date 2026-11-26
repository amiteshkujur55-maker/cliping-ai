const STORAGE_KEY = "cliping-ai-phase1-projects";
let selectedFile = null;
let videoObjectUrl = null;
let sourceType = "upload";

const $ = (id) => document.getElementById(id);
const readProjects = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
};
const saveProjects = (items) => localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}

function navigate(view) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  $(view + "-view").classList.add("active");
  document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  if (view === "dashboard" || view === "projects") renderProjects();
  window.scrollTo({top: 0, behavior: "smooth"});
}
document.querySelectorAll(".nav-item").forEach(b => b.addEventListener("click", () => navigate(b.dataset.view)));
$("hero-new").addEventListener("click", () => navigate("new-project"));
$("see-all").addEventListener("click", () => navigate("projects"));

document.querySelectorAll(".source-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    sourceType = tab.dataset.source;
    document.querySelectorAll(".source-tab").forEach(t => t.classList.toggle("active", t === tab));
    $("upload-source").classList.toggle("hidden", sourceType !== "upload");
    $("link-source").classList.toggle("hidden", sourceType !== "link");
  });
});

$("video-file").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("video/")) {
    showToast("Please choose a valid video file.");
    event.target.value = "";
    return;
  }
  selectedFile = file;
  if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl);
  videoObjectUrl = URL.createObjectURL(file);
  $("video-preview").src = videoObjectUrl;
  $("video-preview").classList.remove("hidden");
  $("file-info").classList.remove("hidden");
  $("file-info").textContent = `${file.name} · ${(file.size / (1024 * 1024)).toFixed(1)} MB`;
  if (!$("project-name").value.trim()) $("project-name").value = file.name.replace(/\.[^/.]+$/, "");
});

function renderProjects() {
  const projects = readProjects();
  $("stat-projects").textContent = projects.length;
  $("stat-videos").textContent = projects.length;
  renderProjectTarget("recent-projects", projects.slice(0, 4));
  renderProjectTarget("all-projects", projects);
}

function renderProjectTarget(targetId, projects) {
  const target = $(targetId);
  if (!projects.length) {
    target.className = "project-list empty-state";
    target.innerHTML = `<div class="empty-icon">▤</div><b>No projects yet</b><p>${targetId === "all-projects" ? "Your saved projects will appear here." : "Create your first project to get started."}</p>`;
    return;
  }
  target.className = "project-list";
  target.innerHTML = projects.map(p => `
    <div class="project-row">
      <div><b>${escapeHtml(p.name)}</b><small>${escapeHtml(p.sourceLabel)} · ${new Date(p.createdAt).toLocaleDateString()} · ${p.duration}s clips</small></div>
      <div style="display:flex;align-items:center;gap:8px"><span class="project-tag">Saved · Phase 1</span><button class="delete-btn" data-delete="${p.id}" aria-label="Delete project">×</button></div>
    </div>`).join("");
  target.querySelectorAll("[data-delete]").forEach(btn => btn.addEventListener("click", () => {
    saveProjects(readProjects().filter(p => p.id !== btn.dataset.delete));
    renderProjects();
    showToast("Project deleted.");
  }));
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

$("save-project").addEventListener("click", () => {
  const name = $("project-name").value.trim();
  if (!name) { $("form-message").textContent = "Please enter a project name."; return; }
  let sourceLabel = "";
  let sourceValue = "";
  if (sourceType === "upload") {
    if (!selectedFile) { $("form-message").textContent = "Please choose a video from your phone."; return; }
    sourceLabel = "Uploaded file: " + selectedFile.name;
    sourceValue = selectedFile.name;
  } else {
    const url = $("video-url").value.trim();
    if (!url) { $("form-message").textContent = "Please paste a video link."; return; }
    try { new URL(url); } catch { $("form-message").textContent = "Please enter a valid URL."; return; }
    sourceLabel = "Link reference";
    sourceValue = url;
  }
  const project = {
    id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    name, sourceType, sourceLabel, sourceValue,
    duration: Number($("clip-duration").value),
    language: "English", clipCount: "AI finds suitable moments",
    workflow: "Review before download",
    createdAt: new Date().toISOString()
  };
  const projects = readProjects();
  projects.unshift(project);
  saveProjects(projects);
  $("form-message").textContent = "Project saved successfully.";
  showToast("Project saved. AI processing will be added in a later phase.");
  renderProjects();
  setTimeout(() => navigate("projects"), 450);
});

renderProjects();
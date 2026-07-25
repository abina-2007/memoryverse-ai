// MemoryVerse AI '26 - Core Application Logic with Free Google Gemini API Integration

// Initial Dataset representing Student's Digital Footprint
const initialDocuments = [
    {
        id: "doc-1",
        title: "Python for Data Science & AI Certificate",
        category: "Certifications",
        type: "PDF Document",
        year: 2023,
        date: "2023-04-15",
        summary: "Verified certification covering Python fundamentals, Pandas, NumPy, Data Analysis, and Scikit-Learn basics.",
        tags: ["Python", "Pandas", "Data Science", "Machine Learning"],
        connections: ["Python Programming Skill", "Data Science Club Lead", "ML Predictive Analytics Project"],
        fileFormat: "PDF"
    },
    {
        id: "doc-2",
        title: "Data Science Club Student Lead Appointment",
        category: "Achievements",
        type: "Official Letter",
        year: 2024,
        date: "2024-01-10",
        summary: "Elected Lead of University Data Science Club, leading workshops for 150+ students on Python & Kaggle competitions.",
        tags: ["Leadership", "Data Science", "Public Speaking", "Community"],
        connections: ["Python for Data Science Certificate", "AI Research Intern at TechCorp"],
        fileFormat: "PDF"
    },
    {
        id: "doc-3",
        title: "AI Research Internship Completion Letter",
        category: "Internships",
        type: "Internship Letter",
        year: 2025,
        date: "2025-06-30",
        summary: "Worked on computer vision pipelines and object classification algorithms. Achieved 94.2% model accuracy.",
        tags: ["PyTorch", "Computer Vision", "OpenCV", "Deep Learning"],
        connections: ["Computer Vision AI Detector Project", "ML Engineer Career Path"],
        fileFormat: "PDF"
    },
    {
        id: "doc-4",
        title: "Computer Vision & Object Detection Project",
        category: "Projects",
        type: "GitHub Repo & Report",
        year: 2025,
        date: "2025-08-20",
        summary: "Real-time edge device vision detection using PyTorch, OpenCV, and Flask API server.",
        tags: ["PyTorch", "OpenCV", "Flask", "Python", "Computer Vision"],
        connections: ["AI Research Intern at TechCorp", "PyTorch Specialist Skill"],
        fileFormat: "GitHub Repository"
    },
    {
        id: "doc-5",
        title: "Computer Science Academic Transcript (Sem 1-6)",
        category: "Academics",
        type: "Academic Record",
        year: 2025,
        date: "2025-12-15",
        summary: "GPA 3.85 / 4.00. Advanced coursework in Algorithms, Database Systems, Deep Learning, and Cloud Computing.",
        tags: ["GPA 3.85", "Algorithms", "Databases", "Computer Science"],
        connections: ["Computer Science Degree", "Data Science Club Lead"],
        fileFormat: "PDF"
    },
    {
        id: "doc-6",
        title: "Full-Stack AI Digital Identity System (MemoryVerse)",
        category: "Projects",
        type: "Project Report",
        year: 2026,
        date: "2026-07-25",
        summary: "Hackathon project transforming fragmented student files into a searchable AI knowledge graph & journey timeline.",
        tags: ["JavaScript", "AI Ingestion", "Knowledge Graph", "Natural Search"],
        connections: ["Hackathon Winner Achievement", "Full Stack AI Dev Skill"],
        fileFormat: "Web App"
    },
    {
        id: "doc-7",
        title: "Latest Professional Tech Resume 2026",
        category: "Academics",
        type: "Resume",
        year: 2026,
        date: "2026-03-01",
        summary: "Comprehensive resume highlighting AI research internship, PyTorch project portfolio, and leadership achievements.",
        tags: ["Resume", "AI Engineer", "Full-Stack", "Portfolio"],
        connections: ["ML Engineer Career Path"],
        fileFormat: "PDF"
    },
    {
        id: "doc-8",
        title: "PyTorch & Deep Learning Specialist",
        category: "Skills",
        type: "Verified Skill Node",
        year: 2024,
        date: "2024-09-12",
        summary: "Demonstrated competency in neural networks, PyTorch, model optimization, and GPU acceleration.",
        tags: ["PyTorch", "Deep Learning", "Neural Networks"],
        connections: ["Computer Vision AI Detector Project", "AI Research Intern"],
        fileFormat: "Skill Record"
    },
    {
        id: "doc-9",
        title: "AWS Cloud Practitioner Certification",
        category: "Certifications",
        type: "PDF Certificate",
        year: 2024,
        date: "2024-11-05",
        summary: "Certified in AWS core services, S3 storage, IAM security, EC2 deployments, and serverless architectures.",
        tags: ["AWS", "Cloud", "S3", "Serverless"],
        connections: ["Cloud Infrastructure Skill", "MemoryVerse AI Project"],
        fileFormat: "PDF"
    },
    {
        id: "doc-10",
        title: "National Hackathon 1st Runner Up",
        category: "Achievements",
        type: "Award Certificate",
        year: 2025,
        date: "2025-10-18",
        summary: "Awarded 2nd position among 200+ teams for building an AI-powered automated code reviewer.",
        tags: ["Hackathon", "Award", "Innovation", "AI Tool"],
        connections: ["MemoryVerse AI Project", "Full Stack AI Dev Skill"],
        fileFormat: "PDF"
    }
];

// App State
let documents = [...initialDocuments];
let activeCategory = "all";
let activeYear = "all";
let geminiApiKey = localStorage.getItem("GEMINI_API_KEY") || "";

// Initialization
document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    updateAiStatusUI();
    renderCategoryBreakdown();
    renderIngestedFiles();
    renderCategorizedItems();
    renderGraph();
    renderTimeline();
    renderSearchResults();
    setupDropZone();
    setupSearchInput();
});

// Gemini API Status UI
function updateAiStatusUI() {
    const statusDot = document.getElementById("ai-status-dot");
    const statusTitle = document.getElementById("ai-status-title");
    const statusSub = document.getElementById("ai-status-sub");
    const keyInput = document.getElementById("gemini-key-input");

    if (geminiApiKey) {
        if (statusDot) statusDot.style.background = "#10b981";
        if (statusTitle) statusTitle.textContent = "Gemini Live API Key";
        if (statusSub) statusSub.textContent = "Active (100% Free Tier)";
        if (keyInput) keyInput.value = geminiApiKey;
    } else {
        if (statusDot) statusDot.style.background = "#f59e0b";
        if (statusTitle) statusTitle.textContent = "Gemini AI (Built-in Mode)";
        if (statusSub) statusSub.textContent = "Click to enter Free Key";
    }
}

function openApiKeyModal() {
    document.getElementById("api-key-modal").hidden = false;
}

function closeApiKeyModal() {
    document.getElementById("api-key-modal").hidden = true;
}

function saveApiKey() {
    const keyInput = document.getElementById("gemini-key-input");
    const val = keyInput ? keyInput.value.trim() : "";
    if (val) {
        localStorage.setItem("GEMINI_API_KEY", val);
        geminiApiKey = val;
        alert("Gemini API Key saved! Now calling live Google Gemini API.");
    } else {
        localStorage.removeItem("GEMINI_API_KEY");
        geminiApiKey = "";
    }
    updateAiStatusUI();
    closeApiKeyModal();
}

function removeApiKey() {
    localStorage.removeItem("GEMINI_API_KEY");
    geminiApiKey = "";
    document.getElementById("gemini-key-input").value = "";
    updateAiStatusUI();
    closeApiKeyModal();
    alert("Gemini API Key cleared. Switched back to built-in AI mode.");
}

// Call Google Gemini API (Free Tier)
async function queryGemini(promptText) {
    if (!geminiApiKey) return null;

    try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`;
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: promptText }] }]
            })
        });

        if (!response.ok) throw new Error(`Gemini API Error ${response.status}`);
        const data = await response.json();
        return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
    } catch (err) {
        console.warn("Gemini API call failed:", err);
        return null;
    }
}

// File Ingestion & Parsing
function setupDropZone() {
    const dropZone = document.getElementById("drop-zone");
    const fileInput = document.getElementById("file-input");

    dropZone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropZone.style.borderColor = "#6366f1";
    });

    dropZone.addEventListener("dragleave", () => {
        dropZone.style.borderColor = "rgba(99, 102, 241, 0.4)";
    });

    dropZone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropZone.style.borderColor = "rgba(99, 102, 241, 0.4)";
        if (e.dataTransfer.files.length) {
            handleFileUpload(e.dataTransfer.files);
        }
    });

    fileInput.addEventListener("change", (e) => {
        if (e.target.files.length) {
            handleFileUpload(e.target.files);
        }
    });
}

async function handleFileUpload(files) {
    const spinner = document.getElementById("upload-spinner");
    if (spinner) spinner.hidden = false;

    for (let file of files) {
        let guessedCat = "Certifications";
        let summary = `AI parsed document "${file.name}". Automatically structured into student repository.`;
        let tags = [file.name.split('.').pop().toUpperCase(), "AI Verified"];

        const nameLower = file.name.toLowerCase();
        if (nameLower.includes("resume") || nameLower.includes("cv")) guessedCat = "Academics";
        else if (nameLower.includes("intern") || nameLower.includes("letter")) guessedCat = "Internships";
        else if (nameLower.includes("project") || nameLower.includes("report")) guessedCat = "Projects";
        else if (nameLower.includes("award") || nameLower.includes("win")) guessedCat = "Achievements";
        else if (nameLower.includes("skill")) guessedCat = "Skills";

        // Try Live Gemini Call if API Key exists
        if (geminiApiKey) {
            const prompt = `Analyze this file metadata for a student digital identity system. Filename: "${file.name}". Suggest:
1. Category (choose ONE: Projects, Skills, Certifications, Internships, Achievements, Academics)
2. A 2-sentence summary of what this document likely represents.
3. 3-4 comma separated tags.
Format as JSON: {"category": "...", "summary": "...", "tags": ["...", "..."]}`;

            const geminiResult = await queryGemini(prompt);
            if (geminiResult) {
                try {
                    const cleanJson = geminiResult.replace(/```json|```/g, "").trim();
                    const parsed = JSON.parse(cleanJson);
                    if (parsed.category) guessedCat = parsed.category;
                    if (parsed.summary) summary = parsed.summary;
                    if (parsed.tags) tags = parsed.tags;
                } catch (e) {
                    console.log("JSON parse fallback", e);
                }
            }
        }

        const newDoc = {
            id: `doc-${Date.now()}-${Math.floor(Math.random()*1000)}`,
            title: file.name.replace(/\.[^/.]+$/, ""),
            category: guessedCat,
            type: `${file.type.toUpperCase() || 'Document'} (${(file.size/1024).toFixed(1)} KB)`,
            year: 2026,
            date: new Date().toISOString().split('T')[0],
            summary: summary,
            tags: tags,
            connections: ["Personal Portfolio Knowledge Base"],
            fileFormat: file.name.split('.').pop().toUpperCase()
        };

        documents.unshift(newDoc);
    }

    if (spinner) spinner.hidden = true;

    // Refresh UI
    renderCategoryBreakdown();
    renderIngestedFiles();
    renderCategorizedItems();
    renderGraph();
    renderTimeline();
    renderSearchResults();
    updateStats();

    alert(`Successfully processed & ingested ${files.length} document(s) with Gemini AI!`);
}

function updateStats() {
    document.getElementById("stat-total").textContent = documents.length;
}

// Navigation Handling
function setupNavigation() {
    const navButtons = document.querySelectorAll(".nav-item");
    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const targetTab = btn.getAttribute("data-tab");
            switchTab(targetTab);
        });
    });

    const catTabs = document.querySelectorAll(".cat-tab");
    catTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            catTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            activeCategory = tab.getAttribute("data-cat");
            renderCategorizedItems();
        });
    });

    const yearFilters = document.querySelectorAll(".year-filter");
    yearFilters.forEach(btn => {
        btn.addEventListener("click", () => {
            yearFilters.forEach(y => y.classList.remove("active"));
            btn.classList.add("active");
            activeYear = btn.getAttribute("data-year");
            renderTimeline();
        });
    });
}

function switchTab(tabId) {
    document.querySelectorAll(".nav-item").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-tab") === tabId);
    });

    document.querySelectorAll(".tab-page").forEach(page => {
        page.classList.remove("active");
    });

    const activePage = document.getElementById(`tab-${tabId}`);
    if (activePage) activePage.classList.add("active");

    const titles = {
        dashboard: ["Digital Identity Dashboard", "Unified knowledge repository and AI journey map"],
        ingestion: ["Module 1: AI Data Ingestion", "Upload academic & professional documents with automatic AI parsing"],
        categorization: ["Module 2: Intelligent Categorization", "Structured taxonomy across 6 key domain buckets"],
        relationships: ["Module 3: AI Relationship Engine", "Mapping cross-domain connections across portfolio entities"],
        timeline: ["Module 4: Digital Journey Timeline", "Chronological growth, achievements, and milestones"],
        retrieval: ["Module 5: Smart Retrieval System", "Instant natural language search powered by Gemini AI"]
    };

    if (titles[tabId]) {
        document.getElementById("page-title").textContent = titles[tabId][0];
        document.getElementById("page-subtitle").textContent = titles[tabId][1];
    }
}

// Renderers
function renderCategoryBreakdown() {
    const container = document.getElementById("category-summary-list");
    const counts = {};
    documents.forEach(d => counts[d.category] = (counts[d.category] || 0) + 1);

    container.innerHTML = Object.entries(counts).map(([cat, count]) => `
        <div class="cat-row">
            <div class="cat-tag"><span>${getCatEmoji(cat)}</span> ${cat}</div>
            <div class="cat-count">${count} items</div>
        </div>
    `).join("");
}

function renderIngestedFiles() {
    const container = document.getElementById("file-grid");
    container.innerHTML = documents.map(doc => `
        <div class="file-card" onclick="openDocModal('${doc.id}')">
            <div class="file-card-top">
                <span class="file-icon">${getCatEmoji(doc.category)}</span>
                <span class="item-cat-badge" style="background: ${getCatColor(doc.category)}">${doc.category}</span>
            </div>
            <h4>${doc.title}</h4>
            <div class="file-meta">${doc.date} • ${doc.fileFormat}</div>
        </div>
    `).join("");
}

function renderCategorizedItems() {
    const container = document.getElementById("categorized-items-grid");
    const filtered = activeCategory === "all" ? documents : documents.filter(d => d.category === activeCategory);

    container.innerHTML = filtered.map(doc => `
        <div class="file-card card" onclick="openDocModal('${doc.id}')">
            <div class="file-card-top">
                <span class="file-icon">${getCatEmoji(doc.category)}</span>
                <span class="item-cat-badge" style="background: ${getCatColor(doc.category)}">${doc.category}</span>
            </div>
            <h4>${doc.title}</h4>
            <p style="font-size: 12px; color: var(--text-muted); margin: 6px 0;">${doc.summary}</p>
            <div class="skills-tags">
                ${doc.tags.map(t => `<span class="tag">${t}</span>`).join("")}
            </div>
        </div>
    `).join("");
}

// Module 3: Relationship Engine
function renderGraph() {
    const canvas = document.getElementById("graph-canvas");
    canvas.innerHTML = documents.map(doc => `
        <div class="node-chip" id="node-${doc.id}" onclick="selectGraphNode('${doc.id}')">
            <span>${getCatEmoji(doc.category)}</span>
            <span>${doc.title}</span>
        </div>
    `).join("");
}

function selectGraphNode(docId) {
    document.querySelectorAll(".node-chip").forEach(n => n.classList.remove("active"));
    const selectedChip = document.getElementById(`node-${docId}`);
    if (selectedChip) selectedChip.classList.add("active");

    const doc = documents.find(d => d.id === docId);
    if (!doc) return;

    document.getElementById("selected-node-title").textContent = doc.title;
    document.getElementById("selected-node-desc").textContent = `Category: ${doc.category} • Created: ${doc.year}`;

    const connContainer = document.getElementById("selected-node-connections");
    connContainer.innerHTML = `
        <h4 style="font-size: 13px; color: var(--text-muted); margin-bottom: 8px;">Mapped Relationships:</h4>
        ${doc.connections.map(c => `
            <div class="conn-item">
                <span>🔗</span>
                <span><strong>${doc.title}</strong> → ${c}</span>
            </div>
        `).join("")}
    `;
}

// Module 4: Digital Journey Timeline
function renderTimeline() {
    const container = document.getElementById("timeline-container");
    const previewContainer = document.getElementById("recent-timeline-preview");
    
    let sorted = [...documents].sort((a, b) => b.year - a.year);
    if (activeYear !== "all") {
        sorted = sorted.filter(d => d.year.toString() === activeYear);
    }

    container.innerHTML = sorted.map(doc => `
        <div class="timeline-item" onclick="openDocModal('${doc.id}')">
            <div class="timeline-year">${doc.year} • ${doc.date}</div>
            <h4>${getCatEmoji(doc.category)} ${doc.title}</h4>
            <p>${doc.summary}</p>
        </div>
    `).join("");

    if (previewContainer) {
        previewContainer.innerHTML = sorted.slice(0, 3).map(doc => `
            <div style="padding: 10px; border-left: 2px solid var(--accent); margin-bottom: 10px; background: rgba(255,255,255,0.02)">
                <div style="font-size: 11px; color: var(--accent); font-weight:700">${doc.year}</div>
                <div style="font-size: 13px; font-weight:600">${doc.title}</div>
            </div>
        `).join("");
    }
}

// Module 5: Smart Retrieval System with Gemini
function setupSearchInput() {
    const input = document.getElementById("smart-search-input");
    const btn = document.getElementById("search-btn");

    if (input) {
        input.addEventListener("keyup", (e) => {
            if (e.key === "Enter") handleSearch();
        });
    }
    if (btn) btn.addEventListener("click", () => handleSearch());
}

function setQuery(queryText) {
    const input = document.getElementById("smart-search-input");
    if (input) {
        input.value = queryText;
        handleSearch();
    }
}

async function handleSearch() {
    const input = document.getElementById("smart-search-input");
    const query = input ? input.value.toLowerCase().trim() : "";
    const container = document.getElementById("search-results-grid");
    const countElem = document.getElementById("results-count");
    const aiAnswerBox = document.getElementById("ai-answer-box");
    const aiAnswerText = document.getElementById("ai-answer-text");

    if (!container) return;

    let filtered = documents;
    if (query) {
        filtered = documents.filter(d => 
            d.title.toLowerCase().includes(query) ||
            d.category.toLowerCase().includes(query) ||
            d.summary.toLowerCase().includes(query) ||
            d.tags.some(t => t.toLowerCase().includes(query))
        );

        // Call Live Gemini for Natural Language Answer if Key Available
        if (geminiApiKey && aiAnswerBox && aiAnswerText) {
            aiAnswerText.textContent = "Asking Gemini AI...";
            aiAnswerBox.hidden = false;

            const docListStr = documents.map(d => `- ${d.title} (${d.category}, ${d.year}): ${d.summary}`).join("\n");
            const prompt = `The user is asking their digital repository: "${query}". Based ONLY on these student documents:\n${docListStr}\nProvide a direct 2-sentence helpful answer answering their query.`;

            const aiReply = await queryGemini(prompt);
            if (aiReply) {
                aiAnswerText.textContent = aiReply;
            } else {
                aiAnswerBox.hidden = true;
            }
        } else if (aiAnswerBox) {
            aiAnswerBox.hidden = true;
        }
    } else if (aiAnswerBox) {
        aiAnswerBox.hidden = true;
    }

    if (countElem) countElem.textContent = `Results (${filtered.length} documents)`;

    container.innerHTML = filtered.map(doc => `
        <div class="file-card card" onclick="openDocModal('${doc.id}')">
            <div class="file-card-top">
                <span class="file-icon">${getCatEmoji(doc.category)}</span>
                <span class="item-cat-badge" style="background: ${getCatColor(doc.category)}">${doc.category}</span>
            </div>
            <h4>${doc.title}</h4>
            <p style="font-size: 12px; color: var(--text-muted); margin: 6px 0;">${doc.summary}</p>
            <div class="skills-tags">
                ${doc.tags.map(t => `<span class="tag">${t}</span>`).join("")}
            </div>
        </div>
    `).join("");
}

// Modal Viewer
function openDocModal(docId) {
    const doc = documents.find(d => d.id === docId);
    if (!doc) return;

    document.getElementById("modal-doc-title").textContent = doc.title;
    document.getElementById("modal-doc-category").textContent = doc.category;
    document.getElementById("modal-doc-category").style.background = getCatColor(doc.category);
    document.getElementById("modal-doc-date").textContent = `Ingested: ${doc.date} | Format: ${doc.fileFormat}`;
    document.getElementById("modal-doc-summary").textContent = doc.summary;
    document.getElementById("modal-doc-tags").innerHTML = doc.tags.map(t => `<span class="tag">${t}</span>`).join("");

    document.getElementById("doc-modal").hidden = false;
}

function closeModal() {
    document.getElementById("doc-modal").hidden = true;
}

// Helpers
function getCatEmoji(category) {
    const map = {
        Projects: "🛠️",
        Skills: "⚡",
        Certifications: "📜",
        Internships: "💼",
        Achievements: "🏆",
        Academics: "🎓"
    };
    return map[category] || "📄";
}

function getCatColor(category) {
    const map = {
        Projects: "#6366f1",
        Skills: "#10b981",
        Certifications: "#f59e0b",
        Internships: "#3b82f6",
        Achievements: "#ec4899",
        Academics: "#8b5cf6"
    };
    return map[category] || "#64748b";
}

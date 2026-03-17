const bootLog = document.getElementById('boot-log');
const bootProgress = document.getElementById('boot-progress');
const bootScreen = document.getElementById('boot-screen');
const app = document.getElementById('app');
const currentLayerDisplay = document.getElementById('current-layer');
const docContainer = document.getElementById('doc-container');

const bootMessages = [
    "INITIALIZING SOUL KERNEL...",
    "HANDSHAKE WITH FITRA PROTOCOLS...",
    "LOADING NEURONAL DATABASE...",
    "SYNAPSE COHERENCE CHECK: 99.9%",
    "BYPASSING COGNITIVE FILTERS...",
    "SUCCESS. ACCESS GRANTED TO THE-HUMAN-SPEC v2.0 (Dual-Core)",
    "STARTING SPECIFICATION VIEWER..."
];

const layerData = {
    "08_Islam_Psikolojisi": {
        title: "00 Soul Kernel: İslam Psikolojisi",
        subTopics: [
            { id: "Spiritual_Hardware", title: "Batıni Donanım", file: "08_Islam_Psikolojisi/Spiritual_Hardware.md" },
            { id: "Nafs_Levels", title: "Nefis Mertebeleri", file: "08_Islam_Psikolojisi/Nafs_Levels.md" },
            { id: "Gazali_Logic", title: "Gazali Algoritmaları", file: "08_Islam_Psikolojisi/Gazali_Logic.md" }
        ],
        content: `
            <div class="spec-card">
                <h2>Ruhsal Çekirdek Analizi</h2>
                <p>Nefis mertebeleri ve kalp merkezi üzerine kurulu metafiziksel işletim sistemi.</p>
                <div class="stat-grid">
                    <div class="stat-item"><span class="label">Fitra:</span> Active</div>
                    <div class="stat-item"><span class="label">Sync:</span> Vertical</div>
                </div>
            </div>
        `
    },
    "01_Biyopsikoloji": {
        title: "01 Hardware Layer: Biyopsikoloji",
        subTopics: [
            { id: "Neuro_Transmitters", title: "Nörotransmitterler", file: "01_Biyopsikoloji/Neuro_Transmitters.md" },
            { id: "Hormonal_Signals", title: "Hormonal Sinyaller", file: "01_Biyopsikoloji/Hormonal_Signals.md" },
            { id: "Brain_Regions", title: "Beyin Bölgeleri", file: "01_Biyopsikoloji/Brain_Regions.md" },
            { id: "Bio_Feedback", title: "Biyo-GeriBildirim", file: "01_Biyopsikoloji/Bio_Feedback.md" }
        ],
        content: `
            <div class="spec-card">
                <h2>Biyolojik Altyapı Analizi</h2>
                <p>Donanım (Beyin) ve veri yolu (Sinir Sistemi) teknik spesifikasyonları.</p>
                <div class="stat-grid">
                    <div class="stat-item"><span class="label">Potansiyel:</span> -70mV</div>
                    <div class="stat-item"><span class="label">Senkronizasyon:</span> Gamma (40Hz)</div>
                </div>
            </div>
        `
    },
    "02_Bilisel_Psikoloji": {
        title: "02 Processing Layer: Bilişsel Psikoloji",
        subTopics: [
            { id: "Attention_Filters", title: "Dikkat Filtreleri", file: "02_Bilisel_Psikoloji/Attention_Filters.md" },
            { id: "Memory_Management", title: "Bellek Yönetimi", file: "02_Bilisel_Psikoloji/Memory_Management.md" },
            { id: "Decision_Algorithms", title: "Karar Algoritmaları", file: "02_Bilisel_Psikoloji/Decision_Algorithms.md" }
        ],
        content: `
            <div class="spec-card">
                <h2>Veri İşleme Protokolleri</h2>
                <p>Girdi analizi, kodlama ve depolama algoritmaları.</p>
            </div>
        `
    },
    "03_Gelisim_Psikolojisi": {
        title: "03 Lifecycle Layer: Gelişim Psikolojisi",
        subTopics: [
            { id: "Initialization", title: "Sistem Başlatma", file: "03_Gelisim_Psikolojisi/Initialization.md" },
            { id: "Initialization_Stages", title: "Gelişim Evreleri", file: "03_Gelisim_Psikolojisi/Initialization_Stages.md" },
            { id: "Update_Cycles", title: "Kritik Güncellemeler", file: "03_Gelisim_Psikolojisi/Update_Cycles.md" },
            { id: "Legacy_Code", title: "Eski Kod Yapıları", file: "03_Gelisim_Psikolojisi/Legacy_Code.md" }
        ],
        content: `
            <div class="spec-card">
                <h2>Versiyon Kontrol ve Gelişim</h2>
                <p>Sistemin yaşam döngüsü boyunca geçirdiği yapısal dönüşümler.</p>
            </div>
        `
    },
    "04_Sosyal_Psikoloji": {
        title: "04 Networking Layer: Sosyal Psikoloji",
        subTopics: [
            { id: "P2P_Interaction", title: "P2P Etkileşim", file: "04_Sosyal_Psikoloji/P2P_Interaction.md" },
            { id: "Social_Engineering", title: "Sosyal Mühendislik", file: "04_Sosyal_Psikoloji/Social_Engineering.md" },
            { id: "Group_Dynamics", title: "Grup Dinamikleri", file: "04_Sosyal_Psikoloji/Group_Dynamics.md" }
        ],
        content: `
            <div class="spec-card">
                <h2>Çoklu Sistem Entegrasyonu</h2>
                <p>Sistemler arası iletişim protokolleri ve ağ topolojisi.</p>
            </div>
        `
    },
    "05_Klinik_Psikoloji": {
        title: "05 Debugging Layer: Klinik Psikoloji",
        subTopics: [
            { id: "Error_Handling", title: "Hata Ayıklama", file: "05_Klinik_Psikoloji/Error_Handling.md" },
            { id: "Refactoring", title: "Yeniden Yapılandırma", file: "05_Klinik_Psikoloji/Refactoring.md" },
            { id: "Stability_Patches", title: "Stabilite Yamaları", file: "05_Klinik_Psikoloji/Stability_Patches.md" }
        ],
        content: `
            <div class="spec-card">
                <h2>Sistem Onarım ve Optimizasyon</h2>
                <p>Dis-fonksiyonel süreçlerin tespiti ve yeniden kodlanması.</p>
            </div>
        `
    },
    "06_Psikoloji_Ekolleri": {
        title: "06 Architecture Layer: Ekoller",
        subTopics: [
            { id: "Comparative_Analysis", title: "Algoritmik Analiz", file: "06_Psikoloji_Ekolleri/Comparative_Analysis.md" },
            { id: "Sigmund_Freud", title: "Sigmund Freud", file: "06_Psikoloji_Ekolleri/Sigmund_Freud.md" },
            { id: "Carl_Jung", title: "Carl Jung", file: "06_Psikoloji_Ekolleri/Carl_Jung.md" },
            { id: "Abraham_Maslow", title: "Abraham Maslow", file: "06_Psikoloji_Ekolleri/Abraham_Maslow.md" }
        ],
        content: `
            <div class="spec-card">
                <h2>Sistem Mimarileri ve Ekoller</h2>
                <p>Farklı analiz çerçevelerinin (Frameworks) karşılaştırmalı analizi.</p>
            </div>
        `
    }
};

const subTopicData = {
    "Neuro_Transmitters": { title: "Neuro-Transmitters", content: `<h3>Reward/Motivation Protocol</h3><ul><li><strong>Dopamine:</strong> Action initiation signal.</li><li><strong>Serotonin:</strong> Stability status.</li></ul>` },
    "Brain_Regions": { title: "Brain Regions", content: `<h3>Physical Modules</h3><ul><li><strong>PFC:</strong> Main CPU.</li><li><strong>Amygdala:</strong> Security Firewall.</li></ul>` },
    "Bio_Feedback": { title: "Bio-Feedback", content: `<h3>System Telemetry</h3><ul><li><strong>Heart Rate:</strong> System Load.</li><li><strong>Cortisol:</strong> Stress Pressure.</li></ul>` },
    // Simplified for now, in a real app we'd fetch or have full text
};

// ... existing runBootSequence ...
async function runBootSequence() {
    let progress = 0;
    for (let i = 0; i < bootMessages.length; i++) {
        const line = document.createElement('div');
        line.textContent = `> ${bootMessages[i]}`;
        bootLog.appendChild(line);
        progress += (100 / bootMessages.length);
        bootProgress.style.width = `${progress}%`;
        await new Promise(r => setTimeout(r, 300 + Math.random() * 400));
    }
    
    setTimeout(() => {
        bootScreen.style.opacity = '0';
        setTimeout(() => {
            bootScreen.classList.add('hidden');
            app.classList.remove('hidden');
            selectLayer("08_Islam_Psikolojisi"); // Default layer
        }, 1000);
    }, 500);
}

function selectLayer(layerId) {
    const data = layerData[layerId];
    if (!data) return;

    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.layer === layerId);
    });

    currentLayerDisplay.innerText = layerId.replace('0', '').replace('_', ' ').toUpperCase().replace('EKOL', 'PROTOKOL');
    
    let subNavHtml = '';
    if (data.subTopics) {
        subNavHtml = `
            <div class="sub-nav">
                ${data.subTopics.map(st => `
                    <button class="sub-nav-item" onclick="selectSubTopic('${st.id}')">
                        ${st.title}
                    </button>
                `).join('')}
            </div>
        `;
    }

    docContainer.innerHTML = `
        <div class="welcome-card slide-in">
            <h1>${data.title}</h1>
            ${subNavHtml}
            <div id="sub-content-container">
                ${data.content}
            </div>
        </div>
    `;
}

function selectSubTopic(subTopicId) {
    // In a real app, this might fetch the markdown and render it.
    // For this demo, we'll use predefined content that mirrors the .md files
    const subContent = document.getElementById('sub-content-container');
    document.querySelectorAll('.sub-nav-item').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('onclick').includes(subTopicId));
    });

    // Content mapping for better UX (Mirrors the MD files)
    const subMap = {
        "Neuro_Transmitters": `
            <div class="spec-card">
                <h2>Neuro-Transmitters (Sistem Sinyalleri)</h2>
                <ul>
                    <li><strong>Dopamine:</strong> Ödül ve motivasyon protokolü (GO signal).</li>
                    <li><strong>Serotonin:</strong> Duygu durum ve stabilite protokolü (STATUS OK).</li>
                    <li><strong>Oxytocin:</strong> Güven ve sosyal bağ protokolü (SECURE CONNECTION).</li>
                </ul>
            </div>
        `,
        "Brain_Regions": `
            <div class="spec-card">
                <h2>Brain Regions (Fiziksel Modüller)</h2>
                <ul>
                    <li><strong>Prefrontal Cortex:</strong> Main CPU. Planlama ve mantık.</li>
                    <li><strong>Amygdala:</strong> Security Firewall. Tehdit algılama.</li>
                    <li><strong>Hippocampus:</strong> Data Storage Manager.</li>
                </ul>
            </div>
        `,
        "Abraham_Maslow": `
            <div class="spec-card">
                <h2>Abraham Maslow (System Optimization)</h2>
                <ul>
                    <li><strong>Optimization:</strong> Kendini gerçekleştirme protokolü (Peak Performance).</li>
                    <li><strong>Priority Queue:</strong> İhtiyaçlar hiyerarşisi (Sistem Gereksinimleri).</li>
                    <li><strong>Legacy Compatibility:</strong> Alt seviye ihtiyaçlar (Power/Hardware) karşılanmadan üst seviye çalışmaz.</li>
                </ul>
            </div>
        `,
    };

    if (subMap[subTopicId]) {
        subContent.innerHTML = subMap[subTopicId];
    } else {
        subContent.innerHTML = `<div class="spec-card"><h2>${subTopicId.replace('_', ' ')}</h2><p>Teknik döküm yükleniyor...</p><div class="placeholder-box">Döküman ID: ${subTopicId}</div></div>`;
    }
}

document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => selectLayer(btn.dataset.layer));
});

runBootSequence();

// app.js - Single Page Application controller for KrishiBondhu AI
// 100% offline, vanilla JS, localStorage support, SpeechSynthesis

let currentLang = localStorage.getItem('kb_lang') || 'bn';
let selectedCropId = 'rice';
let selectedSymptoms = new Set();
let capturedPhotoData = null; // resized max 400px thumbnail dataURL
let currentResultProblem = null;
let currentSpeechUtterance = null;

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initLang();
  initNavigation();
  initCrops();
  initPhotoCapture();
  initDiagnosisFlow();
  initTabs();
  initAudio();
  renderHistory();
  renderLibrary();

  // Load last chosen view or default home
  showView('home');
});

// Switch language
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('kb_lang', lang);
  updateUIText();
  renderCropSelector();
  renderSymptomsForSelectedCrop();
  renderHistory();
  renderLibrary();
  if (currentResultProblem) {
    displayResult(currentResultProblem);
  }
}

function initLang() {
  const toggleBtn = document.getElementById('lang-toggle-btn');
  toggleBtn.addEventListener('click', () => {
    setLang(currentLang === 'bn' ? 'english' : 'bn');
  });
  updateUIText();
}

function updateUIText() {
  const t = I18N[currentLang];
  document.getElementById('lang-toggle-btn').textContent = currentLang === 'bn' ? 'English' : 'বাংলা';
  document.getElementById('app-title-text').textContent = t.app_title;
  document.getElementById('app-subtitle-text').textContent = t.app_subtitle;

  // Nav
  document.getElementById('nav-text-home').textContent = t.nav_home;
  document.getElementById('nav-text-check').textContent = t.nav_check;
  document.getElementById('nav-text-history').textContent = t.nav_history;
  document.getElementById('nav-text-library').textContent = t.nav_library;

  // Home view
  document.getElementById('home-greeting-heading').textContent = t.home_greeting;
  document.getElementById('home-greeting-sub').textContent = t.home_sub;
  document.getElementById('home-check-btn-text').textContent = t.btn_check_crop;
  document.getElementById('home-recent-title').textContent = t.recent_scans;

  // Check view
  document.getElementById('step1-title').textContent = t.step1_pick_crop;
  document.getElementById('step2-title').textContent = t.step2_photo;
  document.getElementById('photo-hint-text').textContent = t.step2_photo_hint;
  document.getElementById('btn-retake-text').textContent = t.btn_retake_photo;
  document.getElementById('btn-remove-text').textContent = t.btn_remove_photo;
  document.getElementById('step3-title').textContent = t.step3_symptoms;
  document.getElementById('btn-diagnose-text').textContent = t.btn_diagnose;
  document.getElementById('btn-reset-text').textContent = t.btn_reset;

  // Result view
  document.getElementById('result-heading-text').textContent = t.results_title;
  document.getElementById('tab-btn-symptoms').textContent = t.tab_symptoms;
  document.getElementById('tab-btn-treatment').textContent = t.tab_treatment;
  document.getElementById('tab-btn-prevention').textContent = t.tab_prevention;
  document.getElementById('dae-warning-text').textContent = t.dae_warning;
  document.getElementById('btn-recheck-text').textContent = t.btn_save_check;

  // History & Library view headers
  document.getElementById('history-heading-text').textContent = t.history_title;
  document.getElementById('library-heading-text').textContent = t.library_title;
  document.getElementById('library-sub-text').textContent = t.library_sub;
}

// Navigation between views
function initNavigation() {
  const navBtns = document.querySelectorAll('.nav-item');
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetView = btn.dataset.view;
      showView(targetView);
    });
  });

  document.getElementById('home-check-crop-btn').addEventListener('click', () => {
    showView('check');
  });

  document.getElementById('view-all-history-btn').addEventListener('click', () => {
    showView('history');
  });

  document.getElementById('btn-recheck').addEventListener('click', () => {
    resetDiagnosisForm();
    showView('check');
  });
}

function showView(viewId) {
  // Stop ongoing voice playback
  stopAudio();

  document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewId);
  });

  const activeSection = document.getElementById(`view-${viewId}`);
  if (activeSection) {
    activeSection.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (viewId === 'history') {
    renderHistory();
  } else if (viewId === 'home') {
    renderRecentScansHome();
  }
}

// Crops and Symptoms
function initCrops() {
  renderCropSelector();
  renderSymptomsForSelectedCrop();
}

function renderCropSelector() {
  const gridHome = document.getElementById('home-crop-grid');
  const gridCheck = document.getElementById('check-crop-grid');

  const makeButtons = (isCheckView) => {
    return CROPS.map(c => {
      const isSelected = isCheckView && c.id === selectedCropId;
      const cropName = currentLang === 'bn' ? c.name_bn : c.name_en;
      return `
        <button type="button" class="crop-card-btn ${isSelected ? 'selected' : ''}" data-crop="${c.id}" aria-label="${cropName}">
          <span class="crop-icon">${c.icon}</span>
          <span class="crop-name">${cropName}</span>
        </button>
      `;
    }).join('');
  };

  if (gridHome) {
    gridHome.innerHTML = makeButtons(false);
    gridHome.querySelectorAll('.crop-card-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedCropId = btn.dataset.crop;
        resetDiagnosisForm();
        renderCropSelector();
        renderSymptomsForSelectedCrop();
        showView('check');
      });
    });
  }

  if (gridCheck) {
    gridCheck.innerHTML = makeButtons(true);
    gridCheck.querySelectorAll('.crop-card-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedCropId = btn.dataset.crop;
        selectedSymptoms.clear();
        renderCropSelector();
        renderSymptomsForSelectedCrop();
      });
    });
  }
}

function renderSymptomsForSelectedCrop() {
  const container = document.getElementById('symptoms-list-container');
  const symptoms = SYMPTOMS_BY_CROP[selectedCropId] || [];

  if (symptoms.length === 0) {
    container.innerHTML = `<div class="empty-state">${I18N[currentLang].empty_symptoms_for_crop}</div>`;
    return;
  }

  container.innerHTML = symptoms.map(s => {
    const isChecked = selectedSymptoms.has(s.id);
    const symName = currentLang === 'bn' ? s.name_bn : s.name_en;
    return `
      <button type="button" class="symptom-toggle-btn ${isChecked ? 'checked' : ''}" data-id="${s.id}" role="checkbox" aria-checked="${isChecked}">
        <span class="sym-icon">${s.icon}</span>
        <span class="sym-text">${symName}</span>
        <span class="check-indicator">${isChecked ? '✓' : ''}</span>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.symptom-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const symId = btn.dataset.id;
      if (selectedSymptoms.has(symId)) {
        selectedSymptoms.delete(symId);
      } else {
        selectedSymptoms.add(symId);
      }
      renderSymptomsForSelectedCrop();
    });
  });
}

// Photo capture & resize to max 400px thumbnail
function initPhotoCapture() {
  const fileInput = document.getElementById('camera-file-input');
  const triggerLabel = document.getElementById('photo-upload-label');
  const previewWrap = document.getElementById('photo-preview-wrap');
  const previewImg = document.getElementById('leaf-photo-preview');
  const retakeBtn = document.getElementById('btn-retake-photo');
  const removeBtn = document.getElementById('btn-remove-photo');

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Resize to max 400px preserving aspect ratio
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const maxDim = 400;

        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        capturedPhotoData = canvas.toDataURL('image/jpeg', 0.82);
        previewImg.src = capturedPhotoData;
        triggerLabel.style.display = 'none';
        previewWrap.style.display = 'flex';
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });

  retakeBtn.addEventListener('click', () => {
    fileInput.value = '';
    fileInput.click();
  });

  removeBtn.addEventListener('click', () => {
    capturedPhotoData = null;
    fileInput.value = '';
    previewImg.src = '';
    previewWrap.style.display = 'none';
    triggerLabel.style.display = 'flex';
  });
}

// Diagnosis matching logic
function initDiagnosisFlow() {
  const diagnoseBtn = document.getElementById('btn-diagnose');
  const resetBtn = document.getElementById('btn-reset');
  const warnText = document.getElementById('symptom-warning-msg');

  resetBtn.addEventListener('click', resetDiagnosisForm);

  diagnoseBtn.addEventListener('click', () => {
    const t = I18N[currentLang];

    // Must have at least 2 symptoms
    if (selectedSymptoms.size < 2) {
      warnText.textContent = t.symptom_warning;
      warnText.style.display = 'block';
      return;
    }
    warnText.style.display = 'none';

    // Run scoring
    const cropProblems = PROBLEMS.filter(p => p.crop === selectedCropId);
    const scored = cropProblems.map(prob => {
      let matchCount = 0;
      prob.symptoms.forEach(sId => {
        if (selectedSymptoms.has(sId)) {
          matchCount++;
        }
      });
      // score: matchCount / prob.symptoms.length
      const ratio = prob.symptoms.length > 0 ? (matchCount / prob.symptoms.length) : 0;
      return { problem: prob, matchCount, ratio };
    });

    // Sort by matchCount desc, then ratio desc
    scored.sort((a, b) => {
      if (b.matchCount !== a.matchCount) {
        return b.matchCount - a.matchCount;
      }
      return b.ratio - a.ratio;
    });

    const top1 = scored[0];
    const top2 = scored[1] && scored[1].matchCount > 0 ? scored[1] : null;

    // Gentle "I'm not sure" if best match has low match or score
    // Minimum 2 matched symptoms or strong single match ratio
    if (!top1 || top1.matchCount < 1 || (selectedSymptoms.size >= 2 && top1.matchCount < 2 && top1.ratio < 0.4)) {
      showNotSureResult();
      return;
    }

    // Determine match level
    // High: ratio >= 0.65 or matchCount >= 3
    // Medium: ratio >= 0.4 or matchCount == 2
    // Low: below that
    let levelKey = 'low';
    let levelPercent = Math.min(95, Math.max(35, Math.round(top1.ratio * 100)));
    let levelIcon = '⚠️';

    if (top1.ratio >= 0.65 || top1.matchCount >= 3) {
      levelKey = 'high';
      levelIcon = '🟢';
      levelPercent = Math.max(75, Math.round(top1.ratio * 100));
    } else if (top1.ratio >= 0.35 || top1.matchCount >= 2) {
      levelKey = 'medium';
      levelIcon = '🟡';
      levelPercent = Math.max(50, Math.round(top1.ratio * 100));
    } else {
      levelKey = 'low';
      levelIcon = '🟠';
      levelPercent = Math.max(30, Math.round(top1.ratio * 100));
    }

    const diagnosisResult = {
      problem: top1.problem,
      photo: capturedPhotoData,
      matchLevel: levelKey,
      matchPercent: levelPercent,
      matchIcon: levelIcon,
      secondary: top2 ? {
        problem: top2.problem,
        matchCount: top2.matchCount,
        ratio: Math.round(top2.ratio * 100)
      } : null,
      date: new Date().toLocaleDateString(currentLang === 'bn' ? 'bn-BD' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
      timestamp: Date.now()
    };

    saveDiagnosisHistory(diagnosisResult);
    displayResult(diagnosisResult);
    showView('result');
  });
}

function resetDiagnosisForm() {
  selectedSymptoms.clear();
  capturedPhotoData = null;
  const fileInput = document.getElementById('camera-file-input');
  if (fileInput) fileInput.value = '';
  const previewImg = document.getElementById('leaf-photo-preview');
  if (previewImg) previewImg.src = '';
  document.getElementById('photo-preview-wrap').style.display = 'none';
  document.getElementById('photo-upload-label').style.display = 'flex';
  document.getElementById('symptom-warning-msg').style.display = 'none';
  renderSymptomsForSelectedCrop();
}

// Display results
function displayResult(resultData) {
  currentResultProblem = resultData;
  const t = I18N[currentLang];
  const p = resultData.problem;

  document.getElementById('not-sure-box').style.display = 'none';
  document.getElementById('diagnosis-success-box').style.display = 'block';

  // Photo
  const photoBanner = document.getElementById('result-leaf-photo');
  if (resultData.photo) {
    photoBanner.src = resultData.photo;
    photoBanner.style.display = 'block';
  } else {
    photoBanner.style.display = 'none';
  }

  // Titles
  document.getElementById('res-prob-bn').textContent = p.name_bn;
  document.getElementById('res-prob-en').textContent = p.name_en;

  // Match meter
  const levelWord = t[`level_${resultData.matchLevel}`] || resultData.matchLevel;
  document.getElementById('res-meter-status').innerHTML = `
    <span>${t.match_level} ${resultData.matchIcon} ${levelWord}</span>
    <span>${resultData.matchPercent}%</span>
  `;
  const meterFill = document.getElementById('res-meter-fill');
  meterFill.style.width = `${resultData.matchPercent}%`;
  meterFill.className = `meter-fill ${resultData.matchLevel}`;

  // Tabs Content
  // Tab 1: Symptoms & Cause
  const symDesc = currentLang === 'bn' ? p.short_desc_bn : p.short_desc_en;
  const causeText = currentLang === 'bn' ? p.cause_bn : p.cause_en;
  const spreadText = currentLang === 'bn' ? p.spread_bn : p.spread_en;
  document.getElementById('tab-content-symptoms').innerHTML = `
    <p><strong>${currentLang === 'bn' ? 'প্রধান লক্ষণ:' : 'Key Symptoms:'}</strong> ${symDesc}</p>
    <h4>${currentLang === 'bn' ? 'রোগের কারণ:' : 'Cause:'}</h4>
    <p>${causeText}</p>
    <h4>${currentLang === 'bn' ? 'কীভাবে ছড়ায়:' : 'How it Spreads:'}</h4>
    <p>${spreadText}</p>
  `;

  // Tab 2: Treatment
  const organic = currentLang === 'bn' ? p.organic_steps_bn : p.organic_steps_en;
  const chem = currentLang === 'bn' ? p.chemical_advice_bn : p.chemical_advice_en;
  document.getElementById('tab-content-treatment').innerHTML = `
    <h4>${currentLang === 'bn' ? 'জৈব ও মাঠ ব্যবস্থাপনা:' : 'Organic & Cultural Steps:'}</h4>
    <p style="white-space: pre-line;">${organic}</p>
    <h4>${currentLang === 'bn' ? 'ঔষধ সংক্রান্ত পরামর্শ:' : 'Chemical Advice:'}</h4>
    <p>${chem}</p>
  `;

  // Tab 3: Prevention
  const prevList = currentLang === 'bn' ? p.prevention_bn : p.prevention_en;
  document.getElementById('tab-content-prevention').innerHTML = `
    <h4>${currentLang === 'bn' ? 'ভবিষ্যতের প্রতিরোধ ব্যবস্থা:' : 'Prevention Tips:'}</h4>
    <ul>
      ${prevList.map(item => `<li>${item}</li>`).join('')}
    </ul>
  `;

  // Secondary match
  const secondaryWrap = document.getElementById('secondary-match-container');
  if (resultData.secondary) {
    const secP = resultData.secondary.problem;
    const secName = currentLang === 'bn' ? `${secP.name_bn} (${secP.name_en})` : `${secP.name_en} (${secP.name_bn})`;
    const diffNote = currentLang === 'bn' ? secP.short_desc_bn : secP.short_desc_en;

    secondaryWrap.innerHTML = `
      <div class="secondary-match-card">
        <h5>${t.could_also_be} ${secName}</h5>
        <p style="font-size:0.95rem; margin-top:4px;">
          <strong>${t.difference_note}</strong> ${diffNote}
        </p>
      </div>
    `;
    secondaryWrap.style.display = 'block';
  } else {
    secondaryWrap.style.display = 'none';
  }
}

function showNotSureResult() {
  currentResultProblem = null;
  const t = I18N[currentLang];
  document.getElementById('diagnosis-success-box').style.display = 'none';
  const notSureBox = document.getElementById('not-sure-box');
  notSureBox.innerHTML = `
    <div class="field-card highlight" style="text-align:center; padding: 24px;">
      <div style="font-size: 3rem; margin-bottom: 12px;">🌾 🤝 🩺</div>
      <h3 style="color:var(--terracotta-dark); margin-bottom: 8px;">${t.not_sure_title}</h3>
      <p style="margin-bottom: 18px; line-height: 1.6;">${t.not_sure_msg}</p>
      <div class="dae-alert-banner" style="justify-content:center; text-align:left;">
        <span>🏢</span>
        <span>${t.contact_dae}</span>
      </div>
      <button type="button" class="cta-button" id="btn-retry-from-notsure" style="margin-top: 16px;">
        ${t.btn_save_check}
      </button>
    </div>
  `;
  notSureBox.style.display = 'block';
  document.getElementById('btn-retry-from-notsure').addEventListener('click', () => {
    resetDiagnosisForm();
    showView('check');
  });
  showView('result');
}

// Tab controller
function initTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const paneId = `tab-content-${tab.dataset.tab}`;
      const pane = document.getElementById(paneId);
      if (pane) pane.classList.add('active');
    });
  });
}

// History storage in localStorage
function saveDiagnosisHistory(record) {
  try {
    const list = getHistoryList();
    // store minimal record to keep localStorage clean
    const item = {
      id: 'scan_' + Date.now(),
      problemId: record.problem.id,
      cropId: record.problem.crop,
      photo: record.photo || null,
      matchLevel: record.matchLevel,
      matchPercent: record.matchPercent,
      date: record.date,
      timestamp: record.timestamp
    };
    list.unshift(item);
    // keep maximum 20 items
    if (list.length > 20) list.pop();
    localStorage.setItem('kb_history', JSON.stringify(list));
  } catch (err) {
    console.warn('localStorage error', err);
  }
}

function getHistoryList() {
  try {
    const data = localStorage.getItem('kb_history');
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

function renderHistory() {
  const container = document.getElementById('history-items-container');
  const t = I18N[currentLang];
  const list = getHistoryList();

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📋</div>
        <div class="empty-state-title">${t.no_history}</div>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(item => {
    const prob = PROBLEMS.find(p => p.id === item.problemId);
    if (!prob) return '';
    const probName = currentLang === 'bn' ? prob.name_bn : prob.name_en;
    const cropObj = CROPS.find(c => c.id === item.cropId);
    const cropName = cropObj ? (currentLang === 'bn' ? cropObj.name_bn : cropObj.name_en) : '';
    const levelWord = t[`level_${item.matchLevel}`] || item.matchLevel;

    return `
      <div class="history-item" data-id="${item.id}">
        ${item.photo ? `<img src="${item.photo}" class="history-thumb" alt="Leaf photo">` : `<div class="history-thumb">${cropObj ? cropObj.icon : '🌱'}</div>`}
        <div class="history-info" onclick="reopenHistoryItem('${item.id}')">
          <div class="history-info-title">${probName}</div>
          <div class="history-info-meta">${cropName} • ${item.date} • ${levelWord} (${item.matchPercent}%)</div>
        </div>
        <button type="button" class="delete-btn" onclick="deleteHistoryItem('${item.id}', event)" aria-label="${t.btn_delete}" title="${t.btn_delete}">
          🗑️
        </button>
      </div>
    `;
  }).join('');
}

function renderRecentScansHome() {
  const container = document.getElementById('home-recent-scans');
  const t = I18N[currentLang];
  const list = getHistoryList().slice(0, 3);

  if (list.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted); font-size:0.95rem;">${t.no_recent_scans}</p>`;
    return;
  }

  container.innerHTML = list.map(item => {
    const prob = PROBLEMS.find(p => p.id === item.problemId);
    if (!prob) return '';
    const probName = currentLang === 'bn' ? prob.name_bn : prob.name_en;
    const cropObj = CROPS.find(c => c.id === item.cropId);
    return `
      <div class="history-item" onclick="reopenHistoryItem('${item.id}')" style="cursor:pointer; margin-bottom: 8px;">
        ${item.photo ? `<img src="${item.photo}" class="history-thumb" alt="Leaf photo">` : `<div class="history-thumb">${cropObj ? cropObj.icon : '🌱'}</div>`}
        <div class="history-info">
          <div class="history-info-title">${probName}</div>
          <div class="history-info-meta">${item.date}</div>
        </div>
      </div>
    `;
  }).join('');
}

window.reopenHistoryItem = function(id) {
  const list = getHistoryList();
  const item = list.find(x => x.id === id);
  if (!item) return;

  const prob = PROBLEMS.find(p => p.id === item.problemId);
  if (!prob) return;

  const restoredResult = {
    problem: prob,
    photo: item.photo,
    matchLevel: item.matchLevel,
    matchPercent: item.matchPercent,
    matchIcon: item.matchLevel === 'high' ? '🟢' : (item.matchLevel === 'medium' ? '🟡' : '🟠'),
    secondary: null,
    date: item.date,
    timestamp: item.timestamp
  };

  displayResult(restoredResult);
  showView('result');
};

window.deleteHistoryItem = function(id, evt) {
  if (evt) evt.stopPropagation();
  const t = I18N[currentLang];
  if (!confirm(t.confirm_delete)) return;

  let list = getHistoryList();
  list = list.filter(x => x.id !== id);
  localStorage.setItem('kb_history', JSON.stringify(list));
  renderHistory();
  renderRecentScansHome();
};

// Problem Library Grouped by Crop
function renderLibrary() {
  const container = document.getElementById('library-list-container');
  if (!container) return;

  container.innerHTML = CROPS.map(crop => {
    const cropProblems = PROBLEMS.filter(p => p.crop === crop.id);
    const cropLabel = currentLang === 'bn' ? crop.name_bn : crop.name_en;

    const cardsHtml = cropProblems.map(p => {
      const pName = currentLang === 'bn' ? p.name_bn : p.name_en;
      const pSub = currentLang === 'bn' ? p.short_desc_bn : p.short_desc_en;
      return `
        <div class="lib-card" onclick="openLibraryProblem('${p.id}')">
          <div class="lib-card-title">${crop.icon} ${pName}</div>
          <div class="lib-card-desc">${pSub}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="lib-crop-group">
        <div class="lib-group-header">${crop.icon} ${cropLabel}</div>
        <div>${cardsHtml}</div>
      </div>
    `;
  }).join('');
}

window.openLibraryProblem = function(probId) {
  const prob = PROBLEMS.find(p => p.id === probId);
  if (!prob) return;

  const resultData = {
    problem: prob,
    photo: null,
    matchLevel: 'high',
    matchPercent: 100,
    matchIcon: '📖',
    secondary: null,
    date: new Date().toLocaleDateString(),
    timestamp: Date.now()
  };

  displayResult(resultData);
  showView('result');
};

// Text to Speech Read Aloud (bn-BD)
function initAudio() {
  const readBtn = document.getElementById('btn-read-aloud');
  readBtn.addEventListener('click', toggleAudioReading);
}

function toggleAudioReading() {
  if (window.speechSynthesis && window.speechSynthesis.speaking) {
    stopAudio();
    return;
  }
  playAudio();
}

function stopAudio() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  const btn = document.getElementById('btn-read-aloud');
  const t = I18N[currentLang];
  if (btn) {
    btn.classList.remove('playing');
    btn.textContent = t.btn_read_aloud;
  }
}

function showToast(message) {
  const toast = document.getElementById('toast-msg');
  if (!toast) return;
  toast.textContent = message;
  toast.style.display = 'block';
  setTimeout(() => {
    toast.style.display = 'none';
  }, 4000);
}

function playAudio() {
  if (!('speechSynthesis' in window)) {
    showToast(I18N[currentLang].voice_unsupported);
    return;
  }

  if (!currentResultProblem || !currentResultProblem.problem) return;
  const p = currentResultProblem.problem;

  let textToRead = '';
  if (currentLang === 'bn') {
    textToRead = `রোগের নাম: ${p.name_bn}। লক্ষণ: ${p.short_desc_bn}। কারণ: ${p.cause_bn}। চিকিৎসা ও পরামর্শ: ${p.organic_steps_bn}। ঔষধ ব্যবহারের ক্ষেত্রে অবশ্যই স্থানীয় কৃষি কর্মকর্তার পরামর্শ নিন।`;
  } else {
    textToRead = `Diagnosis: ${p.name_en}. Symptoms: ${p.short_desc_en}. Cause: ${p.cause_en}. Organic treatment: ${p.organic_steps_en}. Always consult your local agriculture officer for chemical control.`;
  }

  const utterance = new SpeechSynthesisUtterance(textToRead);
  utterance.rate = 0.9;
  utterance.pitch = 1.0;

  // Search for Bangla voice if language is bn
  const voices = window.speechSynthesis.getVoices();
  let selectedVoice = null;

  if (currentLang === 'bn') {
    selectedVoice = voices.find(v => v.lang.toLowerCase().includes('bn') || v.lang.toLowerCase().includes('bengali'));
    if (!selectedVoice) {
      // Friendly fallback notice if no Bangla voice
      showToast(I18N[currentLang].voice_unsupported);
    } else {
      utterance.voice = selectedVoice;
      utterance.lang = 'bn-BD';
    }
  } else {
    selectedVoice = voices.find(v => v.lang.startsWith('en'));
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = 'en-US';
    }
  }

  const btn = document.getElementById('btn-read-aloud');
  const t = I18N[currentLang];

  utterance.onstart = () => {
    btn.classList.add('playing');
    btn.textContent = t.btn_stop_audio;
  };

  utterance.onend = () => {
    btn.classList.remove('playing');
    btn.textContent = t.btn_read_aloud;
  };

  utterance.onerror = () => {
    btn.classList.remove('playing');
    btn.textContent = t.btn_read_aloud;
  };

  window.speechSynthesis.speak(utterance);
}

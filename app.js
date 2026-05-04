// ===== App State =====
const state = {
    currentDay: 1, completedDays: [], totalScore: 0, streak: 0,
    lastDate: null, theme: 'dark', audioEnabled: true
};

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    setTimeout(() => {
        document.getElementById('splash-screen').classList.add('hide');
        document.getElementById('app').classList.remove('hidden');
        buildNav();
        updateProgress();
        updateDashboard();
    }, 2200);
    setupEventListeners();
});

function loadState() {
    const saved = localStorage.getItem('readmaster_state');
    if (saved) Object.assign(state, JSON.parse(saved));
    if (state.theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
}

function saveState() {
    localStorage.setItem('readmaster_state', JSON.stringify(state));
}

// ===== Event Listeners =====
function setupEventListeners() {
    document.getElementById('start-learning-btn').addEventListener('click', () => openLesson(state.currentDay));
    document.getElementById('menu-btn').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('mobile-open');
    });
    document.getElementById('sidebar-toggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('collapsed');
    });
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('audio-toggle').addEventListener('click', () => {
        state.audioEnabled = !state.audioEnabled;
        document.getElementById('audio-toggle').textContent = state.audioEnabled ? '🔊' : '🔇';
        showToast(state.audioEnabled ? 'শব্দ চালু করা হয়েছে' : 'শব্দ বন্ধ করা হয়েছে', 'info');
    });
    document.getElementById('prev-lesson').addEventListener('click', () => {
        if (state.currentDay > 1) openLesson(state.currentDay - 1);
    });
    document.getElementById('next-lesson').addEventListener('click', () => {
        if (state.currentDay < 20) openLesson(state.currentDay + 1);
    });
    document.getElementById('complete-lesson').addEventListener('click', completeCurrentLesson);
}

function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme === 'light' ? 'light' : '');
    document.getElementById('theme-toggle').textContent = state.theme === 'dark' ? '🌙' : '☀️';
    saveState();
}

// ===== Navigation =====
function buildNav() {
    const phases = {1: 'nav-phase-1', 2: 'nav-phase-2', 3: 'nav-phase-3', 4: 'nav-phase-4', 5: 'nav-phase-5'};
    Object.values(phases).forEach(id => document.getElementById(id).innerHTML = '');

    LESSONS.forEach(lesson => {
        const li = document.createElement('li');
        const isCompleted = state.completedDays.includes(lesson.day);
        const isActive = lesson.day === state.currentDay;
        const isLocked = lesson.day > Math.max(...state.completedDays, 0) + 1 && !isCompleted;

        li.className = `nav-item${isActive ? ' active' : ''}${isCompleted ? ' completed' : ''}${isLocked ? ' locked' : ''}`;
        li.innerHTML = `<span class="nav-dot"></span><span>Day ${lesson.day}: ${lesson.title}</span>`;

        if (!isLocked) li.addEventListener('click', () => openLesson(lesson.day));
        document.getElementById(phases[lesson.phase]).appendChild(li);
    });
}

// ===== Progress =====
function updateProgress() {
    const pct = Math.round((state.completedDays.length / 20) * 100);
    document.getElementById('progress-percent').textContent = pct + '%';
    document.getElementById('progress-days').textContent = `${state.completedDays.length}/20 দিন`;

    const circle = document.getElementById('progress-ring');
    if (circle) {
        const offset = 283 - (283 * pct / 100);
        circle.style.strokeDashoffset = offset;
        circle.style.stroke = pct < 30 ? '#7c4dff' : pct < 60 ? '#448aff' : pct < 90 ? '#00e5ff' : '#00e676';
    }
}

// ===== Dashboard =====
function updateDashboard() {
    document.getElementById('stat-day').textContent = `Day ${state.currentDay}`;
    document.getElementById('stat-score').textContent = state.totalScore;
    document.getElementById('stat-streak').textContent = state.streak;
    document.getElementById('start-learning-btn').querySelector('span').textContent =
        state.completedDays.length === 0 ? 'শুরু করুন →' : `Day ${state.currentDay} শুরু করুন →`;
}

// ===== Lesson Rendering =====
function openLesson(day) {
    state.currentDay = day;
    saveState();

    const lesson = LESSONS.find(l => l.day === day);
    if (!lesson) return;

    // Update UI
    document.getElementById('dashboard-view').classList.remove('active-view');
    document.getElementById('lesson-view').classList.add('active-view');
    document.getElementById('lesson-badge').textContent = `Day ${day}`;
    document.getElementById('lesson-title').textContent = lesson.title;
    document.getElementById('lesson-subtitle').textContent = lesson.subtitle;
    document.getElementById('bangla-text').textContent = lesson.bangla;
    document.getElementById('current-day-label').textContent = `Day ${day}`;
    document.getElementById('current-phase-label').textContent = `Phase ${lesson.phase}`;

    // Navigation buttons
    document.getElementById('prev-lesson').disabled = day === 1;
    document.getElementById('next-lesson').disabled = day === 20;

    // Render content based on lesson type
    const contentEl = document.getElementById('lesson-content');
    contentEl.innerHTML = '';

    if (lesson.letters) renderLetters(lesson.letters, contentEl);
    if (lesson.words) renderWords(lesson.words, contentEl);
    if (lesson.sentences) renderSentences(lesson.sentences, contentEl);
    if (lesson.passages) renderPassages(lesson.passages, contentEl);

    // Render quiz
    renderQuiz(lesson.quiz);

    // Update nav
    buildNav();

    // Scroll to top
    document.getElementById('main-content').scrollTo(0, 0);

    // Close mobile sidebar
    document.getElementById('sidebar').classList.remove('mobile-open');
}

function renderLetters(letters, container) {
    const h = document.createElement('h2');
    h.className = 'content-heading';
    h.textContent = '🔤 অক্ষর ও শব্দ (Letters & Sounds)';
    container.appendChild(h);

    const tip = document.createElement('div');
    tip.className = 'tip-box';
    tip.innerHTML = '<span class="tip-icon">💡</span><p>প্রতিটি কার্ডে ক্লিক করলে শব্দ শুনতে পারবেন (যদি আপনার ব্রাউজার Text-to-Speech সাপোর্ট করে)।</p>';
    container.appendChild(tip);

    const grid = document.createElement('div');
    grid.className = 'letter-grid';
    letters.forEach(letter => {
        const card = document.createElement('div');
        card.className = 'letter-card';
        card.innerHTML = `
            <span class="letter-big">${letter.l}</span>
            <div class="letter-sound">Sound: ${letter.sound}</div>
            <div class="letter-bangla">${letter.bn}</div>
            <div class="letter-example">${letter.ex}</div>
        `;
        card.addEventListener('click', () => {
            speakText(letter.ex.split(',')[0].trim());
            card.classList.add('playing');
            setTimeout(() => card.classList.remove('playing'), 1000);
        });
        grid.appendChild(card);
    });
    container.appendChild(grid);
}

function renderWords(words, container) {
    const h = document.createElement('h2');
    h.className = 'content-heading';
    h.textContent = '📝 শব্দ শিখুন (Learn Words)';
    container.appendChild(h);

    const tip = document.createElement('div');
    tip.className = 'tip-box';
    tip.innerHTML = '<span class="tip-icon">💡</span><p>প্রতিটি শব্দে ক্লিক করুন উচ্চারণ শুনতে। শব্দটি জোরে জোরে পড়ুন।</p>';
    container.appendChild(tip);

    const grid = document.createElement('div');
    grid.className = 'word-grid';
    words.forEach(word => {
        const card = document.createElement('div');
        card.className = 'word-card';
        card.innerHTML = `
            <div class="word-text">${word.w}</div>
            <div class="word-phonetic">${word.p}</div>
            <div class="word-meaning">${word.bn}</div>
        `;
        card.addEventListener('click', () => speakText(word.w));
        grid.appendChild(card);
    });
    container.appendChild(grid);
}

function renderSentences(sentences, container) {
    const h = document.createElement('h2');
    h.className = 'content-heading';
    h.textContent = '📖 বাক্য পড়ুন (Read Sentences)';
    container.appendChild(h);

    const tip = document.createElement('div');
    tip.className = 'tip-box';
    tip.innerHTML = '<span class="tip-icon">💡</span><p>প্রতিটি বাক্য ধীরে ধীরে পড়ুন। প্রথমে ইংরেজি পড়ুন, তারপর বাংলা অর্থ দেখুন। ক্লিক করলে উচ্চারণ শুনতে পারবেন।</p>';
    container.appendChild(tip);

    const list = document.createElement('div');
    list.className = 'sentence-list';
    sentences.forEach(s => {
        const card = document.createElement('div');
        card.className = 'sentence-card';
        let partsHTML = '';
        if (s.parts) {
            partsHTML = `<div class="sentence-breakdown">${s.parts.map(p => `<span>${p}</span>`).join('')}</div>`;
        }
        card.innerHTML = `
            <div class="sentence-en">${s.en}</div>
            <div class="sentence-bn">${s.bn}</div>
            ${partsHTML}
        `;
        card.addEventListener('click', () => speakText(s.en));
        list.appendChild(card);
    });
    container.appendChild(list);
}

function renderPassages(passages, container) {
    const h = document.createElement('h2');
    h.className = 'content-heading';
    h.textContent = '📚 প্যাসেজ পড়ুন (Read Passages)';
    container.appendChild(h);

    const tip = document.createElement('div');
    tip.className = 'tip-box';
    tip.innerHTML = '<span class="tip-icon">💡</span><p>পুরো প্যাসেজটি ধীরে ধীরে পড়ুন। প্রতিটি শব্দ আলাদা করে চিনুন। বুঝতে না পারলে বাংলা অনুবাদ দেখুন। ক্লিক করলে শুনতে পারবেন।</p>';
    container.appendChild(tip);

    passages.forEach(p => {
        const box = document.createElement('div');
        box.className = 'passage-box';
        box.style.cursor = 'pointer';
        box.innerHTML = `<p style="font-size:1.2rem;line-height:2.2;margin-bottom:20px;">${p.en}</p>
            <div style="border-top:1px solid var(--border);padding-top:16px;">
            <p style="font-family:var(--font-bn);color:var(--text-secondary);line-height:2;">${p.bn}</p></div>`;
        box.addEventListener('click', () => speakText(p.en));
        container.appendChild(box);
    });
}

// ===== Quiz =====
function renderQuiz(quizData) {
    const section = document.getElementById('quiz-section');
    const content = document.getElementById('quiz-content');
    const result = document.getElementById('quiz-result');
    section.classList.remove('hidden');
    result.classList.add('hidden');
    content.innerHTML = '';

    let answers = {};
    let submitted = false;

    quizData.forEach((q, i) => {
        const qDiv = document.createElement('div');
        qDiv.className = 'quiz-question';
        qDiv.id = `quiz-q-${i}`;
        let optionsHTML = q.o.map((opt, j) =>
            `<div class="quiz-option" data-q="${i}" data-opt="${j}">${opt}</div>`
        ).join('');
        qDiv.innerHTML = `
            <div class="quiz-question-text">${i + 1}. ${q.q}</div>
            <div class="quiz-options">${optionsHTML}</div>
        `;
        content.appendChild(qDiv);
    });

    // Option click handlers
    content.querySelectorAll('.quiz-option').forEach(opt => {
        opt.addEventListener('click', function() {
            if (submitted) return;
            const qIdx = parseInt(this.dataset.q);
            const optIdx = parseInt(this.dataset.opt);

            // Clear previous selection for this question
            document.querySelectorAll(`.quiz-option[data-q="${qIdx}"]`).forEach(o => o.classList.remove('selected'));
            this.classList.add('selected');
            answers[qIdx] = optIdx;

            // Check if all answered
            if (Object.keys(answers).length === quizData.length) {
                submitted = true;
                let score = 0;
                quizData.forEach((q, i) => {
                    const opts = document.querySelectorAll(`.quiz-option[data-q="${i}"]`);
                    opts.forEach(o => {
                        const oi = parseInt(o.dataset.opt);
                        if (oi === q.a) o.classList.add('correct');
                        if (oi === answers[i] && oi !== q.a) o.classList.add('wrong');
                    });
                    if (answers[i] === q.a) score++;
                });

                const pct = Math.round((score / quizData.length) * 100);
                result.classList.remove('hidden');
                result.innerHTML = `
                    <div class="quiz-score ${pct >= 75 ? 'good' : pct >= 50 ? 'okay' : 'bad'}">${score}/${quizData.length}</div>
                    <div class="quiz-message">${pct >= 75 ? '🎉 চমৎকার! আপনি খুব ভালো করেছেন!' : pct >= 50 ? '👍 ভালো! আরেকটু অনুশীলন করুন।' : '📖 আবার পাঠটি পড়ুন এবং চেষ্টা করুন।'}</div>
                `;
                state.totalScore += score;
                saveState();
                updateDashboard();
            }
        });
    });
}

// ===== Complete Lesson =====
function completeCurrentLesson() {
    if (!state.completedDays.includes(state.currentDay)) {
        state.completedDays.push(state.currentDay);

        // Streak calculation
        const today = new Date().toDateString();
        if (state.lastDate) {
            const last = new Date(state.lastDate);
            const diff = Math.floor((new Date(today) - last) / 86400000);
            state.streak = diff <= 1 ? state.streak + 1 : 1;
        } else {
            state.streak = 1;
        }
        state.lastDate = today;

        saveState();
        updateProgress();
        updateDashboard();
        buildNav();

        showToast(`🎉 Day ${state.currentDay} সম্পন্ন! অভিনন্দন!`, 'success');

        if (state.currentDay < 20) {
            setTimeout(() => {
                state.currentDay++;
                saveState();
                showToast(`পরবর্তী: Day ${state.currentDay} 🚀`, 'info');
            }, 1500);
        } else {
            showToast('🏆 আপনি সম্পূর্ণ কোর্স শেষ করেছেন! অভিনন্দন!', 'success');
        }
    } else {
        showToast('এই পাঠ ইতিমধ্যে সম্পন্ন হয়েছে ✓', 'info');
    }
}

// ===== Text to Speech =====
function speakText(text) {
    if (!state.audioEnabled) return;
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.8;
        utterance.pitch = 1;
        window.speechSynthesis.speak(utterance);
    }
}

// ===== Toast =====
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
}

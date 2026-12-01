// State Management
const state = {
    participants: [],
    isRunning: false,
    isPaused: false,
    startTime: null,
    elapsedSeconds: 0,
    totalCost: 0,
    timerInterval: null
};

// Preset configurations
const presets = {
    'small-team': { count: 5, avgSalary: 80000, name: 'Small Team' },
    'engineering': { count: 8, avgSalary: 100000, name: 'Engineering Team' },
    'exec-meeting': { count: 6, avgSalary: 180000, name: 'Executive Meeting' },
    'all-hands-30': { count: 30, avgSalary: 85000, name: 'All-Hands 30' },
    'all-hands-50': { count: 50, avgSalary: 85000, name: 'All-Hands 50' },
    'all-hands-100': { count: 100, avgSalary: 85000, name: 'All-Hands 100' }
};

// DOM Elements
const setupScreen = document.getElementById('setup-screen');
const meetingScreen = document.getElementById('meeting-screen');
const summaryScreen = document.getElementById('summary-screen');

const participantNameInput = document.getElementById('participant-name');
const salaryTypeSelect = document.getElementById('salary-type');
const salaryAmountInput = document.getElementById('salary-amount');
const addParticipantBtn = document.getElementById('add-participant-btn');
const participantsList = document.getElementById('participants-list');
const participantsSummary = document.getElementById('participants-summary');
const participantCount = document.getElementById('participant-count');
const hourlyRateDisplay = document.getElementById('hourly-rate-display');
const startMeetingBtn = document.getElementById('start-meeting-btn');

const timerDisplay = document.getElementById('timer-display');
const costAmount = document.getElementById('cost-amount');
const costPerMinute = document.getElementById('cost-per-minute');
const meetingParticipantCount = document.getElementById('meeting-participant-count');
const meetingParticipantsList = document.getElementById('meeting-participants-list');
const pauseBtn = document.getElementById('pause-btn');
const endMeetingBtn = document.getElementById('end-meeting-btn');

const summaryTotalCost = document.getElementById('summary-total-cost');
const summaryDuration = document.getElementById('summary-duration');
const summaryParticipants = document.getElementById('summary-participants');
const summaryCostPerMinute = document.getElementById('summary-cost-per-minute');
const summaryMessage = document.getElementById('summary-message');
const copySummaryBtn = document.getElementById('copy-summary-btn');
const newMeetingBtn = document.getElementById('new-meeting-btn');

// Utility Functions
function calculateHourlyRate(salary, type) {
    if (type === 'hourly') {
        return parseFloat(salary);
    }
    // Assuming 2080 working hours per year (40 hours/week * 52 weeks)
    return parseFloat(salary) / 2080;
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

function formatTime(elapsedSeconds) {
    const seconds = Math.floor(elapsedSeconds);
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getTotalHourlyRate() {
    return state.participants.reduce((sum, p) => sum + p.hourlyRate, 0);
}

function getCostPerMinute() {
    return getTotalHourlyRate() / 60;
}

function getCostPerSecond() {
    return getTotalHourlyRate() / 3600;
}

// Participant Management
let nextParticipantId = 1;

function createParticipant(name, salary, type) {
    return {
        id: nextParticipantId++,
        name: name || `${type === 'hourly' ? 'Hourly' : 'Annual'} Employee`,
        salary: parseFloat(salary),
        type,
        hourlyRate: calculateHourlyRate(salary, type)
    };
}

function addParticipant(name, salary, type) {
    state.participants.push(createParticipant(name, salary, type));
    renderParticipants();
    updateSummary();
    clearInputs();
}

function removeParticipant(id) {
    state.participants = state.participants.filter(p => p.id !== id);
    renderParticipants();
    updateSummary();
}

function clearInputs() {
    participantNameInput.value = '';
    salaryAmountInput.value = '';
    participantNameInput.focus();
}

function renderParticipants() {
    if (state.participants.length === 0) {
        participantsList.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 20px;">No participants added yet</p>';
        startMeetingBtn.disabled = true;
        return;
    }

    const rows = document.createDocumentFragment();
    for (const participant of state.participants) {
        const row = document.createElement('div');
        row.className = 'participant-item';
        const info = document.createElement('div');
        info.className = 'participant-info';
        const name = document.createElement('div');
        name.className = 'participant-name';
        name.textContent = participant.name;
        const salary = document.createElement('div');
        salary.className = 'participant-salary';
        const unit = participant.type === 'hourly' ? '/hour' : '/year';
        salary.textContent = `${formatCurrency(participant.salary)} ${unit} (${formatCurrency(participant.hourlyRate)}/hr)`;
        info.append(name, salary);

        const remove = document.createElement('button');
        remove.className = 'remove-btn';
        remove.textContent = '×';
        remove.setAttribute('aria-label', `Remove ${participant.name}`);
        remove.addEventListener('click', () => removeParticipant(participant.id));
        row.append(info, remove);
        rows.append(row);
    }
    participantsList.replaceChildren(rows);

    startMeetingBtn.disabled = false;
}

function updateSummary() {
    if (state.participants.length === 0) {
        participantsSummary.style.display = 'none';
        return;
    }

    participantsSummary.style.display = 'flex';
    participantCount.textContent = state.participants.length;
    hourlyRateDisplay.textContent = formatCurrency(getTotalHourlyRate());
}

function applyPreset(presetKey) {
    const preset = presets[presetKey];
    state.participants = Array.from({ length: preset.count }, (_, i) =>
        createParticipant(`${preset.name} Member ${i + 1}`, preset.avgSalary, 'annual'));
    renderParticipants();
    updateSummary();
    clearInputs();
}

// Meeting Timer
function captureElapsedTime() {
    state.elapsedSeconds = (performance.now() - state.startTime) / 1000;
    state.totalCost = getCostPerSecond() * state.elapsedSeconds;
}

function startMeeting() {
    if (state.isRunning || state.participants.length === 0) return;
    state.isRunning = true;
    state.isPaused = false;
    state.startTime = performance.now();
    state.elapsedSeconds = 0;
    state.totalCost = 0;
    pauseBtn.textContent = 'Pause';

    showScreen('meeting');
    renderMeetingParticipants();
    updateMeetingDisplay();

    state.timerInterval = setInterval(() => {
        if (!state.isPaused) {
            captureElapsedTime();
            updateMeetingDisplay();
        }
    }, 100); // Update every 100ms for smooth animation
}

function pauseMeeting() {
    if (!state.isRunning) return;
    if (state.isPaused) {
        // Resume
        state.isPaused = false;
        state.startTime = performance.now() - state.elapsedSeconds * 1000;
        pauseBtn.textContent = 'Pause';
    } else {
        // Pause
        captureElapsedTime();
        state.isPaused = true;
        updateMeetingDisplay();
        pauseBtn.textContent = 'Resume';
    }
}

function endMeeting() {
    if (!state.isRunning) return;
    if (!state.isPaused) captureElapsedTime();
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    state.isRunning = false;
    showSummary();
}

function updateMeetingDisplay() {
    timerDisplay.textContent = formatTime(state.elapsedSeconds);
    costAmount.textContent = formatCurrency(state.totalCost);
    costPerMinute.textContent = formatCurrency(getCostPerMinute());
    meetingParticipantCount.textContent = state.participants.length;
}

function renderMeetingParticipants() {
    const rows = document.createDocumentFragment();
    for (const participant of state.participants) {
        const row = document.createElement('div');
        row.className = 'meeting-participant-item';
        const name = document.createElement('strong');
        name.textContent = participant.name;
        row.append(name, document.createElement('br'), `${formatCurrency(participant.hourlyRate)}/hr`);
        rows.append(row);
    }
    meetingParticipantsList.replaceChildren(rows);
}

// Summary Screen
function showSummary() {
    showScreen('summary');

    const costPerMin = getCostPerMinute();

    summaryTotalCost.textContent = formatCurrency(state.totalCost);
    summaryDuration.textContent = formatTime(state.elapsedSeconds);
    summaryParticipants.textContent = state.participants.length;
    summaryCostPerMinute.textContent = formatCurrency(costPerMin);

    // Generate contextual message
    let message = '';
    if (state.totalCost < 50) {
        message = '💡 A quick sync - efficient use of time!';
    } else if (state.totalCost < 200) {
        message = '📊 Standard meeting cost - consider if all attendees were necessary.';
    } else if (state.totalCost < 500) {
        message = '⚠️ Significant investment - hope it was productive!';
    } else if (state.totalCost < 1000) {
        message = '🚨 High-cost meeting - ensure clear action items and ROI.';
    } else {
        message = '🔥 Very expensive meeting - this better have been strategic!';
    }

    summaryMessage.innerHTML = `
        <strong>This ${formatTime(state.elapsedSeconds)} meeting cost ${formatCurrency(state.totalCost)}</strong><br>
        ${message}
    `;
}

function copySummary() {
    const summaryText = `
Meeting Cost Summary
━━━━━━━━━━━━━━━━━━━━
💰 Total Cost: ${formatCurrency(state.totalCost)}
⏱️  Duration: ${formatTime(state.elapsedSeconds)}
👥 Participants: ${state.participants.length}
📊 Cost per Minute: ${formatCurrency(getCostPerMinute())}

Generated with Meeting Cost Calculator
    `.trim();

    navigator.clipboard.writeText(summaryText).then(() => {
        copySummaryBtn.textContent = '✓ Copied!';
        setTimeout(() => {
            copySummaryBtn.textContent = 'Copy Summary';
        }, 2000);
    });
}

function resetApp() {
    state.participants = [];
    state.isRunning = false;
    state.isPaused = false;
    state.startTime = null;
    state.elapsedSeconds = 0;
    state.totalCost = 0;

    clearInterval(state.timerInterval);
    state.timerInterval = null;
    pauseBtn.textContent = 'Pause';
    copySummaryBtn.textContent = 'Copy Summary';
    showScreen('setup');
    renderParticipants();
    updateSummary();
}

// Screen Management
function showScreen(screenName) {
    setupScreen.classList.remove('active');
    meetingScreen.classList.remove('active');
    summaryScreen.classList.remove('active');

    if (screenName === 'setup') {
        setupScreen.classList.add('active');
    } else if (screenName === 'meeting') {
        meetingScreen.classList.add('active');
    } else if (screenName === 'summary') {
        summaryScreen.classList.add('active');
    }
}

// Event Listeners
addParticipantBtn.addEventListener('click', () => {
    const name = participantNameInput.value.trim();
    const salary = salaryAmountInput.value;
    const type = salaryTypeSelect.value;

    if (!salary || salary <= 0) {
        salaryAmountInput.focus();
        return;
    }

    addParticipant(name, salary, type);
});

// Allow Enter key to add participant
salaryAmountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addParticipantBtn.click();
    }
});

participantNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        salaryAmountInput.focus();
    }
});

// Preset buttons
document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const preset = btn.dataset.preset;
        applyPreset(preset);
    });
});

startMeetingBtn.addEventListener('click', startMeeting);
pauseBtn.addEventListener('click', pauseMeeting);
endMeetingBtn.addEventListener('click', endMeeting);
copySummaryBtn.addEventListener('click', copySummary);
newMeetingBtn.addEventListener('click', resetApp);

// Initialize
renderParticipants();
updateSummary();

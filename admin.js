const loginPanel = document.querySelector('#login-panel');
const dashboard = document.querySelector('#dashboard');
const loginButton = document.querySelector('#login-btn');
const logoutButton = document.querySelector('#logout-btn');
const loginStatus = document.querySelector('#login-status');

const daysFilter = document.querySelector('#days-filter');
const stateFilter = document.querySelector('#state-filter');
const districtFilter = document.querySelector('#district-filter');
const applyFiltersButton = document.querySelector('#apply-filters');
const refreshMetricsButton = document.querySelector('#refresh-metrics');
const retrainModelButton = document.querySelector('#retrain-model');
const uploadTrainingButton = document.querySelector('#upload-training');
const refreshAuditButton = document.querySelector('#refresh-audit');

const metricsOutput = document.querySelector('#metrics-output');
const trainingJson = document.querySelector('#training-json');
const trainingStatus = document.querySelector('#training-status');
const auditBody = document.querySelector('#audit-body');

const totalEventsEl = document.querySelector('#total-events');
const highRiskEl = document.querySelector('#high-risk');
const mediumRiskEl = document.querySelector('#medium-risk');
const lowRiskEl = document.querySelector('#low-risk');

let riskChart;
let districtChart;
let trendChart;

function getToken() {
  return localStorage.getItem('adminToken') || '';
}

function setToken(token) {
  localStorage.setItem('adminToken', token);
}

function clearToken() {
  localStorage.removeItem('adminToken');
}

async function authFetch(url, options = {}) {
  const token = getToken();
  const headers = {
    ...(options.headers || {}),
    Authorization: `Bearer ${token}`,
  };

  const response = await fetch(url, { ...options, headers });
  if (response.status === 401) {
    clearToken();
    showLogin();
    throw new Error('Unauthorized');
  }
  return response;
}

function showLogin() {
  loginPanel.classList.remove('hidden');
  dashboard.classList.add('hidden');
}

function showDashboard() {
  loginPanel.classList.add('hidden');
  dashboard.classList.remove('hidden');
}

function fillSelect(selectEl, values, allLabel) {
  const current = selectEl.value;
  selectEl.innerHTML = `<option value="">${allLabel}</option>`;

  values.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    selectEl.appendChild(option);
  });

  if (values.includes(current)) {
    selectEl.value = current;
  }
}

async function loadFilters() {
  const stateQuery = stateFilter.value ? `?state=${encodeURIComponent(stateFilter.value)}` : '';
  const response = await authFetch(`/api/admin/filters${stateQuery}`);
  const data = await response.json();

  fillSelect(stateFilter, data.states || [], 'All States');
  fillSelect(districtFilter, data.districts || [], 'All Districts');
}

function destroyCharts() {
  [riskChart, districtChart, trendChart].forEach((chart) => {
    if (chart) {
      chart.destroy();
    }
  });
}

function renderCharts(data) {
  destroyCharts();

  riskChart = new Chart(document.querySelector('#risk-chart'), {
    type: 'doughnut',
    data: {
      labels: ['High', 'Medium', 'Low'],
      datasets: [{
        data: [data.byRisk.high, data.byRisk.medium, data.byRisk.low],
        backgroundColor: ['#b02d26', '#c26d1d', '#1c7a59'],
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  });

  riskChart.canvas.parentNode.style.height = '260px';

  districtChart = new Chart(document.querySelector('#district-chart'), {
    type: 'bar',
    data: {
      labels: (data.topDistricts || []).map((row) => row[0]),
      datasets: [{
        label: 'Events',
        data: (data.topDistricts || []).map((row) => row[1]),
        backgroundColor: '#b9441d',
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
    },
  });

  districtChart.canvas.parentNode.style.height = '260px';

  trendChart = new Chart(document.querySelector('#trend-chart'), {
    type: 'line',
    data: {
      labels: (data.dailySeries || []).map((row) => row[0]),
      datasets: [{
        label: 'Daily Events',
        data: (data.dailySeries || []).map((row) => row[1]),
        borderColor: '#1f2a36',
        backgroundColor: '#1f2a3633',
        fill: true,
        tension: 0.28,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  });

  trendChart.canvas.parentNode.style.height = '280px';
}

async function loadAnalytics() {
  const query = new URLSearchParams({
    days: daysFilter.value,
  });

  if (stateFilter.value) {
    query.set('state', stateFilter.value);
  }

  if (districtFilter.value) {
    query.set('district', districtFilter.value);
  }

  const response = await authFetch(`/api/admin/analytics?${query.toString()}`);
  const data = await response.json();

  totalEventsEl.textContent = String(data.total || 0);
  highRiskEl.textContent = String(data.byRisk?.high || 0);
  mediumRiskEl.textContent = String(data.byRisk?.medium || 0);
  lowRiskEl.textContent = String(data.byRisk?.low || 0);

  renderCharts(data);
}

async function loadModelMetrics() {
  metricsOutput.textContent = 'Loading metrics...';
  const response = await authFetch('/api/admin/model/metrics');
  const data = await response.json();

  metricsOutput.textContent = [
    `Model: ${data.model}`,
    `Training rows: ${data.trainedRows} (custom: ${data.customRows})`,
    `Accuracy: ${data.metrics.accuracy}`,
    `Precision: ${data.metrics.precision}`,
    `Recall: ${data.metrics.recall}`,
    `F1: ${data.metrics.f1}`,
    'Confusion Matrix:',
    `TP: ${data.metrics.confusionMatrix.truePositive}`,
    `FP: ${data.metrics.confusionMatrix.falsePositive}`,
    `TN: ${data.metrics.confusionMatrix.trueNegative}`,
    `FN: ${data.metrics.confusionMatrix.falseNegative}`,
  ].join('\n');
}

async function retrainModel() {
  const response = await authFetch('/api/admin/model/retrain', {
    method: 'POST',
  });
  if (!response.ok) {
    throw new Error('Retrain failed');
  }

  await loadModelMetrics();
}

async function uploadTrainingRows() {
  trainingStatus.textContent = '';
  let rows;
  try {
    rows = JSON.parse(trainingJson.value || '[]');
  } catch {
    trainingStatus.textContent = 'Invalid JSON format.';
    return;
  }

  if (!Array.isArray(rows) || rows.length === 0) {
    trainingStatus.textContent = 'Provide a non-empty JSON array.';
    return;
  }

  const response = await authFetch('/api/admin/model/training-data', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ rows }),
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({ error: 'Upload failed' }));
    throw new Error(payload.error || 'Upload failed');
  }

  const data = await response.json();
  trainingStatus.textContent = `Accepted ${data.accepted} rows. Total custom rows: ${data.totalCustomRows}.`;
}

async function loadAuthAudit() {
  const response = await authFetch('/api/admin/auth/audit?limit=60');
  const data = await response.json();
  auditBody.innerHTML = '';

  (data.items || []).forEach((item) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.timestamp || '-'}</td>
      <td>${item.ip || '-'}</td>
      <td>${item.username || '-'}</td>
      <td>${item.status || '-'}</td>
      <td>${item.lockUntil ? new Date(item.lockUntil).toISOString() : '-'}</td>
    `;
    auditBody.appendChild(row);
  });
}

async function bootstrapDashboard() {
  try {
    await loadFilters();
    await loadAnalytics();
    await loadModelMetrics();
    await loadAuthAudit();
    showDashboard();
  } catch {
    showLogin();
  }
}

loginButton.addEventListener('click', async () => {
  const username = document.querySelector('#username').value.trim();
  const password = document.querySelector('#password').value;
  loginStatus.textContent = '';

  if (!username || !password) {
    loginStatus.textContent = 'Enter username and password.';
    return;
  }

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    const data = await response.json();
    setToken(data.token);
    await bootstrapDashboard();
  } catch {
    loginStatus.textContent = 'Invalid credentials or too many attempts. Please retry.';
  }
});

logoutButton.addEventListener('click', () => {
  clearToken();
  showLogin();
});

stateFilter.addEventListener('change', async () => {
  try {
    await loadFilters();
  } catch {
    // Ignore and keep existing UI state.
  }
});

applyFiltersButton.addEventListener('click', async () => {
  try {
    await loadAnalytics();
  } catch {
    loginStatus.textContent = 'Session expired. Login again.';
    showLogin();
  }
});

refreshMetricsButton.addEventListener('click', async () => {
  try {
    await loadModelMetrics();
  } catch {
    trainingStatus.textContent = 'Could not refresh metrics.';
  }
});

retrainModelButton.addEventListener('click', async () => {
  try {
    trainingStatus.textContent = 'Retraining model...';
    await retrainModel();
    trainingStatus.textContent = 'Model retrained successfully.';
  } catch {
    trainingStatus.textContent = 'Model retraining failed.';
  }
});

uploadTrainingButton.addEventListener('click', async () => {
  try {
    await uploadTrainingRows();
  } catch (error) {
    trainingStatus.textContent = error.message;
  }
});

refreshAuditButton.addEventListener('click', async () => {
  try {
    await loadAuthAudit();
  } catch {
    trainingStatus.textContent = 'Could not load audit logs.';
  }
});

if (getToken()) {
  bootstrapDashboard();
} else {
  showLogin();
}

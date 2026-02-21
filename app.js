const ACCOUNTS_KEY = 'tinyPaidAccounts_v1'
const SESSION_KEY = 'tinyPaidSession_v1'
const PLAN_MODE_KEY = 'tinyPaidPlanMode_v1'
const MASTER_TEST_USER = 'monkeybutt'

let accounts = {}
let activeUser = null

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="app-shell">
    <section id="authSection" class="card auth-card">
      <h1>Tiny Paid App Starter</h1>
      <p class="muted">Practice auth + Free/Pro gating before your bigger launch.</p>
      <div id="authError" class="error" hidden></div>
      <div class="auth-grid">
        <form id="loginForm" class="stack">
          <h2>Sign In</h2>
          <label>Username<input name="username" minlength="3" required /></label>
          <label>Password<input name="password" minlength="6" type="password" required /></label>
          <button type="submit">Sign In</button>
        </form>
        <form id="registerForm" class="stack">
          <h2>Create Account</h2>
          <label>Username<input name="username" minlength="3" required /></label>
          <label>Password<input name="password" minlength="6" type="password" required /></label>
          <button type="submit">Create</button>
        </form>
      </div>
    </section>

    <section id="dashboardSection" class="card" hidden>
      <div class="row">
        <div>
          <h2>Welcome, <span id="currentUser"></span></h2>
          <p class="muted">Use this project as your monetization training sandbox.</p>
        </div>
        <button id="logoutBtn" class="ghost" type="button">Logout</button>
      </div>

      <div class="row plan-row">
        <span id="planBadge" class="plan-badge">Plan: Free</span>
        <label class="plan-toggle" for="planToggle">
          <input id="planToggle" type="checkbox" />
          <span>Pro Mode (local testing)</span>
        </label>
      </div>

      <div class="features-grid">
        <article class="feature">
          <h3>Free Feature</h3>
          <p>Track unlimited test notes below.</p>
          <form id="noteForm" class="row gap-sm">
            <input id="noteInput" maxlength="120" placeholder="Add a quick note" required />
            <button type="submit">Add</button>
          </form>
          <ul id="noteList" class="list"></ul>
        </article>

        <article id="proFeature" class="feature">
          <h3>Pro Feature (Locked on Free)</h3>
          <p id="proMessage">Unlock monthly export simulation and premium analytics.</p>
          <button id="exportBtn" type="button">Run Pro Export Simulation</button>
          <pre id="exportOutput" class="output" hidden></pre>
        </article>
      </div>
    </section>
  </main>
`

function normalizeUsername(raw) {
  return String(raw || '').trim().toLowerCase()
}

function loadAccounts() {
  try {
    const parsed = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}')
    accounts = parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    accounts = {}
  }
}

function saveAccounts() {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
}

function setSession(username) {
  activeUser = username
  if (username) {
    localStorage.setItem(SESSION_KEY, username)
  } else {
    localStorage.removeItem(SESSION_KEY)
  }
}

function loadSession() {
  const username = normalizeUsername(localStorage.getItem(SESSION_KEY))
  if (!username || !accounts[username]) {
    setSession(null)
    return
  }
  setSession(username)
}

function getPlanMode() {
  const mode = localStorage.getItem(PLAN_MODE_KEY)
  return mode === 'pro' ? 'pro' : 'free'
}

function setPlanMode(mode) {
  localStorage.setItem(PLAN_MODE_KEY, mode === 'pro' ? 'pro' : 'free')
}

function isMasterUser(username = activeUser) {
  return normalizeUsername(username) === MASTER_TEST_USER
}

function hasProAccess() {
  if (!activeUser) return false
  return isMasterUser() || getPlanMode() === 'pro'
}

function getUserNotes() {
  if (!activeUser || !accounts[activeUser]) return []
  if (!Array.isArray(accounts[activeUser].notes)) accounts[activeUser].notes = []
  return accounts[activeUser].notes
}

function showAuthError(message) {
  const authError = document.getElementById('authError')
  authError.textContent = message || ''
  authError.hidden = !message
}

function renderNotes() {
  const noteList = document.getElementById('noteList')
  const notes = getUserNotes()
  noteList.innerHTML = ''

  if (!notes.length) {
    noteList.innerHTML = '<li class="muted">No notes yet.</li>'
    return
  }

  notes.forEach((note, index) => {
    const item = document.createElement('li')
    item.className = 'row note-item'
    item.innerHTML = `<span>${note}</span>`
    const remove = document.createElement('button')
    remove.type = 'button'
    remove.className = 'ghost small'
    remove.textContent = 'Delete'
    remove.onclick = () => {
      notes.splice(index, 1)
      saveAccounts()
      renderNotes()
    }
    item.appendChild(remove)
    noteList.appendChild(item)
  })
}

function renderPlanAndGate() {
  const isPro = hasProAccess()
  const badge = document.getElementById('planBadge')
  const toggle = document.getElementById('planToggle')
  const proFeature = document.getElementById('proFeature')
  const proMessage = document.getElementById('proMessage')
  const exportBtn = document.getElementById('exportBtn')
  const exportOutput = document.getElementById('exportOutput')

  badge.textContent = `Plan: ${isPro ? 'Pro' : 'Free'}`
  badge.classList.toggle('pro', isPro)

  toggle.checked = isPro
  toggle.disabled = isMasterUser()

  exportBtn.disabled = !isPro
  proFeature.classList.toggle('locked', !isPro)
  proMessage.textContent = isPro
    ? 'Pro unlocked. Run export simulation to test premium behavior.'
    : 'This is locked in Free mode. Use Pro toggle or sign in as monkeybutt.'

  if (!isPro) {
    exportOutput.hidden = true
    exportOutput.textContent = ''
  }
}

function renderApp() {
  const authSection = document.getElementById('authSection')
  const dashboardSection = document.getElementById('dashboardSection')

  if (!activeUser) {
    authSection.hidden = false
    dashboardSection.hidden = true
    showAuthError('')
    return
  }

  authSection.hidden = true
  dashboardSection.hidden = false
  document.getElementById('currentUser').textContent = activeUser

  renderNotes()
  renderPlanAndGate()
}

function register(usernameRaw, passwordRaw) {
  const username = normalizeUsername(usernameRaw)
  const password = String(passwordRaw || '')

  if (username.length < 3) return 'Username must be at least 3 characters.'
  if (password.length < 6) return 'Password must be at least 6 characters.'
  if (accounts[username]) return 'Account already exists.'

  accounts[username] = { password, notes: [] }
  saveAccounts()
  setSession(username)
  return ''
}

function login(usernameRaw, passwordRaw) {
  const username = normalizeUsername(usernameRaw)
  const password = String(passwordRaw || '')
  const account = accounts[username]

  if (!account) return 'Account not found.'
  if (account.password !== password) return 'Incorrect password.'

  setSession(username)
  return ''
}

function bindEvents() {
  const loginForm = document.getElementById('loginForm')
  const registerForm = document.getElementById('registerForm')
  const logoutBtn = document.getElementById('logoutBtn')
  const planToggle = document.getElementById('planToggle')
  const noteForm = document.getElementById('noteForm')
  const noteInput = document.getElementById('noteInput')
  const exportBtn = document.getElementById('exportBtn')
  const exportOutput = document.getElementById('exportOutput')

  loginForm.addEventListener('submit', event => {
    event.preventDefault()
    const formData = new FormData(loginForm)
    const error = login(formData.get('username'), formData.get('password'))
    if (error) return showAuthError(error)
    loginForm.reset()
    renderApp()
  })

  registerForm.addEventListener('submit', event => {
    event.preventDefault()
    const formData = new FormData(registerForm)
    const error = register(formData.get('username'), formData.get('password'))
    if (error) return showAuthError(error)
    registerForm.reset()
    renderApp()
  })

  logoutBtn.addEventListener('click', () => {
    setSession(null)
    renderApp()
  })

  planToggle.addEventListener('change', event => {
    if (!activeUser || isMasterUser()) {
      event.target.checked = true
      return
    }
    setPlanMode(event.target.checked ? 'pro' : 'free')
    renderPlanAndGate()
  })

  noteForm.addEventListener('submit', event => {
    event.preventDefault()
    if (!activeUser) return
    const value = String(noteInput.value || '').trim()
    if (!value) return
    getUserNotes().push(value)
    saveAccounts()
    noteForm.reset()
    renderNotes()
  })

  exportBtn.addEventListener('click', () => {
    if (!hasProAccess()) return
    const lines = [
      'Pro Export Simulation',
      `User: ${activeUser}`,
      `Plan: ${hasProAccess() ? 'Pro' : 'Free'}`,
      `Note count: ${getUserNotes().length}`,
      `Timestamp: ${new Date().toISOString()}`
    ]
    exportOutput.textContent = lines.join('\n')
    exportOutput.hidden = false
  })
}

function init() {
  loadAccounts()
  loadSession()
  bindEvents()
  renderApp()
}

init()

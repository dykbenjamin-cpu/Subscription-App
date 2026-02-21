(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const o of t)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function r(t){const o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(t){if(t.ep)return;t.ep=!0;const o=r(t);fetch(t.href,o)}})();const P="tinyPaidAccounts_v1",f="tinyPaidSession_v1",B="tinyPaidPlanMode_v1",x="monkeybutt";let i={},a=null;const F=document.querySelector("#app");F.innerHTML=`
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
`;function g(e){return String(e||"").trim().toLowerCase()}function L(){try{const e=JSON.parse(localStorage.getItem(P)||"{}");i=e&&typeof e=="object"?e:{}}catch{i={}}}function E(){localStorage.setItem(P,JSON.stringify(i))}function m(e){a=e,e?localStorage.setItem(f,e):localStorage.removeItem(f)}function A(){const e=g(localStorage.getItem(f));if(!e||!i[e]){m(null);return}m(e)}function O(){return localStorage.getItem(B)==="pro"?"pro":"free"}function T(e){localStorage.setItem(B,e==="pro"?"pro":"free")}function S(e=a){return g(e)===x}function h(){return a?S()||O()==="pro":!1}function y(){return!a||!i[a]?[]:(Array.isArray(i[a].notes)||(i[a].notes=[]),i[a].notes)}function b(e){const n=document.getElementById("authError");n.textContent=e||"",n.hidden=!e}function I(){const e=document.getElementById("noteList"),n=y();if(e.innerHTML="",!n.length){e.innerHTML='<li class="muted">No notes yet.</li>';return}n.forEach((r,s)=>{const t=document.createElement("li");t.className="row note-item",t.innerHTML=`<span>${r}</span>`;const o=document.createElement("button");o.type="button",o.className="ghost small",o.textContent="Delete",o.onclick=()=>{n.splice(s,1),E(),I()},t.appendChild(o),e.appendChild(t)})}function w(){const e=h(),n=document.getElementById("planBadge"),r=document.getElementById("planToggle"),s=document.getElementById("proFeature"),t=document.getElementById("proMessage"),o=document.getElementById("exportBtn"),l=document.getElementById("exportOutput");n.textContent=`Plan: ${e?"Pro":"Free"}`,n.classList.toggle("pro",e),r.checked=e,r.disabled=S(),o.disabled=!e,s.classList.toggle("locked",!e),t.textContent=e?"Pro unlocked. Run export simulation to test premium behavior.":"This is locked in Free mode. Use Pro toggle or sign in as monkeybutt.",e||(l.hidden=!0,l.textContent="")}function p(){const e=document.getElementById("authSection"),n=document.getElementById("dashboardSection");if(!a){e.hidden=!1,n.hidden=!0,b("");return}e.hidden=!0,n.hidden=!1,document.getElementById("currentUser").textContent=a,I(),w()}function M(e,n){const r=g(e),s=String(n||"");return r.length<3?"Username must be at least 3 characters.":s.length<6?"Password must be at least 6 characters.":i[r]?"Account already exists.":(i[r]={password:s,notes:[]},E(),m(r),"")}function U(e,n){const r=g(e),s=String(n||""),t=i[r];return t?t.password!==s?"Incorrect password.":(m(r),""):"Account not found."}function C(){const e=document.getElementById("loginForm"),n=document.getElementById("registerForm"),r=document.getElementById("logoutBtn"),s=document.getElementById("planToggle"),t=document.getElementById("noteForm"),o=document.getElementById("noteInput"),l=document.getElementById("exportBtn"),v=document.getElementById("exportOutput");e.addEventListener("submit",c=>{c.preventDefault();const u=new FormData(e),d=U(u.get("username"),u.get("password"));if(d)return b(d);e.reset(),p()}),n.addEventListener("submit",c=>{c.preventDefault();const u=new FormData(n),d=M(u.get("username"),u.get("password"));if(d)return b(d);n.reset(),p()}),r.addEventListener("click",()=>{m(null),p()}),s.addEventListener("change",c=>{if(!a||S()){c.target.checked=!0;return}T(c.target.checked?"pro":"free"),w()}),t.addEventListener("submit",c=>{if(c.preventDefault(),!a)return;const u=String(o.value||"").trim();u&&(y().push(u),E(),t.reset(),I())}),l.addEventListener("click",()=>{if(!h())return;const c=["Pro Export Simulation",`User: ${a}`,`Plan: ${h()?"Pro":"Free"}`,`Note count: ${y().length}`,`Timestamp: ${new Date().toISOString()}`];v.textContent=c.join(`
`),v.hidden=!1})}function N(){L(),A(),C(),p()}N();

/* ══════════════════════════════════════════════
   AUTH MODULE
   Login, logout, forgot password, session mgmt
   
   Depends on: data.js (USERS)
   ══════════════════════════════════════════════ */

let currentUser = null;

const $ = id => document.getElementById(id);

/**
 * Initialize login screen and event listeners
 */
function initLogin() {
  // Check for existing session
  const saved = sessionStorage.getItem('htq_user');
  if (saved && USERS[saved]) {
    doLogin(saved);
    return;
  }

  // Login button
  $('loginBtn').onclick = () => {
    const u = $('loginUser').value.trim().toLowerCase();
    const p = $('loginPass').value;
    if (USERS[u] && USERS[u].pass === p) {
      doLogin(u);
    } else {
      $('loginErr').style.display = 'block';
    }
  };

  // Enter key handlers
  $('loginPass').onkeydown = e => {
    if (e.key === 'Enter') $('loginBtn').click();
  };
  $('loginUser').onkeydown = e => {
    if (e.key === 'Enter') $('loginPass').focus();
  };

  // Forgot password — open modal
  $('forgotLink').onclick = () => {
    $('forgotModal').classList.add('active');
    $('forgotUser').value = '';
    $('forgotErr').style.display = 'none';
    $('forgotOk').style.display = 'none';
    $('forgotSend').textContent = 'Send Reset Email';
  };

  // Forgot password — cancel
  $('forgotCancel').onclick = () => {
    $('forgotModal').classList.remove('active');
  };

  // Forgot password — send
  $('forgotSend').onclick = () => {
    const u = $('forgotUser').value.trim().toLowerCase();
    if (!USERS[u]) {
      $('forgotErr').style.display = 'block';
      $('forgotOk').style.display = 'none';
      return;
    }
    $('forgotErr').style.display = 'none';
    const masked = USERS[u].email.replace(/(.{2}).+(@.+)/, '$1****$2');
    $('forgotOk').textContent = 'Reset sent to ' + masked;
    $('forgotOk').style.display = 'block';
    $('forgotSend').textContent = 'Sent!';
    setTimeout(() => $('forgotModal').classList.remove('active'), 2500);
  };

  // Close modal on backdrop click
  $('forgotModal').onclick = e => {
    if (e.target === $('forgotModal')) {
      $('forgotModal').classList.remove('active');
    }
  };
}

/**
 * Process login — show app, init queue
 */
function doLogin(username) {
  currentUser = username;
  sessionStorage.setItem('htq_user', username);
  $('loginScreen').style.display = 'none';
  $('appScreen').style.display = 'block';
  $('navUser').textContent = USERS[username].name;
  initQueue();
}

/**
 * Logout handler
 */
$('logoutBtn').onclick = () => {
  sessionStorage.removeItem('htq_user');
  currentUser = null;
  $('appScreen').style.display = 'none';
  $('loginScreen').style.display = 'flex';
  $('loginUser').value = '';
  $('loginPass').value = '';
  $('loginErr').style.display = 'none';
};

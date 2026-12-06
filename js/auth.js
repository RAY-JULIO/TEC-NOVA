const USERS_KEY = "tecnova-users";
const SESSION_KEY = "tecnova-session";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

async function hashPassword(password) {
  if (window.isSecureContext && window.crypto && crypto.subtle) {
    const bytes = new TextEncoder().encode(password);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }
  let hash = 5381;
  for (let i = 0; i < password.length; i++) {
    hash = ((hash << 5) + hash + password.charCodeAt(i)) | 0;
  }
  return `djb2-${hash}`;
}

function getCurrentUser() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY));
    if (!session) return null;
    if (session.guest) return { name: "Invitado", email: "", guest: true };
    return getUsers().find((user) => user.email === session.email) || null;
  } catch {
    return null;
  }
}

function setCurrentUser(user) {
  if (user) {
    const session = user.guest
      ? { guest: true, name: user.name }
      : { email: user.email, name: user.name };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
  updateAuthLinks();
}

function updateAuthLinks() {
  const user = getCurrentUser();
  document.querySelectorAll(".js-auth-link").forEach((link) => {
    link.textContent = user ? `👤 ${user.name.split(" ")[0]}` : "Iniciar sesión";
  });
}

function showError(element, message) {
  element.textContent = message;
  element.hidden = false;
}

const loginForm = document.getElementById("login-form");

if (loginForm) {
  const registerForm = document.getElementById("register-form");
  const formsSection = document.getElementById("auth-forms");
  const loggedSection = document.getElementById("auth-logged");
  const greeting = document.getElementById("auth-greeting");
  const emailLabel = document.getElementById("auth-email");
  const logoutButton = document.getElementById("logout-button");
  const guestButton = document.getElementById("guest-button");
  const tabLogin = document.getElementById("tab-login");
  const tabRegister = document.getElementById("tab-register");
  const loginError = document.getElementById("login-error");
  const registerError = document.getElementById("register-error");

  function showForms(tab) {
    loggedSection.hidden = true;
    formsSection.hidden = false;
    const isLogin = tab === "login";
    loginForm.hidden = !isLogin;
    registerForm.hidden = isLogin;
    tabLogin.classList.toggle("auth-tabs__tab--active", isLogin);
    tabRegister.classList.toggle("auth-tabs__tab--active", !isLogin);
  }

  function showLogged(user) {
    formsSection.hidden = true;
    loggedSection.hidden = false;
    emailLabel.hidden = Boolean(user.guest);
    greeting.textContent = user.guest
      ? "👋 Hola, Invitado"
      : `👋 Hola, ${user.name.split(" ")[0]}`;
    emailLabel.textContent = user.email;
  }

  tabLogin.addEventListener("click", () => showForms("login"));
  tabRegister.addEventListener("click", () => showForms("register"));

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    loginError.hidden = true;

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const user = getUsers().find((account) => account.email === email);

    if (!user || user.passwordHash !== (await hashPassword(password))) {
      showError(loginError, "Correo o contraseña incorrectos.");
      return;
    }

    setCurrentUser(user);
    showLogged(user);
  });

  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    registerError.hidden = true;

    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim().toLowerCase();
    const password = document.getElementById("register-password").value;
    const confirm = document.getElementById("register-confirm").value;
    const users = getUsers();

    if (users.some((account) => account.email === email)) {
      showError(registerError, "Ya existe una cuenta con ese correo.");
      return;
    }

    if (password !== confirm) {
      showError(registerError, "Las contraseñas no coinciden.");
      return;
    }

    const user = {
      name,
      email,
      passwordHash: await hashPassword(password),
      createdAt: new Date().toISOString(),
    };

    users.push(user);
    saveUsers(users);
    setCurrentUser(user);
    showLogged(user);
  });

  logoutButton.addEventListener("click", () => {
    setCurrentUser(null);
    showForms("login");
  });

  guestButton.addEventListener("click", () => {
    setCurrentUser({ guest: true, name: "Invitado" });
    showLogged(getCurrentUser());
  });

  const year = document.getElementById("year");
  year.textContent = new Date().getFullYear();

  const user = getCurrentUser();
  if (user) {
    showLogged(user);
  } else {
    showForms("login");
  }
}

updateAuthLinks();

// ======== Personaliza el menú según sesión ========
function personalizarMenu() {
  const user = JSON.parse(localStorage.getItem('usuario'));
  const acciones = document.querySelector('.user-actions');
  if (!acciones) return;
  acciones.innerHTML = ''; // Limpia la zona de acciones

  if (user) {
    // ---- Si hay sesión, muestra perfil y logout ----
    const btnPerfil = document.createElement('button');
    btnPerfil.innerHTML = `<span style="font-size:1.3em;vertical-align:middle;">👤</span> ${user.nombre}`;
    btnPerfil.onclick = () => window.location.href = 'perfil.html';
    btnPerfil.className = 'btn-perfil';

    const btnLogout = document.createElement('button');
    btnLogout.textContent = 'Cerrar sesión';
    btnLogout.onclick = function() {
      localStorage.removeItem('usuario');
      window.location.href = 'login.html';
    };
    btnLogout.className = 'btn-logout';

    acciones.appendChild(btnPerfil);
    acciones.appendChild(btnLogout);
  } else {
    // ---- Si NO sesión, muestra login y register ----
    acciones.innerHTML = `
      <a href="login.html" class="btn-login">Iniciar sesión</a>
      <a href="register.html" class="btn-register">Registrarse</a>
    `;
  }
}
document.addEventListener('DOMContentLoaded', personalizarMenu);

// ======== Protección de página privada ========
function verificarSesion() {
  const user = JSON.parse(localStorage.getItem('usuario'));
  if (!user) window.location.href = "login.html";
}

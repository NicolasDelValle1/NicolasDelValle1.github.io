function showForm(formId, event) {
  event.preventDefault();
  document.querySelectorAll("form").forEach(f => f.classList.remove("active"));
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));

  document.getElementById(formId).classList.add("active");
  event.target.classList.add("active");
}

// Registro
document.getElementById('register').addEventListener('submit', function(event) {
  event.preventDefault();

  const form = event.target;
  const name = form.querySelector('input[placeholder="Nombre completo"]').value;
  const email = form.querySelector('input[type="email"]').value;
  const password = form.querySelector('input[type="password"]').value;
  const medical = form.querySelector('select:nth-of-type(1)').value;
  const goal = form.querySelector('select:nth-of-type(2)').value;

  if (!name || !email || !password || !medical || !goal) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  const user = { name, email, password, medical, goal };
  localStorage.setItem('currentUser', JSON.stringify(user));

  alert("¡Registro exitoso! Ahora inicia sesión.");

  // Cambiar a pestaña login
  document.getElementById('login').classList.add('active');
  document.getElementById('register').classList.remove("active");
  document.querySelector('.tab[onclick*="login"]').classList.add('active');
  document.querySelector('.tab[onclick*="register"]').classList.remove('active');
});

// Login
document.getElementById('login').addEventListener('submit', function(event) {
  event.preventDefault();

  const form = event.target;
  const emailInput = form.querySelector('input[type="email"]').value;
  const passwordInput = form.querySelector('input[type="password"]').value;

  const storedUser = JSON.parse(localStorage.getItem('currentUser'));

  if (storedUser && storedUser.email === emailInput && storedUser.password === passwordInput) {
    window.location.href = '../nutrition/nutrition.html';
  } else {
    alert("Credenciales incorrectas. Inténtalo de nuevo.");
  }
});

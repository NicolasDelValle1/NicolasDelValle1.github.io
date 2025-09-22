const playlists = {
  bajar_peso: {
    url: "https://open.spotify.com/embed/playlist/37i9dQZF1DXdxcBWuJkbcy",
    mensaje: "🔥 Tu playlist de Cardio para bajar de peso está lista 💓",
    clase: "weightloss"
  },
  aumentar_masa: {
    url: "https://open.spotify.com/embed/playlist/37i9dQZF1DX76Wlfdnj7AP",
    mensaje: "💪 Tu playlist de Fuerza para ganar masa muscular está lista 🏋️",
    clase: "strength"
  },
  resistencia: {
    url: "https://open.spotify.com/embed/playlist/37i9dQZF1DX70RN3TfWWJh",
    mensaje: "🏃 Tu playlist para mejorar resistencia está lista ⚡",
    clase: "resistance"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const welcomeUser = document.getElementById("welcomeUser");
  const container = document.getElementById("playlistContainer");
  const playlistCard = document.getElementById("playlist-card");
  const motivationalText = document.getElementById("motivational-text");

  if (!currentUser) {
    alert("⚠️ Debes iniciar sesión primero.");
    window.location.href = "../index/index.html";
    return;
  }

  // Mensaje de bienvenida
  welcomeUser.textContent = `🎶 Hola ${currentUser.name}, aquí está tu música personalizada`;

  // Mensaje motivacional según la hora
  const hour = new Date().getHours();
  if (hour < 12) {
    motivationalText.textContent = "🌞 Arranca tu día con buena música";
  } else if (hour < 18) {
    motivationalText.textContent = "⚡ No aflojes, ¡dale con todo!";
  } else {
    motivationalText.textContent = "🌙 Cierra tu día con energía y música";
  }

  // Cargar playlist según objetivo
  if (currentUser.goal && playlists[currentUser.goal]) {
    const { url, mensaje, clase } = playlists[currentUser.goal];
    playlistCard.classList.add(clase);
    container.innerHTML = `
      <h3>${mensaje}</h3>
      <iframe style="border-radius:12px" 
        src="${url}" 
        width="100%" height="380" 
        frameborder="0" 
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
        loading="lazy"></iframe>
    `;
  } else {
    container.innerHTML = `<p>⚠️ No has definido un objetivo. Ve a tu perfil y selecciona uno.</p>`;
  }
});

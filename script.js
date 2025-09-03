const postsContainer = document.getElementById('posts');
const btnGenerar = document.getElementById('generar-post');
const formNewsletter = document.getElementById('newsletter-form');
const mensajeNewsletter = document.getElementById('mensaje-newsletter');

// Listas para construir posts más dinámicos
const titulos = [
  "Beneficios increíbles del café para tu salud",
  "Los mejores métodos para preparar un espresso perfecto",
  "Cómo elegir granos de café según tu paladar",
  "Tendencias actuales en el mundo del café gourmet",
  "Consejos para conservar la frescura de tus granos",
  "Latte art: técnicas para principiantes",
  "El impacto social y ambiental del cultivo del café",
  "Café y productividad: ¿mito o realidad?",
  "Las mejores cafeteras del mercado en 2025",
  "Cómo preparar un cold brew en casa fácil y rápido"
];

const introducciones = [
  "El café es más que una bebida, es una experiencia. En este post exploramos...",
  "Si eres un amante del café, debes conocer los secretos para preparar un espresso inigualable...",
  "La elección del grano adecuado puede transformar tu taza. Aquí te damos tips para seleccionar el mejor...",
  "El mundo del café está en constante evolución. Conoce las últimas tendencias para 2025...",
  "Mantener la frescura de tus granos es esencial para un buen sabor. Aprende cómo hacerlo correctamente...",
  "¿Quieres impresionar con latte art? Te compartimos técnicas fáciles para empezar...",
  "El cultivo del café tiene un impacto importante. Descubre cómo apoyar prácticas sostenibles...",
  "¿El café realmente mejora tu productividad? Analizamos la ciencia detrás de esta creencia...",
  "Invertir en una buena cafetera puede cambiar tu rutina. Aquí te presentamos las mejores opciones del año...",
  "El cold brew es refrescante y fácil de hacer. Sigue estos pasos para prepararlo en casa..."
];

const desarrollos = [
  "Los antioxidantes presentes en el café ayudan a combatir el envejecimiento celular y pueden reducir riesgos de ciertas enfermedades.",
  "Para un espresso perfecto, la molienda debe ser fina, la presión constante y la temperatura controlada. No olvides la crema dorada.",
  "Los granos arábica suelen ofrecer un sabor más suave y dulce, mientras que los robusta son más fuertes y amargos.",
  "Las cafeterías especializadas están adoptando métodos de extracción manual y ofreciendo perfiles de sabor personalizados.",
  "Guarda tus granos en envases herméticos, alejados de la luz y el calor para preservar sus aromas y sabor por más tiempo.",
  "Practica con movimientos circulares y controlados para lograr figuras como corazones y hojas en tu taza.",
  "Apoya a productores que implementan agricultura regenerativa y comercio justo para cuidar el medio ambiente.",
  "La cafeína estimula el sistema nervioso central, mejorando concentración y estado de alerta temporalmente.",
  "Modelos con molinillo integrado y control digital están ganando popularidad por su facilidad y consistencia.",
  "Remoja los granos en agua fría por 12-24 horas, luego filtra y disfruta de una bebida suave y menos ácida."
];

// Crear post aleatorio
function crearPost() {
  const titulo = titulos[Math.floor(Math.random() * titulos.length)];
  const intro = introducciones[Math.floor(Math.random() * introducciones.length)];
  const desarrollo = desarrollos[Math.floor(Math.random() * desarrollos.length)];

  const post = document.createElement('article');
  post.classList.add('post');
  post.innerHTML = `
    <h2>${titulo}</h2>
    <p><strong>${intro}</strong></p>
    <p>${desarrollo}</p>
  `;

  postsContainer.prepend(post);
  post.scrollIntoView({ behavior: 'smooth' });
}

// Evento botón para generar post
btnGenerar.addEventListener('click', crearPost);

// Crear un post al cargar página
window.addEventListener('DOMContentLoaded', crearPost);

// Manejo formulario newsletter
formNewsletter.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = formNewsletter.email.value.trim();
  if (validateEmail(email)) {
    mensajeNewsletter.textContent = `Gracias por suscribirte, ${email}! ☕️`;
    mensajeNewsletter.style.color = '#4a342e';
    formNewsletter.reset();
  } else {
    mensajeNewsletter.textContent = 'Por favor ingresa un correo válido.';
    mensajeNewsletter.style.color = '#b00020';
  }
});

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}


const btnMenu = document.querySelector(".btn-menu");
const navLinks = document.querySelector(".nav-links");

btnMenu.addEventListener("click", () => {
  navLinks.classList.toggle("nav-active");
  btnMenu.classList.toggle("open");
});


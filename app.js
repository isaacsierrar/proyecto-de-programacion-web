// app.js - archivo principal de javascript
// aqui va toda la logica de la pagina de inicio
// Programacion Web 1 - G Records Studio

// ---- 1. LOADER ----
// cuando la pagina carga completamente, quitamos la pantalla de carga
window.addEventListener('load', function () {
  setTimeout(function () {
    var loader = document.getElementById('loader');
    loader.classList.add('hidden');
    console.log('pagina cargada, loader quitado');
  }, 1500); // 1500 milisegundos = 1.5 segundos
});


// ---- 2. CURSOR PERSONALIZADO ----
// esto reemplaza el cursor normal del mouse por un punto dorado
var cursor = document.getElementById('cursor');
var cursorRing = document.getElementById('cursorRing');

// guardamos la posicion del mouse y del anillo por separado
var ringX = 0;
var ringY = 0;
var mouseX = 0;
var mouseY = 0;

// cada vez que el usuario mueve el mouse actualizamos la posicion
document.addEventListener('mousemove', function (e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

// el anillo sigue al cursor pero con retraso (se ve mas bonito asi)
// esto se llama interpolacion - aprendimos esto en clase
function animarAnillo() {
  ringX = ringX + (mouseX - ringX) * 0.12;
  ringY = ringY + (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top = ringY + 'px';
  requestAnimationFrame(animarAnillo); // requestAnimationFrame llama la funcion de nuevo
}
animarAnillo(); // iniciamos la animacion

// cuando pasamos el mouse por botones o links el cursor crece
var elementosClickeables = document.querySelectorAll('a, button, .serv-card, .genero-pill, select, input, textarea');

for (var i = 0; i < elementosClickeables.length; i++) {
  elementosClickeables[i].addEventListener('mouseenter', function () {
    cursor.classList.add('grow');
    cursorRing.classList.add('grow');
  });
  elementosClickeables[i].addEventListener('mouseleave', function () {
    cursor.classList.remove('grow');
    cursorRing.classList.remove('grow');
  });
}


// ---- 3. NAVBAR ----
// esto hace que el nav cambie de apariencia al hacer scroll
var nav = document.getElementById('nav');
var linksNav = document.querySelectorAll('nav ul a[href^="#"]');
var secciones = document.querySelectorAll('section[id], div[id]');
var btnArriba = document.getElementById('backTop');

window.addEventListener('scroll', function () {
  // si bajamos mas de 60px le ponemos el fondo oscuro al menu
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }

  // marcamos el link activo segun la seccion que se esta viendo
  var posicionScroll = window.scrollY + 120;

  for (var i = 0; i < secciones.length; i++) {
    var sec = secciones[i];
    if (sec.offsetTop <= posicionScroll && sec.offsetTop + sec.offsetHeight > posicionScroll) {
      for (var j = 0; j < linksNav.length; j++) {
        linksNav[j].classList.remove('active');
        if (linksNav[j].getAttribute('href') === '#' + sec.id) {
          linksNav[j].classList.add('active');
        }
      }
    }
  }

  // mostramos el boton de volver arriba cuando el usuario bajo bastante
  if (window.scrollY > 400) {
    btnArriba.classList.add('visible');
  } else {
    btnArriba.classList.remove('visible');
  }
});


// ---- 4. MENU HAMBURGUESA (para movil) ----
var btnMenu = document.getElementById('hamburger');
var menuMovil = document.getElementById('mobileNav');

btnMenu.addEventListener('click', function () {
  btnMenu.classList.toggle('open');
  menuMovil.classList.toggle('open');
  console.log('menu movil toggled');
});

// cuando se hace clic en un link del menu movil lo cerramos
var linksMenuMovil = document.querySelectorAll('.mobile-nav a');
for (var i = 0; i < linksMenuMovil.length; i++) {
  linksMenuMovil[i].addEventListener('click', function () {
    btnMenu.classList.remove('open');
    menuMovil.classList.remove('open');
  });
}


// ---- 5. ANIMACIONES DE ENTRADA ----
// IntersectionObserver detecta cuando un elemento entra en la pantalla
// cuando entra le agregamos la clase visible que lo hace aparecer
var observador = new IntersectionObserver(function (entries) {
  for (var i = 0; i < entries.length; i++) {
    if (entries[i].isIntersecting) {
      entries[i].target.classList.add('visible');
    }
  }
}, { threshold: 0.1 }); // 0.1 = cuando el 10% del elemento es visible

// registramos todos los elementos que tienen la clase reveal
var elementosAnimados = document.querySelectorAll('.reveal');
for (var i = 0; i < elementosAnimados.length; i++) {
  observador.observe(elementosAnimados[i]);
}


// ---- 6. CONTADORES ANIMADOS ----
// esto hace que los numeros de las estadisticas cuenten desde 0
var yaContaron = false; // variable para que solo cuente una vez

var observadorStats = new IntersectionObserver(function (entries) {
  for (var i = 0; i < entries.length; i++) {
    if (entries[i].isIntersecting && !yaContaron) {
      yaContaron = true;
      console.log('iniciando contadores');

      var numerosStats = document.querySelectorAll('.stat-num');
      for (var j = 0; j < numerosStats.length; j++) {
        animarNumero(numerosStats[j]); // llamamos la funcion para cada numero
      }
    }
  }
}, { threshold: 0.4 });

// funcion que anima un numero contando desde 0 hasta el objetivo
function animarNumero(elemento) {
  var objetivo = parseInt(elemento.getAttribute('data-target'));
  var duracion = 1600; // duracion en ms
  var tiempoInicio = null;

  function frame(timestamp) {
    if (!tiempoInicio) tiempoInicio = timestamp;
    var progreso = (timestamp - tiempoInicio) / duracion;

    if (progreso > 1) progreso = 1; // no dejar que pase de 1

    // esta formula hace que sea mas lento al final
    var suavizado = 1 - Math.pow(1 - progreso, 3);

    elemento.textContent = Math.floor(suavizado * objetivo);

    if (progreso < 1) {
      requestAnimationFrame(frame); // continua la animacion
    } else {
      elemento.textContent = objetivo; // ponemos el numero final exacto
    }
  }

  requestAnimationFrame(frame);
}

var seccionStats = document.querySelector('.stats');
if (seccionStats != null) {
  observadorStats.observe(seccionStats);
}


// ---- 7. SECCION DE GENEROS ----
// cuando el usuario hace clic en un genero, cambia la descripcion abajo
var pastillasGenero = document.querySelectorAll('.genero-pill');
var nombreEl = document.getElementById('generoName');
var descEl = document.getElementById('generoDesc');

pastillasGenero.forEach(function (pastilla) {
  pastilla.addEventListener('click', function () {
    // quitamos la clase active de todos y se la ponemos al clickeado
    pastillasGenero.forEach(function (p) {
      p.classList.remove('active');
    });
    this.classList.add('active');

    // hacemos fade out del texto
    nombreEl.style.opacity = '0';
    descEl.style.opacity = '0';

    var pastillaActual = this; // guardamos referencia porque dentro del timeout "this" cambia

    // esperamos un poco y cambiamos el texto con fade in
    setTimeout(function () {
      nombreEl.textContent = pastillaActual.textContent;
      descEl.textContent = pastillaActual.getAttribute('data-desc');
      nombreEl.style.opacity = '1';
      descEl.style.opacity = '1';
    }, 200);
  });
});


// ---- 8. FORMULARIO DE CONTACTO ----
var formulario = document.getElementById('form');
var msgFormulario = document.getElementById('formMsg');

formulario.addEventListener('submit', function (e) {
  e.preventDefault(); // evitamos que la pagina se recargue al enviar

  // obtenemos los valores que escribio el usuario
  var nombre = document.getElementById('nombre').value.trim();
  var apellido = document.getElementById('apellido').value.trim();
  var email = document.getElementById('email').value.trim();
  var mensaje = document.getElementById('mensaje').value.trim();
  var genero = document.getElementById('generoForm').value;

  console.log('datos del formulario:', nombre, apellido, email);

  // validamos que no esten vacios los campos obligatorios
  if (nombre === '' || apellido === '') {
    mostrarMensaje('Ingresa tu nombre completo.', 'error');
    return;
  }

  // verificamos que el email tenga arroba
  if (email === '' || email.indexOf('@') === -1) {
    mostrarMensaje('El correo no es válido.', 'error');
    return;
  }

  if (mensaje.length < 20) {
    mostrarMensaje('Cuéntanos un poco más (mínimo 20 caracteres).', 'error');
    return;
  }

  // si paso todas las validaciones, guardamos el mensaje
  // guardarMensaje esta definida en db.js
  guardarMensaje({
    nombre: nombre,
    apellido: apellido,
    email: email,
    genero: genero,
    mensaje: mensaje
  });

  mostrarMensaje('✓ Mensaje enviado — Te contactaremos pronto.', 'ok');
  formulario.reset();
  console.log('mensaje guardado en localStorage');
  // TODO: en el futuro conectar esto con un servidor real para enviar correos
});

// funcion para mostrar mensajes de error o exito en el formulario
function mostrarMensaje(texto, tipo) {
  msgFormulario.textContent = texto;
  msgFormulario.style.display = 'block';

  if (tipo === 'error') {
    msgFormulario.style.color = '#e05050'; // rojo para errores
  } else {
    msgFormulario.style.color = '#c9a84c'; // dorado para exito
  }

  // ocultamos el mensaje despues de 5 segundos
  setTimeout(function () {
    msgFormulario.style.display = 'none';
  }, 5000);
}


// ---- 9. BOTON VOLVER ARRIBA ----
// btnArriba ya esta declarado arriba en la seccion del navbar
btnArriba.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ---- 10. SCROLL SUAVE PARA LINKS INTERNOS ----
// esto hace que al hacer clic en un link del menu el scroll sea animado
var todosLosLinks = document.querySelectorAll('a[href^="#"]');
for (var i = 0; i < todosLosLinks.length; i++) {
  todosLosLinks[i].addEventListener('click', function (e) {
    var destino = document.querySelector(this.getAttribute('href'));
    if (destino) {
      e.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}


// ---- 11. EFECTO PARALLAX EN EL HERO ----
// el texto grande del fondo se mueve mas despacio que el scroll
// esto crea un efecto de profundidad
var textoBg = document.querySelector('.hero-bg-text');

window.addEventListener('scroll', function () {
  if (textoBg != null && window.scrollY < window.innerHeight) {
    var desplazamiento = window.scrollY * 0.15;
    textoBg.style.transform = 'translateY(calc(-50% + ' + desplazamiento + 'px))';
  }
});

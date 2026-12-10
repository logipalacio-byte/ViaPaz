/**
 * ViaPaz — Bienestar & Salud | Interactividad del sitio web institucional
 * Entidad Titular: FUNDACION PARAISO DE LA MASCOTA CALI ORGANIZACION PARA LA PROTECCION DE LOS ANIMALES
 */
(function () {
  'use strict';

  // 1. Navegación móvil accesible
  const navToggle = document.querySelector('[data-nav-toggle]');
  const mainNav = document.querySelector('[data-main-nav]');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mainNav.classList.toggle('is-open', !expanded);
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('is-open');
      });
    });
  }

  // 2. Banner de consentimiento de cookies y privacidad
  const COOKIE_STORAGE_KEY = 'viapaz_cookie_consent_v1';
  const cookieBanner = document.querySelector('[data-cookie-banner]');
  const acceptCookiesBtn = document.querySelector('[data-cookie-accept]');
  const essentialCookiesBtn = document.querySelector('[data-cookie-essential]');

  if (cookieBanner) {
    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!saved) {
        cookieBanner.classList.add('is-visible');
      }
    } catch (e) {
      cookieBanner.classList.add('is-visible');
    }

    function saveCookieChoice(mode) {
      try {
        window.localStorage.setItem(COOKIE_STORAGE_KEY, mode);
      } catch (e) {
        // Ignorar si almacenamiento local no está disponible
      }
      cookieBanner.classList.remove('is-visible');
    }

    if (acceptCookiesBtn) {
      acceptCookiesBtn.addEventListener('click', function () {
        saveCookieChoice('all');
      });
    }

    if (essentialCookiesBtn) {
      essentialCookiesBtn.addEventListener('click', function () {
        saveCookieChoice('essential');
      });
    }
  }

  // 3. Formulario de contacto con redirección a yeisonhur12@gmail.com
  const contactForm = document.querySelector('[data-contact-form]');
  const formStatus = document.querySelector('[data-form-status]');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nombre = (contactForm.querySelector('#nombre')?.value || '').trim();
      const correo = (contactForm.querySelector('#correo')?.value || '').trim();
      const telefono = (contactForm.querySelector('#telefono')?.value || '').trim();
      const asunto = (contactForm.querySelector('#asunto')?.value || '').trim();
      const mensaje = (contactForm.querySelector('#mensaje')?.value || '').trim();
      const consent = contactForm.querySelector('#consentimiento')?.checked;

      formStatus.classList.remove('form-status--success', 'form-status--error', 'is-visible');

      if (!nombre || !correo || !mensaje) {
        formStatus.textContent = 'Por favor completa tu nombre, correo electrónico y mensaje antes de enviar.';
        formStatus.classList.add('form-status--error', 'is-visible');
        return;
      }

      if (!consent) {
        formStatus.textContent = 'Debes aceptar la Política de Tratamiento de Datos, las Políticas de Privacidad y los Términos y Condiciones para continuar.';
        formStatus.classList.add('form-status--error', 'is-visible');
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando solicitud...';
      }

      const payload = {
        nombre: nombre,
        correo: correo,
        telefono: telefono || 'No registrado',
        asunto: asunto || 'Consulta institucional ViaPaz',
        mensaje: mensaje,
        _subject: '[ViaPaz Web] ' + (asunto || 'Nueva consulta de contacto'),
        _replyto: correo,
        _template: 'table'
      };

      fetch('https://formsubmit.co/ajax/yeisonhur12@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('Error en el envío HTTP');
          }
          return response.json();
        })
        .then(function () {
          formStatus.textContent = 'Tu mensaje ha sido enviado correctamente. También puedes comunicarte con nosotros al correo servicioalcliente@viapaz.site o al teléfono 3113749591.';
          formStatus.classList.add('form-status--success', 'is-visible');
          contactForm.reset();
        })
        .catch(function () {
          const mailSubject = encodeURIComponent('[ViaPaz Web] ' + (asunto || 'Consulta institucional'));
          const mailBody = encodeURIComponent(
            'Nombre: ' + nombre + '\n' +
            'Correo: ' + correo + '\n' +
            'Teléfono: ' + (telefono || 'No especificado') + '\n\n' +
            'Mensaje:\n' + mensaje
          );
          window.location.href = 'mailto:yeisonhur12@gmail.com?cc=servicioalcliente@viapaz.site&subject=' + mailSubject + '&body=' + mailBody;
          formStatus.textContent = 'Hemos abierto tu aplicación de correo para dirigir tu mensaje a nuestro equipo de atención. Si prefieres, escríbenos directamente a servicioalcliente@viapaz.site.';
          formStatus.classList.add('form-status--success', 'is-visible');
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Solicitud';
          }
        });
    });
  }
})();

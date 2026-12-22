const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    siteNav.classList.toggle('is-open', !isOpen);
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
    });
  });
}

const revealElements = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

if (!reducedMotion) {
  const parallaxElements = Array.from(document.querySelectorAll('[data-parallax]'));
  let ticking = false;

  const updateParallax = () => {
    const viewportHeight = window.innerHeight || 1;

    parallaxElements.forEach((element) => {
      const speed = Number(element.dataset.parallax) || 0;
      const rect = element.getBoundingClientRect();
      const progress = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
      const offset = progress * speed * 160;
      element.style.transform = `translate3d(0, ${offset}px, 0)`;
    });

    ticking = false;
  };

  const requestTick = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  };

  updateParallax();
  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick);
}

document.querySelectorAll('.tilt-card').forEach((card) => {
  if (reducedMotion) {
    return;
  }

  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 10;
    const rotateX = (0.5 - py) * 10;

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
});

const robotFace = document.querySelector('[data-robot-face]');

if (robotFace && !reducedMotion) {
  const pupils = robotFace.querySelectorAll('.pupil');

  robotFace.addEventListener('pointermove', (event) => {
    const rect = robotFace.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;

    pupils.forEach((pupil) => {
      pupil.style.setProperty('--look-x', `${x}px`);
      pupil.style.setProperty('--look-y', `${y}px`);
    });
  });

  robotFace.addEventListener('pointerleave', () => {
    pupils.forEach((pupil) => {
      pupil.style.setProperty('--look-x', '0px');
      pupil.style.setProperty('--look-y', '0px');
    });
  });
}

const contactForm = document.getElementById('contact-form');
const emailResponse = document.querySelector('.email-response');
const submitButton = document.getElementById('button');
const loader = document.getElementById('loader');

if (contactForm && emailResponse && submitButton && loader) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const fromName = document.getElementById('from_name');
    const replyTo = document.getElementById('reply_to');
    const message = document.getElementById('message');

    if (!fromName || !replyTo || !message) {
      return;
    }

    const namePattern = /^[A-Za-z\s.'-]{2,}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const messagePattern = /.+/;

    const setError = (text, field) => {
      emailResponse.textContent = text;
      emailResponse.style.color = '#ff8f7e';
      field.focus();
    };

    if (!namePattern.test(fromName.value.trim())) {
      setError('Unesite validno ime i prezime.', fromName);
      return;
    }

    if (!emailPattern.test(replyTo.value.trim())) {
      setError('Unesite validnu email adresu.', replyTo);
      return;
    }

    if (!messagePattern.test(message.value.trim())) {
      setError('Unesite kratak opis onoga sto zelite da automatizujete.', message);
      return;
    }

    loader.style.display = 'block';
    submitButton.disabled = true;
    emailResponse.textContent = '';

    const formData = new FormData();
    formData.append('service_id', 'service_91t5rvf');
    formData.append('template_id', 'template_8re3o7f');
    formData.append('user_id', '8R2zmqL1zRDo5n1Ug');
    formData.append('from_name', fromName.value.trim());
    formData.append('reply_to', replyTo.value.trim());
    formData.append('message', message.value.trim());

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send-form', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      contactForm.reset();
      emailResponse.textContent = 'Upit je uspesno poslat. Javljamo se uskoro.';
      emailResponse.style.color = '#7ef0c5';
    } catch (error) {
      emailResponse.textContent = 'Slanje trenutno nije uspelo. Pozovite nas ili pokusajte ponovo.';
      emailResponse.style.color = '#ff8f7e';
    } finally {
      loader.style.display = 'none';
      submitButton.disabled = false;
    }
  });
}

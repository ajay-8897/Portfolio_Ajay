const themeToggle = document.getElementById('themeToggle');
const typingText = document.getElementById('typing-text');
const backToTop = document.getElementById('backToTop');
const progressBars = document.querySelectorAll('.progress-bar');
const counters = document.querySelectorAll('.counter');
const phrases = [
  'Python, SQL & Power BI',
  'Machine Learning solutions',
  'Forecasting and ETL automation',
  'Data storytelling for decision makers'
];

const setTheme = (theme) => {
  document.body.classList.toggle('light', theme === 'light');
  themeToggle.textContent = theme === 'light' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
};

const loadTheme = () => {
  const stored = localStorage.getItem('theme');
  if (stored) {
    setTheme(stored);
  } else {
    const systemPrefers = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    setTheme(systemPrefers);
  }
};

const typeWriter = () => {
  if (!typingText) return;
  let currentPhrase = 0;
  let currentChar = 0;
  const typeSpeed = 80;
  const eraseSpeed = 40;
  const delayBetween = 1600;

  const type = () => {
    const phrase = phrases[currentPhrase];
    if (currentChar <= phrase.length) {
      typingText.textContent = phrase.slice(0, currentChar);
      currentChar += 1;
      setTimeout(type, typeSpeed);
    } else {
      setTimeout(erase, delayBetween);
    }
  };

  const erase = () => {
    if (currentChar >= 0) {
      typingText.textContent = phrases[currentPhrase].slice(0, currentChar);
      currentChar -= 1;
      setTimeout(erase, eraseSpeed);
    } else {
      currentPhrase = (currentPhrase + 1) % phrases.length;
      setTimeout(type, 500);
    }
  };

  type();
};

const animateProgress = () => {
  progressBars.forEach((bar) => {
    const value = bar.dataset.progress;
    bar.style.width = `${value}%`;
    bar.setAttribute('aria-valuenow', value);
    bar.textContent = `${value}%`;
  });
};

const animateCounters = () => {
  counters.forEach((counter) => {
    const target = parseFloat(counter.dataset.target);
    const duration = 1400;
    const stepTime = 30;
    const totalSteps = Math.max(Math.ceil(duration / stepTime), 1);
    const increment = target / totalSteps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      counter.textContent = Number.isInteger(target)
        ? Math.round(current)
        : current.toFixed(1).replace(/\.0$/, '');
    }, stepTime);
  });
};

const createObserver = () => {
  const options = { threshold: 0.3 };

  const progressObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateProgress();
        observer.disconnect();
      }
    });
  }, options);

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    });
  }, options);

  const skillsSection = document.querySelector('#skills');
  const heroSection = document.querySelector('#home');
  if (skillsSection) progressObserver.observe(skillsSection);
  if (heroSection) counterObserver.observe(heroSection);
};

const handleBackToTop = () => {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

window.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  typeWriter();
  handleBackToTop();
  createObserver();
  if (window.AOS) {
    AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic' });
  }
});

themeToggle.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('light') ? 'dark' : 'light';
  setTheme(nextTheme);
});

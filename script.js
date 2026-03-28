(() => {
  'use strict';

  const pricingPlans = [
    {
      name: 'Стандартный монтаж',
      price: 12900,
      badge: 'Базовый пакет',
      accent: 'Популярный выбор',
      description:
        'Подходит для типовой установки в квартире или небольшом офисе без сложной трассы и дополнительных работ.',
      features: [
        'Трасса до 3 метров',
        'Крепёж и подключение блоков',
        'Вакуумирование и тестовый запуск',
        'Аккуратная установка с уборкой зоны'
      ]
    },
    {
      name: 'Расширенный монтаж',
      price: 17900,
      badge: 'Для сложнее объекта',
      accent: 'Оптимум',
      description:
        'Выбор для помещений, где нужна более длинная трасса, аккуратная прокладка и дополнительная консультация по размещению.',
      features: [
        'Трасса до 5 метров',
        'Скрытая логика размещения блоков',
        'Расходники и запуск включены',
        'Подходит для спальни или гостиной'
      ]
    },
    {
      name: 'Премиум-монтаж',
      price: 24900,
      badge: 'Максимум комфорта',
      accent: 'Премиум',
      description:
        'Для объектов, где важны эстетика, тишина, сложная длина трассы и максимально спокойный процесс для клиента.',
      features: [
        'Трасса до 7 метров',
        'Приоритет по дате установки',
        'Расширенный контроль запуска',
        'Рекомендации по обслуживанию после монтажа'
      ]
    }
  ];

  const catalogItems = [
    {
      category: 'inverter',
      brand: 'Haier',
      model: 'Flexis AS25',
      area: 25,
      price: 49900,
      noise: '19 дБ',
      tags: ['Wi‑Fi', 'Тихий режим', 'Самоочистка'],
      description: 'Тихая инверторная модель для спальни или небольшой гостиной с упором на комфорт ночью.'
    },
    {
      category: 'inverter',
      brand: 'Hisense',
      model: 'Neo Premium 07',
      area: 22,
      price: 45900,
      noise: '22 дБ',
      tags: ['Инвертор', 'Turbo', 'I Feel'],
      description: 'Хороший баланс цены и функциональности для квартиры, где важны тихая работа и экономичность.'
    },
    {
      category: 'inverter',
      brand: 'Gree',
      model: 'Pular Inverter 09',
      area: 27,
      price: 52900,
      noise: '24 дБ',
      tags: ['Экономичный', 'Обогрев', 'Надёжный'],
      description: 'Универсальный вариант на круглый год с хорошей производительностью и понятным управлением.'
    },
    {
      category: 'standard',
      brand: 'Ballu',
      model: 'Olympio Edge 07',
      area: 20,
      price: 34900,
      noise: '26 дБ',
      tags: ['Доступно', 'On/Off', 'Классика'],
      description: 'Бюджетный вариант для дачи, офиса или помещения, где нужен понятный и недорогой кондиционер.'
    },
    {
      category: 'standard',
      brand: 'Royal Clima',
      model: 'RC-PD28HN',
      area: 28,
      price: 37900,
      noise: '27 дБ',
      tags: ['On/Off', 'Турбо', 'Фильтрация'],
      description: 'Надёжное решение для гостиной или кабинета без переплаты за продвинутые сценарии.'
    },
    {
      category: 'standard',
      brand: 'AUX',
      model: 'ASW-H09A4',
      area: 25,
      price: 36900,
      noise: '28 дБ',
      tags: ['Быстрый старт', 'Простой пульт', 'Выгодно'],
      description: 'Подходит тем, кто хочет получить понятный кондиционер по хорошей цене и без сложных настроек.'
    },
    {
      category: 'premium',
      brand: 'Daikin',
      model: 'Perfera FTXM25',
      area: 25,
      price: 98900,
      noise: '19 дБ',
      tags: ['Премиум', 'Высокая тишина', 'Надёжность'],
      description: 'Премиальный выбор с мягким воздухораспределением, тихой работой и аккуратным дизайном.'
    },
    {
      category: 'premium',
      brand: 'Mitsubishi Electric',
      model: 'MSZ-AP25VG',
      area: 25,
      price: 104900,
      noise: '19 дБ',
      tags: ['Премиум', 'Wi‑Fi ready', 'Энергоэффективность'],
      description: 'Сильная модель для тех, кто хочет максимум комфорта и долгую спокойную эксплуатацию.'
    },
    {
      category: 'premium',
      brand: 'Toshiba',
      model: 'Shorai Edge 10',
      area: 30,
      price: 89900,
      noise: '21 дБ',
      tags: ['Премиум', 'Стильный корпус', 'Интеллектуальные режимы'],
      description: 'Элегантная сплит-система для современных интерьеров, где важны и дизайн, и комфорт.'
    }
  ];

  const reviews = [
    {
      name: 'Алексей',
      city: 'Хабаровск',
      rating: 5,
      area: 'спальня 18 м²',
      text: 'Нужно было тихое решение для спальни. Подобрали несколько вариантов без навязывания, монтаж сделали аккуратно и реально чисто.'
    },
    {
      name: 'Марина',
      city: 'Хабаровск',
      rating: 5,
      area: 'квартира-студия',
      text: 'Понравилось, что сразу объяснили разницу между обычной и инверторной моделью. Смета совпала с итогом, без сюрпризов.'
    },
    {
      name: 'Игорь',
      city: 'Хабаровск',
      rating: 5,
      area: 'офис 32 м²',
      text: 'Сделали быстро, приехали вовремя, помогли выбрать место установки и после запуска показали, как настроить режимы.'
    },
    {
      name: 'Елена',
      city: 'Хабаровск',
      rating: 5,
      area: 'гостиная 27 м²',
      text: 'Сайт и подача сразу вызвали доверие, а вживую всё подтвердилось. Очень аккуратный монтаж и вежливая коммуникация.'
    },
    {
      name: 'Сергей',
      city: 'Хабаровск',
      rating: 5,
      area: 'частный дом',
      text: 'Выбирали решение для дома с солнечной стороной. Получили понятный расчёт, несколько моделей на выбор и нормальные аргументы, а не продажи ради продаж.'
    }
  ];

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = {
    activeCategory: 'inverter',
    searchTerm: '',
    swiper: null,
    toastTimer: null
  };

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const formatPrice = (value) => `${new Intl.NumberFormat('ru-RU').format(value)} ₽`;
  const debounce = (fn, delay = 160) => {
    let timeoutId;
    return (...args) => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => fn(...args), delay);
    };
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initAOS() {
    if (!window.AOS) return;

    window.AOS.init({
      duration: reduceMotion ? 0 : 750,
      once: true,
      offset: 40,
      easing: 'ease-out-cubic',
      disable: reduceMotion
    });
  }

  function refreshAOS() {
    if (window.AOS && typeof window.AOS.refreshHard === 'function') {
      window.AOS.refreshHard();
    }
  }

  function initTilt() {
    if (!window.VanillaTilt) return;

    window.VanillaTilt.init($$('.tilt-card'), {
      max: reduceMotion ? 0 : 6,
      speed: 500,
      glare: !reduceMotion,
      'max-glare': 0.08,
      scale: reduceMotion ? 1 : 1.01
    });
  }

  function initHeroMotion() {
    if (!window.gsap || reduceMotion) return;

    const floatingCards = $$('.floating-card');
    const orbs = $$('.hero-orb');

    floatingCards.forEach((card, index) => {
      window.gsap.to(card, {
        y: index % 2 === 0 ? -10 : -14,
        duration: 2.8 + index * 0.45,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    orbs.forEach((orb, index) => {
      window.gsap.to(orb, {
        x: index % 2 === 0 ? 20 : -18,
        y: index % 2 === 0 ? -14 : 16,
        duration: 8 + index,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });
  }

  function renderPricing() {
    const grid = $('#install-grid');
    if (!grid) return;

    grid.innerHTML = pricingPlans
      .map((plan, index) => `
        <article class="feature-card tilt-card price-card" data-aos="fade-up" data-aos-delay="${index * 80}">
          <div class="card-top">
            <div class="card-badges">
              <span class="pill">${escapeHtml(plan.badge)}</span>
              <span class="pill pill--dark">${escapeHtml(plan.accent)}</span>
            </div>
            <h3>${escapeHtml(plan.name)}</h3>
            <p>${escapeHtml(plan.description)}</p>
          </div>

          <ul class="card-list showcase-card__list">
            ${plan.features
              .map(
                (feature) => `
                  <li>
                    <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
                    <span>${escapeHtml(feature)}</span>
                  </li>`
              )
              .join('')}
          </ul>

          <div class="card-price-line">
            <div>
              <span>Стоимость</span>
              <strong>${formatPrice(plan.price)}</strong>
            </div>
            <a href="#lead-form" class="btn btn--secondary btn--sm">Оставить заявку</a>
          </div>
        </article>
      `)
      .join('');
  }

  function getFilteredCatalogItems() {
    const term = state.searchTerm.trim().toLowerCase();

    return catalogItems.filter((item) => {
      const categoryMatch = item.category === state.activeCategory;
      const haystack = [item.brand, item.model, item.description, item.tags.join(' '), `${item.area}`]
        .join(' ')
        .toLowerCase();
      const searchMatch = term.length === 0 || haystack.includes(term);

      return categoryMatch && searchMatch;
    });
  }

  function renderCatalog() {
    const grid = $('#catalog-grid');
    if (!grid) return;

    const items = getFilteredCatalogItems();

    if (!items.length) {
      grid.innerHTML = `
        <article class="feature-card grid-message" data-aos="fade-up">
          <h3>Ничего не найдено</h3>
          <p>Попробуйте изменить категорию или сократить поисковый запрос. Например: Wi‑Fi, тихий, 25 м².</p>
        </article>
      `;
      refreshAOS();
      return;
    }

    grid.innerHTML = items
      .map(
        (item, index) => `
          <article class="feature-card tilt-card catalog-card" data-aos="fade-up" data-aos-delay="${Math.min(index * 60, 180)}">
            <div class="card-top">
              <div class="card-badges">
                <span class="pill">до ${item.area} м²</span>
                <span class="pill pill--dark">${escapeHtml(item.noise)}</span>
              </div>
              <h3>${escapeHtml(item.brand)} ${escapeHtml(item.model)}</h3>
              <p>${escapeHtml(item.description)}</p>
            </div>

            <div class="catalog-card__tags" aria-label="Особенности модели">
              ${item.tags.map((tag) => `<span class="hero-chip">${escapeHtml(tag)}</span>`).join('')}
            </div>

            <div class="card-price-line">
              <div>
                <span>Ориентир по цене</span>
                <strong>${formatPrice(item.price)}</strong>
              </div>
              <a href="#lead-form" class="btn btn--secondary btn--sm">Подобрать</a>
            </div>
          </article>
        `
      )
      .join('');

    initTilt();
    refreshAOS();
  }

  function renderReviews() {
    const wrapper = $('#reviews-wrapper');
    if (!wrapper) return;

    wrapper.innerHTML = reviews
      .map(
        (review) => `
          <div class="swiper-slide">
            <article class="feature-card review-card">
              <div class="review-card__head">
                <div class="review-card__avatar" aria-hidden="true">${escapeHtml(review.name[0])}</div>
                <div>
                  <h3>${escapeHtml(review.name)}</h3>
                  <p>${escapeHtml(review.city)} · ${escapeHtml(review.area)}</p>
                </div>
              </div>

              <div class="review-card__stars" aria-label="Оценка ${review.rating} из 5">
                ${Array.from({ length: review.rating }, () => '<i class="fa-solid fa-star" aria-hidden="true"></i>').join('')}
              </div>

              <p class="review-card__text">${escapeHtml(review.text)}</p>
            </article>
          </div>
        `
      )
      .join('');
  }

  function initSwiper() {
    const sliderRoot = $('.reviews-slider.swiper');
    if (!sliderRoot || !window.Swiper) return;

    if (state.swiper) {
      state.swiper.destroy(true, true);
    }

    state.swiper = new window.Swiper(sliderRoot, {
      slidesPerView: 1,
      spaceBetween: 20,
      speed: reduceMotion ? 0 : 700,
      loop: reviews.length > 3,
      autoHeight: false,
      grabCursor: true,
      autoplay: reduceMotion
        ? false
        : {
            delay: 4500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          },
      pagination: {
        el: '.swiper-pagination',
        clickable: true
      },
      navigation: {
        nextEl: '.slider-btn--next',
        prevEl: '.slider-btn--prev'
      },
      breakpoints: {
        820: {
          slidesPerView: 2
        },
        1180: {
          slidesPerView: 3
        }
      }
    });
  }

  function initBurgerMenu() {
    const burger = $('.burger');
    const nav = $('.nav');
    if (!burger || !nav) return;

    const closeMenu = () => {
      burger.classList.remove('is-active');
      burger.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      document.body.classList.remove('is-menu-open');
    };

    const openMenu = () => {
      burger.classList.add('is-active');
      burger.setAttribute('aria-expanded', 'true');
      nav.classList.add('is-open');
      document.body.classList.add('is-menu-open');
    };

    burger.addEventListener('click', () => {
      const isOpen = nav.classList.contains('is-open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    nav.addEventListener('click', (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.matches('a')) {
        closeMenu();
      }
    });

    document.addEventListener('click', (event) => {
      if (!(event.target instanceof Node)) return;
      if (!nav.contains(event.target) && !burger.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener(
      'resize',
      debounce(() => {
        if (window.innerWidth > 1160) {
          closeMenu();
        }
      }, 120)
    );
  }

  function initFAQ() {
    const items = $$('.faq-item');
    if (!items.length) return;

    items.forEach((item) => {
      const trigger = $('.faq-item__trigger', item);
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        items.forEach((currentItem) => {
          currentItem.classList.remove('is-open');
          const currentTrigger = $('.faq-item__trigger', currentItem);
          if (currentTrigger) currentTrigger.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function initCounters() {
    const counters = $$('[data-counter]');
    if (!counters.length) return;

    const animateCounter = (element) => {
      const target = Number(element.dataset.counter || 0);
      const duration = reduceMotion ? 0 : 1400;

      if (window.gsap && !reduceMotion) {
        const proxy = { value: 0 };
        window.gsap.to(proxy, {
          value: target,
          duration: duration / 1000,
          ease: 'power2.out',
          onUpdate: () => {
            element.textContent = Math.round(proxy.value).toLocaleString('ru-RU');
          },
          onComplete: () => {
            element.textContent = target.toLocaleString('ru-RU');
          }
        });
        return;
      }

      if (duration === 0) {
        element.textContent = target.toLocaleString('ru-RU');
        return;
      }

      const startTime = performance.now();
      const start = 0;

      const tick = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const value = Math.floor(start + (target - start) * progress);
        element.textContent = value.toLocaleString('ru-RU');

        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.45 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  function initProgressLine() {
    const progressLine = $('#progress-line');
    if (!progressLine) return;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
      progressLine.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1)})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', debounce(updateProgress, 80));
  }

  function initAnchors() {
    const header = $('.header');
    const anchors = $$('a[href^="#"]');

    anchors.forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();

        const headerOffset = header ? header.getBoundingClientRect().height + 12 : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

        window.scrollTo({
          top,
          behavior: reduceMotion ? 'auto' : 'smooth'
        });
      });
    });
  }

  function initActiveNav() {
    const links = $$('[href^="#"]', $('.nav'));
    const sections = links
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if (!links.length || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const id = `#${entry.target.id}`;
          links.forEach((link) => {
            const isCurrent = link.getAttribute('href') === id;
            link.classList.toggle('is-current', isCurrent);
            if (isCurrent) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
          });
        });
      },
      {
        threshold: 0.45,
        rootMargin: '-20% 0px -35% 0px'
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;

    const textNode = $('span', toast);
    if (textNode) textNode.textContent = message;

    toast.classList.add('is-visible');
    toast.setAttribute('aria-hidden', 'false');

    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 3200);
  }

  function initLeadForm() {
    const form = $('#lead-form');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = $('#lead-name', form)?.value.trim() || '';
      const phone = $('#lead-phone', form)?.value.trim() || '';
      const room = $('#lead-room', form)?.value.trim() || '';
      const comment = $('#lead-comment', form)?.value.trim() || '';

      if (!name || !phone) {
        showToast('Заполните имя и телефон, чтобы мы могли связаться с вами.');
        form.reportValidity();
        return;
      }

      const message = room || comment
        ? `Спасибо, ${name}! Заявка принята в demo-режиме. Мы учли детали по помещению.`
        : `Спасибо, ${name}! Заявка принята в demo-режиме. Скоро свяжемся для подбора.`;

      showToast(message);
      form.reset();
    });
  }

  function initCatalogControls() {
    const buttons = $$('.tab-btn');
    const search = $('#catalog-search');

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        state.activeCategory = button.dataset.category || 'inverter';

        buttons.forEach((item) => {
          item.classList.toggle('is-active', item === button);
          item.setAttribute('aria-selected', String(item === button));
        });

        renderCatalog();
      });
    });

    if (search) {
      search.addEventListener(
        'input',
        debounce((event) => {
          const target = event.target;
          if (!(target instanceof HTMLInputElement)) return;
          state.searchTerm = target.value;
          renderCatalog();
        }, 100)
      );
    }
  }

  function boot() {
    renderPricing();
    renderCatalog();
    renderReviews();

    initAOS();
    initTilt();
    initHeroMotion();
    initSwiper();
    initBurgerMenu();
    initFAQ();
    initCounters();
    initProgressLine();
    initAnchors();
    initActiveNav();
    initLeadForm();
    initCatalogControls();
    refreshAOS();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();

import Swiper from 'swiper';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import './main.css';

const initCatalogMenu = () => {
  const catalogToggle = document.querySelector('[data-catalog-toggle]');
  const catalogMenu = document.querySelector('[data-catalog-menu]');

  if (!(catalogToggle instanceof HTMLElement) || !(catalogMenu instanceof HTMLElement)) {
    return;
  }

  const isCatalogOpen = () => catalogMenu.classList.contains('catalog-menu--open');

  const setCatalogOpen = (isOpen) => {
    catalogMenu.classList.toggle('catalog-menu--open', isOpen);
    catalogToggle.setAttribute('aria-expanded', String(isOpen));
    catalogMenu.setAttribute('aria-hidden', String(!isOpen));
  };

  catalogToggle.addEventListener('click', () => {
    setCatalogOpen(!isCatalogOpen());
  });

  document.addEventListener('click', (event) => {
    if (!isCatalogOpen() || !(event.target instanceof Node)) {
      return;
    }

    const isClickInsideCatalog = catalogMenu.contains(event.target);
    const isClickOnToggle = catalogToggle.contains(event.target);

    if (!isClickInsideCatalog && !isClickOnToggle) {
      setCatalogOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isCatalogOpen()) {
      return;
    }

    setCatalogOpen(false);
    catalogToggle.focus();
  });

  setCatalogOpen(false);
  catalogMenu.hidden = false;
};

const initHeroSlider = () => {
  const carousel = document.querySelector('[data-carousel]');

  if (!(carousel instanceof HTMLElement)) {
    return;
  }

  const slider = carousel.querySelector('[data-hero-slider]');
  const previousButton = carousel.querySelector('.hero__arrow:not(.hero__arrow--next)');
  const nextButton = carousel.querySelector('.hero__arrow--next');
  const paginationElement = carousel.querySelector('.hero__pagination');

  if (
    !(slider instanceof HTMLElement) ||
    !(previousButton instanceof HTMLElement) ||
    !(nextButton instanceof HTMLElement) ||
    !(paginationElement instanceof HTMLElement)
  ) {
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  new Swiper(slider, {
    modules: [Navigation, Pagination, Autoplay],
    loop: true,
    speed: prefersReducedMotion ? 0 : 450,
    autoplay: prefersReducedMotion
      ? false
      : {
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
    navigation: {
      prevEl: previousButton,
      nextEl: nextButton,
      addIcons: false,
    },
    pagination: {
      el: paginationElement,
      type: 'bullets',
      clickable: true,
      bulletElement: 'button',
      bulletClass: 'hero__dot',
      bulletActiveClass: 'hero__dot--active',
    },

  });
};

const initCurrencySwitchers = () => {
  const currencySwitchers = document.querySelectorAll('[data-currency]');

  currencySwitchers.forEach((currencySwitcher) => {
    if (!(currencySwitcher instanceof HTMLElement)) {
      return;
    }

    const currencyButtons = currencySwitcher.querySelectorAll('.currency-switcher__button');

    currencyButtons.forEach((currencyButton) => {
      if (!(currencyButton instanceof HTMLButtonElement)) {
        return;
      }

      currencyButton.addEventListener('click', () => {
        currencyButtons.forEach((button) => {
          const isActive = button === currencyButton;

          button.classList.toggle('currency-switcher__button--active', isActive);
          button.setAttribute('aria-pressed', String(isActive));
        });
      });
    });
  });
};

initCatalogMenu();
initHeroSlider();
initCurrencySwitchers();

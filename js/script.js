
function initSlider(root) {
  const track = root.querySelector('.slider__track');
  const viewport = root.querySelector('.slider__viewport');

  // Сохраняем исходные карточки
  const originalSlides = Array.from(track.children);

  const base = Number(root.dataset.visible) || 3;
  const autoDelay = Number(root.dataset.auto) || 0;

  let index = 0;
  let timer = null;
  let cloneCount = 0;
  let currentVisible = 0;

  const visible = () => {
    if (window.innerWidth < 650) return 1;
    if (window.innerWidth < 950) return Math.min(2, base);
    return base;
  };

  // Создаём копии карточек в начале и конце
  function setup() {
    const v = visible();

    if (v === currentVisible) return;

    currentVisible = v;

    track.style.transition = 'none';

    // Если карточек больше, чем видимых,
    // создаём копии для бесконечной прокрутки
    cloneCount = originalSlides.length > v ? v : 0;

    const before = originalSlides
      .slice(-cloneCount)
      .map(slide => slide.cloneNode(true));

    const after = originalSlides
      .slice(0, cloneCount)
      .map(slide => slide.cloneNode(true));

    track.replaceChildren(
      ...before,
      ...originalSlides,
      ...after
    );

    index = cloneCount;

    render();

    // Применяем начальное положение без анимации
    track.offsetHeight;
    track.style.transition = '';
  }

  // Перемещение слайдера
  function render() {
    const v = visible();

    root.style.setProperty('--visible', v);

    track.style.transform =
      `translateX(${(-index * 100) / v}%)`;
  }

  // Переключение карточек
  function go(step) {
    if (cloneCount === 0) return;

    index += step;
    render();
  }

  // После анимации незаметно возвращаемся
  // с копии на настоящую карточку
  track.addEventListener('transitionend', e => {
    if (e.target !== track || e.propertyName !== 'transform') return;

    if (index >= cloneCount + originalSlides.length) {
      index = cloneCount;
    }

    if (index < cloneCount) {
      index = cloneCount + originalSlides.length - 1;
    }

    // Возвращаемся без анимации
    track.style.transition = 'none';
    render();

    track.offsetHeight;
    track.style.transition = '';
  });

  // Кнопки
  root.querySelector('.arrow--left')
    ?.addEventListener('click', () => {
      go(-1);
      restart();
    });

  root.querySelector('.arrow--right')
    ?.addEventListener('click', () => {
      go(1);
      restart();
    });

  // Автоматическая прокрутка
  function start() {
    if (autoDelay && !timer) {
      timer = setInterval(() => go(1), autoDelay);
    }
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function restart() {
    stop();
    start();
  }

  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);

  // Свайп пальцем и перетаскивание мышкой
  let startX = null;

  viewport.addEventListener('pointerdown', e => {
    startX = e.clientX;
    stop();
  });

  window.addEventListener('pointerup', e => {
    if (startX === null) return;

    const dx = e.clientX - startX;

    if (Math.abs(dx) > 40) {
      go(dx < 0 ? 1 : -1);
    }

    startX = null;
    start();
  });

  
  window.addEventListener('resize', setup);

  setup();
  start();
}

// Запускаем все слайдеры на странице
document.querySelectorAll('.slider').forEach(initSlider);

(function () {

  const audio = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle');
  let isPlaying = false;

  musicBtn.addEventListener('click', function () {
    if (isPlaying) {
      audio.pause();
      musicBtn.classList.add('muted');
    } else {
      audio.play().catch(function () {});
      musicBtn.classList.remove('muted');
    }
    isPlaying = !isPlaying;
  });

  audio.volume = 0.3;

  function tryAutoplay() {
    audio.play().then(function () {
      isPlaying = true;
      musicBtn.classList.remove('muted');
    }).catch(function () {});
  }

  document.addEventListener('click', tryAutoplay, { once: true });
  document.addEventListener('touchstart', tryAutoplay, { once: true });
  document.addEventListener('scroll', tryAutoplay, { once: true });

  const giftBtn = document.getElementById('gift-btn');
  const giftReveal = document.getElementById('gift-reveal');
  let isGiftOpen = false;

  giftBtn.addEventListener('click', function () {
    isGiftOpen = !isGiftOpen;
    if (isGiftOpen) {
      giftReveal.classList.add('open');
      giftBtn.querySelector('.gift-text').textContent = 'Close Gift';
    } else {
      giftReveal.classList.remove('open');
      giftBtn.querySelector('.gift-text').textContent = 'Special Gift';
    }
  });

  const observer = new IntersectionObserver(function (entries) {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    }
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.exhibit, .preserved-section, .gift-section, .finale').forEach(function (el) {
    observer.observe(el);
  });

  const style = document.createElement('style');
  style.textContent = `
    #gift-reveal {
      transition: max-height 1s ease, opacity 0.8s ease, padding 0.8s ease, transform 0.8s ease;
      transform: scale(0.95);
    }
    #gift-reveal.open {
      transform: scale(1);
    }
  `;
  document.head.appendChild(style);

})();

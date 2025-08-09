// Modal open
document.querySelectorAll('.modal-open').forEach(openBtn => {
  openBtn.addEventListener('click', () => {
    document.querySelector('.form_modal').classList.add('active');
  });
});

function closeModal() {
  document.querySelector('.form_modal').classList.remove('active');
}

document.querySelectorAll('.modal_close').forEach(closeBtn => {
  closeBtn.addEventListener('click', closeModal);
});

document.addEventListener('click', (e) => {
  const modal = document.querySelector('.form_modal');
  const wrap = document.querySelector('.modal_wrap');
  if (modal.classList.contains('active') && !wrap.contains(e.target) && !e.target.closest('.modal-open')) {
    closeModal();
  }
});

// Slider
var publicSlide = new Swiper(".publicSlide", {
  slidesPerView: 4,
  spaceBetween: 16,
  loop: true,
  breakpoints: {
    300: {
      slidesPerView: 1.2,
    },
    450: {
      slidesPerView: 1.5,
    },
    576: {
      slidesPerView: 2.5,
    },
    991: {
      slidesPerView: 3,
    },
    1100: {
      slidesPerView: 3.5,
    },
  },
});

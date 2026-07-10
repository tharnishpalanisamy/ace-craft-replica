  AOS.init();
const swiper = new Swiper(".productSwiper", {
    slidesPerView: 4,
    spaceBetween: 30,

    loop: true,

    autoplay: {
        delay: 1000,
        disableOnInteraction: false,
    },

    speed: 800,

    breakpoints: {
        320: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        },
        992: {
            slidesPerView: 3
        },
        1200: {
            slidesPerView: 4
        }
    }
});
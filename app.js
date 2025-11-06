let body = document.querySelector("body");

var swiper = new Swiper(".mySwiper", {
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    loop: true,

    on: {
        init: function () {
            // При старте ставим фон первого слайда
            let activeSlide = this.slides[this.activeIndex];
            let bg = activeSlide.getAttribute("data-bg");
            if (bg) body.style.background = bg;
        },
        slideChange: function () {
            // При смене слайда меняем фон body
            let activeSlide = this.slides[this.activeIndex];
            let bg = activeSlide.getAttribute("data-bg");
            if (bg) body.style.background = bg;
        }
    }
});

var swiper = new Swiper('.mySwiper', {
    direction: 'vertical',
    //  breakpoints: {
    //         576: { slidesPerView: 1, spaceBetween: 10 },
    //         768: { direction:"vertical",  slidesPerView: 1,},
    //         1032: {direction:"vertical",  slidesPerView: 1,  },
    //         1200: {direction:"vertical",  slidesPerView: 1, },
    //         1400: {direction:"vertical",  slidesPerView: 1, }
    //     },
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    effect: "fade",
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },

});
var swiperMob = new Swiper('.mySwiperMob', {
    loop: true,
    effect: "fade",
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },

});
// Second Section slider
var swiperMobCards2 = new Swiper('.mySwiperCards2', {
    // effect:"cards",
    breakpoints: {
        576: { slidesPerView: 1, spaceBetween: 20, },
        768: { slidesPerView: 1.6, spaceBetween: 10 },
        1032: { slidesPerView: 2, spaceBetween: 10 },
        1200: { slidesPerView: 3, spaceBetween: 10, }
    },
    loop: true,

});

// Third Section Slider
var mySwiperThirdSec = new Swiper('.mySwiperThirdSec', {
    breakpoints: {
        576: { slidesPerView: 2, spaceBetween: 20 },
        768: { slidesPerView: 2, spaceBetween: 20 },
        1032: { slidesPerView: 2, spaceBetween: 20, },
        1200: { slidesPerView: 4, spaceBetween: 10, }
    },
    // effect: "fade",
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },
});

// Fourth Section
var mySwiperFourthSec = new Swiper('.mySwiperFourthSec', {
    breakpoints: {
        576: { slidesPerView: 1, spaceBetween: 1 },
        768: { slidesPerView: 1.6, spaceBetween: 10 },
        1032: { slidesPerView: 2, spaceBetween: 10, },
        1200: { slidesPerView: 3, spaceBetween: 10, }
    },
    // effect: "fade",
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },
});
// fifth section
var mySwiperFifthSec = new Swiper('.mySwiperFifthSec', {
    breakpoints: {
        576: { slidesPerView: 1, spaceBetween: 10 },
        768: { slidesPerView: 1.6, spaceBetween: 10 },
        1032: { slidesPerView: 2, spaceBetween: 10, },
        1200: { slidesPerView: 3, spaceBetween: 10, }
    },
    // effect: "fade",
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },
});


// Eight section

var mySwiperEightFirstSec = new Swiper('.mySwiperEightFirst', {
    breakpoints: {
        0: { slidesPerView: 1, spaceBetween: 10 },
        576: { slidesPerView: 1, spaceBetween: 10 },
        768: { slidesPerView: 2, spaceBetween: 10 },
        1032: { slidesPerView: 2, spaceBetween: 10, },
        1200: { slidesPerView: 4, spaceBetween: 15, }
    },
    autoplay: true,

});

var mySwiperEightSecondSec = new Swiper('.mySwiperEightSecond', {
    breakpoints: {
        0: { slidesPerView: 1, spaceBetween: 10 },
        576: { slidesPerView: 1, spaceBetween: 10 },
        768: { slidesPerView: 2, spaceBetween: 10 },
        1032: { slidesPerView: 2, spaceBetween: 10, },
        1200: { slidesPerView: 4, spaceBetween: 15, }
    },
    autoplay: true,

});

// Nine SEction
var mySwiperNineSec = new Swiper('.mySwiperNinth', {
    breakpoints: {
        0: { slidesPerView: 1, spaceBetween: 10 },
        576: { slidesPerView: 2, spaceBetween: 10 },
        768: { slidesPerView: 2, spaceBetween: 10 },
        1032: { slidesPerView: 4, spaceBetween: 10, },
        1200: { slidesPerView: 4, spaceBetween: 15, }
    },
    autoplay: true,
    loop: true
});

// ====
// ==== About Section
var mySwiperAboutThird = new Swiper('.mySwiperThird', {
    // effect: "fade",
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },
    slidesPerView: 1,
    spaceBetween: 30,
    // autoplay: true,
    loop: true
});
let changeMobColor = document.getElementsByClassName("web-banners");
let changeWebColor = document.getElementsByClassName("mob-banners-sli");

let filterStyle = document.querySelectorAll(".filters");
let showSliders = document.querySelectorAll(".eight-dibba");
filterStyle.forEach(element => {
    element.addEventListener('click', (e) => {
        e.preventDefault();
        element.style.backgroundColor = '#161313';
        element.style.color = '#ffffff';
        const selected = element.dataset.category;
        showSliders.forEach(slides => {
            if (selected === "All" || selected === slides.dataset.category) {
                slides.classList.remove("hide");
                slides.classList.add("show");
            }
            else {
                slides.classList.remove("show");
                slides.classList.add("hide");
            }
        });
        // else if(selected === )
    });
});
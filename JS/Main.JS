$('.owl-carousel').owlCarousel({
    loop: true,
    margin: 10,
    responsiveClass: true,
    autoplay: true,
    autoplayTimeout: 2000,
    responsive: {
        0: {
            items: 1,
            nav: false,
            loop: true,

        },
        600: {
            items: 3,
            nav: false,
            loop: true
        },
        1000: {
            items: 3,
            nav: false,
            loop: true

        }
    }
})

$(document).ready(function() {

    $('.ahmed').counterUp({
        delay: 10,
        time: 1000
    });
});

let span = document.querySelector(".up");

window.onscroll = function() {

    this.scrollY >= 720 ? span.classList.add("show") : span.classList.remove("show");
};

span.onclick = function() {
    window.scrollTo({
        top: 0,

        behavior: "smooth",
    });
};
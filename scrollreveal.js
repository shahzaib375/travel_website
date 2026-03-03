const sr = ScrollReveal({
    distance: "25px",
    duration: 1000,
    easing: "ease-out",
});

// Base
sr.reveal('.small-title') 
sr.reveal('.title',{delay:250}) 
sr.reveal('.desc',{delay:500}) 
// Home
sr.reveal('.home_content-btn',{delay:750}) 
sr.reveal('.home-cards .home-card',{delay:500,interval:500}) 

// About
sr.reveal('.about-stats .about-stat',{delay:750}) 
sr.reveal('.about-cards .about-card',{delay:700,interval:250}) 

// Destinations
sr.reveal('.destination_content-btn',{delay:700})
sr.reveal('.swiper',{delay:500})

// Services
sr.reveal('.service-man-img',{delay:2000})
sr.reveal('.service_cards .service-card',{delay:700, interval:500})

// Subscribe

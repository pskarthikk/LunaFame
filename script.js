// ===========================
// COUNTER ANIMATION
// ===========================

const counters =
document.querySelectorAll(".counter");

const counterObserver =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter =
entry.target;

const target =
parseInt(counter.dataset.target);

let current = 0;

const increment =
target / 100;

const updateCounter = () => {

current += increment;

if(current < target){

counter.innerText =
Math.floor(current);

requestAnimationFrame(
updateCounter
);

}
else{

counter.innerText =
target;

}

};

updateCounter();

}

});

},{
threshold:0.5
});

counters.forEach(counter=>{

counterObserver.observe(counter);

});


// ===========================
// TESTIMONIAL SLIDER
// ===========================

const testimonials = [

"★★★★★ Amazing atmosphere and world-class food.",

"★★★★★ Best dining experience we have ever had.",

"★★★★★ Outstanding service and unforgettable flavors.",

"★★★★★ Every dish felt like a masterpiece.",

"★★★★★ Elegant ambiance and exceptional hospitality."

];

let currentTestimonial = 0;

const testimonialBox =
document.getElementById(
"testimonialText"
);

setInterval(()=>{

currentTestimonial++;

if(
currentTestimonial >=
testimonials.length
){

currentTestimonial = 0;

}

testimonialBox.style.opacity = 0;

setTimeout(()=>{

testimonialBox.innerText =
testimonials[currentTestimonial];

testimonialBox.style.opacity = 1;

},500);

},4000);


// ===========================
// SCROLL REVEAL
// ===========================

const revealElements =
document.querySelectorAll(

".card, .chef-image, .chef-text, .gallery-grid img, .stats div"

);

const revealObserver =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity = "1";

entry.target.style.transform =
"translateY(0px)";

}

});

},{
threshold:0.2
});

revealElements.forEach(el=>{

el.style.opacity = "0";

el.style.transform =
"translateY(50px)";

el.style.transition =
"all 1s ease";

revealObserver.observe(el);

});


// ===========================
// MENU CARD 3D EFFECT
// ===========================

document.querySelectorAll(".card")
.forEach(card=>{

card.addEventListener(
"mousemove",
e=>{

const rect =
card.getBoundingClientRect();

const x =
e.clientX - rect.left;

const y =
e.clientY - rect.top;

const rotateY =
(x - rect.width/2) / 15;

const rotateX =
-(y - rect.height/2) / 15;

card.style.transform =
`
perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.05)
`;

});

card.addEventListener(
"mouseleave",
()=>{

card.style.transform =
"perspective(1000px) rotateX(0deg) rotateY(0deg)";

});

});


// ===========================
// NAVBAR SHADOW ON SCROLL
// ===========================

window.addEventListener(
"scroll",
()=>{

const header =
document.querySelector("header");

if(window.scrollY > 50){

header.style.boxShadow =
"0 10px 30px rgba(0,0,0,.4)";

}
else{

header.style.boxShadow =
"none";

}

});


// ===========================
// HERO BUTTON
// ===========================

const heroButton =
document.querySelector(
".hero button"
);

heroButton.addEventListener(
"click",
()=>{

document.querySelector(
"#contact"
).scrollIntoView({

behavior:"smooth"

});

});


// ===========================
// FLOATING GALLERY EFFECT
// ===========================

document.querySelectorAll(
".gallery-grid img"
).forEach(image=>{

image.addEventListener(
"mouseenter",
()=>{

image.style.transform =
"scale(1.05) rotate(1deg)";

});

image.addEventListener(
"mouseleave",
()=>{

image.style.transform =
"scale(1) rotate(0deg)";

});

});


// ===========================
// FORM DEMO
// ===========================

const form =
document.querySelector("form");

form.addEventListener(
"submit",
e=>{

e.preventDefault();

alert(
"Thank you for your reservation request. We will contact you shortly."
);

form.reset();

});


// ===========================
// HERO TEXT ANIMATION
// ===========================

const heroTitle =
document.querySelector(
".hero-content h1"
);

heroTitle.style.opacity = 0;

setTimeout(()=>{

heroTitle.style.transition =
"1.5s ease";

heroTitle.style.opacity = 1;

},500);
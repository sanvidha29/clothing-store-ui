// ==========================
// HERO POPUP ANIMATION
// ==========================
const tl = gsap.timeline({ repeat: -1  });

function animateItem(selector, rotateVal) {
  tl.fromTo(selector,
    { opacity: 0, y: 100, scale: 0.5 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: "back.out(1.7)"
    }
  )
  .to(selector, {
    y: -30,
    rotation: rotateVal,
    duration: 0.6,
    ease: "power2.out"
  })
  .to(selector, {
    opacity: 0,
    duration: 0.5
  });
}

animateItem(".tshirt", 10);
animateItem(".dress", -10);
animateItem(".jeans", 8);
animateItem(".skirt", -8);


// ==========================
// CIRCULAR ROTATION
// ==========================
const images = document.querySelectorAll(".c-img");
const radius = 120;

let angle = 0;

function animateCarousel() {

  images.forEach((img, i) => {

    const currentAngle = angle + (i * (Math.PI * 2 / images.length));

    const x = Math.cos(currentAngle) * radius;
    const y = Math.sin(currentAngle) * radius;

    const scale = 0.8 + (y + radius) / (2 * radius);
    const opacity = 0.5 + (y + radius) / (2 * radius);
    const zIndex = Math.round(scale * 10);

    gsap.to(img, {
      x: x,
      y: y,
      scale: scale,
      opacity: opacity,
      duration: 0.6,
      ease: "power2.out"
    });

  });

  angle += 0.02;
  requestAnimationFrame(animateCarousel);
}

animateCarousel();


// ==========================
// CUSTOM CURSOR (PRO)
// ==========================
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // dot = instant
  gsap.set(dot, {
    x: mouseX,
    y: mouseY
  });
});

// smooth ring follow
function animateCursor() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;

  gsap.set(ring, {
    x: ringX,
    y: ringY
  });

  requestAnimationFrame(animateCursor);
}

animateCursor();



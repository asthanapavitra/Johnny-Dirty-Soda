const slides = [
  {
    id: "01",
    title: "YOUR ONE STOP <br> FLAVOR SHOP",
    color: "#f3f4f6", // Light gray/White for Coke
    textColor: "#333",
    mainImg: "lemon soda.avif",
    fruitImg: "coke.avif",
    packet: "packet.webp",
  },
  {
    id: "02",
    title: "YOUR EXOTIC <br> FLAVOR TRIP",
    color: "#f97316", // Orange
    textColor: "#fff",
    mainImg: "orange-soda.avif",
    fruitImg: "orange1.avif",
    packet: "packet.webp",
  },
  {
    id: "03",
    title: "YOUR ONE STOP <br> FLAVOR FIX",
    color: "#e11d48", // Strawberry Red
    textColor: "#fff",
    mainImg: "strawberry-soda.avif",
    fruitImg: "strawberry.avif",
    packet: "packet.webp",
  },
];

let index = 1; // Start at Orange (02)

function nextSlide() {
  index = (index + 1) % slides.length;
  const data = slides[index];

  // 1. Change Background Color
  gsap.to("#body-bg", { backgroundColor: data.color, duration: 0.8 });

  // 2. Animate Background Text & Number
  gsap.to(["#bg-text", "#bg-number"], {
    y: -1000,
    
    duration: 0.6,
    stagger: 0.1,
    onComplete: () => {
      document.getElementById("bg-text").innerHTML = data.title;
      document.getElementById("bg-number").innerText = data.id;
      gsap.to(["#bg-text", "#bg-number"], { y: 0, duration: 0.5 });

      // Handle Dark vs Light text for the Coke slide
      document.getElementById("bg-text").style.color =
        data.textColor === "#333" ? "rgba(0,0,0,0.2)" : "#fff";
    },
  });

  // 3. Animate Main Bottle
  gsap.to("#main-drink", {
    scale: 0.7,
    opacity: 0,
    y: -1000,
    rotate:40,
    duration: 0.6,
    onComplete: () => {
      document.getElementById("main-drink").src = data.mainImg;
      gsap.to("#main-drink", {
        scale: 1,
        opacity: 1,
        y: 0,
        rotate:20,
        duration: 0.6,
        ease: "back.out(1.7)",
      });
    },
  });

  // 4. Update Fruits
  gsap.to(["#fruit-left", "#fruit-right", "#fruit-bottom"], {
    scale: 0,
   y:-1000,
    duration: 0.6,
    onComplete: () => {
      document.getElementById("fruit-left").src = data.fruitImg;
      document.getElementById("fruit-right").src = data.fruitImg;
      document.getElementById("fruit-bottom").src = data.fruitImg;
      gsap.to(["#fruit-left", "#fruit-right", "#fruit-bottom"], {
        scale: 1,
        opacity: 1,
        duration: 0.5,
      });
    },
  });
}
setInterval(nextSlide, 3000);


// Initial floating animation for fruits
gsap.to("#fruit-left", {
  y: 20,
  duration: 2,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});
gsap.to("#fruit-right", {
  y: -30,
  duration: 2.5,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});

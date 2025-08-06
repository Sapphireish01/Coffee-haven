const slider = document.getElementById("bestsellers");
const slideLeft = document.getElementById("slideLeft");
const slideRight = document.getElementById("slideRight");

const itemWidth = 292 + 24; // Item width + margin
const visibleItems = 4;     // Adjust if you show different number of items
let scrollIndex = 0;
let autoSlideInterval;

const maxIndex = slider.children.length - visibleItems;

function moveSlider() {
  slider.style.transform = `translateX(-${scrollIndex * itemWidth}px)`;
}

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    if (scrollIndex < maxIndex) {
      scrollIndex += 1;
    } else {
      scrollIndex = 0; // jump back to start
    }
    moveSlider();
  }, 3000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

slideRight.addEventListener("click", () => {
  if (scrollIndex < maxIndex) {
    scrollIndex += 1;
  } else {
    scrollIndex = 0;
  }
  moveSlider();
  resetAutoSlide();
});

slideLeft.addEventListener("click", () => {
  if (scrollIndex > 0) {
    scrollIndex -= 1;
  } else {
    scrollIndex = maxIndex;
  }
  moveSlider();
  resetAutoSlide();
});

startAutoSlide();

const mobileMenuButton = document.getElementById('mobileMenuButton');
const closeMenuButton = document.getElementById('closeMenuButton');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.remove('hidden');
});

closeMenuButton.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
});
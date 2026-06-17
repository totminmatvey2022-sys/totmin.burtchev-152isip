document.addEventListener('DOMContentLoaded', function() {
const sliders = document.querySelectorAll('.slider');
sliders.forEach(function(slider) {
const slides = slider.querySelectorAll('.slider-slide');
const prevBtn = slider.querySelector('.slider-prev');
const nextBtn = slider.querySelector('.slider-next');
const dotsContainer = slider.querySelector('.slider-dots');
let currentSlide = 0;
slides.forEach(function(slide, index) {
const dot = document.createElement('span');
dot.className = 'slider-dot';
if (index === 0) dot.classList.add('active');
dot.addEventListener('click', function() {
goToSlide(index);
});
dotsContainer.appendChild(dot);
});
const dots = slider.querySelectorAll('.slider-dot');
function goToSlide(index) {
slides[currentSlide].classList.remove('active');
dots[currentSlide].classList.remove('active');
currentSlide = index;
if (currentSlide >= slides.length) currentSlide = 0;
if (currentSlide < 0) currentSlide = slides.length - 1;
slides[currentSlide].classList.add('active');
dots[currentSlide].classList.add('active');
}
prevBtn.addEventListener('click', function() {
goToSlide(currentSlide - 1);
});
nextBtn.addEventListener('click', function() {
goToSlide(currentSlide + 1);
});
});
});
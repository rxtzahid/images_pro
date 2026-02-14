let images = [
  "images/1.jpg",
  "images/2.jpg",
];

let currentIndex = 0;
let sliderImage = document.getElementById("sliderImage");

function nextImage() {
  currentIndex++;
  if (currentIndex >= images.length) {
    currentIndex = 0;
  }
  sliderImage.src = images[currentIndex];
}

function prevImage() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }
  sliderImage.src = images[currentIndex];
}

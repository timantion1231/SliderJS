const projects = [
  {
    image: "images/slider_img_1.jpg",
    name: "rostov-on-don, admiral",
    city: "Rostov-on-Don<br>LCD admiral",
    area: "81 m2",
    time: "3.5 months",
    cost: "Upon request"
  },
  {
    image: "images/slider_img_2.jpg",
    name: "sochi thieves",
    city: "Sochi<br>Thieves Residence",
    area: "105 m2",
    time: "4 months",
    cost: "Upon request"
  },
  {
    image: "images/slider_img_3.jpg",
    name: "rostov-on-don patriotic",
    city: "Rostov-on-Don<br>Patriotic Complex",
    area: "93 m2",
    time: "3 months",
    cost: "Upon request"
  }
];

let currentIndex = 0;

function initSlider() {
  createNav();
  createSlides();
  createDots();
  setupControls();
  updateProjectInfo();
}

function createNav() {
  const navContainer = document.querySelector('.project_nav');
  navContainer.innerHTML = '';
  
  projects.forEach((project, index) => {
    const navItem = document.createElement('div');
    navItem.className = `nav_item ${index === 0 ? 'active' : ''}`;
    navItem.textContent = project.name;
    navItem.dataset.index = index;
    navItem.addEventListener('click', () => goToSlide(index));
    navContainer.appendChild(navItem);
  });
}

function createSlides() {
  const sliderContainer = document.querySelector('.image_slider');
  sliderContainer.innerHTML = '';
  
  projects.forEach((project, index) => {
    const slide = document.createElement('div');
    slide.className = `slide ${index === 0 ? 'active' : ''}`;
    slide.style.backgroundImage = `url(${project.image})`;
    slide.dataset.index = index;
    sliderContainer.appendChild(slide);
  });
}

function createDots() {
  const dotsContainer = document.querySelector('.dots_container');
  dotsContainer.innerHTML = '';
  
  projects.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = `dot ${index === 0 ? 'active' : ''}`;
    dot.dataset.index = index;
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
}

function setupControls() {
  const leftArrow = document.querySelector('.arrow_left');
  const rightArrow = document.querySelector('.arrow_right');
  
  leftArrow.addEventListener('click', () => {
    const newIndex = currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  });
  
  rightArrow.addEventListener('click', () => {
    const newIndex = currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  });
}

function goToSlide(index) {
  currentIndex = index;
  
  const slides = document.querySelectorAll('.slide');
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
  
  const navItems = document.querySelectorAll('.nav_item');
  navItems.forEach(item => item.classList.remove('active'));
  navItems[index].classList.add('active');
  
  const dots = document.querySelectorAll('.dot');
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
  
  updateProjectInfo();
}

function updateProjectInfo() {
  const project = projects[currentIndex];
  const descriptions = document.querySelectorAll('.description');
  
  descriptions[0].innerHTML = project.city;
  descriptions[1].textContent = project.area;
  descriptions[2].textContent = project.time;
  descriptions[3].textContent = project.cost;
}

document.addEventListener('DOMContentLoaded', initSlider);
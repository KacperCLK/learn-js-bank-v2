const slides = document.querySelectorAll('.slide');
const slider = document.querySelector('.slider');
const btnLeft = document.querySelector('.slider__btn--left');
const btnRight = document.querySelector('.slider__btn--right');
const dotContainer = document.querySelector('.dots')

let curSlide = 0, mov;
const maxSlide = slides.length;
const shownSlides = 6;

// For draging
let isDragging = false;
let offsetX, offsetY, movement, slideToMove;
const sliderWidth = slider.clientWidth;

////////////////////////////////////////////////////////////
// Basic functions
const goToSlide = function (slide) {
    curSlide = slide;
    slides.forEach((s, i) => {
        s.style.transform = `translateX(${100 * (i - curSlide)}%)`;
    });

    if (shownSlides === 1) activateDot(slide);
};

const nextSlide = function () {
    if (curSlide == maxSlide - shownSlides) {
        curSlide = 0;
    }else{
        curSlide ++;
    }
    goToSlide(curSlide);
}

const prevSlide = function () {
    if (curSlide == 0) {
        curSlide = maxSlide - shownSlides;
    }else{
        curSlide --;
    }
    goToSlide(curSlide);
}

const createDots = function () {
    slides.forEach((_, i) => {
        dotContainer.insertAdjacentHTML('beforeend', `<button class="dots__dot" data-slide="${i}"></button>`)
    })
}

const activateDot = function(slide) {
    document.querySelectorAll('.dots__dot').forEach(dot => dot.classList.remove('dots__dot--active'));
    const a = document.querySelector(`.dots__dot[data-slide="${slide}"]`).classList.add('dots__dot--active');
};

////////////////////////////////////////////////////////////
// Dragging

// Calculet how many slides should be moved - used in stopDragging
function roundNumber(num) {
    let result = num / 100;
    
    if (result > 0) result = Math.ceil(result);
    else result = Math.floor(result);
    
    return -result;
}

// Set images in slider to indraggable
const innerImages = slider.querySelectorAll('img');
innerImages.forEach(img => {
    img.setAttribute('draggable', false);
});

// Start dragging
function startDrag(e) {
    isDragging = true;
    offsetX = e.clientX - slides[0].offsetLeft;
}

// Move all slides
function drag(e) {
    if (isDragging) {
        slides.forEach((s, i) => {
            movement = (e.clientX - offsetX)/5
            s.style.transition = 'none'; // Temporary remove transition from slides that slides move properly under mouse dragging 
            s.style.transform = `translateX(${100 * (i - curSlide) + movement}%)`;
        });
    }
}

// Stop dragging and move slides to begining of slider
function stopDrag() {
    isDragging = false;
    slideToMove = roundNumber(movement);

    slides.forEach(s => s.style.transition = 'transform 1s'); // Turn transision back on

    if (movement < 0) {
        // This if is nessecery when someone reach end
        if (curSlide + slideToMove >= maxSlide - shownSlides) {
            goToSlide(maxSlide - shownSlides)
            return
        }

        for (let i = 0; i < slideToMove; i++) nextSlide(slideToMove);
    }
    else {
        // This if is nessecery when someone reach beninging
        if (curSlide <= 0) {
            goToSlide(0)
            return
        }

        for (let i = 0; i > roundNumber(movement); i--) {        
            prevSlide(roundNumber(movement));
        }
    }
}

////////////////////////////////////////////////////////////
// Init all
const init = function () {
    if (shownSlides === 1) createDots(); //If there is more the 1 slide, dots are useless

    goToSlide(0);

    slides.forEach(slide => {
        slide.style.width = 100/shownSlides + `%`;
    });
}

init();

////////////////////////////////////////////////////////////
// Event handlers
btnRight.addEventListener('click', nextSlide);
btnLeft.addEventListener('click', prevSlide);

dotContainer.addEventListener('click', function(e){
    if (e.target.classList.contains('dots__dot')) {
        const { slide } = e.target.dataset;
        goToSlide(slide);
    }
});

// Event handlers for dragging
slides.forEach(s => {
    s.addEventListener('mousedown', startDrag);
    s.addEventListener('mousemove', drag);
    s.addEventListener('mouseup', stopDrag);
});

// // Event handlers for touch dragging
// slider.addEventListener('touchstart', startDrag);
// slider.addEventListener('touchmove', drag);
// slider.addEventListener('touchend', stopDrag);
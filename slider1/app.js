// Guard: original hero slider may not be present
const setupHeroSlider = () => {
    let items = document.querySelectorAll('.slider .list .item');
    let prevBtn = document.getElementById('prev');
    let nextBtn = document.getElementById('next');
    if(!items.length || !prevBtn || !nextBtn) return;
    let lastPosition = items.length - 1;
    let firstPosition = 0;
    let active = 0;
    nextBtn.onclick = () => { active = active + 1; setSlider(); }
    prevBtn.onclick = () => { active = active - 1; setSlider(); }
    const setSlider = () => {
        let oldActive = document.querySelector('.slider .list .item.active');
        if(oldActive) oldActive.classList.remove('active');
        items[active].classList.add('active');
        nextBtn.classList.remove('d-none');
        prevBtn.classList.remove('d-none');
        if(active == lastPosition) nextBtn.classList.add('d-none');
        if(active == firstPosition) prevBtn.classList.add('d-none');
    }
    setSlider();
    const setDiameter = () => {
        let slider = document.querySelector('.slider');
        if(!slider) return;
        let widthSlider = slider.offsetWidth;
        let heightSlider = slider.offsetHeight;
        let diameter = Math.sqrt(Math.pow(widthSlider, 2) + Math.pow(heightSlider, 2));
        document.documentElement.style.setProperty('--diameter', diameter+'px');
    }
    setDiameter();
    window.addEventListener('resize', setDiameter);
}
setupHeroSlider();

// About hero: load city.svg and setup scroll animations
function loadSVG () {
    fetch("city.svg")
    .then((response) => { return response.text();})
    .then((svg) => {
        const bg = document.getElementById('bg_city');
        if(!bg) return;
        bg.innerHTML = svg;
        const s = document.querySelector('#bg_city svg');
        if(s) s.setAttribute("preserveAspectRatio", "xMidYMid slice");
        setAnimationScroll();
    })
}
function setAnimationScroll () {
    if(typeof gsap === 'undefined' || !document.getElementById('bg_city')) return;
    gsap.registerPlugin(ScrollTrigger);
    let runAnimation = gsap.timeline({
        scrollTrigger: {
            trigger: "#bg_city",
            start: "top top",
            end: "+=1000",
            scrub: true,
            pin: true
        }
    });
    runAnimation.add([
        gsap.to("#bg_city svg", 2, { scale: 1.5 }),
        gsap.to("#full_city", 2, { opacity: 0 })
    ])
    .add([
        gsap.to("#building_top", 2, { y: -200, opacity: 0 }),
        gsap.to("#wall_side", 2, { x: -200, opacity: 0 }),
        gsap.to("#wall_front", 2, { x: 200, y: 200, opacity: 0 })
    ])
    .add([
        gsap.to("#interior_wall_side", 2, { x: -200, opacity: 0 }),
        gsap.to("#interior_wall_top", 2, { y: -200, opacity: 0 }),
        gsap.to("#interior_wall_side_2", 2, { opacity: 0 }),
        gsap.to("#interior_wall_front", 2, { opacity: 0 })
    ]);
}
loadSVG();
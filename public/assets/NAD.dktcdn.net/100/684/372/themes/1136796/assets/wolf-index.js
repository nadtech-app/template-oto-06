/*Slider*/
function wolfSplitTextAnimation() {
    const textTargets = document.querySelectorAll('.wolf-slider-content .small-title, .wolf-slider-content .big-title');
    textTargets.forEach(target => {
        const innerSpan = target.querySelector('span');
        if (!innerSpan || target.classList.contains('text-splitted')) return;
        const rawText = innerSpan.innerText.trim();
        const words = rawText.split(/\s+/);
        let newHTML = '';
        words.forEach((word, index) => {
            const delay = index * 0.08; 
            newHTML += `<span class="animated-word" style="animation-delay: ${delay}s;">${word}</span> `;
        });
        target.innerHTML = newHTML;
        target.classList.add('text-splitted');
    });
}
wolfSplitTextAnimation();
var swiper_slider = new Swiper(".main-slider", {
	effect: 'fade',
	fadeEffect: {
		crossFade: true
	},
	slidesPerView: 1,
	mousewheel: false,
	navigation: {
		nextEl: ".main-slider .swiper-button-next",
		prevEl: ".main-slider .swiper-button-prev",
	},
	autoplay: {
		delay: 5000,
		disableOnInteraction: false
	},
	pagination: {
		el: ".main-slider .swiper-pagination",
		clickable: true
	}
}); 
/*End Slider*/
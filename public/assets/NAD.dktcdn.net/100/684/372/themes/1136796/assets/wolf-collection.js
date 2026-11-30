document.addEventListener('DOMContentLoaded', function() {
    const openFilterButton = document.querySelector('.wolf-filter-mobile');
    const filterPanel = document.querySelector('.wolf-filter-scroll');
    const closeFilterButton = document.querySelector('.wolf-close-filter-mobile');

    if (openFilterButton && filterPanel && closeFilterButton) {
        let backdropElement = null;

        function openFilter() {
            if (!backdropElement) {
                backdropElement = document.createElement('div');
                backdropElement.className = 'filter-backdrop';
                backdropElement.addEventListener('click', closeFilter);
                document.body.appendChild(backdropElement);
            }
            filterPanel.classList.add('active');
            backdropElement.classList.add('active');
            document.body.classList.add('filter-is-open');
        }

        function closeFilter() {
            filterPanel.classList.remove('active');
            if (backdropElement) {
                backdropElement.classList.remove('active');
            }
            document.body.classList.remove('filter-is-open');
        }

        openFilterButton.addEventListener('click', function(e) {
            e.stopPropagation();
            openFilter();
        });

        closeFilterButton.addEventListener('click', closeFilter);

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && filterPanel.classList.contains('active')) {
                closeFilter();
            }
        });
    }

    const filterTitles = document.querySelectorAll('.wolf-filter-scroll .aside-item .aside-title');

    if (filterTitles.length > 0) {
        filterTitles.forEach(title => {
            title.addEventListener('click', function() {
                const currentItem = this.closest('.aside-item');
                if (!currentItem) return;
                currentItem.classList.toggle('active');
            });
        });
    }
});
var swiper_slider = new Swiper('.collections-img-slider', {
	slidesPerView: 2,
	loop: false,
	spaceBetween: 10,
	autoplay: false,
	navigation: {
		nextEl: '.collections-img-slider .swiper-button-next',
		prevEl: '.collections-img-slider .swiper-button-prev',
	},
	pagination: {
		el: ".collections-img-slider .swiper-pagination",
		type: "progressbar",
	},
	breakpoints: {
		320: { slidesPerView: 1, spaceBetween: 10 },
		768: { slidesPerView: 2, spaceBetween: 10 },
		992: { slidesPerView: 2, spaceBetween: 10 },
		1200: { slidesPerView: 2, spaceBetween: 10 }
	}
});
var swiper_slider = new Swiper('.wolf-sale-swiper', {
	slidesPerView: 4,
	loop: false,
	spaceBetween: 10,
	autoplay: false,
	navigation: {
		nextEl: '.wolf-sale-swiper .swiper-button-next',
		prevEl: '.wolf-sale-swiper .swiper-button-prev',
	},
	pagination: {
		el: ".wolf-sale-swiper .swiper-pagination",
		type: "progressbar",
	},
	breakpoints: {
		320: { slidesPerView: 2, spaceBetween: 10 },
		768: { slidesPerView: 3, spaceBetween: 10 },
		992: { slidesPerView: 4, spaceBetween: 15 },
		1200: { slidesPerView: 4, spaceBetween: 15 }
	}
});
var swiper_slider = new Swiper('.wolf-article-img-swiper', {
	slidesPerView: 4,
	loop: false,
	spaceBetween: 10,
	autoplay: false,
	navigation: {
		nextEl: '.wolf-article-img-swiper .swiper-button-next',
		prevEl: '.wolf-article-img-swiper .swiper-button-prev',
	},
	breakpoints: {
		320: { slidesPerView: 2, spaceBetween: 8 },
		768: { slidesPerView: 3, spaceBetween: 10 },
		992: { slidesPerView: 3, spaceBetween: 10 },
		1200: { slidesPerView: 3, spaceBetween: 10 }
	}
});
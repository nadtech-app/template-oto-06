document.addEventListener('DOMContentLoaded', function () {
    const contentContainer = document.querySelector('.wolf-template-content');
    const originalTocContainer = document.querySelector('#table-of-contents');
    const originalTocWrapper = document.querySelector('.wolf-article-toc');
    const quickTocMenu = document.getElementById('quick-toc-menu');
    const quickTocCurrent = document.getElementById('quick-toc-current');
    const quickTocToggle = document.getElementById('quick-toc-toggle');
    const quickTocList = document.getElementById('quick-toc-list');
    if (!contentContainer || !originalTocContainer || !quickTocMenu) return;
    const headings = Array.from(contentContainer.querySelectorAll('h2, h3, h4, h5'));
    if (headings.length === 0) {
        originalTocContainer.style.display = 'none';
        return;
    }
    let tocHTML = '<h3 class="h4">Nội dung bài viết</h3><ul class="toc-list">';
    let currentLevel = 2;
    headings.forEach((heading, index) => {
        const level = parseInt(heading.tagName.replace('H', ''));
        if (!heading.id) {
            heading.id = `heading-${index + 1}`;
        }
        if (level > currentLevel) tocHTML += '<ul>'.repeat(level - currentLevel);
        else if (level < currentLevel) tocHTML += '</ul>'.repeat(currentLevel - level);
        currentLevel = level;
        tocHTML += `<li class="toc-item toc-level-${level}"><a href="#${heading.id}" title="${heading.textContent}">${heading.textContent}</a></li>`;
    });
    tocHTML += '</ul>'.repeat(currentLevel - 1);
    originalTocContainer.innerHTML = tocHTML;
    const tocListClone = originalTocContainer.querySelector('.toc-list').cloneNode(true);
    quickTocList.appendChild(tocListClone);
    const smoothScrollTo = (targetId) => {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            const headerOffset = 110;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };
    document.querySelectorAll('.toc-list a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            smoothScrollTo(targetId);
            if(quickTocMenu.classList.contains('open')) {
                quickTocMenu.classList.remove('open');
            }
        });
    });
    quickTocToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        quickTocMenu.classList.toggle('open');
    });
    quickTocCurrent.addEventListener('click', (e) => {
        e.stopPropagation();
        quickTocMenu.classList.toggle('open');
    });
    const headerOffset = 120;
    const allTocLiElements = document.querySelectorAll('.toc-list li');
    const updateOnScroll = () => {
        if (originalTocWrapper) {
            const tocBottomPosition = originalTocWrapper.getBoundingClientRect().bottom;
            if (tocBottomPosition < 0) {
                quickTocMenu.classList.add('show');
            } else {
                quickTocMenu.classList.remove('show');
                quickTocMenu.classList.remove('open');
            }
        }
        let currentActiveId = '';
        headings.forEach(heading => {
            if (heading.getBoundingClientRect().top - headerOffset <= 0) {
                currentActiveId = heading.id;
            }
        });
        
        let activeText = "Nội dung bài viết";
        allTocLiElements.forEach(li => {
            const link = li.querySelector('a');
            const href = link.getAttribute('href');
            if (href === `#${currentActiveId}`) {
                li.classList.add('active');
                activeText = link.textContent;
            } else {
                li.classList.remove('active');
            }
        });
        quickTocCurrent.textContent = activeText;
    };
    const throttle = (func, limit) => {
        let inThrottle;
        return function() {
            if (!inThrottle) {
                func.apply(this, arguments);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    };
    window.addEventListener('scroll', throttle(updateOnScroll, 100));
    updateOnScroll();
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
		992: { slidesPerView: 4, spaceBetween: 10 },
		1200: { slidesPerView: 4, spaceBetween: 10 }
	}
});
document.addEventListener('DOMContentLoaded', function() {
	const header = document.querySelector('.wolf-header');
	const openButton = document.querySelector('.wolf-category-mobile-button');
	const iconUse = openButton.querySelector('use');
	const mobileMenu = document.getElementById('mobileMenu');
	const backdrop = document.getElementById('menuBackdrop');

	if (!openButton || !mobileMenu || !backdrop) {
		console.error("Lỗi: Không tìm thấy các thành phần menu mobile.");
		return;
	}

	const toggleMenu = () => {
		const isActive = mobileMenu.classList.contains('is-active');

		if (isActive) {
			mobileMenu.classList.remove('is-active');
			backdrop.classList.remove('is-active');
			document.body.style.overflow = '';

			iconUse.setAttribute('xlink:href', '#icon-category');
			iconUse.setAttribute('href', '#icon-category');
			setTimeout(() => {
				if (!mobileMenu.classList.contains('is-active')) {
					mobileMenu.style.removeProperty('top');
					mobileMenu.style.removeProperty('height');
					backdrop.style.removeProperty('top');
					backdrop.style.removeProperty('height');
				}
			}, 300);

		} else {
			const sPopup = document.getElementById('search-popup');
			const sBackdrop = document.getElementById('search-backdrop');
			if (sPopup && sPopup.classList.contains('show')) {
				sPopup.classList.remove('show');
				if (sBackdrop) sBackdrop.classList.remove('show');
			}
			const headerBottom = header.getBoundingClientRect().bottom;
			const topPosition = headerBottom > 0 ? headerBottom : 0;

			mobileMenu.style.setProperty('top', topPosition + 'px', 'important');
			mobileMenu.style.setProperty('height', `calc(100vh - ${topPosition}px)`, 'important');

			backdrop.style.setProperty('top', topPosition + 'px', 'important');
			backdrop.style.setProperty('height', `calc(100vh - ${topPosition}px)`, 'important');

			mobileMenu.classList.add('is-active');
			backdrop.classList.add('is-active');
			document.body.style.overflow = 'hidden'; 

			iconUse.setAttribute('xlink:href', '#icon-close');
			iconUse.setAttribute('href', '#icon-close');
		}
	};

	openButton.addEventListener('click', toggleMenu);
	backdrop.addEventListener('click', toggleMenu);

	const listItemsHasSubmenu = mobileMenu.querySelectorAll('.nav-has-sub-menu, .nav-second-menu-has-sub');
	listItemsHasSubmenu.forEach(li => {
		const anchor = li.querySelector(':scope > a');
		const icon = anchor ? anchor.querySelector('.icon') : null;
		const submenu = li.querySelector(':scope > ul, :scope > .wolf-mega-content');

		if (icon && submenu) {
			icon.addEventListener('click', function(e) {
				if (window.innerWidth < 992) {
					e.preventDefault();
					e.stopPropagation();

					anchor.classList.toggle('is-open');
					submenu.classList.toggle('submenu-is-active');
				}
			});
		}
	});

	const megaHeaderLinks = mobileMenu.querySelectorAll('.mega-header-link');
	megaHeaderLinks.forEach(block => {
		const titleAnchor = block.querySelector('.wolf-mega-title');
		const icon = titleAnchor ? titleAnchor.querySelector('.icon') : null; 
		const subList = block.querySelector('.level1');

		if (icon && subList) {
			icon.addEventListener('click', function(e) {
				if (window.innerWidth < 992) {
					e.preventDefault(); 
					e.stopPropagation();

					titleAnchor.classList.toggle('is-open');
					subList.classList.toggle('submenu-is-active');
				}
			});
		}
	});

	window.addEventListener('resize', function() {
		if (mobileMenu.classList.contains('is-active')) {
			if (window.innerWidth >= 992) {
				mobileMenu.classList.remove('is-active');
				backdrop.classList.remove('is-active');
				document.body.style.overflow = '';
				iconUse.setAttribute('xlink:href', '#icon-category');
				iconUse.setAttribute('href', '#icon-category');
				mobileMenu.style.removeProperty('top');
				mobileMenu.style.removeProperty('height');
				backdrop.style.removeProperty('top');
				backdrop.style.removeProperty('height');
			} else {
				const headerBottom = header.getBoundingClientRect().bottom;
				const topPosition = headerBottom > 0 ? headerBottom : 0;
				mobileMenu.style.setProperty('top', topPosition + 'px', 'important');
				mobileMenu.style.setProperty('height', `calc(100vh - ${topPosition}px)`, 'important');
				backdrop.style.setProperty('top', topPosition + 'px', 'important');
				backdrop.style.setProperty('height', `calc(100vh - ${topPosition}px)`, 'important');
			}
		}
	});
});
document.addEventListener('DOMContentLoaded', function() {
	const navContainer = document.querySelector('.wolf-bottom-header-content');
	if (!navContainer) return;
	const scrollContainer = navContainer.querySelector('.scroll-container');
	const secondNav = navContainer.querySelector('.second-nav');
	const arrows = navContainer.querySelector('.wolf-navigation-arrows');
	const prevBtn = arrows ? arrows.querySelector('.prev') : null;
	const nextBtn = arrows ? arrows.querySelector('.next') : null;
	const navItemsWithSubmenu = navContainer.querySelectorAll('.nav-has-sub-menu');
	if (!scrollContainer || !secondNav || !arrows || !prevBtn || !nextBtn) {
		return;
	}
	let marginLeft = 0;
	const scrollAmount = 290;
	const getMaxMargin = () => {
		const containerWidth = scrollContainer.clientWidth;
		const navWidth = secondNav.scrollWidth;
		if (navWidth <= containerWidth) {
			return 0;
		}
		return containerWidth - navWidth;
	};
	const updateButtonState = () => {
		const maxMargin = getMaxMargin();
		const hasOverflow = maxMargin < 0;
		prevBtn.disabled = marginLeft >= 0;
		nextBtn.disabled = marginLeft <= maxMargin;
		arrows.style.display = hasOverflow ? 'flex' : 'none';
	};
	const applyStyles = () => {
		secondNav.style.cssText = `margin-left: ${marginLeft}px; justify-content: start !important;`;
		updateButtonState();
	};
	nextBtn.addEventListener('click', function() {
		const maxMargin = getMaxMargin();
		marginLeft = Math.max(maxMargin, marginLeft - scrollAmount);
		applyStyles();
	});
	prevBtn.addEventListener('click', function() {
		marginLeft = Math.min(0, marginLeft + scrollAmount);
		applyStyles();
	});
	const handleResize = () => {
		const maxMargin = getMaxMargin();
		if (maxMargin === 0) {
			marginLeft = 0;
		} else if (marginLeft < maxMargin) {
			marginLeft = maxMargin;
		}
		applyStyles();
	};
	if ('ResizeObserver' in window) {
		new ResizeObserver(handleResize).observe(scrollContainer);
	} else {
		window.addEventListener('resize', handleResize);
	}
	handleResize(); 
});
/*Tìm kiếm thông minh*/
document.addEventListener('DOMContentLoaded', function() {
	const openSearchButton = document.querySelector('.btn-search.btn-header');
	const searchPopup = document.getElementById('search-popup');
	const closeSearchButton = searchPopup.querySelector('.close-search-button');
	const searchForm = searchPopup.querySelector(".smart-search");
	const input = document.getElementById("smartSearchInput");
	const loader = document.getElementById("searchLoader");
	const searchDropdownContainer = document.getElementById("searchDropdownContainer");
	const defaultCategoryModule = document.getElementById("defaultCategoryModule");
	const historyBox = document.getElementById("searchHistoryBox");
	const resultsBox = document.getElementById("searchResultsBox");
	let searchDebounceTimer;
	let backdrop;

	if (!openSearchButton || !searchPopup || !searchForm || !input) {
		console.error('JS Lỗi: Không tìm thấy các thành phần Popup Search cơ bản.');
		return;
	}

	backdrop = document.getElementById('search-backdrop');
	if (!backdrop) {
		backdrop = document.createElement('div');
		backdrop.id = 'search-backdrop';
		document.body.appendChild(backdrop);
	}

	const openPopup = () => {
		const mMenu = document.getElementById('mobileMenu');
		const mBackdrop = document.getElementById('menuBackdrop');
		if (mMenu && mMenu.classList.contains('is-active')) {
			mMenu.classList.remove('is-active');
			if (mBackdrop) mBackdrop.classList.remove('is-active');
			const mIconUse = document.querySelector('.wolf-category-mobile-button use');
			if (mIconUse) {
				mIconUse.setAttribute('xlink:href', '#icon-category');
				mIconUse.setAttribute('href', '#icon-category');
			}
		}
		searchPopup.classList.add('show');
		backdrop.classList.add('show');
		document.body.style.overflow = 'hidden';
		showDefaultView();
		input.focus();
	};

	const closePopup = () => {
		searchPopup.classList.remove('show');
		backdrop.classList.remove('show');
		document.body.style.overflow = '';
		input.value = '';
		searchDropdownContainer.classList.add('d-none');
	};

	openSearchButton.addEventListener('click', openPopup);
	if (closeSearchButton) {
		closeSearchButton.addEventListener('click', closePopup);
	}
	backdrop.addEventListener('click', closePopup);

	function showDefaultView() {
		loader.classList.add("d-none");
		resultsBox.classList.add("d-none");
		resultsBox.innerHTML = '';
		defaultCategoryModule.classList.remove("d-none");
		showSearchHistoryContent();
		searchDropdownContainer.classList.remove("d-none");
	}

	function showResultsView() {
		defaultCategoryModule.classList.add("d-none");
		historyBox.classList.add("d-none");
		loader.classList.remove("d-none");
		resultsBox.classList.remove("d-none");
		searchDropdownContainer.classList.remove("d-none");
	}

	function updateSearchHistory(term) {
		if (!term || typeof term !== 'string') return;
		let history = JSON.parse(localStorage.getItem("searchHistory") || "[]");
		history = history.filter(t => t.toLowerCase() !== term.toLowerCase());
		history.unshift(term);
		history = history.slice(0, 5);
		localStorage.setItem("searchHistory", JSON.stringify(history));
		if (typeof renderNewHistoryModule === 'function') renderNewHistoryModule();
	}

	function showSearchHistoryContent() {
		const history = JSON.parse(localStorage.getItem("searchHistory") || "[]");
		let html = '';
		if (history.length) {
			html += `<div class="d-flex justify-content-between align-items-center"><h6 class="mb-0 fw-semibold">Tìm kiếm gần đây</h6><button class="btn btn-sm btn-link text-danger p-0 clear-history" type="button">Xoá</button></div><div class="d-flex flex-wrap gap-2 pt-2 pb-1 recent-keywords-wrapper">`;
			history.forEach(term => {
				html += `<button class="btn border-0 rounded-4 recent-term text-break text-start" data-term="${term}" type="button">${term}</button>`;
			});
			html += `</div>`;
			historyBox.innerHTML = html;
			historyBox.classList.remove("d-none");
			document.querySelectorAll('#searchHistoryBox .recent-term').forEach(btn => {
				btn.addEventListener('click', handleRecentTermClick);
			});
			document.querySelector('#searchHistoryBox .clear-history')?.addEventListener('click', clearSearchHistory);
		} else {
			html = ``;
			historyBox.innerHTML = html;
			historyBox.classList.add("d-none");
		}
		}

			function clearSearchHistory() {
			localStorage.removeItem("searchHistory");
			showSearchHistoryContent();
			renderNewHistoryModule();
		}

			function triggerSearch(term) {
			term = term.trim();
			if (!term) {
			showDefaultView();
			return;
		}
			showResultsView();
			fetch(`/search?q=${encodeURIComponent(term)}&view=json`)
.then(res => {
if (!res.ok) {
throw new Error(`HTTP error! status: ${res.status}`);
}
return res.text();
})
.then(htmlContent => {
let finalHtml = '';
const hasArticles = htmlContent.trim() && !htmlContent.includes('Không tìm thấy'); 
if (hasArticles) {
finalHtml += '<h6 class="mb-2 ps-2 title fw-semibold">Sản phẩm đề xuất</h6>';
finalHtml += htmlContent;
finalHtml += `<div class="list-group-item text-center mt-2"><a href="/search?q=${encodeURIComponent(term)}" class="btn wolf-btn mt-3" title="Xem tất cả kết quả">Xem tất cả kết quả</a></div>`;
} else {
finalHtml = `<div class="list-group-item text-muted text-center">Không tìm thấy sản phẩm phù hợp.</div>`;
		}
		resultsBox.innerHTML = finalHtml;
		loader.classList.add("d-none");
		//updateSearchHistory(term);
	})
		.catch(error => {
			console.error("Lỗi khi fetch tìm kiếm:", error);
			loader.classList.add("d-none");
			resultsBox.innerHTML = `<div class="list-group-item text-danger text-center">Có lỗi xảy ra khi tìm kiếm. Vui lòng thử lại sau.</div>`;
		});
}

						  function handleRecentTermClick(e) {
	const term = e.currentTarget.dataset.term;
	if (term) {
		input.value = term;
		triggerSearch(term);
		input.focus();
	}
}

function handleDefaultTermClick(e) {
	const term = e.currentTarget.dataset.term;
	if (term) {
		input.value = term;
		triggerSearch(term);
		input.focus();
	}
}

input.addEventListener("focus", function() {
	const term = this.value.trim();
	if (term === "") {
		showDefaultView();
	} else {
		triggerSearch(term);
	}
});

input.addEventListener("input", function() {
	clearTimeout(searchDebounceTimer);
	const term = this.value;
	searchDebounceTimer = setTimeout(() => {
		triggerSearch(term);
	}, 300);
});

input.addEventListener("keydown", function(e) {
	if (e.key === "Enter") {
		e.preventDefault();
		const term = input.value.trim();
		if (term) {
			updateSearchHistory(term);
			closePopup();
			window.location.href = `/search?q=${encodeURIComponent(term)}`;
		}
	}
});
resultsBox.addEventListener("click", function(e) {
	const seeAllBtn = e.target.closest('a[title="Xem tất cả kết quả"]');
	if (seeAllBtn) {
		const term = input.value.trim();
		if (term) updateSearchHistory(term);
		return;
	}
	const productLink = e.target.closest('a.product-smart-link');
	if (productLink) {
		const term = input.value.trim();
		if (term) updateSearchHistory(term);
	}
});

document.querySelectorAll('#defaultCategoryModule .default-term').forEach(btn => {
	btn.addEventListener('click', handleDefaultTermClick);
});
const newHistoryBlock = document.querySelector('.recent-keywords-block');
const newHistoryList = newHistoryBlock ? newHistoryBlock.querySelector('.recent-keywords-list') : null;
const newClearBtn = newHistoryBlock ? newHistoryBlock.querySelector('.search-clear') : null;

function renderNewHistoryModule() {
	if (!newHistoryBlock || !newHistoryList) return;

	const history = JSON.parse(localStorage.getItem("searchHistory") || "[]");

	if (history.length > 0) {
		if (newClearBtn) newClearBtn.classList.remove('d-none');

		let html = '';
		history.forEach(term => {
			html += `<button class="btn rounded-4 recent-term text-break text-start px-3 py-1" data-term="${term}" type="button">${term}</button>`;
		});
		newHistoryList.innerHTML = html;
		newHistoryList.querySelectorAll('.recent-term').forEach(btn => {
			btn.addEventListener('click', handleSearchPageTermClick);
		});
	} else {
		if (newClearBtn) newClearBtn.classList.add('d-none');
		newHistoryList.innerHTML = `<span class="text-muted small w-100">Hiện tại chưa có Lịch sử tìm kiếm.</span>`;
	}
}
const quickSearchLinks = document.querySelectorAll('.search-suggess .default-term, .search-trend-block .search-trend-key');

quickSearchLinks.forEach(link => {
	link.addEventListener('click', function(e) {
		e.preventDefault();
		const term = this.getAttribute('title');

		if (term) {
			updateSearchHistory(term);
		}
		window.location.href = this.getAttribute('href');
	});
});
function handleSearchPageTermClick(e) {
	const term = e.currentTarget.dataset.term;
	if (term) {
		window.location.href = `/search?q=${encodeURIComponent(term)}`;
	}
}

if (newClearBtn) {
	newClearBtn.addEventListener('click', function() {
		localStorage.removeItem("searchHistory");
		renderNewHistoryModule();
		if (typeof showSearchHistoryContent === 'function') {
			showSearchHistoryContent();
		}
	});
}

renderNewHistoryModule();
});
/*End Tìm kiếm thông minh*/
function initSwatchImageSwitcher(scope = document) {
	scope.querySelectorAll(".wolf-product-item-card").forEach(function(item) {
		const mainImg = item.querySelector(".wolf-product-main-image img");
		const swatches = item.querySelectorAll(".swatch-mixed");
		swatches.forEach(function(swatch) {
			swatch.addEventListener("click", function(e) {
				const newImgUrl = this.getAttribute("data-variant-image");
				if (newImgUrl && mainImg) {
					mainImg.setAttribute("src", newImgUrl);
				}
				swatches.forEach(el => el.classList.remove("active"));
				this.classList.add("active");
			});
		});
	});
}
document.addEventListener("DOMContentLoaded", function() {
	initSwatchImageSwitcher();
});
function wolf_convertVietnamese(str) {
	str = str.toLowerCase();
	const vietnameseMap = {
		'à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ': 'a',
		'è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ': 'e',
		'ì|í|ị|ỉ|ĩ': 'i',
		'ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ': 'o',
		'ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ': 'u',
		'ỳ|ý|ỵ|ỷ|ỹ': 'y',
		'đ': 'd'
	};
	for (const [pattern, replacement] of Object.entries(vietnameseMap)) {
		str = str.replace(new RegExp(pattern, 'g'), replacement);
	}
	str = str.replace(/[^a-z0-9-]/g, '-');
	str = str.replace(/-+/g, '-');
	str = str.replace(/^-+|-+$/g, '');
	return str;
}
window.wolf_convertVietnamese = wolf_convertVietnamese;
document.addEventListener('DOMContentLoaded', function() {
	const skeletonContainers = document.querySelectorAll('.skeleton-image-container');
	skeletonContainers.forEach(container => {
		const image = container.querySelector('img');
		if (!image) return;
		function imageLoaded() {
			container.classList.add('image-is-loaded');
		}
		if (image.complete) {
			imageLoaded();
		} else {
			image.addEventListener('load', imageLoaded);
		}
	});
});
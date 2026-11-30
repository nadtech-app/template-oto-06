
	const ENABLE_FREE_GIFT = true;
	const ENABLE_FREE_SHIPPING_PROGRESS = true;
	const FREE_SHIPPING_THRESHOLD = 1000000;
	const GIFT_THRESHOLD_1M = 300000;
	const GIFT_VARIANT_ID_1M = 211058454;
	const GIFT_THRESHOLD_1M5 = 500000;
	const GIFT_VARIANT_ID_1M5 = 211060068;
	const FIXED_RECOMMENDED_COLLECTION_URL = '/collections/san-pham-khuyen-mai?view=ajaxflashsale';
	const DEFAULT_NO_IMAGE_URL = '/assets/NAD.dktcdn.net/100/592/467/themes/1036709/assets/noimage.jpg';
	let lastAddedProduct = null;
	// --- BỔ SUNG: KHAI BÁO HÀM VẼ HIỆU ỨNG CANVAS MỚI (XE ĐẨY SIÊU THỊ) ---
let emptyCartAnimationId = null; // Biến để theo dõi và tắt animation

function startEmptyCartAnimation() {
    const canvas = document.getElementById('emptyCartCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const WIDTH = canvas.width;
    const HEIGHT = canvas.height;
    let frame = 0;

    // Tắt animation cũ nếu có để tránh chạy chồng chéo
    if (emptyCartAnimationId) cancelAnimationFrame(emptyCartAnimationId);

    // 1. Tạo các vệt ngang tạo cảm giác tốc độ (Speed Lines)
    const speedLines = Array.from({ length: 8 }, () => ({
        x: Math.random() * WIDTH,
        y: Math.random() * HEIGHT,
        speed: 4 + Math.random() * 5,    // Tốc độ lướt qua rất nhanh
        length: 15 + Math.random() * 40,
        alpha: 0.1 + Math.random() * 0.3
    }));

    // 2. Mảng chứa các hạt bụi văng ra từ bánh xe
    const dustParticles = [];

    function drawAnimation() {
        // Xóa khung hình
        ctx.clearRect(0, 0, WIDTH, HEIGHT);
        frame++;

        // ---------------------------------------------------
        // 1. VẼ VỆT GIÓ / ĐƯỜNG PHỐ (SPEED LINES)
        // ---------------------------------------------------
        ctx.strokeStyle = "#cbd5e1"; // Màu xám nhạt
        ctx.lineCap = "round";
        
        speedLines.forEach(line => {
            ctx.globalAlpha = line.alpha;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(line.x, line.y);
            ctx.lineTo(line.x + line.length, line.y);
            ctx.stroke();

            // Di chuyển vệt sáng sang trái (tạo ảo giác xe đang lao sang phải)
            line.x -= line.speed;
            if (line.x + line.length < 0) {
                line.x = WIDTH;
                line.y = Math.random() * HEIGHT;
            }
        });
        ctx.globalAlpha = 1.0; // Reset alpha

        // ---------------------------------------------------
        // 2. VẼ BỤI VĂNG TỪ BÁNH XE (DUST PARTICLES)
        // ---------------------------------------------------
        // Cứ mỗi 3 khung hình thì sinh ra một hạt bụi ở vị trí bánh sau
        if (frame % 3 === 0) {
            dustParticles.push({
                x: WIDTH / 2 - 30, // Gần bánh xe sau
                y: HEIGHT / 2 + 35,
                size: Math.random() * 2.5 + 1,
                speedX: -(1 + Math.random() * 3), // Văng về phía sau
                speedY: -(Math.random() * 1.5),   // Hơi nảy lên trên
                alpha: 0.7
            });
        }

        ctx.fillStyle = "#f97316"; // Bụi màu cam để tạo điểm nhấn
        for (let i = dustParticles.length - 1; i >= 0; i--) {
            let p = dustParticles[i];
            ctx.globalAlpha = p.alpha;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            // Cập nhật vị trí và độ mờ của bụi
            p.x += p.speedX;
            p.y += p.speedY;
            p.alpha -= 0.02;

            // Xóa hạt bụi khi nó đã mờ hẳn
            if (p.alpha <= 0) {
                dustParticles.splice(i, 1);
            }
        }
        ctx.globalAlpha = 1.0;

        // ---------------------------------------------------
        // 3. VẼ XE ĐẨY ĐANG CHẠY DẰN XÓC
        // ---------------------------------------------------
        
        // 👉 Tính toán độ nảy (nhấp nhô liên tục)
        const bounceY = Math.abs(Math.sin(frame * 0.15)) * 4; 
        const tiltAngle = 0.03; // Hơi chúi mũi về phía trước

        ctx.save();
        ctx.translate(WIDTH / 2, HEIGHT / 2 + bounceY); 
        ctx.rotate(tiltAngle);

        ctx.strokeStyle = "#235a38"; // Màu xanh đậm
        ctx.lineWidth = 3.5;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";

        // VẼ KHUNG XE ĐẨY (TROLLEY)
        ctx.beginPath();
        ctx.moveTo(-45, -35); // Tay cầm ngang
        ctx.lineTo(-25, -35); 
        ctx.lineTo(-10, 20);  // Trục lưng
        ctx.lineTo(35, 20);   // Đáy giỏ
        ctx.lineTo(50, -25);  // Trục trước
        ctx.lineTo(-20, -25); // Viền trên
        ctx.stroke();

        // Vẽ các thanh đan dạng lưới mỏng hơn bên trong rổ
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -25);  ctx.lineTo(-5, 20); // Thanh dọc 1
        ctx.moveTo(25, -25); ctx.lineTo(15, 20); // Thanh dọc 2
        ctx.moveTo(-15, -2); ctx.lineTo(40, -2); // Thanh ngang giữa
        ctx.stroke();

        // Vẽ bánh xe ngoài
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(-5, 35, 7, 0, Math.PI * 2); ctx.stroke(); // Bánh sau
        ctx.beginPath(); ctx.arc(28, 35, 7, 0, Math.PI * 2); ctx.stroke(); // Bánh trước

        // 👉 VẼ HIỆU ỨNG NAN HOA XOAY TÍT BÊN TRONG BÁNH XE
        const wheelSpin = frame * 0.25; // Tốc độ xoay
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#f97316"; // Nan hoa màu cam
        
        // Xoay bánh sau
        ctx.save();
        ctx.translate(-5, 35);
        ctx.rotate(wheelSpin);
        ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(3, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(0, 3); ctx.stroke();
        ctx.restore();

        // Xoay bánh trước
        ctx.save();
        ctx.translate(28, 35);
        ctx.rotate(wheelSpin);
        ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(3, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(0, 3); ctx.stroke();
        ctx.restore();

        ctx.restore(); // Kết thúc vẽ xe đẩy

        // Lặp lại khung hình
        emptyCartAnimationId = requestAnimationFrame(drawAnimation);
    }
    // Bắt đầu chạy
    drawAnimation();
}
// --- KẾT THÚC HÀM VẼ HIỆU ỨNG CANVAS MỚI ---
	let hasLoadedRecommendedProducts = false;
    let giftStockStatus = {};

	function formatMoneyNAD(amount, format) {
		return NAD.formatMoney(amount, format || "{{amount_no_decimals_with_comma_separator}}₫");
	}
	function showGiftNotification(giftName) {
		let $giftNotificationContainer = $('#gift-notification-container');
		if ($giftNotificationContainer.length === 0) {
			$('#shipping-progress-bar').after('<div id="gift-notification-container" style="margin-top: 10px; opacity: 0; transform: translateY(-10px); transition: all 0.5s ease-in-out; font-size: 14px;"></div>');
			$giftNotificationContainer = $('#gift-notification-container');
		}
		const notificationHtml = `<div class="alert alert-danger alert-dismissible fade show" role="alert" style="margin-bottom: 0;"><strong>Chúc mừng!</strong> Bạn đã nhận được quà tặng: <strong>${giftName}</strong><button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>`;
		$giftNotificationContainer.html(notificationHtml);
		$giftNotificationContainer.css({ opacity: 1, transform: 'translateY(0)' });
		setTimeout(() => {
			const $currentAlert = $giftNotificationContainer.find('.alert');
			if ($currentAlert.hasClass('show')) {
				$giftNotificationContainer.css({ opacity: 0, transform: 'translateY(-10px)' });
				setTimeout(() => $giftNotificationContainer.empty(), 500);
			}
		}, 5000);
	}
	function showGiftOutOfStockNotification(giftName) {
		let $giftNotificationContainer = $('#gift-notification-container');
		if ($giftNotificationContainer.length === 0) {
			$('#shipping-progress-bar').after('<div id="gift-notification-container" style="margin-top: 10px; opacity: 0; transform: translateY(-10px); transition: all 0.5s ease-in-out; font-size: 14px;"></div>');
			$giftNotificationContainer = $('#gift-notification-container');
		}
		const notificationHtml = `<div class="alert alert-warning alert-dismissible fade show" role="alert" style="margin-bottom: 0;"><strong>Rất tiếc!</strong> Quà tặng <strong>"${giftName}"</strong> hiện đã hết hàng.<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>`;
		$giftNotificationContainer.html(notificationHtml);
		$giftNotificationContainer.css({ opacity: 1, transform: 'translateY(0)' });
		setTimeout(() => {
			const $currentAlert = $giftNotificationContainer.find('.alert');
			if ($currentAlert.hasClass('show')) {
				$giftNotificationContainer.css({ opacity: 0, transform: 'translateY(-10px)' });
				setTimeout(() => $giftNotificationContainer.empty(), 500);
			}
		}, 7000);
	}
	function manageGifts(cart) {
		if (!ENABLE_FREE_GIFT) {
			const giftItemsInCart = cart.items.filter(item =>
													 item.variant_id === GIFT_VARIANT_ID_1M ||
													 item.variant_id === GIFT_VARIANT_ID_1M5
													);
			if (giftItemsInCart.length > 0) {
				const removalPromises = giftItemsInCart.map(giftItem => {
					return new Promise((resolve, reject) => {
						NAD.changeItem(giftItem.variant_id, 0, resolve, reject);
					});
				});
				return Promise.all(removalPromises).then(() => {
					return new Promise((resolve) => NAD.getCart(resolve));
				});
			}
			return Promise.resolve(cart);
		}
		const currentTotalPrice = cart.total_price;
		let giftToAdd = null;
		let giftToRemove = null;
		const hasGift1 = cart.items.some(item => item.variant_id === GIFT_VARIANT_ID_1M);
		const hasGift2 = cart.items.some(item => item.variant_id === GIFT_VARIANT_ID_1M5);
		let giftNamePotential = null; 
		if (currentTotalPrice >= GIFT_THRESHOLD_1M5) {
			if (!hasGift2) {
				giftToAdd = GIFT_VARIANT_ID_1M5;
				giftNamePotential = "(Quà tặng) Chai xịt mạch điện giắc nối Liqui Moly 3110";
			}
			if (hasGift1) {
				giftToRemove = GIFT_VARIANT_ID_1M;
			}
		} else if (currentTotalPrice >= GIFT_THRESHOLD_1M) {
			if (!hasGift1) {
				giftToAdd = GIFT_VARIANT_ID_1M;
				giftNamePotential = "(Quà tặng) Nước rửa kính lái đậm đặc tỉ lệ 1:100 Liqui Moly";
			}
			if (hasGift2) {
				giftToRemove = GIFT_VARIANT_ID_1M5;
			}
		} else {
			if (hasGift1) {
				giftToRemove = GIFT_VARIANT_ID_1M;
			}
			if (hasGift2) {
				giftToRemove = GIFT_VARIANT_ID_1M5;
			}
		}
		const giftActions = [];
		if (giftToRemove) {
			giftActions.push(new Promise((resolve, reject) => {
				NAD.changeItem(giftToRemove, 0, resolve, reject);
			}));
		}
		if (giftToAdd) {
			const existingGift = cart.items.find(item => item.variant_id === giftToAdd);
			if (!existingGift || existingGift.quantity === 0) {
				giftActions.push(new Promise((resolve) => {
					const giftHandles = {
						[GIFT_VARIANT_ID_1M]: 'nuoc-rua-kinh-lai-dam-dac-ti-le-1-100-liqui-moly',
						[GIFT_VARIANT_ID_1M5]: 'chai-xit-mach-dien-giac-noi-liqui-moly-3110'
					};
					const giftHandle = giftHandles[giftToAdd];
					if (!giftHandle || giftHandle.trim() === '') {
						console.error(`Lỗi Script Quà tặng NAD: Handle cho sản phẩm quà tặng (variant ${giftToAdd}) chưa được cấu hình. Chuyển sang phương thức thêm trực tiếp.`);
						$.ajax({
							type: 'POST',
							url: '/cart/add.js',
							data: { variantId: giftToAdd, quantity: 1 },
							dataType: 'json',
							success: function(item) {
                                giftStockStatus[giftToAdd] = 'available'; // Cập nhật trạng thái
								showGiftNotification(item.product_name || giftNamePotential);
								resolve(item);
							},
							error: function(jqXHR) {
								const response = jqXHR.responseJSON;
								if (response && response.description && response.description.toLowerCase().includes('hết hàng')) {
                                    giftStockStatus[giftToAdd] = 'out_of_stock'; // Cập nhật trạng thái
									showGiftOutOfStockNotification(giftNamePotential);
								} else {
									console.error("Lỗi khi thêm quà tặng (dự phòng):", response ? response.description : "Unknown error");
								}
								resolve();
							}
						});
						return;
					}
					$.getJSON(`/products/${giftHandle}.js`)
						.done(function(product) {
						const giftVariant = product.variants.find(v => v.id === giftToAdd);
						if (!giftVariant) {
							console.error(`Lỗi Script Quà tặng NAD: Variant ${giftToAdd} không tồn tại trong sản phẩm ${giftHandle}.`);
							resolve();
							return;
						}
						const isAvailable = !(giftVariant.inventory_management === 'NAD' && giftVariant.inventory_policy === 'deny' && giftVariant.inventory_quantity < 1);
                        giftStockStatus[giftToAdd] = isAvailable ? 'available' : 'out_of_stock';

						if (isAvailable) {
							$.ajax({
								type: 'POST',
								url: '/cart/add.js',
								data: { variantId: giftToAdd, quantity: 1 },
								dataType: 'json',
								success: function(item) {
									showGiftNotification(item.product_name || giftNamePotential);
									resolve(item);
								},
								error: function() {
									console.error(`Lỗi Script Quà tặng NAD: Không thể thêm quà tặng (${giftToAdd}) dù đã qua kiểm tra tồn kho.`);
									resolve();
								}
							});
						} else {
							showGiftOutOfStockNotification(giftNamePotential);
							resolve();
						}
					})
						.fail(function() {
						console.error(`Lỗi Script Quà tặng NAD: Không thể lấy dữ liệu sản phẩm với handle "${giftHandle}".`);
						resolve();
					});
				}));
			}
		}
		return Promise.all(giftActions)
			.then(() => {
			return new Promise((resolve) => {
				NAD.getCart(resolve);
			});
		})
			.catch(error => {
			console.error("Lỗi trong chuỗi promise quản lý quà tặng:", error);
			return new Promise((resolve) => {
				NAD.getCart(resolve);
			});
		});
	}
	function updateGiftDisplayStatus(cart) {
		const module = document.getElementById('gift-progress-module');
    if (!module) return;
    const threshold1 = parseInt(module.dataset.threshold1);
    const giftName1 = module.dataset.giftName1;
    const giftImage1 = module.dataset.giftImage1;
	const giftPrice1 = module.dataset.giftPrice1;
    const threshold2 = parseInt(module.dataset.threshold2);
    const giftName2 = module.dataset.giftName2;
	const giftPrice2 = module.dataset.giftPrice2;
    const giftImage2 = module.dataset.giftImage2;
    const progressBar = document.getElementById('gift-progress-bar');
    const progressText = module.querySelector('.gift-progress-text');
    const nextGiftPreview = document.getElementById('next-gift-preview');
    const nextGiftImage = document.getElementById('next-gift-image');
    const nextGiftName = document.getElementById('next-gift-name');
	const nextGiftPrice = document.getElementById('next-gift-price');

    const cartTotal = cart.total_price;
    let progress = 0;
    
    if (cartTotal >= threshold2) {
        progress = 100;
        progressText.innerHTML = '<strong>Chúc mừng!</strong> Bạn đã nhận được tất cả ưu đãi.';
        nextGiftPreview.style.display = 'none';

    } else if (cartTotal >= threshold1) {
        const remaining = threshold2 - cartTotal;
        progress = ((cartTotal - threshold1) / (threshold2 - threshold1)) * 100;
        progressText.innerHTML = `Bạn đã nhận được "<span class="fw-medium">${giftName1}</span>"! Mua thêm <strong>${formatMoneyNAD(remaining)}</strong> để nhận "${giftName2}".`;
        nextGiftName.textContent = giftName2;
		nextGiftPrice.textContent = giftPrice2;
        nextGiftImage.src = giftImage2;
        nextGiftPreview.style.display = 'flex';

    } else {
        const remaining = threshold1 - cartTotal;
        progress = (cartTotal / threshold1) * 100;
        if (cartTotal > 0) {
            progressText.innerHTML = `Mua thêm <strong>${formatMoneyNAD(remaining)}</strong> để nhận "${giftName1}".`;
        } else {
            progressText.innerHTML = `Mua sắm ngay để nhận những phần quà hấp dẫn!`;
        }

        nextGiftName.textContent = giftName1;
		nextGiftPrice.textContent = giftPrice1;
        nextGiftImage.src = giftImage1;
        nextGiftPreview.style.display = 'flex';
    }
    progressBar.style.width = `${progress}%`;
	}
	let recommendedSwiper = null;
	let recommendedMobileSwiper = null;
	function loadRecommendedProducts(collectionUrl) {
		const isMobileView = window.innerWidth < 768;
		const $swiperContainer = isMobileView ? $('#recommended-products-mobile-swiper') : $('#recommended-products-swiper');
		const $swiperWrapper = $swiperContainer.find('.swiper-wrapper');
		$('#recommended-products-mobile-section').hide();
		$('#recommended-products-section').hide();
		$swiperWrapper.empty();
		$.ajax({
			url: collectionUrl,
			type: 'GET',
			dataType: 'html',
			success: function(responseHtml) {
				const $responseContent = $('<div>').html(responseHtml);
				const $productItems = $responseContent.find('.product-item');
				if ($productItems.length === 0) {
					return;
				}
				let filteredProductItems = [];
				$productItems.each(function() {
					const $productItem = $(this);
					const currentVariantId = $productItem.find('.add-to-cart-btn').data('variant-id');
					if (lastAddedProduct && currentVariantId && currentVariantId === lastAddedProduct.variant_id) {
						return true;
					}
					if (currentVariantId && (currentVariantId === GIFT_VARIANT_ID_1M || currentVariantId === GIFT_VARIANT_ID_1M5)) {
						return true;
					}
					const imageUrl = $productItem.find('.card-img-top').attr('src');
					const finalImageUrl = imageUrl && imageUrl.trim() !== '' ? imageUrl : DEFAULT_NO_IMAGE_URL;
					if (isMobileView) {
						const productTitle = $productItem.find('.card-title a').text();
						const productUrl = $productItem.find('.card-title a').attr('href');
						const price = $productItem.find('.product-price .main-price').text();
						const comparePrice = $productItem.find('.product-price .sale-price').text();
						const mobileProductHtml = `
<div class="swiper-slide recommended-product-card-mobile">
<a href="${productUrl}" class="d-flex text-decoration-none text-dark justify-content-start align-items-center">
<div class="product-image-small me-2 position-relative" style="width: 60px; height: 60px; flex-shrink: 0; overflow: hidden; border-radius: 5px;">
<img src="${finalImageUrl}" alt="${productTitle}">
	</div>
<div class="product-details-small text-start flex-grow-1">
<h6 class="product-name-small mb-1" style="font-size: 0.85em; line-height: 1.2; max-height: 2.4em; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${productTitle}</h6>
<div class="product-price-small d-flex align-items-center">
<span class="price me-2" style="font-weight: 600; color: #ff5d18; font-size: 14px;">${price}</span>
${comparePrice ? `<span class="old-price text-muted text-decoration-line-through" style="font-size: 12px; color: #666;">${comparePrice}</span>` : ''}
	</div>
	</div>
	</a>
	</div>`;
						filteredProductItems.push(mobileProductHtml);
					} else {
						$productItem.find('.wolf-product-main-image img').attr('src', finalImageUrl);
						$productItem.addClass('swiper-slide recommended-product-card');
						filteredProductItems.push($productItem[0].outerHTML);
					}
				});
				if (filteredProductItems.length > 0) {
					$swiperWrapper.append(filteredProductItems.join(''));

					if (isMobileView) {
						if (recommendedMobileSwiper) {
							recommendedMobileSwiper.destroy(true, true);
						}
						recommendedMobileSwiper = new Swiper('#recommended-products-mobile-swiper', {
							slidesPerView: 1.5,
							spaceBetween: 10,
							breakpoints: {
								0: { slidesPerView: 1.5, spaceBetween: 10 },
								480: { slidesPerView: 2.2, spaceBetween: 10 },
							}
						});
						$('#recommended-products-mobile-section').show();
					} else {
						if (recommendedSwiper) {
							recommendedSwiper.destroy(true, true);
						}
						recommendedSwiper = new Swiper('#recommended-products-swiper', {
							slidesPerView: 2,
							spaceBetween: 10,
							navigation: {
								nextEl: '.swiper-button-next',
								prevEl: '.swiper-button-prev',
							},
							pagination: {
								el: '#recommended-products-swiper .swiper-pagination',
								type: "progressbar",
							},
							breakpoints: {
								320: { slidesPerView: 2, spaceBetween: 8 },
								768: { slidesPerView: 2, spaceBetween: 10 },
								992: { slidesPerView: 4, spaceBetween: 10 },
								1200: { slidesPerView: 4, spaceBetween: 10 },
							}
						});
						$('#recommended-products-section').show();
					}
					if (typeof window.comparison !== 'undefined' && window.comparison.init) {
						window.comparison.init();
					}
					if (typeof initSwatchImageSwitcher !== 'undefined') {
						initSwatchImageSwitcher();
					}
					var modal = $('#quick-view-product');
					var btn = $('.quick-view');
					btn.off('click').on('click', function () {
						modal.modal('show');
					});
					hasLoadedRecommendedProducts = true;
				} else {
					$('#recommended-products-mobile-section').hide();
					$('#recommended-products-section').hide();
					hasLoadedRecommendedProducts = false;
				}
			},
			error: function(xhr, status, error) {
				console.error("Error loading recommended products:", error);
				$('#recommended-products-mobile-section').hide();
				$('#recommended-products-section').hide();
				hasLoadedRecommendedProducts = false;
			}
		});
	}
	function updateAndShowSlideCart() {
		NAD.getCart(function(initialCart) {
			$('.cart-item-count').text(initialCart.item_count);
		});
		NAD.getCart(function(cart) {
			manageGifts(cart).then(updatedCart => {
				updateGiftDisplayStatus(updatedCart);
				const cartItemsList = $('#cart-items-list');
				cartItemsList.empty();
				$('.cart-item-count').text(updatedCart.item_count);
				if (updatedCart.item_count === 0) {
					cartItemsList.html('<div class="d-flex flex-column justify-content-center align-items-center cart-empty-message"><canvas id="emptyCartCanvas" width="250" height="250" class="mb-3"></canvas><p>Giỏ hàng của bạn đang trống.</p></div>');
					startEmptyCartAnimation();
					$('#recommended-products-section').hide();
					$('#recommended-products-mobile-section').hide();
					$('#shipping-progress-bar').hide();
					$('#slide-cart-footer').hide();
					$('#gift-notification-container').empty().css({ opacity: 0, transform: 'translateY(-10px)' });
					if (ENABLE_FREE_SHIPPING_PROGRESS) {
						$('#shipping-progress-bar').hide();
						$('#countdown-amount').text('Đơn hàng của bạn chưa đủ điều kiện miễn phí vận chuyển.');
						$('#shipping-progress').css('width', '0%');
					} else {
						$('#shipping-progress-bar').hide();
					}
					$('#cart-total-price').text(formatMoneyNAD(0));
					hasLoadedRecommendedProducts = false;
				} else {
					if (emptyCartAnimationId) {
                        cancelAnimationFrame(emptyCartAnimationId);
                        emptyCartAnimationId = null;
                    }
					$('#slide-cart-footer').show();
					if (ENABLE_FREE_SHIPPING_PROGRESS) {
						$('#shipping-progress-bar').show();
						const remainingAmount = FREE_SHIPPING_THRESHOLD - updatedCart.total_price;
						const countdownAmountElement = $('#countdown-amount');
						const shippingProgress = $('#shipping-progress');
						if (remainingAmount <= 0) {
							countdownAmountElement.text('Đơn hàng của bạn được miễn phí vận chuyển');
							shippingProgress.css('width', '100%');
						} else {
							countdownAmountElement.text(`Thêm ${formatMoneyNAD(remainingAmount)} nữa để được miễn phí vận chuyển!`);
							const progress = (updatedCart.total_price / FREE_SHIPPING_THRESHOLD) * 100;
							shippingProgress.css('width', `${Math.min(progress, 100)}%`);
						}
					} else {
						$('#shipping-progress-bar').hide();
					}
					let sortedItems = [...updatedCart.items];
					if (lastAddedProduct) {
						const lastAddedIndex = sortedItems.findIndex(item => item.variant_id === lastAddedProduct.variant_id);
						if (lastAddedIndex > -1) {
							const item = sortedItems.splice(lastAddedIndex, 1)[0];
							sortedItems.unshift(item);
						}
					}
					$.each(sortedItems, function(index, item) {
						const isGift = (ENABLE_FREE_GIFT && (item.variant_id === GIFT_VARIANT_ID_1M || item.variant_id === GIFT_VARIANT_ID_1M5));
						const displayVariantTitle = (item.variant_title === "Default Title") ? "" : `<p>${item.variant_title}</p>`;
						const itemImageUrl = item.image ? NAD.resizeImage(item.image, 'compact') : DEFAULT_NO_IMAGE_URL;
						const itemHtml = `
<div class="cart-item ${isGift ? 'is-gift' : ''} ${item.variant_id === (lastAddedProduct ? lastAddedProduct.variant_id : null) ? 'last-added' : ''}" data-variant-id="${item.variant_id}">
<div class="cart-item-image">
<img src="${itemImageUrl}" alt="${item.name}">
	</div>
<div class="cart-item-details">
<h4><a href="${item.url}" title="${item.product_name}">${item.product_name}</a></h4>
${displayVariantTitle}
${isGift ?
							 '<span class="cart-item-price gift-price">Quà tặng</span>' :
						`<span class="cart-item-price">${formatMoneyNAD(item.line_price)}</span>`
						}
<div class="cart-item-actions">
${isGift ?
							 '<span class="gift-quantity">SL: 1</span>' :
						`<div class="cart-item-quantity">
<button class="quantity-minus" data-variant-id="${item.variant_id}" data-quantity="${item.quantity - 1}">-</button>
<input type="number" class="quantity-input" value="${item.quantity}" min="1" data-variant-id="${item.variant_id}">
<button class="quantity-plus" data-variant-id="${item.variant_id}" data-quantity="${item.quantity + 1}">+</button>
	</div>
<button class="cart-item-remove" data-variant-id="${item.variant_id}" title="Xoá sản phẩm"><svg width="20" height="20"><use xlink:href="#icon-trash" /></svg></button>`
						}
	</div>
	</div>
	</div>`;
						cartItemsList.append(itemHtml);
					});
					$('#cart-total-price').text(formatMoneyNAD(updatedCart.total_price));
					if (!hasLoadedRecommendedProducts) {
						loadRecommendedProducts(FIXED_RECOMMENDED_COLLECTION_URL);
					} else {
						const isMobileView = window.innerWidth < 768;
						if (isMobileView) {
							$('#recommended-products-mobile-section').show();
						} else {
							$('#recommended-products-section').show();
						}
					}
				}
				$('#slide-cart').addClass('is-open');
				$('.slide-cart-overlay').addClass('is-visible');
			});
		});
	}
	$(document).ready(function() {
		$(document).on('click', '.open-slide-cart', function(e) {
			e.preventDefault();
			updateAndShowSlideCart();
		});
		$(document).on('click', '.slide-cart-close, .slide-cart-overlay', function() {
			$('#slide-cart').removeClass('is-open');
			$('.slide-cart-overlay').removeClass('is-visible');
			$('#recommended-products-section').hide();
			$('#recommended-products-mobile-section').hide();
			$('#gift-notification-container').empty().css({ opacity: 0, transform: 'translateY(-10px)' });
		});
		$(document).on('click', '.add-to-cart-btn', function(e) {
			e.preventDefault();
			const $this = $(this);
			const originalButtonHTML = $this.html();
			hasLoadedRecommendedProducts = false;
			$this.prop('disabled', true).html('<div class="text-center d-flex mt-1 mb-1"><div class="spinner-border text-primary" role="status"> <span class="visually-hidden">Loading...</span> </div></div>');
			let postData;
			const $form = $this.closest('form');
			if ($form.length > 0) {
				postData = $form.serialize();
			} else {
				alert("Có lỗi xảy ra: Không thể thêm sản phẩm vào giỏ hàng. Vui lòng thử lại.");
				$this.prop('disabled', false).html(originalButtonHTML);
				hasLoadedRecommendedProducts = true;
				return;
			}
			$.ajax({
				type: 'POST',
				url: '/cart/add.js',
				data: postData,
				dataType: 'json',
				success: function(item) {
					lastAddedProduct = item;
					updateAndShowSlideCart();
					const context = $this.data('context');
					if (context === 'product-card') {
						const successHTML_Card = '<svg width="24" height="24"><use xlink:href="#icon-check" /></svg>';
						$this.prop('disabled', false).html(successHTML_Card);
						setTimeout(() => $this.html(originalButtonHTML), 1500);
					} else {
						const successHTML_Default = '<svg width="24" height="24" class="me-2"><use xlink:href="#icon-cart" /></svg><span class="txt-main">Đã thêm</span>';
						$this.prop('disabled', false).html(successHTML_Default);
						setTimeout(() => $this.html(originalButtonHTML), 1000);
					}
					if ($this.closest('#quick-view-product').length > 0) {
						$('#quick-view-product').modal('hide');
					}
				},
				error: function(jqXHR, textStatus, errorThrown) {
					const errorMessage = jqXHR.responseJSON && jqXHR.responseJSON.description ? jqXHR.responseJSON.description : 'Có lỗi xảy ra khi thêm sản phẩm.';
					alert(errorMessage);
					$this.prop('disabled', false).html(originalButtonHTML);
					hasLoadedRecommendedProducts = true;
				}
			});
		});
		$(document).on('click', '.cart-item-quantity .quantity-minus, .cart-item-quantity .quantity-plus', function() {
			const $this = $(this);
			const variantId = $this.data('variant-id');
			const newQuantity = parseInt($this.data('quantity'));
			const isGiftItem = (ENABLE_FREE_GIFT && (variantId === GIFT_VARIANT_ID_1M || variantId === GIFT_VARIANT_ID_1M5));
			if (isGiftItem) {
				return;
			}
			if (newQuantity < 1) {
				NAD.removeItem(variantId, function(cart) {
					updateAndShowSlideCart();
				}, function(XMLHttpRequest, textStatus) {
					NAD.onError(XMLHttpRequest, textStatus);
					if ($('body').hasClass('template-cart')) {
						location.reload();
					} else {
						updateAndShowSlideCart();
					}
				});
				return;
			}
			NAD.changeItem(variantId, newQuantity, function(cart) {
				if ($('body').hasClass('template-cart')) {
					location.reload();
				} else {
					updateAndShowSlideCart();
				}
			}, function(XMLHttpRequest, textStatus) {
				NAD.onError(XMLHttpRequest, textStatus);
				if ($('body').hasClass('template-cart')) {
					location.reload();
				} else {
					updateAndShowSlideCart();
				}
			});
		});
		$(document).on('change', '.cart-item-quantity input.quantity-input', function() {
			const $this = $(this);
			const variantId = $this.data('variant-id');
			let newQuantity = parseInt($this.val());
			const isGiftItem = (ENABLE_FREE_GIFT && (variantId === GIFT_VARIANT_ID_1M || variantId === GIFT_VARIANT_ID_1M5));
			if (isGiftItem) {
				$this.val(1);
				return;
			}
			if (isNaN(newQuantity) || newQuantity < 1) {
				newQuantity = 1;
				$this.val(newQuantity);
			}
			NAD.changeItem(variantId, newQuantity, function(cart) {
				if ($('body').hasClass('template-cart')) {
					location.reload();
				} else {
					updateAndShowSlideCart();
				}
			}, function(XMLHttpRequest, textStatus) {
				NAD.onError(XMLHttpRequest, textStatus);
				if ($('body').hasClass('template-cart')) {
					location.reload();
				} else {
					updateAndShowSlideCart();
				}
			});
		});
		$(document).on('click', '.cart-item-remove', function() {
			const $this = $(this);
			const variantId = $this.data('variant-id');
			const isGiftItem = (ENABLE_FREE_GIFT && (variantId === GIFT_VARIANT_ID_1M || variantId === GIFT_VARIANT_ID_1M5));
			if (isGiftItem) {
				return;
			}
			NAD.removeItem(variantId, function(cart) {
				if ($('body').hasClass('template-cart')) {
					location.reload();
				} else {
					updateAndShowSlideCart();
				}
			}, function(XMLHttpRequest, textStatus) {
				NAD.onError(XMLHttpRequest, textStatus);
				if ($('body').hasClass('template-cart')) {
					location.reload();
				} else {
					updateAndShowSlideCart();
				}
			});
		});
		$(document).on('change', '#cart-note', function() {
			const note = $(this).val();
			NAD.updateCartNote(note, function(cart) {
			}, function(XMLHttpRequest, textStatus) {
				NAD.onError(XMLHttpRequest, textStatus);
			});
		});
	});
	var originalNADOnCartUpdate = NAD.onCartUpdate;
	NAD.onCartUpdate = function(cart) {
		if (originalNADOnCartUpdate) {
			originalNADOnCartUpdate(cart);
		}
		$('.cart-item-count').text(cart.item_count);
	};
	var originalNADOnItemAdded = NAD.onItemAdded;
	NAD.onItemAdded = function(item) {
		if (originalNADOnItemAdded) {
			originalNADOnItemAdded(item);
		}
		lastAddedProduct = item;
		hasLoadedRecommendedProducts = false;
		if (!$('body').hasClass('template-cart')) {
			updateAndShowSlideCart();
		}
	};
	$(document).ready(function() {
		NAD.getCart(function(cart) {
			$('.cart-item-count').text(cart.item_count);
			manageGifts(cart).then(updatedCart => {
				updateGiftDisplayStatus(updatedCart);
			});
		});
	});
	$(document).ready(function() {
        var vatHtml = `
        <div class="cart-vat-invoice-wrap">
            <label class="vat-toggle d-flex gap-2 align-items-center fw-medium mb-2">
                <input type="checkbox" id="chk-vat-invoice"> Yêu cầu xuất hoá đơn VAT
            </label>
            <div class="vat-invoice-form" style="display: none;">
                <div class="input-group mb-2">
                    <input type="text" class="form-control form-control-sm rounded-0" name="vat_taxcode" placeholder="Nhập Mã số thuế (*)" required>
                    <div class="input-group-append">
                    	<button type="button" id="btn-check-mst" class="btn btn-sm rounded-0">Tìm</button>
                    </div>
                </div>
                    <input type="text" class="form-control form-control-sm mb-2 rounded-0" name="vat_company" placeholder="Tên công ty (*)" required>
                    <input type="text" class="form-control form-control-sm mb-2 rounded-0" name="vat_address" placeholder="Địa chỉ công ty">
                    <input type="email" class="form-control form-control-sm mb-2 rounded-0" name="vat_email" placeholder="Email nhận hoá đơn (*)" required>
                <p>Các trường (*) là bắt buộc. Điền MST và bấm nút để điền tự động.</p>
            </div>
        </div>`;

        if($('.slide-cart-footer .cart-vat-invoice-wrap').length === 0) {
            $(vatHtml).prependTo('.cart-footer-vat');
        }
        function saveVatToLocalStorage() {
            var vatData = {
                isChecked: $('#chk-vat-invoice').is(':checked'),
                taxcode: $('input[name="vat_taxcode"]').val(),
                company: $('input[name="vat_company"]').val(),
                address: $('input[name="vat_address"]').val(),
                email: $('input[name="vat_email"]').val()
            };
            localStorage.setItem('vatInvoiceData', JSON.stringify(vatData));
        }
        function loadVatFromLocalStorage() {
            var savedData = localStorage.getItem('vatInvoiceData');
            if(savedData) {
                try {
                    var parsedData = JSON.parse(savedData);
                    if(parsedData.isChecked) {
                        $('#chk-vat-invoice').prop('checked', true);
                        $('.vat-invoice-form').show();
                    }
                    $('input[name="vat_taxcode"]').val(parsedData.taxcode || '');
                    $('input[name="vat_company"]').val(parsedData.company || '');
                    $('input[name="vat_address"]').val(parsedData.address || '');
                    $('input[name="vat_email"]').val(parsedData.email || '');
                } catch(e) {
                    console.log('Lỗi đọc dữ liệu VAT từ trình duyệt');
                }
            }
        }
        loadVatFromLocalStorage();
        $(document).on('input', '.vat-invoice-form input', function() {
            saveVatToLocalStorage();
        });
        $(document).on('change', '#chk-vat-invoice', function() {
            if($(this).is(':checked')) {
                $('.vat-invoice-form').slideDown(200);
            } else {
                $('.vat-invoice-form').slideUp(200);
            }
            saveVatToLocalStorage();
        });

        $(document).on('click', '#btn-check-mst', function(e) {
            e.preventDefault();
            var mst = $('input[name="vat_taxcode"]').val().trim();
            if(mst === '') {
                alert('Vui lòng nhập mã số thuế trước khi tìm kiếm!');
                return;
            }
            
            var $btn = $(this);
            var originalText = $btn.text();
            $btn.text('Đang tìm...').prop('disabled', true).css('opacity', '0.7');
            $.ajax({
                url: 'https://api.vietqr.io/v2/business/' + mst,
                type: 'GET',
                dataType: 'json',
                success: function(res) {
                    if(res.code == "00" && res.data) {
                        $('input[name="vat_company"]').val(res.data.name);
                        $('input[name="vat_address"]').val(res.data.address);
                        $('input[name="vat_company"], input[name="vat_address"]').css('background-color', '#e8f0fe');
                        setTimeout(function(){
                            $('input[name="vat_company"], input[name="vat_address"]').css('background-color', '');
                        }, 1500);
                        saveVatToLocalStorage(); 
                    } else {
                        alert('Không tìm thấy thông tin công ty từ mã số thuế này! Vui lòng tự nhập tay.');
                    }
                },
                error: function() {
                    alert('Máy chủ tra cứu đang bận, vui lòng tự nhập tay thông tin.');
                },
                complete: function() {
                    $btn.text(originalText).prop('disabled', false).css('opacity', '1');
                }
            });
        });
        $(document).on('click', '.slide-cart-footer .btn-checkout', function(e) {
            var hasVat = $('#chk-vat-invoice').is(':checked');
            var $btn = $(this);
            var checkoutUrl = $btn.attr('href') || '/checkout';
            if(hasVat) {
                e.preventDefault();
                var tCty = $('input[name="vat_company"]').val().trim();
                var tMst = $('input[name="vat_taxcode"]').val().trim();
                var tAdd = $('input[name="vat_address"]').val().trim();
                var tMail = $('input[name="vat_email"]').val().trim();
                if(tCty === '' || tMst === '' || tMail === '') {
                    alert('Vui lòng nhập đầy đủ: Tên công ty, Mã số thuế và Email nhận hoá đơn!');
                    return false;
                }
                var dataPayload = 'attributes[Yêu cầu xuất hoá đơn VAT]=Có' +
                                  '&attributes[Tên công ty]=' + encodeURIComponent(tCty) +
                                  '&attributes[Mã số thuế]=' + encodeURIComponent(tMst) +
                                  '&attributes[Địa chỉ công ty]=' + encodeURIComponent(tAdd) +
                                  '&attributes[Email nhận hoá đơn]=' + encodeURIComponent(tMail);
                
                var originalText = $btn.html();
                $btn.html('Đang xử lý...').css('pointer-events', 'none');
                
                $.ajax({
                    type: 'POST',
                    url: '/cart/update.js',
                    data: dataPayload,
                    dataType: 'json',
                    success: function() {
                        window.location.href = checkoutUrl;
                    },
                    error: function() {
                        alert('Hệ thống đang bận, vui lòng thử lại!');
                        $btn.html(originalText).css('pointer-events', 'auto');
                    }
                });
            } else {
                e.preventDefault();
                var clearPayload = 'attributes[Yêu cầu xuất hoá đơn VAT]=' +
                                   '&attributes[Tên công ty]=' +
                                   '&attributes[Mã số thuế]=' +
                                   '&attributes[Địa chỉ công ty]=' +
                                   '&attributes[Email nhận hoá đơn]=';
                $.ajax({
                    type: 'POST',
                    url: '/cart/update.js',
                    data: clearPayload,
                    dataType: 'json',
                    success: function() {
                        window.location.href = checkoutUrl;
                    }
                });
            }
        });
    });

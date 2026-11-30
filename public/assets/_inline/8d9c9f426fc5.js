
	(function() {
    let selectedProducts = [];
    let currentType = null;
    let compareModalInstance = null;
    let searchModalInstance = null;
    let NADApiAvailable = typeof NAD !== 'undefined' && typeof NAD.resizeImage === 'function';

    function loadComparisonData() {
        const savedProducts = localStorage.getItem('selectedProducts');
        const savedType = localStorage.getItem('currentType');
        if (savedProducts) {
            try {
                selectedProducts = JSON.parse(savedProducts);
                currentType = selectedProducts.length > 0 ? savedType : null;
                updateComparisonBar();
                updateActiveButtonStates();
            } catch (e) {
                console.error("Lỗi khi đọc dữ liệu so sánh:", e);
                selectedProducts = [];
                currentType = null;
                localStorage.clear();
            }
        }
    }

    function saveComparisonData() {
        localStorage.setItem('selectedProducts', JSON.stringify(selectedProducts));
        if (selectedProducts.length > 0) {
            localStorage.setItem('currentType', currentType);
        } else {
            localStorage.removeItem('currentType');
        }
    }

    function showToast(message, type = 'success') {
        const toastElement = document.getElementById('compareToast');
        if (!toastElement) return;
        const toastBody = toastElement.querySelector('.toast-body');
        toastBody.textContent = message;
        toastElement.className = 'toast';
        toastElement.classList.add(`bg-${type}`, 'text-white');
        const toast = new bootstrap.Toast(toastElement);
        toast.show();
    }

    function normalizeProduct(product) {
        const productPrice = product.variants && product.variants[0]?.price > 0 ? Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.variants[0].price) : "Liên hệ";
        const productComparePrice = product.variants && product.variants[0]?.compare_at_price > product.variants[0]?.price ? Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.variants[0].compare_at_price) : null;
        const productAvailable = product.available ? "Còn hàng" : "Hết hàng";
        const productVendor = product.vendor || '<span>Đang cập nhật</span>';

        const imageSrc = product.featured_image ?
            (NADApiAvailable ? NAD.resizeImage(product.featured_image, 'large') : product.featured_image) :
            "/assets/NAD.dktcdn.net/thumb/large/assets/themes_support/noimage.gif";

        const productContent = product.content || "<div class='no-content'>Nội dung đang cập nhật</div>";
        const productSummary = product.summary || "<div class='no-content'>Không có tóm tắt</div>";

        let colors = [],
            sizes = [],
            otherOptions = [],
            otherOptionName = 'Tùy chọn khác';

        if (product.options && Array.isArray(product.options) && product.variants && Array.isArray(product.variants)) {
            const colorOptionIndex = product.options.findIndex(opt => opt.name && opt.name.toLowerCase().includes('màu sắc'));
            const sizeOptionIndex = product.options.findIndex(opt => opt.name && (opt.name.toLowerCase().includes('size') || opt.name.toLowerCase().includes('kích thước')));

            if (colorOptionIndex !== -1) {
                const tempColors = product.variants.map(v => v[`option${colorOptionIndex + 1}`]).filter(Boolean);
                if (tempColors.length > 0) colors = [...new Set(tempColors)];
            }

            if (sizeOptionIndex !== -1) {
                const tempSizes = product.variants.map(v => v[`option${sizeOptionIndex + 1}`]).filter(Boolean);
                if (tempSizes.length > 0) sizes = [...new Set(tempSizes)];
            }

            const otherOption = product.options.find((opt, index) => index !== colorOptionIndex && index !== sizeOptionIndex && opt.name);
            if (otherOption) {
                const otherOptionIndex = product.options.findIndex(opt => opt.name === otherOption.name);
                const tempOtherOptions = product.variants.map(v => v[`option${otherOptionIndex + 1}`]).filter(Boolean);
                if (tempOtherOptions.length > 0) otherOptions = [...new Set(tempOtherOptions)];
                otherOptionName = otherOption.name;
            }
        }

        return {
            handle: product.alias || product.handle,
            type: product.product_type || product.type,
            name: product.name || product.title,
            price: productPrice,
            comparePrice: productComparePrice,
            available: productAvailable,
            vendor: productVendor,
            image: imageSrc,
            content: productContent,
            summary: productSummary,
            url: product.url || '',
            colors: colors.length > 0 ? colors : ['Không có'],
            sizes: sizes.length > 0 ? sizes : ['Không có'],
            otherOptions: otherOptions.length > 0 ? otherOptions.join(', ') : 'Không có',
            otherOptionName: otherOptionName || 'Tùy chọn khác',
        };
    }

    function updateActiveButtonStates() {
        document.querySelectorAll('.compare-btn').forEach(button => {
            const handle = button.dataset.handle;
            button.classList.toggle('active', selectedProducts.some(p => p.handle === handle));
        });
    }

    function updateComparisonBar() {
        const bar = document.getElementById('comparison-bar');
        const restoreBtn = document.querySelector('.restore-btn');
        if (!bar || !restoreBtn) return;

        const isMinimized = localStorage.getItem('comparisonBarState') === 'minimized';

        if (selectedProducts.length > 0) {
            if (isMinimized) {
                bar.classList.remove('active');
                restoreBtn.style.display = 'flex';
            } else {
                bar.classList.add('active');
                restoreBtn.style.display = 'none';
            }
        } else {
            bar.classList.remove('active');
            restoreBtn.style.display = 'none';
        }

        document.querySelectorAll('.comparison-slot').forEach(slot => {
            slot.innerHTML = '<span class="add-slot" title="Thêm sản phẩm so sánh">+</span>';
            slot.classList.remove('filled');
        });

        selectedProducts.forEach((product, index) => {
            const slot = document.getElementById(`slot-${index + 1}`);
            if (slot) {
                slot.innerHTML = `<div class="product-item"><img src="${product.image}" alt="${product.name}" class="img-fluid"><span class="remove-btn" data-handle="${product.handle}" title="Xóa sản phẩm"><svg class="icon" width="20" height="20"><use xlink:href="#icon-close" /></svg></span></div>`;
                slot.classList.add('filled');
            }
        });
        document.querySelectorAll('.add-slot').forEach(slot => {
            slot.addEventListener('click', openSearchModal);
        });
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', handleRemoveProduct);
        });
    }

    function handleRemoveProduct() {
        const handle = this.dataset.handle;
        const product = selectedProducts.find(p => p.handle === handle);
        selectedProducts = selectedProducts.filter(p => p.handle !== handle);
        if (selectedProducts.length === 0) {
            currentType = null;
            localStorage.removeItem('comparisonBarState');
        }
        updateComparisonBar();
        updateActiveButtonStates();
        saveComparisonData();
        if (product) {
            showToast(`Đã xóa ${product.name} khỏi so sánh`, 'success');
        }
    }
    async function handleCompareButtonClick(buttonElement) {
        const handle = buttonElement.dataset.handle;
        const type = buttonElement.dataset.type;
        if (!handle || !type) {
            console.warn("Nút so sánh thiếu data-handle hoặc data-type.");
            return;
        }
        try {
            const response = await fetch(`/products/${handle}.js`);
            if (!response.ok) throw new Error('Sản phẩm không tồn tại');
            const product = await response.json();
            const normalizedProduct = normalizeProduct(product);
            if (currentType === null || type === currentType) {
                if (selectedProducts.some(p => p.handle === handle)) {
                    const removeBtn = document.createElement('div');
                    removeBtn.dataset.handle = handle;
                    handleRemoveProduct.call(removeBtn);
                } else if (selectedProducts.length < 4) {
                    currentType = type;
                    selectedProducts.push(normalizedProduct);
                    showToast(`Đã thêm ${normalizedProduct.name} vào so sánh`, 'success');
                } else {
                    showToast('Chỉ được so sánh tối đa 4 sản phẩm!', 'danger');
                }
            } else {
                showToast('Chỉ được so sánh các sản phẩm cùng loại!', 'danger');
            }
            updateComparisonBar();
            updateActiveButtonStates();
            saveComparisonData();
        } catch (error) {
            console.error("Lỗi khi xử lý so sánh:", error);
            showToast('Sản phẩm không tồn tại hoặc có lỗi!', 'danger');
        }
    }

    function openSearchModal() {
        if (!searchModalInstance) {
            console.error("Search modal instance is not initialized!");
            return;
        }
        const searchInput = document.getElementById('searchInput');
        const searchResults = document.getElementById('searchResults');
        searchResults.innerHTML = '';
        searchInput.value = '';
        let searchTimeout = null;
        const searchInputHandler = async function() {
            clearTimeout(searchTimeout);
            const query = this.value;
            if (query.length < 2) {
                searchResults.innerHTML = '';
                return;
            }
            searchTimeout = setTimeout(async () => {
                try {
                    const response = await fetch(`/search?q=${encodeURIComponent(query)}&view=compare`);
                    const responseText = await response.text();
                    const dataParsed = JSON.parse(responseText);
                    searchResults.innerHTML = '';
                    const productList = dataParsed.products;
                    if (productList && Array.isArray(productList) && productList.length > 0) {
                        productList.forEach(product => {
                            const handle = product.url.split('/').pop().split('?')[0];
                            const type = product.type;
                            if (!currentType || type === currentType) {
                                const isSelected = selectedProducts.some(p => p.handle === handle);
                                if (!isSelected) {
                                    const div = document.createElement('div');
                                    div.className = 'mb-2 p-2 border rounded';
                                    div.innerHTML = `<div class="compare-search-product-item d-flex align-items-center justify-content-start">
<div class="compare-search-product-item-image d-flex"><img src="${product.image}" class="img-fluid me-auto ms-auto"></div>
<div class="compare-search-product-item-content ms-2 d-flex flex-column flex-grow-1">
<div class="compare-search-product-item-name mb-2">${product.title} <span>(${product.type})</span></div>
<div class="compare-search-product-item-price mb-2">${product.price}</div>
<button class="btn btn-sm btn-primary float-end add-to-compare" data-handle="${handle}" data-type="${type}">Thêm</button>
	</div></div>`;
                                    searchResults.appendChild(div);
                                }
                            }
                        });
                    } else {
                        searchResults.innerHTML = '<p class="text-center text-muted">Không tìm thấy sản phẩm nào.</p>';
                    }
                    document.querySelectorAll('.add-to-compare').forEach(btn => {
                        btn.removeEventListener('click', handleAddProductFromSearch);
                        btn.addEventListener('click', handleAddProductFromSearch);
                    });

                } catch (error) {
                    console.error("Error searching products:", error);
                    showToast('Lỗi khi tìm kiếm, có thể view=compare chưa được tạo.', 'danger');
                    searchResults.innerHTML = '<p class="text-center text-danger">Lỗi! Vui lòng đảm bảo `search.compare.liquid` tồn tại và trả về JSON hợp lệ.</p>';
                }
            }, 300);
        };
        searchInput.removeEventListener('input', searchInputHandler);
        searchInput.addEventListener('input', searchInputHandler);
        searchModalInstance.show();
    }
    async function handleAddProductFromSearch() {
        const handle = this.dataset.handle;
        const type = this.dataset.type;
        try {
            const response = await fetch(`/products/${handle}.js`);
            if (!response.ok) throw new Error('Sản phẩm không tồn tại');
            const product = await response.json();

            const normalizedProduct = normalizeProduct(product);
            if (currentType === null || type === currentType) {
                if (selectedProducts.length < 4 && !selectedProducts.some(p => p.handle === handle)) {
                    currentType = type;
                    selectedProducts.push(normalizedProduct);
                    updateComparisonBar();
                    updateActiveButtonStates();
                    saveComparisonData();
                    searchModalInstance.hide();
                    showToast(`Đã thêm ${normalizedProduct.name} vào so sánh`, 'success');
                } else {
                    showToast(selectedProducts.some(p => p.handle === handle) ? 'Sản phẩm này đã được chọn!' : 'Chỉ được so sánh tối đa 4 sản phẩm!', 'danger');
                }
            } else {
                showToast('Chỉ được so sánh các sản phẩm cùng loại!', 'danger');
            }
        } catch (error) {
            console.error("Lỗi khi thêm sản phẩm từ tìm kiếm:", error);
            showToast('Sản phẩm không tồn tại!', 'danger');
        }
    }

    function updateComparisonTable() {
        const tableBody = document.getElementById('comparison-table-body');
        if (!tableBody) return;
        tableBody.innerHTML = '';

        const attributes = [{
                title: 'Sản phẩm',
                key: 'name',
                isHeader: true
            },
            {
                title: 'Hình ảnh',
                key: 'image',
                isImage: true
            },
            {
                title: 'Giá',
                key: 'price',
                isPrice: true
            },
            {
                title: 'Tình trạng',
                key: 'available'
            },
            {
                title: 'Thương hiệu',
                key: 'vendor'
            },
            {
                title: 'Đặc điểm nổi bật',
                key: 'summary',
                isHtml: true
            },
            {
                title: 'Màu sắc',
                key: 'colors',
                isArray: true
            },
            {
                title: 'Kích thước',
                key: 'sizes',
                isArray: true
            },
            {
                title: 'Tùy chọn khác',
                key: 'otherOptionName',
                isDynamic: true
            }
        ];

        attributes.forEach(attr => {
            let rowTitle = attr.title;
            if (attr.isDynamic && attr.key === 'otherOptionName' && selectedProducts.length > 0) {
                rowTitle = selectedProducts[0].otherOptionName || 'Tùy chọn khác';
            }

            let rowHTML = `<tr><td class="comparison-table-title">${rowTitle}</td>`;

            selectedProducts.forEach(product => {
                if (attr.isHeader) {
                    rowHTML += `<th><a href="${product.url}" class="product-name">${product.name}</a></th>`;
                } else if (attr.isImage) {
                    rowHTML += `<td><img src="${product.image}" class="img-fluid product-img" alt="${product.name}"></td>`;
                } else if (attr.isPrice) {
                    let priceHtml = `<span class="price">${product.price}</span>`;
                    if (product.comparePrice) {
                        priceHtml += `<span class="old-price ms-1">${product.comparePrice}</span>`;
                    }
                    rowHTML += `<td>${priceHtml}</td>`;
                } else if (attr.isArray) {
                    const items = product[attr.key] || ['Không có'];
                    const itemSpans = items.map(item => `<span class="spec-item">${item}</span>`).join('');
                    rowHTML += `<td><div class="d-flex justify-content-center align-items-center gap-2 flex-wrap">${itemSpans}</div></td>`;
                } else if (attr.isHtml) {
                    rowHTML += `<td><div class="product-summary-content">${product[attr.key]}</div></td>`;
                } else if (attr.isDynamic && attr.key === 'otherOptionName') {
                    rowHTML += `<td>${product.otherOptions}</td>`;
                } else {
                    rowHTML += `<td>${product[attr.key]}</td>`;
                }
            });
            rowHTML += '</tr>';
            tableBody.innerHTML += rowHTML;
        });
    }

    function initComparison() {
        const compareModalElement = document.getElementById('compareModal');
        if (compareModalElement) {
            compareModalInstance = new bootstrap.Modal(compareModalElement);
        }
        const searchModalElement = document.getElementById('searchModal');
        if (searchModalElement) {
            searchModalInstance = new bootstrap.Modal(searchModalElement);
        }
        document.getElementById('clear-all')?.addEventListener('click', handleClearAll);
        document.querySelector('.minimize-btn')?.addEventListener('click', handleMinimize);
        document.querySelector('.restore-btn')?.addEventListener('click', handleRestore);
        document.getElementById('compare-now')?.addEventListener('click', handleCompareNow);
        document.body.addEventListener('click', function(event) {
            const compareButton = event.target.closest('.compare-btn');

            if (compareButton) {
                event.preventDefault();
                handleCompareButtonClick(compareButton);
            }
        });

        loadComparisonData();
    }

    function handleClearAll() {
        selectedProducts = [];
        currentType = null;
        localStorage.removeItem('comparisonBarState');
        updateComparisonBar();
        updateActiveButtonStates();
        saveComparisonData();
        showToast('Đã xóa tất cả sản phẩm so sánh', 'success');
    }

    function handleMinimize() {
        const bar = document.getElementById('comparison-bar');
        bar.classList.remove('active');
        document.querySelector('.restore-btn').style.display = 'flex';
        localStorage.setItem('comparisonBarState', 'minimized');
    }

    function handleRestore() {
        const bar = document.getElementById('comparison-bar');
        if (selectedProducts.length > 0) {
            bar.classList.add('active');
            document.querySelector('.restore-btn').style.display = 'none';
            localStorage.removeItem('comparisonBarState');
        }
    }

    function handleCompareNow() {
        if (selectedProducts.length < 2) {
            showToast('Vui lòng chọn ít nhất 2 sản phẩm để so sánh!', 'danger');
            return;
        }
        updateComparisonTable();
        if (compareModalInstance) {
            compareModalInstance.show();
        }
    }
    window.comparison = {
        init: initComparison,
        updateActiveButtonStates: updateActiveButtonStates,
        minimize: handleMinimize
    };
})();
document.addEventListener('DOMContentLoaded', () => {
    window.comparison.init();
});

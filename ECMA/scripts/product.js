function getQueryParam(param) {
    const params = new URLSearchParams(window.location.search);
    return params.get(param);
}

async function fetchProductById(id) {
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await response.json();
    return data;
}

function renderProductDetail(container, product) {
    container.innerHTML = `
        <img src="${product.thumbnail}" alt="${product.title}" />
        <h2>${product.title}</h2>
        <p><strong>Ціна:</strong> $${product.price}</p>
        <p><strong>Категорія:</strong> ${product.category}</p>
        <p><strong>Бренд:</strong> ${product.brand}</p>
        <p><strong>Опис:</strong> ${product.description}</p>
        <p><strong>Рейтинг:</strong> ${product.rating}</p>
        <p><strong>Запаси:</strong> ${product.stock}</p>
    `;
}

async function init() {
    const productId = getQueryParam('id');
    const container = document.getElementById('product-detail');
    const product = await fetchProductById(productId);
    renderProductDetail(container, product);
}

init();
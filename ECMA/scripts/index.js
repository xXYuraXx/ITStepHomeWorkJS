const productContainer = document.getElementById('product-container');
const paginationContainer = document.getElementById('pagination-container');
const inputLimit = document.getElementById('items-per-page');

async function fetchProducts(limit, skip) {
    const response = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
    const data = await response.json();
    return data;
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <h3>${product.title}</h3>
        <p>Ціна: $${product.price}</p>
        <p>Категорія: ${product.category}</p>
        <p>${product.description}</p>
    `;
    card.addEventListener('click', () => {
        window.location.href = `product.html?id=${product.id}`;
    });
    return card;
}

async function renderProducts(container, limit, page) {
    const skip = (page - 1) * limit;
    const data = await fetchProducts(limit, skip);
    container.innerHTML = '';
    data.products.forEach(product => {
        const card = createProductCard(product);
        container.appendChild(card);
    });
    return data.total;
}

function setupPagination(container, totalItems, limit, currentPage) {
    container.innerHTML = '';
    const totalPages = Math.ceil(totalItems / limit);
    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement('button');
        pageButton.textContent = i;
        if (i === currentPage) {
            pageButton.classList.add('active');
            pageButton.disabled = true;
        }
        pageButton.addEventListener('click', () => loadPage(i));
        container.appendChild(pageButton);
    }
}

async function loadPage(page = 1) {
    const limit = parseInt(inputLimit.value);
    if (limit === undefined || limit === null)
        limit = 5;
    const total = await renderProducts(productContainer, limit, page);
    setupPagination(paginationContainer, total, limit, page);
    currentPage = page;
}




let currentPage = 1;
inputLimit.addEventListener('change', () => loadPage(1));
loadPage(currentPage);


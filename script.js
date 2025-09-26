// 輪播圖簡易功能
const items = document.querySelectorAll('.carousel-item');
const prevBtn = document.querySelector('.carousel-prev');
const nextBtn = document.querySelector('.carousel-next');
let current = 0;

function showItem(idx) {
    items.forEach((item, i) => {
        item.classList.toggle('active', i === idx);
    });
    document.querySelector('.carousel-inner').style.transform = `translateX(-${idx * 100}%)`;
}

prevBtn.addEventListener('click', () => {
    current = (current - 1 + items.length) % items.length;
    showItem(current);
});

nextBtn.addEventListener('click', () => {
    current = (current + 1) % items.length;
    showItem(current);
});

showItem(current);

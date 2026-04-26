// Data
const sliderItems = [
    { id: 1, url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&h=800&fit=crop', title: 'Delicious Cakes' },
    { id: 2, url: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1200&h=800&fit=crop', title: 'Traditional Sweets' },
    { id: 3, url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&h=800&fit=crop', title: 'Fresh Baked Bread' },
    { id: 4, url: 'https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=1200&h=800&fit=crop', title: 'Assorted Mithai' },
    { id: 5, url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1200&h=800&fit=crop', title: 'Breakfast Delights' }
];

const categories = [
    { name: 'Milk Cakes', icon: '🥛', color: 'bg-blue-50' },
    { name: 'Sweets', icon: '🍬', color: 'bg-pink-50' },
    { name: 'Cakes', icon: '🎂', color: 'bg-yellow-50' },
    { name: 'Biscuits', icon: '🍪', color: 'bg-orange-50' },
    { name: 'Rusks', icon: '🍞', color: 'bg-amber-50' },
    { name: 'Nimko', icon: '🥨', color: 'bg-red-50' },
    { name: 'Bread & Bun', icon: '🥐', color: 'bg-stone-50' },
    { name: 'Puff Pastry', icon: '🥧', color: 'bg-emerald-50' },
    { name: 'Drinks', icon: '🥤', color: 'bg-cyan-50' }
];

const menuItems = [
    { name: 'Gulab Jamun', price: 'Rs. 1200/kg', category: 'Sweets', img: 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?w=500&h=400&fit=crop' },
    { name: 'Milk Cake', price: 'Rs. 1500/kg', category: 'Milk Cakes', img: 'https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=500&h=400&fit=crop' },
    { name: 'Chocolate Fudge Cake', price: 'Rs. 2500', category: 'Cakes', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=400&fit=crop' },
    { name: 'Butter Biscuits', price: 'Rs. 800/box', category: 'Biscuits', img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500&h=400&fit=crop' },
    { name: 'Premium Rusks', price: 'Rs. 450/pkt', category: 'Rusks', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&h=400&fit=crop' },
    { name: 'Spicy Nimko', price: 'Rs. 600/kg', category: 'Nimko', img: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500&h=400&fit=crop' },
    { name: 'French Croissant', price: 'Rs. 250/pc', category: 'Puff Pastry', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&h=400&fit=crop' },
    { name: 'Fresh Juice', price: 'Rs. 350', category: 'Drinks', img: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&h=400&fit=crop' }
];

// State
let currentIndex = 0;

// Init Elements
const slider = document.getElementById('hero-slider');
const thumbContainer = document.getElementById('thumbnail-container');
const categoryList = document.getElementById('category-list');
const menuGrid = document.getElementById('menu-grid');
const currentSlideText = document.getElementById('current-slide');
const totalSlidesText = document.getElementById('total-slides');

// Logic
function init() {
    // Slider
    if (slider) {
        totalSlidesText.innerText = sliderItems.length;
        sliderItems.forEach((item, index) => {
            const slide = document.createElement('div');
            slide.className = 'w-full h-full flex-shrink-0';
            slide.innerHTML = `<img src="${item.url}" class="w-full h-full object-cover">`;
            slider.appendChild(slide);

            const thumb = document.createElement('div');
            thumb.className = `thumbnail-item ${index === 0 ? 'thumbnail-active' : ''}`;
            thumb.innerHTML = `<img src="${item.url}" class="w-full h-full object-cover">`;
            thumb.onclick = () => goToSlide(index);
            thumbContainer.appendChild(thumb);
        });
    }

    // Categories
    if (categoryList) {
        categories.forEach(cat => {
            const el = document.createElement('div');
            el.className = `shrink-0 w-40 h-48 ${cat.color} rounded-3xl flex flex-col items-center justify-center gap-4 glass-card hover:-translate-y-2 transition-all cursor-pointer group`;
            el.innerHTML = `
                <div class="text-4xl group-hover:scale-110 transition-transform">${cat.icon}</div>
                <span class="font-bold text-gray-800">${cat.name}</span>
                <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#ee5253] text-xs shadow-sm"><i class="fas fa-chevron-right"></i></div>
            `;
            categoryList.appendChild(el);
        });
    }

    // Menu
    if (menuGrid) {
        menuItems.forEach(item => {
            const el = document.createElement('div');
            el.className = 'glass-card rounded-3xl overflow-hidden group hover:shadow-2xl transition-all duration-500 border border-white/20';
            el.innerHTML = `
                <div class="relative h-64 overflow-hidden">
                    <img src="${item.img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-bold text-gray-900">${item.name}</h3>
                    <p class="text-gray-500 text-sm mt-2">Authentic taste with premium quality ingredients.</p>
                    <div class="flex justify-between items-center mt-6">
                        <span class="text-xl font-bold text-gray-900">${item.price}</span>
                        <button class="w-10 h-10 bg-gray-900 text-white rounded-xl flex items-center justify-center hover:bg-[#ee5253] transition-all"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
            `;
            menuGrid.appendChild(el);
        });
    }
}

function goToSlide(index) {
    currentIndex = index;
    slider.style.transform = `translateX(-${currentIndex * (100 / sliderItems.length)}%)`;
    
    const thumbs = document.querySelectorAll('.thumbnail-item');
    thumbs.forEach((t, i) => i === currentIndex ? t.classList.add('thumbnail-active') : t.classList.remove('thumbnail-active'));
    
    currentSlideText.innerText = currentIndex + 1;
}

const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
if (nextBtn) nextBtn.onclick = () => goToSlide((currentIndex + 1) % sliderItems.length);
if (prevBtn) prevBtn.onclick = () => goToSlide((currentIndex - 1 + sliderItems.length) % sliderItems.length);

// Category Scroll
const catNext = document.getElementById('cat-next');
const catPrev = document.getElementById('cat-prev');
if (catNext) catNext.onclick = () => categoryList.scrollBy({ left: 300, behavior: 'smooth' });
if (catPrev) catPrev.onclick = () => categoryList.scrollBy({ left: -300, behavior: 'smooth' });

// Sticky Nav
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('py-3', 'shadow-lg');
        nav.classList.remove('py-4');
    } else {
        nav.classList.add('py-4');
        nav.classList.remove('py-3', 'shadow-lg');
    }
});

window.onload = init;

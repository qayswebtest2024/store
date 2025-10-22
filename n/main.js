// تهيئة Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAOhgRpF5YZ5fochZrmTniCtK4ScUnAsx0",
    authDomain: "all-in-one-testing.firebaseapp.com",
    databaseURL: "https://all-in-one-testing-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "all-in-one-testing",
    storageBucket: "all-in-one-testing.firebasestorage.app",
    messagingSenderId: "1020817144764",
    appId: "1:1020817144764:web:79999a783418c2b3e309b9",
    measurementId: "G-BV2GP93MKN"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// عناصر DOM
const productsGrid = document.getElementById('products-grid');
const loadingElement = document.querySelector('.loading');
const productModal = document.getElementById('product-modal');
const modalBody = document.getElementById('modal-body');
const categoriesFilter = document.getElementById('categories-filter');
const cartSidebar = document.getElementById('cart-sidebar');
const cartClose = document.getElementById('cart-close');
const cartItems = document.getElementById('cart-items');
const floatingCart = document.getElementById('floating-cart');
const floatingCartCount = document.getElementById('floating-cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutClose = document.getElementById('checkout-close');
const checkoutForm = document.getElementById('checkout-form');
const orderItems = document.getElementById('order-items');
const orderTotalPrice = document.getElementById('order-total-price');
const orderFinalPrice = document.getElementById('order-final-price');
const submitOrderBtn = document.getElementById('submit-order-btn');
const toastContainer = document.getElementById('toast-container');
const thankYouScreen = document.getElementById('thank-you-screen');
const thankYouBtn = document.getElementById('thank-you-btn');
const orderNumberSpan = document.getElementById('order-number');
const saveLocationBtn = document.getElementById('save-location-btn');
const resetLocationBtn = document.getElementById('reset-location-btn');
const customerLat = document.getElementById('customer-lat');
const customerLng = document.getElementById('customer-lng');
const trackOrderBtn = document.getElementById('track-order-btn');
const trackOrderModal = document.getElementById('track-order-modal');
const trackOrderClose = document.getElementById('track-order-close');
const trackOrderInput = document.getElementById('track-order-input');
const trackOrderSubmitBtn = document.getElementById('track-order-submit-btn');
const orderStatus = document.getElementById('order-status');
const statusOrderNumber = document.getElementById('status-order-number');
const statusDate = document.getElementById('status-date');
const statusTimeline = document.getElementById('status-timeline');
const customerArea = document.getElementById('customer-area');
const suggestedProducts = document.getElementById('suggested-products');
const suggestedCarousel = document.getElementById('suggested-carousel');
const carouselPrev = document.getElementById('carousel-prev');
const carouselNext = document.getElementById('carousel-next');
const checkoutProgress = document.getElementById('checkout-progress');
const progressBar = document.getElementById('progress-bar');
const stickyCheckoutBtn = document.getElementById('sticky-checkout-btn');
const stickyCartTotal = document.getElementById('sticky-cart-total');
const locateMeBtn = document.getElementById('locate-me-btn');
const scrollToTopBtn = document.getElementById('scroll-to-top');
const skeletonGrid = document.getElementById('skeleton-grid');

// متغيرات التطبيق
let allProducts = [];
let allCategories = [];
let currentCategory = 'all';
let cart = [];
let currentProduct = null;
let currentProductNote = '';
let map = null;
let marker = null;
let lastOrderId = null;
let currentTab = 'customer-info';
let userLocation = null;
let locationWatchId = null;
let deliveryPrices = {
    "صويلح": 2.00,
    "دابوق": 2.00,
    "خلدا": 2.00,
    "تلاع العلي": 2.50,
    "ام السماق": 2.50,
    "الكمالية": 2.50,
    "المدينة الطبية": 2.50,
    "شارع الجامعة": 2.50,
    "دوار الواحة": 2.50,
    "حدائق الحسين": 2.50,
    "ضاحية الرشيد": 3.00,
    " ضاحية الروضة": 3.00,
    "الجبيهة": 3.00,
    "الجاردنز": 3.00,
    "صافوط": 3.00,
    "الرابية": 3.00,
    "الدوار السابع": 3.00,
    "الدوار الثامن": 3.00,
    "البيادر": 3.00,
    "الجندويل": 3.00,
    "الكرسي": 3.00,
    "الشميساني": 3.00,
    "الامير راشد": 3.00,
    "بدر الجديدة": 3.50,
    "الدوار الرابع": 3.50,
    "الدوار الخامس": 3.50,
    "الدوار السادس": 3.50,
    "حي المنصور": 3.50,
    "الصويفية": 3.50,
    "ام اذينة": 3.50,
    "الفحيص": 4.00,
    "ماحص": 4.00,
    "الدوار الثالث": 4.00,
    "وادي صقرة": 4.00,
    "العبدلي": 4.00,
    "عبدون": 4.00,
    "دير غبار": 4.00,
    "شفا بدران": 4.00,
    "ابو نصير": 4.00,
    "ضاحية النخيل": 4.00,
    "الظهير": 4.00,
    "عين الباشا": 4.00,
    "عرجان": 4.00,
    "المدينة الرياضية": 4.00,
    "مرج الحمام": 5.00,
    "الدوار الثاني": 5.00,
    "الدوار الاول": 5.00,
    "جبل الحسين": 5.00,
    "ضاحية الاقصى": 5.00,
    "ضاحية الياسمين": 5.00,
    "الهاشمي الشمالي": 5.00,
    "جبل النزهة": 5.00,
    "ابوعليا": 5.00,
    "طبربور": 5.00,
    "ضاحية الاميرحسن": 5.00,
    "جبل النصر": 6.00,
    "عدن": 6.00,
    "حي نزال": 6.00,
    "جبل الأخضر": 6.00,
    "المقابلين": 6.00,
    "جبل الزهور": 6.00,
    "البنيات": 6.00,
    "عراق الأمير": 6.00,
    "ضاحية الحاج حسن": 6.00,
    "شارع الحرية": 6.00,
    "المنارة": 6.00,
    "ام النواره": 6.00,
    "الوحدات": 6.00,
    "أبو علندا": 7.00,
    "جاوا": 7.00,
    "الجويدة": 7.00,
    "خريبة السوق": 7.00,
    "ماركا الشمالية": 7.00,
    "ماركا الجنوبية": 7.00,
    "القويسمة": 7.00,
    "جبل الشمالي": 9.00,
    "الرصيفة": 9.00
};

// مراحل حالة الطلب
const orderStatuses = [
    { id: 'received', title: 'تم استلام الطلب', desc: 'تم تأكيد طلبك بنجاح', icon: 'fa-check' },
    { id: 'preparing', title: 'جاري التحضير', desc: 'جاري تحضير طلبك', icon: 'fa-utensils' },
    { id: 'onway', title: 'جاري التوصيل', desc: 'مندوب التوصيل في الطريق إليك', icon: 'fa-motorcycle' },
    { id: 'delivered', title: 'تم التوصيل', desc: 'تم توصيل الطلب بنجاح', icon: 'fa-home' }
];

// تهيئة التطبيق
function initApp() {
    // إنشاء الهيكل العظمي للتحميل
    createSkeletonGrid();
    
    // جلب البيانات من Google Sheets
    fetchProducts();
    
    // تحميل سلة التسوق من localStorage
    loadCartFromStorage();
    
    // إعداد مستمعات الأحداث
    setupEventListeners();
    
    // تحديث عرض سلة التسوق
    updateCartDisplay();
    
    // تحميل الصور بكسلولة
    initLazyLoading();
    
    // تهيئة الخريطة
    initMap();
    
    // التحقق من وجود رقم طلب آخر
    checkLastOrderId();
    
    // إعداد مستمع حدث التمرير
    setupScrollListener();
}

// إنشاء الهيكل العظمي للتحميل
function createSkeletonGrid() {
    skeletonGrid.innerHTML = '';
    
    for (let i = 0; i < 6; i++) {
        const skeletonCard = document.createElement('div');
        skeletonCard.className = 'skeleton-card';
        skeletonCard.innerHTML = `
            <div class="skeleton-image"></div>
            <div class="skeleton-content">
                <div class="skeleton-line short"></div>
                <div class="skeleton-line medium"></div>
                <div class="skeleton-line long"></div>
                <div class="skeleton-footer">
                    <div class="skeleton-price"></div>
                </div>
                <div class="skeleton-button"></div>
            </div>
        `;
        skeletonGrid.appendChild(skeletonCard);
    }
}

// إعداد مستمع حدث التمرير
function setupScrollListener() {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
    
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// التحقق من وجود رقم طلب آخر في التخزين المحلي
function checkLastOrderId() {
    const lastOrder = localStorage.getItem('lastOrderId');
    if (lastOrder) {
        lastOrderId = lastOrder;
    }
}

// تهيئة الخريطة باستخدام Leaflet
function initMap() {
    // إحداثيات عمان الافتراضية
    const defaultLat = 31.9539;
    const defaultLng = 35.9106;
    
    // تهيئة الخريطة
    map = L.map('location-map').setView([defaultLat, defaultLng], 13);
    
    // إضافة طبقة OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // إضافة علامة قابلة للسحب
    marker = L.marker([defaultLat, defaultLng], {draggable: true}).addTo(map);
    
    // تحديث الإحداثيات عند سحب العلامة
    marker.on('dragend', function(event) {
        const position = marker.getLatLng();
        customerLat.value = position.lat;
        customerLng.value = position.lng;
        map.panTo(position); // تحريك الخريطة إلى العلامة
    });
    
    // تحديث الإحداثيات عند النقر على الخريطة
    map.on('click', function(e) {
        marker.setLatLng(e.latlng);
        customerLat.value = e.latlng.lat;
        customerLng.value = e.latlng.lng;
        map.panTo(e.latlng); // تحريك الخريطة إلى النقطة المحددة
    });
    
    // زر حفظ الموقع
    saveLocationBtn.addEventListener('click', function() {
        if (customerLat.value && customerLng.value) {
            showToast('تم حفظ الموقع بنجاح', 'success');
        } else {
            showToast('يرجى تحديد موقع على الخريطة', 'error');
        }
    });
    
    // زر إعادة تعيين
    resetLocationBtn.addEventListener('click', function() {
        const defaultPosition = L.latLng(defaultLat, defaultLng);
        marker.setLatLng(defaultPosition);
        map.setView(defaultPosition, 13);
        customerLat.value = '';
        customerLng.value = '';
        showToast('تم إعادة تعيين الموقع', 'info');
    });
    
    // زر تحديد الموقع الحالي
    locateMeBtn.addEventListener('click', locateUser);
}

// تحديد موقع المستخدم الحالي
function locateUser() {
    if (!navigator.geolocation) {
        showToast('متصفحك لا يدعم خاصية تحديد الموقع', 'error');
        return;
    }
    
    locateMeBtn.disabled = true;
    locateMeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    
    // إيقاف أي عملية تحديد موقع سابقة
    if (locationWatchId) {
        navigator.geolocation.clearWatch(locationWatchId);
    }
    
    // طلب الموقع الحالي
    locationWatchId = navigator.geolocation.watchPosition(
        function(position) {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            
            // حفظ موقع المستخدم
            userLocation = { lat, lng };
            
            // تحديث الخريطة والعنوان
            const newPosition = L.latLng(lat, lng);
            marker.setLatLng(newPosition);
            map.setView(newPosition, 16);
            customerLat.value = lat;
            customerLng.value = lng;
            
            // إعادة تعيين زر تحديد الموقع
            locateMeBtn.disabled = false;
            locateMeBtn.innerHTML = '<i class="fas fa-location-arrow"></i>';
            
            // إظهار رسالة نجاح
            showToast('تم تحديد موقعك بنجاح', 'success');
            
            // إيقاف متابعة الموقع بعد الحصول عليه
            navigator.geolocation.clearWatch(locationWatchId);
            locationWatchId = null;
        },
        function(error) {
            console.error('خطأ في تحديد الموقع:', error);
            
            // إعادة تعيين زر تحديد الموقع
            locateMeBtn.disabled = false;
            locateMeBtn.innerHTML = '<i class="fas fa-location-arrow"></i>';
            
            let errorMessage = 'حدث خطأ في تحديد الموقع';
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = 'تم رفض الإذن للوصول إلى الموقع';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = 'معلومات الموقع غير متاحة';
                    break;
                case error.TIMEOUT:
                    errorMessage = 'انتهت مهلة طلب الموقع';
                    break;
            }
            
            showToast(errorMessage, 'error');
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 60000
        }
    );
}

// جلب المنتجات من Google Sheets
function fetchProducts() {
    const apiUrl = 'https://script.google.com/macros/s/AKfycbww7lcWs_0perJbphln6g3ocH0Zm7HqOqLn-MvLWw-bvlpN1foxvUSmCBNMinW0EiKo9A/exec';
    
    loadingElement.style.display = 'block';
    
    // استخدام تقنية التخزين المؤقت للمنتجات
    const cachedProducts = localStorage.getItem('cachedProducts');
    const cacheTimestamp = localStorage.getItem('cacheTimestamp');
    const now = Date.now();
    
    // إذا كانت البيانات مخزنة ومضى أقل من 5 دقائق على تخزينها
    if (cachedProducts && cacheTimestamp && (now - cacheTimestamp < 5 * 60 * 1000)) {
        try {
            const data = JSON.parse(cachedProducts);
            processProductsData(data);
            loadingElement.style.display = 'none';
            return;
        } catch (e) {
            console.error('Error parsing cached products:', e);
        }
    }
    
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            // تخزين البيانات مؤقتاً
            localStorage.setItem('cachedProducts', JSON.stringify(data));
            localStorage.setItem('cacheTimestamp', now.toString());
            
            processProductsData(data);
        })
        .catch(error => {
            console.error('حدث خطأ في جلب البيانات:', error);
            
            // عرض رسالة خطأ
            loadingElement.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>حدث خطأ في تحميل المنتجات. يرجى المحاولة لاحقاً.</p>
                </div>
            `;
        });
}

// معالجة بيانات المنتجات
function processProductsData(data) {
    // معالجة البيانات فقط إذا كانت متاحة
    if (data && data.length > 0) {
        allProducts = normalizeProducts(data);
        
        // استخراج المجموعات الفريدة من المنتجات
        extractUniqueCategories();
        
        // إنشاء أزرار التصنيفات
        createCategoryButtons();
    } else {
        // عرض رسالة عدم وجود منتجات
        loadingElement.innerHTML = `
            <div class="no-results">
                <i class="fas fa-exclamation-circle"></i>
                <p>لا توجد منتجات متاحة حالياً</p>
            </div>
        `;
    }
    
    // إخفاء رسالة التحميل والهيكل العظمي
    loadingElement.style.display = 'none';
    skeletonGrid.style.display = 'none';
    
    // عرض المنتجات
    displayProducts(allProducts);
}

// تطبيع بيانات المنتجات
function normalizeProducts(products) {
    return products
        .filter(product => product.name && product.name.trim() !== '') // إزالة المنتجات الوهمية
        .map(product => {
        // التحويل إلى الأرقام إذا لزم الأمر
        if (product.price && typeof product.price === 'string') {
            product.price = parseFloat(product.price);
        }
        
        if (product.rating && typeof product.rating === 'string') {
            product.rating = parseFloat(product.rating);
        }
        
        // تقسيم الصور إذا كانت سلسلة نصية
        if (product.images && typeof product.images === 'string') {
            product.images = product.images.split(',').map(url => url.trim());
        } else if (!product.images) {
            product.images = [product.image || 'https://via.placeholder.com/300x200?text=صورة+غير+متاحة'];
        }
        
        // تقسيم المكونات إذا كانت سلسلة نصية
        if (product.ingredients && typeof product.ingredients === 'string') {
            product.ingredients = product.ingredients.split(',').map(ing => ing.trim());
        }
        
        // تقسيم التصنيفات إذا كانت سلسلة نصية
        if (product.labels && typeof product.labels === 'string') {
            product.labels = product.labels.split(',').map(label => label.trim());
        }
        
        // إنشاء معرف فريد إذا لم يكن موجودًا
        if (!product.id) {
            product.id = 'prod_' + Math.random().toString(36).substr(2, 9);
        }
        
        return product;
    });
}

// استخراج المجموعات الفريدة
function extractUniqueCategories() {
    // استخراج جميع المجموعات من المنتجات
    const categories = allProducts.map(product => product.category);
    
    // إزالة المجموعات الوهمية والفارغة
    allCategories = [...new Set(categories.filter(cat => cat && cat.trim() !== ''))];
}

// إنشاء أزرار التصنيفات
function createCategoryButtons() {
    // مسح القائمة الحالية
    categoriesFilter.innerHTML = '';
    
    // زر "الكل"
    const allButton = document.createElement('button');
    allButton.className = 'category-filter-btn active';
    allButton.textContent = 'الكل';
    allButton.addEventListener('click', () => setActiveCategory('all'));
    categoriesFilter.appendChild(allButton);
    
    // أزرار التصنيفات
    allCategories.forEach(category => {
        const categoryButton = document.createElement('button');
        categoryButton.className = 'category-filter-btn';
        categoryButton.textContent = category;
        categoryButton.addEventListener('click', () => setActiveCategory(category));
        categoriesFilter.appendChild(categoryButton);
    });
}

// تعيين التصنيف النشط
function setActiveCategory(category) {
    currentCategory = category;
    
    // تحديث الأزرار النشطة
    document.querySelectorAll('.category-filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === category || (category === 'all' && btn.textContent === 'الكل')) {
            btn.classList.add('active');
        }
    });
    
    // تصفية المنتجات
    filterProducts();
}

// إعداد مستمعات الأحداث
function setupEventListeners() {
    // إغلاق نافذة التفاصيل
    document.querySelector('.modal-close').addEventListener('click', () => {
        productModal.classList.remove('active');
        currentProductNote = '';
    });
    
    // إغلاق النافذة عند النقر خارجها
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            productModal.classList.remove('active');
            currentProductNote = '';
        }
    });
    
    // فتح وإغلاق سلة التسوق
    floatingCart.addEventListener('click', () => {
        cartSidebar.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
        
        // عرض المنتجات المقترحة عند فتح السلة
        if (cartSidebar.classList.contains('active')) {
            showSuggestedProducts();
        }
    });
    
    cartClose.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
        document.body.classList.remove('no-scroll');
    });
    
    // فتح نافذة إتمام الطلب
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('سلة التسوق فارغة', 'error');
            return;
        }
        
        // إعادة تعيين التبويبات إلى الأول
        switchTab('customer-info');
        
        // تحديث ملخص الطلب
        updateOrderSummary();
        
        // فتح نافذة إتمام الطلب
        checkoutModal.classList.add('active');
        document.body.classList.add('no-scroll');
    });
    
    // الزر الثابت لإتمام الطلب
    stickyCheckoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('سلة التسوق فارغة', 'error');
            return;
        }
        
        // إعادة تعيين التبويبات إلى الأول
        switchTab('customer-info');
        
        // تحديث ملخص الطلب
        updateOrderSummary();
        
        // فتح نافذة إتمام الطلب
        checkoutModal.classList.add('active');
        document.body.classList.add('no-scroll');
    });
    
    // إغلاق نافذة إتمام الطلب
    checkoutClose.addEventListener('click', () => {
        checkoutModal.classList.remove('active');
        document.body.classList.remove('no-scroll');
    });
    
    // إرسال الطلب
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        submitOrder();
    });
    
    // زر الشكر
    thankYouBtn.addEventListener('click', () => {
        thankYouScreen.classList.remove('active');
        document.body.classList.remove('no-scroll');
    });
    
    // تتبع الطلب
    trackOrderBtn.addEventListener('click', () => {
        trackOrderModal.classList.add('active');
        document.body.classList.add('no-scroll');
        
        // إذا كان هناك طلب سابق، نعرض رقمه تلقائياً
        if (lastOrderId) {
            trackOrderInput.value = lastOrderId;
        }
    });
    
    trackOrderClose.addEventListener('click', () => {
        trackOrderModal.classList.remove('active');
        document.body.classList.remove('no-scroll');
    });
    
    trackOrderSubmitBtn.addEventListener('click', () => {
        const orderId = trackOrderInput.value.trim();
        if (orderId) {
            trackOrder(orderId);
        } else {
            showToast('يرجى إدخال رقم الطلب', 'error');
        }
    });
    
    // السماح بالبحث عن الطلب بالضغط على Enter
    trackOrderInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            trackOrderSubmitBtn.click();
        }
    });
    
    // التنقل بين التبويبات
    document.querySelectorAll('.tab-btn.next').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const nextTab = btn.getAttribute('data-next');
            if (validateTab(currentTab)) {
                switchTab(nextTab);
            }
        });
    });
    
    document.querySelectorAll('.tab-btn.prev').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const prevTab = btn.getAttribute('data-prev');
            switchTab(prevTab);
        });
    });
    
    // النقر على مؤشر التقدم
    document.querySelectorAll('.progress-step').forEach(step => {
        step.addEventListener('click', () => {
            const tabId = step.getAttribute('data-step');
            if (validateTab(currentTab)) {
                switchTab(tabId);
            }
        });
    });
    
    // تحديث سعر التوصيل عند تغيير المنطقة
    customerArea.addEventListener('change', () => {
        if (currentTab === 'order-review') {
            updateOrderSummary();
        }
    });
    
    // التنقل في كاروسل المنتجات المقترحة
    carouselPrev.addEventListener('click', () => {
        suggestedCarousel.scrollBy({ left: -200, behavior: 'smooth' });
    });
    
    carouselNext.addEventListener('click', () => {
        suggestedCarousel.scrollBy({ left: 200, behavior: 'smooth' });
    });
}

// التحقق من صحة بيانات التبويب الحالي
function validateTab(tabId) {
    if (tabId === 'customer-info') {
        const name = document.getElementById('customer-name').value;
        const phone = document.getElementById('customer-phone').value;
        
        if (!name || !phone) {
            showToast('يرجى ملء جميع الحقول المطلوبة', 'error');
            return false;
        }
        
        if (phone.length < 10) {
            showToast('يرجى إدخال رقم هاتف صحيح', 'error');
            return false;
        }
    } else if (tabId === 'delivery-info') {
        const area = document.getElementById('customer-area').value;
        
        if (!area) {
            showToast('يرجى ملء جميع الحقول المطلوبة', 'error');
            return false;
        }
    }
    
    return true;
}

// تغيير التبويب النشط
function switchTab(tabId) {
    // إخفاء جميع المحتويات
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // تحديث مؤشر التقدم
    updateProgressBar(tabId);
    
    // إظهار المحتوى المحدد
    document.getElementById(`${tabId}-tab`).classList.add('active');
    
    // تحديث التبويب الحالي
    currentTab = tabId;
    
    // إذا كان التبويب النشط هو مراجعة الطلب، نقوم بتحديث الملخص
    if (tabId === 'order-review') {
        updateOrderSummary();
    }
}

// تحديث شريط التقدم
function updateProgressBar(currentTab) {
    const steps = document.querySelectorAll('.progress-step');
    let progressWidth = '0%';
    
    steps.forEach(step => {
        step.classList.remove('active', 'completed');
    });
    
    if (currentTab === 'customer-info') {
        progressWidth = '0%';
        steps[0].classList.add('active');
    } else if (currentTab === 'delivery-info') {
        progressWidth = '50%';
        steps[0].classList.add('completed');
        steps[1].classList.add('active');
    } else if (currentTab === 'order-review') {
        progressWidth = '100%';
        steps[0].classList.add('completed');
        steps[1].classList.add('completed');
        steps[2].classList.add('active');
    }
    
    progressBar.style.width = progressWidth;
}

// تصفية المنتجات حسب المجموعة
function filterProducts() {
    let filtered = allProducts;
    
    // التصفية حسب المجموعة
    if (currentCategory !== 'all') {
        filtered = filtered.filter(product => 
            product.category === currentCategory
        );
    }
    
    // عرض المنتجات المصفاة
    displayProducts(filtered);
}

// عرض المنتجات في الشبكة
function displayProducts(products) {
    // مسح الشبكة الحالية
    productsGrid.innerHTML = '';
    
    // التحقق من وجود منتجات
    if (products.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>لم يتم العثور على منتجات في هذا التصنيف</p>
            </div>
        `;
        return;
    }
    
    // إنشاء بطاقات المنتجات
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.images[0]}" alt="${product.name}" loading="lazy" class="lazy-load">
                ${product.labels && product.labels.length > 0 ? `
                <div class="product-labels">
                    ${product.labels.slice(0, 2).map(label => 
                        `<span class="product-label ${label === 'جديد' ? 'new' : label === 'الأكثر مبيعاً' ? 'popular' : ''}">${label}</span>`
                    ).join('')}
                </div>
                ` : ''}
            </div>
            <div class="product-details">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description || ''}</p>
                <div class="product-footer">
                    <div class="product-price">${product.price ? product.price.toFixed(2) : '0.00'} د.أ</div>
                    ${product.rating ? `
                    <div class="product-rating">
                        ${getRatingStars(product.rating)}
                    </div>
                    ` : ''}
                </div>
                <button class="add-to-cart-btn" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> إضافة إلى السلة
                </button>
            </div>
        `;
        
        // تحميل الصور بكسلولة
        const productImage = productCard.querySelector('img');
        productImage.addEventListener('load', () => {
            productImage.classList.add('loaded');
        });
        
        // إضافة مستمع حدث لعرض تفاصيل المنتج
        productCard.addEventListener('click', (e) => {
            if (!e.target.classList.contains('add-to-cart-btn')) {
                showProductDetails(product);
            }
        });
        
        // إضافة مستمع حدث لإضافة المنتج إلى السلة
        const addToCartBtn = productCard.querySelector('.add-to-cart-btn');
        addToCartBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product);
        });
        
        productsGrid.appendChild(productCard);
    });
}

// إنشاء عناصر النجوم للتقييم
function getRatingStars(rating) {
    if (!rating) return '';
    
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let stars = '';
    
    // نجوم كاملة
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    // نصف نجمة
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // نجوم فارغة
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// عرض تفاصيل المنتج في النافذة المنبثقة
function showProductDetails(product) {
    currentProduct = product;
    modalBody.innerHTML = `
        <div class="modal-images">
            <img src="${product.images[0]}" alt="${product.name}" class="modal-main-image" id="main-image">
            ${product.images.length > 1 ? `
            <div class="modal-image-thumbnails">
                ${product.images.map((img, index) => `
                    <img src="${img}" alt="صورة ${index + 1}" class="modal-thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">
                `).join('')}
            </div>
            ` : ''}
        </div>
        <div class="modal-details">
            <h2 class="modal-name">${product.name}</h2>
            ${product.rating ? `
            <div class="modal-rating">
                ${getRatingStars(product.rating)} (${product.rating})
            </div>
            ` : ''}
            <div class="modal-price">${product.price ? product.price.toFixed(2) : '0.00'} د.أ</div>
            <p class="modal-description">${product.description || 'لا يوجد وصف متاح'}</p>
            
            ${product.ingredients && product.ingredients.length > 0 ? `
            <div class="modal-ingredients">
                <h3 class="ingredients-title">المكونات:</h3>
                <ul class="ingredients-list">
                    ${product.ingredients.map(ing => 
                        `<li>${ing}</li>`
                    ).join('')}
                </ul>
            </div>
            ` : ''}
            
            ${product.labels && product.labels.length > 0 ? `
            <div class="modal-labels">
                ${product.labels.map(label => 
                    `<span class="product-label">${label}</span>`
                ).join('')}
            </div>
            ` : ''}
            
            <div class="product-note-container">
                <label class="product-note-label">ملاحظات على المنتج (اختياري):</label>
                <textarea class="product-note-input" placeholder="أضف ملاحظاتك على هذا المنتج..." id="product-note-input">${currentProductNote}</textarea>
            </div>
            
            <div class="modal-add-to-cart">
                <div class="modal-quantity">
                    <button class="modal-quantity-btn" id="modal-decrease">-</button>
                    <input type="number" class="modal-quantity-input" id="modal-quantity" value="1" min="1">
                    <button class="modal-quantity-btn" id="modal-increase">+</button>
                </div>
                <button class="modal-add-btn" id="modal-add-to-cart">
                    <i class="fas fa-cart-plus"></i> إضافة إلى السلة
                </button>
            </div>
        </div>
    `;
    
    // حفظ الملاحظات عند التغيير
    const noteInput = document.getElementById('product-note-input');
    noteInput.addEventListener('input', () => {
        currentProductNote = noteInput.value;
    });
    
    // إعداد مستمعات الأحداث للصور المصغرة
    if (product.images.length > 1) {
        const thumbnails = modalBody.querySelectorAll('.modal-thumbnail');
        const mainImage = modalBody.querySelector('#main-image');
        
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                // تحديث الصورة الرئيسية
                mainImage.src = thumb.src;
                
                // تحديث الصورة النشطة
                thumbnails.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
        });
    }
    
    // إعداد مستمعات الأحداث لكمية المنتج
    const quantityInput = modalBody.querySelector('#modal-quantity');
    const decreaseBtn = modalBody.querySelector('#modal-decrease');
    const increaseBtn = modalBody.querySelector('#modal-increase');
    const addToCartBtn = modalBody.querySelector('#modal-add-to-cart');
    
    decreaseBtn.addEventListener('click', () => {
        if (quantityInput.value > 1) {
            quantityInput.value = parseInt(quantityInput.value) - 1;
        }
    });
    
    increaseBtn.addEventListener('click', () => {
        quantityInput.value = parseInt(quantityInput.value) + 1;
    });
    
    addToCartBtn.addEventListener('click', () => {
        const quantity = parseInt(quantityInput.value);
        addToCart(product, quantity, currentProductNote);
        productModal.classList.remove('active');
        currentProductNote = '';
    });
    
    // عرض النافذة المنبثقة
    productModal.classList.add('active');
}

// إضافة منتج إلى سلة التسوق مع تأثير
function addToCart(product, quantity = 1, note = '') {
    // التحقق مما إذا كان المنتج موجودًا بالفعل في السلة
    const existingItemIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingItemIndex !== -1) {
        // تحديث الكمية إذا كان المنتج موجودًا
        cart[existingItemIndex].quantity += quantity;
        // تحديث الملاحظات إذا كانت موجودة
        if (note) {
            cart[existingItemIndex].note = note;
        }
    } else {
        // إضافة منتج جديد إلى السلة
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            quantity: quantity,
            note: note
        });
    }
    
    // حفظ السلة في localStorage
    saveCartToStorage();
    
    // تحديث عرض السلة
    updateCartDisplay();
    
    // إضافة تأثير اهتزاز لزر السلة
    floatingCart.classList.add('cart-bounce');
    setTimeout(() => {
        floatingCart.classList.remove('cart-bounce');
    }, 600);
    
    // عرض إشعار
    showToast('تمت إضافة المنتج إلى السلة', 'success');
}

// تحديث كمية منتج في السلة
function updateCartItemQuantity(id, quantity) {
    const itemIndex = cart.findIndex(item => item.id === id);
    
    if (itemIndex !== -1) {
        if (quantity <= 0) {
            // إزالة المنتج إذا كانت الكمية 0
            cart.splice(itemIndex, 1);
            showToast('تمت إزالة المنتج من السلة', 'info');
        } else {
            // تحديث الكمية
            cart[itemIndex].quantity = quantity;
        }
        
        // حفظ السلة في localStorage
        saveCartToStorage();
        
        // تحديث عرض السلة
        updateCartDisplay();
    }
}

// حفظ سلة التسوق في localStorage
function saveCartToStorage() {
    localStorage.setItem('bakeryCart', JSON.stringify(cart));
}

// تحميل سلة التسوق من localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('bakeryCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// تحديث عرض سلة التسوق
function updateCartDisplay() {
    // تحديث عدد العناصر في السلة
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    floatingCartCount.textContent = totalItems;
    
    // تحديث العناصر في السلة
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>سلة التسوق فارغة</p>
            </div>
        `;
        cartTotalPrice.textContent = '0.00';
        
        // إخفاء قسم المنتجات المقترحة إذا كانت السلة فارغة
        suggestedProducts.style.display = 'none';
        
        // إخفاء الزر الثابت
        stickyCheckoutBtn.style.display = 'none';
    } else {
        cartItems.innerHTML = '';
        let totalPrice = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalPrice += itemTotal;
            
            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    ${item.note ? `<div class="cart-item-note">${item.note}</div>` : ''}
                    <div class="cart-item-price">${item.price.toFixed(2)} د.أ × ${item.quantity} = ${itemTotal.toFixed(2)} د.أ</div>
                    <div class="cart-item-controls">
                        <button class="remove-item" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                        <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                        <button class="quantity-btn increase" data-id="${item.id}">+</button>
                    </div>
                </div>
            `;
            
            // إضافة مستمعات الأحداث للتحكم في الكمية
            const decreaseBtn = cartItemElement.querySelector('.decrease');
            const increaseBtn = cartItemElement.querySelector('.increase');
            const quantityInput = cartItemElement.querySelector('.quantity-input');
            const removeBtn = cartItemElement.querySelector('.remove-item');
            
            decreaseBtn.addEventListener('click', () => {
                updateCartItemQuantity(item.id, item.quantity - 1);
            });
            
            increaseBtn.addEventListener('click', () => {
                updateCartItemQuantity(item.id, item.quantity + 1);
            });
            
            quantityInput.addEventListener('change', (e) => {
                updateCartItemQuantity(item.id, parseInt(e.target.value));
            });
            
            removeBtn.addEventListener('click', () => {
                updateCartItemQuantity(item.id, 0);
            });
            
            cartItems.appendChild(cartItemElement);
        });
        
        // تحديث السعر الإجمالي
        cartTotalPrice.textContent = totalPrice.toFixed(2);
        stickyCartTotal.textContent = totalPrice.toFixed(2);
        
        // إظهار قسم المنتجات المقترحة
        suggestedProducts.style.display = 'block';
        
        // إظهار الزر الثابت
        stickyCheckoutBtn.style.display = 'flex';
    }
}

// عرض المنتجات المقترحة في السلة
function showSuggestedProducts() {
    // مسح المحتوى الحالي
    suggestedCarousel.innerHTML = '';
    
    // إذا لم يكن هناك منتجات، لا نعرض أي شيء
    if (allProducts.length === 0) return;
    
    // اختيار 6 منتجات عشوائية (أو أقل إذا لم يكن هناك منتجات كافية)
    const randomProducts = [...allProducts]
        .sort(() => 0.5 - Math.random())
        .slice(0, 6);
    
    // إضافة المنتجات إلى القسم
    randomProducts.forEach(product => {
        const suggestedItem = document.createElement('div');
        suggestedItem.className = 'suggested-item';
        suggestedItem.innerHTML = `
            <div class="suggested-image">
                <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
            </div>
            <div class="suggested-details">
                <div class="suggested-name">${product.name}</div>
                ${product.rating ? `
                <div class="suggested-rating">
                    ${getRatingStars(product.rating)}
                </div>
                ` : ''}
                <div class="suggested-price">${product.price.toFixed(2)} د.أ</div>
                <button class="suggested-add-btn" data-id="${product.id}">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        `;
        
        // إضافة حدث النقر لإضافة المنتج إلى السلة
        const addButton = suggestedItem.querySelector('.suggested-add-btn');
        addButton.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product);
        });
        
        // إضافة حدث النقر لعرض تفاصيل المنتج
        suggestedItem.addEventListener('click', () => {
            showProductDetails(product);
        });
        
        suggestedCarousel.appendChild(suggestedItem);
    });
}

// تحديث ملخص الطلب
function updateOrderSummary() {
    orderItems.innerHTML = '';
    let totalPrice = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        
        const orderItemElement = document.createElement('div');
        orderItemElement.className = 'order-item';
        orderItemElement.innerHTML = `
            <span>${item.name} (${item.quantity})</span>
            <span>${itemTotal.toFixed(2)} د.أ</span>
            ${item.note ? `<div class="order-item-note">${item.note}</div>` : ''}
        `;
        
        orderItems.appendChild(orderItemElement);
    });
    
    // حساب سعر التوصيل والخصم
    const selectedArea = customerArea.value;
    let deliveryPrice = 0;
    let discountAmount = 0;
    
    if (selectedArea && deliveryPrices[selectedArea]) {
        deliveryPrice = deliveryPrices[selectedArea];
        
        // تطبيق الخصم حسب قيمة الطلب
        if (totalPrice >= 15) {
            discountAmount = 3;
        } else if (totalPrice >= 10) {
            discountAmount = 2;
        }
        
        // التأكد من أن الخصم لا يتجاوز سعر التوصيل
        if (discountAmount > deliveryPrice) {
            discountAmount = deliveryPrice;
        }
    }
    
    // حساب السعر النهائي
    const finalPrice = totalPrice + deliveryPrice - discountAmount;
    
    // تحديث الأسعار في الواجهة
    orderTotalPrice.textContent = totalPrice.toFixed(2) + ' د.أ';
    orderFinalPrice.textContent = finalPrice.toFixed(2) + ' د.أ';
}

// إرسال الطلب
function submitOrder() {
    const customerName = document.getElementById('customer-name').value;
    const customerPhone = document.getElementById('customer-phone').value;
    const customerAreaValue = document.getElementById('customer-area').value;
    const customerNotes = document.getElementById('customer-notes').value;
    const customerLatValue = customerLat.value;
    const customerLngValue = customerLng.value;

    // التحقق من الحقول المطلوبة
    if (!customerName || !customerPhone || !customerAreaValue) {
        showToast('يرجى ملء جميع الحقول المطلوبة', 'error');
        return;
    }

    // تعطيل زر الإرسال أثناء المعالجة
    submitOrderBtn.disabled = true;
    submitOrderBtn.textContent = 'جاري إرسال الطلب...';

    // حساب سعر التوصيل والخصم
    let deliveryPrice = deliveryPrices[customerAreaValue] || 0;
    let discountAmount = 0;
    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    // تطبيق الخصم حسب قيمة الطلب
    if (totalPrice >= 15) {
        discountAmount = 3;
    } else if (totalPrice >= 10) {
        discountAmount = 2;
    }
    
    // التأكد من أن الخصم لا يتجاوز سعر التوصيل
    if (discountAmount > deliveryPrice) {
        discountAmount = deliveryPrice;
    }
    
    // حساب السعر النهائي
    const finalPrice = totalPrice + deliveryPrice - discountAmount;

    // إنشاء رقم طلب فريد
    generateUniqueOrderId().then(orderId => {
        // إنشاء رابط الموقع
        const mapLink = customerLatValue && customerLngValue ? 
            `https://www.openstreetmap.org/?mlat=${customerLatValue}&mlon=${customerLngValue}#map=16/${customerLatValue}/${customerLngValue}` : '';

        // تجهيز بيانات الطلب
        const orderData = {
            orderId: orderId,
            customerName: customerName,
            customerPhone: customerPhone,
            deliveryArea: customerAreaValue,
            customerNotes: customerNotes,
            customerLat: customerLatValue,
            customerLng: customerLngValue,
            mapLink: mapLink,
            items: cart,
            total: totalPrice,
            deliveryPrice: deliveryPrice,
            discountAmount: discountAmount,
            finalPrice: finalPrice,
            date: new Date().toISOString(),
            status: 'received',
            statusHistory: [
                {
                    status: 'received',
                    timestamp: new Date().toISOString(),
                    message: 'تم استلام الطلب'
                }
            ]
        };

        // إرسال الطلب إلى Firebase
        sendOrderToFirebase(orderData);
    }).catch(error => {
        console.error('Error generating order ID:', error);
        showToast('حدث خطأ في إنشاء رقم الطلب. يرجى المحاولة مرة أخرى.', 'error');
        submitOrderBtn.disabled = false;
        submitOrderBtn.textContent = 'تأكيد الطلب';
    });
}

// إنشاء رقم طلب فريد مع التحقق من عدم التكرار
function generateUniqueOrderId() {
    return new Promise((resolve, reject) => {
        const generateId = () => {
            const timestamp = new Date().getTime().toString().slice(-6);
            const random = Math.random().toString(36).substr(2, 4).toUpperCase();
            const orderId = `ORD-${timestamp}-${random}`;
            
            // التحقق من أن الرقم غير مستخدم من قبل
            const ordersRef = database.ref('orders');
            ordersRef.orderByChild('orderId').equalTo(orderId).once('value')
                .then(snapshot => {
                    if (!snapshot.exists()) {
                        resolve(orderId);
                    } else {
                        // إذا كان الرقم موجوداً، نحاول مرة أخرى
                        generateId();
                    }
                })
                .catch(error => {
                    reject(error);
                });
        };
        
        // بدء عملية إنشاء الرقم
        generateId();
    });
}

// إرسال الطلب إلى Firebase
function sendOrderToFirebase(orderData) {
    const ordersRef = database.ref('orders');
    const newOrderRef = ordersRef.push();
    
    newOrderRef.set(orderData)
        .then(() => {
            // نجاح إرسال الطلب
            const orderId = orderData.orderId;
            
            // حفظ رقم الطلب محلياً
            lastOrderId = orderId;
            localStorage.setItem('lastOrderId', orderId);
            
            // عرض شاشة الشكر
            showThankYouScreen(orderId);
            
            // تفريغ السلة
            cart = [];
            saveCartToStorage();
            updateCartDisplay();
            
            // تفريغ النموذج
            checkoutForm.reset();
            
            // إغلاق نافذة الطلب
            checkoutModal.classList.remove('active');
            
            // إعادة تمكين زر الإرسال
            submitOrderBtn.disabled = false;
            submitOrderBtn.textContent = 'تأكيد الطلب';
        })
        .catch((error) => {
            // فشل إرسال الطلب
            console.error('Error saving order:', error);
            showToast('حدث خطأ في إرسال الطلب. يرجى المحاولة مرة أخرى.', 'error');
            
            // إعادة تمكين زر الإرسال
            submitOrderBtn.disabled = false;
            submitOrderBtn.textContent = 'تأكيد الطلب';
        });
}

// تتبع الطلب
function trackOrder(orderId) {
    const ordersRef = database.ref('orders');
    
    // إظهار رسالة تحميل
    orderStatus.style.display = 'block';
    statusTimeline.innerHTML = `
        <div class="loading">
            <div class="loading-spinner"></div>
            <p>جاري تحميل حالة الطلب...</p>
        </div>
    `;
    
    ordersRef.orderByChild('orderId').equalTo(orderId).once('value')
        .then(snapshot => {
            if (snapshot.exists()) {
                const orderData = Object.values(snapshot.val())[0];
                displayOrderStatus(orderData);
            } else {
                orderStatus.style.display = 'none';
                showToast('لم يتم العثور على طلب بهذا الرقم', 'error');
            }
        })
        .catch(error => {
            console.error('Error fetching order:', error);
            orderStatus.style.display = 'none';
            showToast('حدث خطأ في جلب بيانات الطلب', 'error');
        });
}

// عرض حالة الطلب
function displayOrderStatus(orderData) {
    statusOrderNumber.textContent = orderData.orderId;
    statusDate.textContent = new Date(orderData.date).toLocaleDateString('ar-AR');
    
    // تحديث حالة الطلب حسب البيانات
    updateStatusDisplay(orderData.status, orderData.statusHistory);
    
    // عرض نافذة حالة الطلب
    orderStatus.style.display = 'block';
}

// تحديث عرض حالة الطلب
function updateStatusDisplay(currentStatus, statusHistory) {
    statusTimeline.innerHTML = '';
    
    orderStatuses.forEach(status => {
        const statusStep = document.createElement('div');
        statusStep.className = 'status-step';
        
        // تحديد إذا كانت هذه الخطوة مكتملة أو نشطة
        const isCompleted = isStatusCompleted(status.id, currentStatus);
        const isActive = status.id === currentStatus;
        
        if (isCompleted) statusStep.classList.add('completed');
        if (isActive) statusStep.classList.add('active');
        
        // البحث عن الوقت المناسب لهذه الحالة في history
        const statusTime = getStatusTime(status.id, statusHistory);
        
        statusStep.innerHTML = `
            <div class="status-step-icon">
                <i class="fas ${status.icon}"></i>
            </div>
            <div class="status-step-content">
                <div class="status-step-title">${status.title}</div>
                <div class="status-step-desc">${status.desc} ${statusTime ? ` - ${statusTime}` : ''}</div>
            </div>
        `;
        
        statusTimeline.appendChild(statusStep);
    });
}

// التحقق إذا كانت حالة معينة مكتملة
function isStatusCompleted(statusId, currentStatus) {
    const statusOrder = orderStatuses.map(s => s.id);
    const currentIndex = statusOrder.indexOf(currentStatus);
    const statusIndex = statusOrder.indexOf(statusId);
    
    return statusIndex < currentIndex;
}

// الحصول على وقت حالة محددة من history
function getStatusTime(statusId, statusHistory) {
    if (!statusHistory) return null;
    
    const statusEntry = statusHistory.find(entry => entry.status === statusId);
    if (statusEntry && statusEntry.timestamp) {
        return new Date(statusEntry.timestamp).toLocaleTimeString('ar-AR');
    }
    
    return null;
}

// عرض شاشة الشكر
function showThankYouScreen(orderId) {
    orderNumberSpan.textContent = orderId;
    thankYouScreen.classList.add('active');
    document.body.classList.add('no-scroll');
}

// عرض إشعار Toast محسن
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-icon">
            ${type === 'success' ? '<i class="fas fa-check-circle"></i>' : 
              type === 'error' ? '<i class="fas fa-exclamation-circle"></i>' : 
              '<i class="fas fa-info-circle"></i>'}
        </div>
        <div class="toast-message">${message}</div>
    `;
    
    toastContainer.appendChild(toast);
    
    // إزالة الإشعار تلقائيًا بعد 3 ثوان
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// تهيئة تحميل الصور بكسلولة
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('.lazy-load');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src; // إعادة تحميل الصورة
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '0px 0px 100px 0px' // تحميل الصور قبل 100px من ظهورها
        });
        
        lazyImages.forEach(img => {
            // تعيين صورة placeholder صغيرة الحجم أولاً
            if (img.getAttribute('data-src')) {
                img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"%3E%3C/svg%3E';
                img.setAttribute('data-src', img.src);
            }
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers without IntersectionObserver
        lazyImages.forEach(img => {
            img.classList.add('loaded');
        });
    }
}

// بدء التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initApp);
// Database - Products with detailed information (локальные изображения)
const categories = {
    'Мольберты': [
        {
            id: 101,
            title: "Настольный мольберт деревянный",
            price: 2490,
            oldPrice: 2990,
            image: "images/m1.jpg",
            images: ["images/m1.jpg"],
            description: "Компактный деревянный мольберт для работы дома или в студии. Регулируемый угол наклона, устойчивая конструкция.",
            features: ["Деревянная конструкция", "Регулируемый наклон", "Размер: 40x30 см", "Вес: 1.2 кг"],
            rating: 4.5,
            reviewsCount: 24,
            stock: 15,
            tags: ["хит", "дерево", "компактный"]
        },
        {
            id: 102,
            title: "Профессиональный напольный мольберт",
            price: 5890,
            oldPrice: 6990,
            image: "images/m2.jpg",
            images: ["images/m2.jpg"],
            description: "Профессиональный мольберт для серьезной работы. Регулируемая высота от 120 до 180 см, выдерживает холсты до 150 см.",
            features: ["Стальная конструкция", "Регулируемая высота", "Максимальный холст: 150 см", "Вес: 4.5 кг"],
            rating: 4.8,
            reviewsCount: 42,
            stock: 8,
            tags: ["профессиональный", "сталь", "хит", "напольный"]
        },
        {
            id: 103,
            title: "Мольберт-тренога для пленэра",
            price: 3290,
            oldPrice: 3990,
            image: "images/m3.jpg",
            images: ["images/m3.jpg"],
            description: "Легкий и мобильный мольберт для работы на открытом воздухе. Складывается для удобной транспортировки.",
            features: ["Алюминиевая конструкция", "Складная система", "Вес: 2.1 кг", "Регулируемые ножки"],
            rating: 4.3,
            reviewsCount: 18,
            stock: 12,
            tags: ["пленэр", "тренога", "легкий"]
        },
        {
            id: 104,
            title: "Детский мольберт двусторонний",
            price: 1890,
            image: "images/m4.jpg",
            images: ["images/m4.jpg"],
            description: "Двусторонний мольберт для детей: одна сторона для мела, другая для маркеров. В комплекте набор для рисования.",
            features: ["Двусторонний", "Магнитная доска", "Комплект аксессуаров", "Регулируемая высота"],
            rating: 4.7,
            reviewsCount: 56,
            stock: 25,
            tags: ["детский", "двусторонний", "комплект"]
        },
        {
            id: 105,
            title: "Студийный мольберт лира",
            price: 7890,
            oldPrice: 8990,
            image: "images/m5.jpg",
            images: ["images/m5.jpg"],
            description: "Классический студийный мольберт типа 'лира' для профессиональных художников. Максимальная устойчивость.",
            features: ["Деревянная конструкция", "Высота: 200 см", "Подставка для палитры", "Вес: 5.8 кг"],
            rating: 4.9,
            reviewsCount: 31,
            stock: 6,
            tags: ["профессиональный", "студийный", "лира", "хит"]
        },
        {
            id: 106,
            title: "Настенный мольберт с полками",
            price: 3490,
            image: "images/m6.jpg",
            images: ["images/m6.jpg"],
            description: "Пространственный настенный мольберт с полками для красок и кистей. Идеален для небольших мастерских.",
            features: ["Настенное крепление", "3 полки", "Регулируемый угол", "Деревянная конструкция"],
            rating: 4.4,
            reviewsCount: 22,
            stock: 10,
            tags: ["настенный", "с полками", "компактный"]
        }
    ],
    'Краски': [
        {
            id: 201,
            title: "Набор акриловых красок 24 цвета",
            price: 1290,
            oldPrice: 1590,
            image: "images/kr1.jpg",
            images: ["images/kr1.jpg"],
            description: "Набор профессиональных акриловых красок 24 цвета по 20 мл. Быстросохнущие, яркие, светостойкие.",
            features: ["24 цвета", "Объем: 20 мл", "Светостойкость", "Быстросохнущие"],
            rating: 4.6,
            reviewsCount: 89,
            stock: 30,
            tags: ["акрил", "набор", "хит", "профессиональный"]
        },
        {
            id: 202,
            title: "Масляные краски художника 12 цветов",
            price: 2490,
            image: "images/kr2.jpg",
            images: ["images/kr2.jpg"],
            description: "Набор масляных красок высокого качества. Идеальная консистенция для лессировок и пастозной живописи.",
            features: ["12 цветов", "Объем: 40 мл", "Высокая светостойкость", "Медленное высыхание"],
            rating: 4.9,
            reviewsCount: 67,
            stock: 15,
            tags: ["масло", "профессиональный", "хит"]
        },
        {
            id: 203,
            title: "Акварельные краски 36 цветов",
            price: 1890,
            oldPrice: 2290,
            image: "images/kr3.jpg",
            images: ["images/kr3.jpg"],
            description: "Набор профессиональных акварельных красок в кюветах. Яркие пигменты, отличная растворимость.",
            features: ["36 цветов", "Кюветы 2.5 мл", "Высокая светостойкость", "Металлическая коробка"],
            rating: 4.7,
            reviewsCount: 94,
            stock: 20,
            tags: ["акварель", "набор", "профессиональный"]
        },
        {
            id: 204,
            title: "Гуашь художественная 12 цветов",
            price: 890,
            image: "images/kr4.jpg",
            images: ["images/kr4.jpg"],
            description: "Гуашь для художественных работ. Плотное покрытие, матовая поверхность после высыхания.",
            features: ["12 цветов", "Объем: 40 мл", "Высокая укрывистость", "Матовая поверхность"],
            rating: 4.5,
            reviewsCount: 45,
            stock: 35,
            tags: ["гуашь", "художественная", "экономичный"]
        },
        {
            id: 205,
            title: "Темперные краски 6 основных цветов",
            price: 1490,
            oldPrice: 1790,
            image: "images/kr5.jpg",
            images: ["images/kr5.jpg"],
            description: "Профессиональные темперные краски на яичной основе. Идеальны для иконописи и классической живописи.",
            features: ["6 основных цветов", "Объем: 60 мл", "Яичная основа", "Быстрое высыхание"],
            rating: 4.8,
            reviewsCount: 28,
            stock: 12,
            tags: ["темпера", "профессиональный", "традиционный"]
        },
        {
            id: 206,
            title: "Набор красок для росписи по ткани",
            price: 1690,
            image: "images/kr6.jpg",
            images: ["images/kr6.jpg"],
            description: "Специальные краски для росписи по ткани. После термофиксации становятся стойкими к стирке.",
            features: ["8 цветов", "Объем: 50 мл", "Термофиксация", "Стойкость к стирке"],
            rating: 4.4,
            reviewsCount: 37,
            stock: 18,
            tags: ["для ткани", "роспись", "специальные"]
        }
    ],
    'Кисти': [
        {
            id: 301,
            title: "Набор кистей синтетика 12 шт",
            price: 890,
            oldPrice: 1190,
            image: "images/ks1.jpg",
            images: ["images/ks1.jpg"],
            description: "Универсальный набор синтетических кистей разных форм и размеров. Подходит для акрила и масла.",
            features: ["12 кистей", "Синтетический ворс", "Разные формы", "Деревянная ручка"],
            rating: 4.5,
            reviewsCount: 112,
            stock: 50,
            tags: ["набор", "синтетика", "хит", "универсальный"]
        },
        {
            id: 302,
            title: "Кисти белка круглые №2-10",
            price: 1290,
            image: "images/ks2.jpg",
            images: ["images/ks2.jpg"],
            description: "Набор круглых кистей из беличьего волоса. Идеальны для акварели, тонкой работы и лессировок.",
            features: ["5 кистей", "Натуральный волос", "Номера: 2, 4, 6, 8, 10", "Деревянная ручка"],
            rating: 4.7,
            reviewsCount: 78,
            stock: 25,
            tags: ["белка", "акварель", "хит", "натуральные"]
        },
        {
            id: 303,
            title: "Кисти щетина плоские",
            price: 1090,
            oldPrice: 1390,
            image: "images/ks3.jpg",
            images: ["images/ks3.jpg"],
            description: "Набор плоских кистей из свиной щетины. Отлично подходят для масляных красок и пастозной живописи.",
            features: ["6 кистей", "Натуральная щетина", "Ширина: 6-25 мм", "Деревянная ручка"],
            rating: 4.6,
            reviewsCount: 63,
            stock: 30,
            tags: ["щетина", "масло", "плоские"]
        },
        {
            id: 304,
            title: "Кисти колонок для миниатюры",
            price: 1590,
            image: "images/ks4.jpg",
            images: ["images/ks4.jpg"],
            description: "Набор тончайших кистей из волоса колонка для миниатюрной живописи и тонких деталей.",
            features: ["4 кисти", "Волос колонка", "Номера: 00, 0, 1, 2", "Деревянная ручка"],
            rating: 4.9,
            reviewsCount: 42,
            stock: 15,
            tags: ["колонок", "миниатюра", "тонкие", "профессиональный"]
        },
        {
            id: 305,
            title: "Веерные кисти для эффектов",
            price: 790,
            image: "images/ks5.jpg",
            images: ["images/ks5.jpg"],
            description: "Набор веерных кистей для создания специальных эффектов: листва, трава, текстуры.",
            features: ["3 кисти", "Синтетический ворс", "Разные размеры", "Пластиковая ручка"],
            rating: 4.3,
            reviewsCount: 29,
            stock: 40,
            tags: ["веерные", "эффекты", "текстуры"]
        },
        {
            id: 306,
            title: "Каллиграфические кисти",
            price: 1390,
            oldPrice: 1690,
            image: "images/ks6.jpg",
            images: ["images/ks6.jpg"],
            description: "Специальные кисти для каллиграфии и леттеринга. Идеальный кончик для четких линий.",
            features: ["5 кистей", "Смешанный ворс", "Для чернил и туши", "Традиционная форма"],
            rating: 4.7,
            reviewsCount: 51,
            stock: 22,
            tags: ["каллиграфия", "леттеринг", "специальные"]
        }
    ],
    'Холсты и поверхности': [
        {
            id: 401,
            title: "Холст на подрамнике 40x50 см",
            price: 690,
            image: "images/h1.jpg",
            images: ["images/h1.jpg"],
            description: "Холст из льняного полотна на деревянном подрамнике. Грунтованный, готов к использованию.",
            features: ["Льняное полотно", "Грунтованный", "Деревянный подрамник", "Толщина: 2 см"],
            rating: 4.8,
            reviewsCount: 156,
            stock: 100,
            tags: ["холст", "лен", "хит", "готовый"]
        },
        {
            id: 402,
            title: "Набор холстов 30x40 см, 3 шт",
            price: 1490,
            oldPrice: 1890,
            image: "images/h2.jpg",
            images: ["images/h2.jpg"],
            description: "Набор из трех грунтованных холстов на подрамнике. Идеально для серии работ или обучения.",
            features: ["3 холста", "Хлопковое полотно", "Грунтованные", "Толщина: 1.5 см"],
            rating: 4.6,
            reviewsCount: 89,
            stock: 45,
            tags: ["набор", "хлопок", "хит", "экономичный"]
        },
        {
            id: 403,
            title: "Холст на картоне 20x30 см, 5 шт",
            price: 990,
            image: "images/h3.jpg",
            images: ["images/h3.jpg"],
            description: "Набор холстов на плотном картоне для эскизов и небольших работ. Удобно для пленэра.",
            features: ["5 холстов", "На картоне", "Грунтованные", "Толщина: 2 мм"],
            rating: 4.4,
            reviewsCount: 67,
            stock: 60,
            tags: ["набор", "картон", "эскизы", "пленэр"]
        },
        {
            id: 404,
            title: "Холст рулонный льняной 1.5 м",
            price: 2890,
            oldPrice: 3490,
            image: "images/h4.jpg",
            images: ["images/h4.jpg"],
            description: "Рулон льняного холста шириной 1.5 метра. Можно натягивать на подрамники любых размеров.",
            features: ["Длина: 10 м", "Ширина: 1.5 м", "Льняное полотно", "Негрунтованный"],
            rating: 4.7,
            reviewsCount: 38,
            stock: 8,
            tags: ["рулон", "лен", "профессиональный"]
        },
        {
            id: 405,
            title: "Доска для живописи МДФ 50x70 см",
            price: 1290,
            image: "images/h5.jpg",
            images: ["images/h5.jpg"],
            description: "Грунтованная доска из МДФ для темперной и масляной живописи. Идеальная гладкая поверхность.",
            features: ["МДФ основа", "Грунтованный", "Размер: 50x70 см", "Толщина: 6 мм"],
            rating: 4.5,
            reviewsCount: 42,
            stock: 25,
            tags: ["доска", "МДФ", "гладкая поверхность"]
        },
        {
            id: 406,
            title: "Бумага для акварели 300 г/м², 20 листов",
            price: 1490,
            oldPrice: 1790,
            image: "images/h6.jpg",
            images: ["images/h6.jpg"],
            description: "Профессиональная бумага для акварели холодного прессования. Не деформируется при намокании.",
            features: ["20 листов", "Формат: А3", "Плотность: 300 г/м²", "Холодный пресс"],
            rating: 4.8,
            reviewsCount: 73,
            stock: 30,
            tags: ["бумага", "акварель", "профессиональная", "формат А3"]
        }
    ],
    'Аксессуары': [
        {
            id: 501,
            title: "Деревянная палитра художника",
            price: 490,
            image: "images/a1.jpg",
            images: ["images/a1.jpg"],
            description: "Классическая деревянная палитра с отверстием для большого пальца. Идеальна для масляных красок.",
            features: ["Натуральное дерево", "Покрытие лаком", "Размер: 30x40 см", "Вес: 300 г"],
            rating: 4.3,
            reviewsCount: 34,
            stock: 60,
            tags: ["палитра", "дерево", "классическая"]
        },
        {
            id: 502,
            title: "Набор мастихинов 5 шт",
            price: 790,
            image: "images/a2.jpg",
            images: ["images/a2.jpg"],
            description: "Набор стальных мастихинов разных форм для работы с масляными и акриловыми красками.",
            features: ["5 мастихинов", "Стальное лезвие", "Деревянная ручка", "Разные формы"],
            rating: 4.7,
            reviewsCount: 42,
            stock: 35,
            tags: ["мастихин", "набор", "хит", "сталь"]
        },
        {
            id: 503,
            title: "Масленка двойная с растворителем",
            price: 390,
            image: "images/a3.jpg",
            images: ["images/a3.jpg"],
            description: "Двойная масленка с раздельными отделениями для льняного масла и растворителя.",
            features: ["Два отделения", "Крышка с щеткой", "Объем: 100 мл", "Пластиковый корпус"],
            rating: 4.2,
            reviewsCount: 28,
            stock: 50,
            tags: ["масленка", "растворитель", "аксессуар"]
        },
        {
            id: 504,
            title: "Лампы художника с клипсой",
            price: 1890,
            oldPrice: 2290,
            image: "images/a4.jpg",
            images: ["images/a4.jpg"],
            description: "Светодиодная лампа с регулируемым цветом температуры и яркостью. Крепится к мольберту или столу.",
            features: ["Светодиодная", "Регулируемая температура", "Гибкий кронштейн", "Мощность: 10 Вт"],
            rating: 4.6,
            reviewsCount: 51,
            stock: 20,
            tags: ["лампа", "светодиодная", "регулируемая", "хит"]
        },
        {
            id: 505,
            title: "Чехол для кистей кожаный",
            price: 1290,
            image: "images/a5.jpg",
            images: ["images/a5.jpg"],
            description: "Кожаный чехол для хранения и транспортировки кистей. Вмещает до 20 кистей разных размеров.",
            features: ["Натуральная кожа", "Вмещает 20 кистей", "Застежка на молнию", "Ремешок для переноски"],
            rating: 4.5,
            reviewsCount: 39,
            stock: 25,
            tags: ["чехол", "кожаный", "для кистей", "транспортировка"]
        },
        {
            id: 506,
            title: "Набор стаканов-непроливаек 6 шт",
            price: 590,
            image: "images/a6.jpg",
            images: ["images/a6.jpg"],
            description: "Набор пластиковых стаканов с крышками для воды и растворителей. Устойчивые, не проливаются.",
            features: ["6 стаканов", "С крышками", "Объем: 250 мл", "Пластик"],
            rating: 4.4,
            reviewsCount: 47,
            stock: 40,
            tags: ["стаканы", "непроливайки", "набор", "практичный"]
        }
    ],
    'Детские художественные наборы': [
        {
            id: 601,
            title: "Детский творческий набор 56 предметов",
            price: 1890,
            oldPrice: 2490,
            image: "images/d1.jpg",
            images: ["images/d1.jpg"],
            description: "Полный набор для детского творчества: краски, кисти, карандаши, фломастеры и многое другое.",
            features: ["56 предметов", "Безопасные материалы", "Возраст: 5+", "Чемодан для хранения"],
            rating: 4.9,
            reviewsCount: 234,
            stock: 80,
            tags: ["детский", "комплект", "хит", "подарок"]
        },
        {
            id: 602,
            title: "Набор для рисования светом",
            price: 1290,
            image: "images/d2.jpg",
            images: ["images/d2.jpg"],
            description: "Волшебный набор для рисования светом в темноте. Специальный планшет и световые маркеры.",
            features: ["Световой планшет", "4 световых маркера", "Трафареты", "Возраст: 6+"],
            rating: 4.8,
            reviewsCount: 167,
            stock: 40,
            tags: ["интерактивный", "свет", "хит", "развивающий"]
        },
        {
            id: 603,
            title: "Набор для создания гравюр",
            price: 990,
            oldPrice: 1290,
            image: "images/d3.jpg",
            images: ["images/d3.jpg"],
            description: "Набор для создания гравюр. В комплекте основы с черным покрытием и специальный стилус.",
            features: ["10 основ для гравюр", "Стилус", "Образцы", "Возраст: 8+"],
            rating: 4.6,
            reviewsCount: 89,
            stock: 35,
            tags: ["гравюра", "развивающий", "творчество"]
        },
        {
            id: 604,
            title: "Набор для рисования песком",
            price: 1490,
            image: "images/d4.jpg",
            images: ["images/d4.jpg"],
            description: "Набор для рисования цветным песком. Светящийся планшет и 12 цветов песка.",
            features: ["Светящийся планшет", "12 цветов песка", "Трафареты", "Возраст: 4+"],
            rating: 4.7,
            reviewsCount: 112,
            stock: 30,
            tags: ["песок", "цветной", "сенсорное развитие"]
        },
        {
            id: 605,
            title: "Набор для лепки из глины",
            price: 1690,
            oldPrice: 1990,
            image: "images/d5.jpg",
            images: ["images/d5.jpg"],
            description: "Полный набор для лепки из натуральной глины. В комплекте инструменты и краски для раскрашивания.",
            features: ["Натуральная глина", "Инструменты для лепки", "Краски", "Возраст: 7+"],
            rating: 4.8,
            reviewsCount: 76,
            stock: 25,
            tags: ["лепка", "глина", "развивающий", "творчество"]
        },
        {
            id: 606,
            title: "Набор для создания мозаики",
            price: 1190,
            image: "images/d6.jpg",
            images: ["images/d6.jpg"],
            description: "Набор для создания мозаики из самоклеящихся элементов. Развивает мелкую моторику.",
            features: ["500+ элементов", "5 основ", "Книга идей", "Возраст: 5+"],
            rating: 4.5,
            reviewsCount: 63,
            stock: 45,
            tags: ["мозаика", "самоклеящаяся", "развитие моторики"]
        }
    ]
};

// Collect all products for search
let allProducts = [];
for (const cat in categories) {
    categories[cat].forEach(product => {
        product.category = cat;
        allProducts.push(product);
    });
}

// Application State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let user = JSON.parse(localStorage.getItem('user')) || null;
let currentProductView = null;
let checkoutStep = 1;
let currentReviews = JSON.parse(localStorage.getItem('reviews')) || {};
let userReviews = JSON.parse(localStorage.getItem('userReviews')) || {};
let selectedDelivery = 'courier';
let selectedPayment = 'card';
let pendingVerificationEmail = null;
let pendingVerificationCode = null;
let checkoutData = {
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    deliveryAddress: ''
};

// DOM Elements
const main = document.getElementById('mainContent');
const cartSidebar = document.getElementById('cartSidebar');
const overlay = document.getElementById('overlay');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const cartCounter = document.getElementById('cartCounter');
const authModal = document.getElementById('authModal');
const themeToggle = document.getElementById('themeToggle');
const loadingOverlay = document.getElementById('loadingOverlay');
const verifyEmailModal = document.getElementById('verifyEmailModal');
const orderConfirmationModal = document.getElementById('orderConfirmationModal');
const navProfile = document.getElementById('nav-profile');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    showHome();
});

function initApp() {
    setupEventListeners();
    updateCartCounter();
    checkUserSession();
    initTheme();
    
    setTimeout(() => {
        loadingOverlay.classList.add('hidden');
    }, 800);
}

function setupEventListeners() {
    document.getElementById('link-home').addEventListener('click', (e) => {
        e.preventDefault();
        closeMobileMenu();
        showHome();
    });
    
    document.getElementById('link-about').addEventListener('click', (e) => {
        e.preventDefault();
        closeMobileMenu();
        showAbout();
    });
    
    document.getElementById('link-catalog').addEventListener('click', (e) => {
        e.preventDefault();
        if (window.innerWidth > 768) {
            closeMobileMenu();
            showCategory('Мольберты');
        }
    });
    
    document.getElementById('link-contacts').addEventListener('click', (e) => {
        e.preventDefault();
        closeMobileMenu();
        showContacts();
    });
    
    document.querySelector('.logo').addEventListener('click', (e) => {
        e.preventDefault();
        showHome();
    });
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        overlay.classList.toggle('active');
    });
    
    document.querySelectorAll('.dropdown > a').forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.parentElement.classList.toggle('active');
            }
        });
    });
    
    document.getElementById('searchInput')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchProducts();
    });
    
    overlay.addEventListener('click', closeAll);
    
    themeToggle.addEventListener('click', toggleTheme);
    
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('increase-qty')) {
            const productId = parseInt(e.target.dataset.id);
            updateCartQuantity(productId, 1);
        }
        if (e.target.classList.contains('decrease-qty')) {
            const productId = parseInt(e.target.dataset.id);
            updateCartQuantity(productId, -1);
        }
        if (e.target.classList.contains('remove-item')) {
            const productId = parseInt(e.target.dataset.id);
            removeFromCart(productId);
        }
    });
}

// Theme Functions
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

// Utility Functions
function closeMobileMenu() {
    navLinks.classList.remove('active');
    overlay.classList.remove('active');
}

function closeAll() {
    closeMobileMenu();
    closeCart();
    document.querySelectorAll('.modal').forEach(modal => modal.classList.remove('active'));
    overlay.classList.remove('active');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('active');
    overlay.classList.remove('active');
}

function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Cart Functions
function addToCart(productId, quantity = 1) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartCounter();
    showToast(`"${product.title}" добавлен в корзину`);
    
    if (cartSidebar.classList.contains('open')) {
        renderCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCounter();
    renderCart();
    showToast('Товар удален из корзины');
}

function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity < 1) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartCounter();
        renderCart();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCounter() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCounter) {
        cartCounter.textContent = totalItems;
        cartCounter.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function toggleCart() {
    cartSidebar.classList.toggle('open');
    overlay.classList.toggle('active');
    if (cartSidebar.classList.contains('open')) {
        renderCart();
    }
}

function closeCart() {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Ваша корзина пуста</p>
                <button class="btn-primary" onclick="showCategory('Мольберты'); toggleCart();">Начать покупки</button>
            </div>
        `;
        updateTotals();
        return;
    }
    
    let itemsHTML = '';
    cart.forEach(item => {
        const total = item.price * item.quantity;
        itemsHTML += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price} ₽ × ${item.quantity} = ${total} ₽</div>
                    <div class="cart-item-controls">
                        <div class="quantity-control">
                            <button class="qty-btn decrease-qty" data-id="${item.id}">-</button>
                            <span class="qty-value">${item.quantity}</span>
                            <button class="qty-btn increase-qty" data-id="${item.id}">+</button>
                        </div>
                        <button class="remove-item" data-id="${item.id}">
                            <i class="fas fa-trash"></i> Удалить
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartItems.innerHTML = itemsHTML;
    updateTotals();
}

function updateTotals() {
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    document.getElementById('cartQuantity').textContent = totalQuantity;
    document.getElementById('cartTotalPrice').textContent = totalPrice;
}

function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Вы уверены, что хотите очистить корзину?')) {
        cart = [];
        saveCart();
        updateCartCounter();
        renderCart();
        showToast('Корзина очищена');
    }
}

// User Functions
function checkUserSession() {
    if (user) {
        updateUserUI();
    }
}

function toggleAuthModal() {
    if (user) {
        showProfilePage();
    } else {
        showLoginForm();
        authModal.classList.add('active');
        overlay.classList.add('active');
    }
}

function showLoginForm() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('authModalTitle').textContent = 'Вход в аккаунт';
}

function showRegisterForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('authModalTitle').textContent = 'Регистрация';
}

function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showToast('Заполните все поля', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (!foundUser) {
        showToast('Неверный email или пароль', 'error');
        return;
    }
    
    user = foundUser;
    localStorage.setItem('user', JSON.stringify(user));
    updateUserUI();
    closeModal('authModal');
    showToast('Вход выполнен успешно');
}

// ИСПРАВЛЕННАЯ РЕГИСТРАЦИЯ — без подтверждения email
function register() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirm = document.getElementById('registerConfirm').value;
    
    if (!name || !email || !password || !confirm) {
        showToast('Заполните все поля', 'error');
        return;
    }
    
    if (password !== confirm) {
        showToast('Пароли не совпадают', 'error');
        return;
    }
    
    if (password.length < 6) {
        showToast('Пароль должен быть не менее 6 символов', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(u => u.email === email)) {
        showToast('Пользователь с таким email уже существует', 'error');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Введите корректный email', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        registrationDate: new Date().toISOString(),
        orders: [],
        emailVerified: true, // Сразу подтверждён
        phone: '',
        address: '',
        bio: ''
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    user = newUser;
    localStorage.setItem('user', JSON.stringify(user));
    updateUserUI();
    
    closeModal('authModal');
    showToast('Регистрация прошла успешно! Добро пожаловать!');
}

// Функции подтверждения email оставлены для возможного использования в профиле
function verifyEmail() {
    const code = document.getElementById('emailVerificationCode').value;
    
    if (!code || code.length !== 6) {
        showToast('Введите 6-значный код', 'error');
        return;
    }
    
    if (code !== pendingVerificationCode) {
        showToast('Неверный код подтверждения', 'error');
        return;
    }
    
    if (user) {
        user.emailVerified = true;
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            users[userIndex] = user;
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('user', JSON.stringify(user));
        }
        closeModal('verifyEmailModal');
        showToast('Email успешно подтверждён');
        showProfilePage();
    }
}

function resendVerificationCode() {
    if (!pendingVerificationEmail) return;
    pendingVerificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    showToast('Новый код отправлен на ваш email');
    console.log(`New verification code for ${pendingVerificationEmail}: ${pendingVerificationCode}`);
}

function updateUserUI() {
    const btnLogin = document.getElementById('btnLogin');
    if (user) {
        btnLogin.innerHTML = '<i class="fas fa-user-circle"></i>';
        navProfile.style.display = 'block';
    } else {
        btnLogin.innerHTML = '<i class="fas fa-user"></i>';
        navProfile.style.display = 'none';
    }
}

function showProfilePage() {
    if (!user) {
        showToast('Необходимо войти в аккаунт', 'error');
        toggleAuthModal();
        return;
    }
    
    closeAll();
    
    main.innerHTML = `
        <h1 class="section-title">Мой профиль</h1>
        
        <div class="profile-page">
            <div class="profile-sidebar">
                <div class="profile-avatar">
                    <div class="avatar">
                        <i class="fas fa-user-circle"></i>
                    </div>
                    <h3>${escapeHTML(user.name)}</h3>
                    <p>${escapeHTML(user.email)}</p>
                    ${user.emailVerified ? '<span class="tag success">Email подтвержден</span>' : '<span class="tag warning">Email не подтвержден</span>'}
                </div>
                
                <div class="profile-menu">
                    <ul>
                        <li><a href="#" class="active" onclick="switchProfileSection('info', this)"><i class="fas fa-user"></i> Личная информация</a></li>
                        <li><a href="#" onclick="switchProfileSection('orders', this)"><i class="fas fa-history"></i> История заказов</a></li>
                        <li><a href="#" onclick="switchProfileSection('reviews', this)"><i class="fas fa-star"></i> Мои отзывы</a></li>
                        <li><a href="#" onclick="switchProfileSection('settings', this)"><i class="fas fa-cog"></i> Настройки</a></li>
                        <li><a href="#" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Выйти</a></li>
                    </ul>
                </div>
            </div>
            
            <div class="profile-content">
                <div class="profile-section active" id="profileInfo">
                    <h3>Личная информация</h3>
                    <form class="profile-form" id="profileInfoForm">
                        <div class="form-group">
                            <label>Имя</label>
                            <input type="text" id="profileNameInput" value="${escapeHTML(user.name)}">
                        </div>
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" id="profileEmailInput" value="${escapeHTML(user.email)}" ${user.emailVerified ? 'readonly' : ''}>
                            ${!user.emailVerified ? '<button type="button" class="btn-outline btn-sm mt-2" onclick="verifyProfileEmail()">Подтвердить email</button>' : ''}
                        </div>
                        <div class="form-group">
                            <label>Телефон</label>
                            <input type="tel" id="profilePhoneInput" value="${escapeHTML(user.phone || '')}" placeholder="+7 (999) 999-99-99">
                        </div>
                        <div class="form-group">
                            <label>Адрес</label>
                            <input type="text" id="profileAddressInput" value="${escapeHTML(user.address || '')}" placeholder="Город, улица, дом, квартира">
                        </div>
                        <div class="form-group">
                            <label>О себе</label>
                            <textarea id="profileBioInput" rows="3" placeholder="Расскажите о себе...">${escapeHTML(user.bio || '')}</textarea>
                        </div>
                        <button type="button" class="btn-primary" onclick="saveProfileInfo()">Сохранить изменения</button>
                    </form>
                </div>
                
                <div class="profile-section" id="profileOrders">
                    <h3>История заказов</h3>
                    ${renderUserOrders()}
                </div>
                
                <div class="profile-section" id="profileReviews">
                    <h3>Мои отзывы</h3>
                    ${renderUserReviews()}
                </div>
                
                <div class="profile-section" id="profileSettings">
                    <h3>Настройки</h3>
                    <form class="profile-form">
                        <div class="form-group">
                            <label>Текущая тема</label>
                            <select id="themeSelect" onchange="changeProfileTheme(this.value)">
                                <option value="light">Светлая</option>
                                <option value="dark">Темная</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Уведомления</label>
                            <div class="checkbox-label">
                                <input type="checkbox" id="emailNotifications" ${user.emailNotifications !== false ? 'checked' : ''}>
                                <span>Email уведомления</span>
                            </div>
                            <div class="checkbox-label">
                                <input type="checkbox" id="smsNotifications" ${user.smsNotifications || false ? 'checked' : ''}>
                                <span>SMS уведомления</span>
                            </div>
                        </div>
                        <button type="button" class="btn-primary" onclick="saveProfileSettings()">Сохранить настройки</button>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    const themeSelect = document.getElementById('themeSelect');
    const isDark = document.body.classList.contains('dark-theme');
    if (themeSelect) themeSelect.value = isDark ? 'dark' : 'light';
}

function escapeHTML(str) {
    return String(str).replace(/[&<>"]/g, function(c) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;'
        }[c];
    });
}

function switchProfileSection(sectionId, linkElement) {
    document.querySelectorAll('.profile-menu a').forEach(link => link.classList.remove('active'));
    linkElement.classList.add('active');
    
    document.querySelectorAll('.profile-section').forEach(section => section.classList.remove('active'));
    document.getElementById(`profile${sectionId.charAt(0).toUpperCase() + sectionId.slice(1)}`).classList.add('active');
}

function saveProfileInfo() {
    const name = document.getElementById('profileNameInput').value.trim();
    const email = document.getElementById('profileEmailInput').value.trim();
    const phone = document.getElementById('profilePhoneInput').value.trim();
    const address = document.getElementById('profileAddressInput').value.trim();
    const bio = document.getElementById('profileBioInput').value.trim();
    
    if (!name || !email) {
        showToast('Имя и email обязательны', 'error');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Введите корректный email', 'error');
        return;
    }
    
    if (email !== user.email) {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        if (users.some(u => u.email === email && u.id !== user.id)) {
            showToast('Этот email уже используется', 'error');
            return;
        }
        user.emailVerified = false;
        showToast('Email изменен. Требуется повторное подтверждение.', 'warning');
    }
    
    user.name = name;
    user.email = email;
    user.phone = phone;
    user.address = address;
    user.bio = bio;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
        users[userIndex] = user;
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('user', JSON.stringify(user));
    }
    
    updateUserUI();
    showToast('Данные сохранены');
}

function verifyProfileEmail() {
    pendingVerificationEmail = user.email;
    pendingVerificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    document.getElementById('verificationEmail').textContent = user.email;
    verifyEmailModal.classList.add('active');
    overlay.classList.add('active');
    
    showToast('Код подтверждения отправлен на ваш email');
    console.log(`Verification code for ${user.email}: ${pendingVerificationCode}`);
}

function changeProfileTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.body.classList.remove('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
    localStorage.setItem('theme', theme);
}

function saveProfileSettings() {
    const emailNotifications = document.getElementById('emailNotifications').checked;
    const smsNotifications = document.getElementById('smsNotifications').checked;
    
    user.emailNotifications = emailNotifications;
    user.smsNotifications = smsNotifications;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
        users[userIndex] = user;
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('user', JSON.stringify(user));
    }
    
    showToast('Настройки сохранены');
}

function renderUserOrders() {
    const orders = JSON.parse(localStorage.getItem('userOrders')) || {};
    const userOrders = orders[user?.id] || [];
    
    if (userOrders.length === 0) {
        return `
            <div class="text-center mt-5">
                <i class="fas fa-box-open" style="font-size: 48px; color: var(--gray); margin-bottom: 20px;"></i>
                <h4>У вас пока нет заказов</h4>
                <p class="mt-2">Совершите первую покупку, чтобы здесь появилась история заказов</p>
                <button class="btn btn-primary mt-4" onclick="showCategory('Мольберты')">
                    <i class="fas fa-shopping-cart"></i> Перейти к покупкам
                </button>
            </div>
        `;
    }
    
    return userOrders.map(order => `
        <div class="order-summary" style="margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <div>
                    <h4>Заказ #${order.id}</h4>
                    <p style="color: var(--gray); font-size: 14px;">${new Date(order.date).toLocaleDateString()} ${new Date(order.date).toLocaleTimeString()}</p>
                </div>
                <span class="tag ${order.status === 'Доставлен' ? 'success' : order.status === 'В обработке' ? 'warning' : 'primary'}">${order.status}</span>
            </div>
            
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>${escapeHTML(item.title)} × ${item.quantity}</span>
                        <span>${item.price * item.quantity} ₽</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="order-total">
                <span>Итого:</span>
                <span>${order.total} ₽</span>
            </div>
            
            <div style="margin-top: 15px; display: flex; gap: 10px;">
                <button class="btn btn-outline btn-sm" onclick="repeatOrder(${order.id})">
                    <i class="fas fa-redo"></i> Повторить заказ
                </button>
                <button class="btn btn-outline btn-sm" onclick="showOrderDetails(${order.id})">
                    <i class="fas fa-info-circle"></i> Подробнее
                </button>
                <button class="btn btn-outline btn-sm" onclick="printOrderDetails(${order.id})">
                    <i class="fas fa-print"></i> Распечатать
                </button>
            </div>
        </div>
    `).join('');
}

function renderUserReviews() {
    const userReviewsList = userReviews[user?.id] || [];
    
    if (userReviewsList.length === 0) {
        return `
            <div class="text-center mt-5">
                <i class="fas fa-star" style="font-size: 48px; color: var(--gray); margin-bottom: 20px;"></i>
                <h4>У вас пока нет отзывов</h4>
                <p class="mt-2">Оставляйте отзывы к купленным товарам</p>
                <button class="btn btn-primary mt-4" onclick="showCategory('Мольберты')">
                    <i class="fas fa-shopping-cart"></i> Перейти к покупкам
                </button>
            </div>
        `;
    }
    
    return `
        <div class="review-list">
            ${userReviewsList.map(review => {
                const product = allProducts.find(p => p.id === review.productId);
                return `
                    <div class="review-item">
                        <div class="review-header">
                            <div class="review-author">${escapeHTML(review.userName)}</div>
                            <div class="review-date">${new Date(review.date).toLocaleDateString()}</div>
                        </div>
                        <div style="margin-bottom: 10px;">
                            <strong>Товар:</strong> 
                            <a href="#" onclick="showProduct(${review.productId})" style="color: var(--primary);">
                                ${product ? escapeHTML(product.title) : 'Товар'}
                            </a>
                        </div>
                        <div class="review-rating">
                            ${'★'.repeat(review.rating)}${'☆'.repeat(5-review.rating)}
                        </div>
                        <div class="review-text">${escapeHTML(review.text)}</div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function repeatOrder(orderId) {
    const orders = JSON.parse(localStorage.getItem('userOrders')) || {};
    const userOrders = orders[user?.id] || [];
    const order = userOrders.find(o => o.id === orderId);
    
    if (!order) {
        showToast('Заказ не найден', 'error');
        return;
    }
    
    cart = [];
    order.items.forEach(item => {
        addToCart(item.id, item.quantity);
    });
    
    showCheckout();
    showToast('Товары из заказа добавлены в корзину');
}

function showOrderDetails(orderId) {
    const orders = JSON.parse(localStorage.getItem('userOrders')) || {};
    const userOrders = orders[user?.id] || [];
    const order = userOrders.find(o => o.id === orderId);
    
    if (!order) {
        showToast('Заказ не найден', 'error');
        return;
    }
    
    main.innerHTML = `
        <div class="breadcrumbs">
            <a href="#" onclick="showProfilePage()">Профиль</a>
            <span class="separator">/</span>
            <span>Заказ #${order.id}</span>
        </div>
        
        <h1>Детали заказа #${order.id}</h1>
        
        <div class="checkout-content">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 30px;">
                <div>
                    <h4>Информация о заказе</h4>
                    <p><strong>Номер:</strong> #${order.id}</p>
                    <p><strong>Дата:</strong> ${new Date(order.date).toLocaleDateString()} ${new Date(order.date).toLocaleTimeString()}</p>
                    <p><strong>Статус:</strong> <span class="tag ${order.status === 'Доставлен' ? 'success' : order.status === 'В обработке' ? 'warning' : 'primary'}">${order.status}</span></p>
                    <p><strong>Способ доставки:</strong> ${order.deliveryMethod || 'Не указан'}</p>
                    <p><strong>Способ оплаты:</strong> ${order.paymentMethod || 'Не указан'}</p>
                </div>
                
                <div>
                    <h4>Информация о покупателе</h4>
                    <p><strong>Имя:</strong> ${escapeHTML(order.customerName || user.name)}</p>
                    <p><strong>Email:</strong> ${escapeHTML(order.customerEmail || user.email)}</p>
                    <p><strong>Телефон:</strong> ${escapeHTML(order.customerPhone || user.phone || 'Не указан')}</p>
                    <p><strong>Адрес:</strong> ${escapeHTML(order.deliveryAddress || user.address || 'Не указан')}</p>
                </div>
            </div>
            
            <div class="order-summary">
                <h3>Состав заказа</h3>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="order-item">
                            <span>${escapeHTML(item.title)} × ${item.quantity}</span>
                            <span>${item.price * item.quantity} ₽</span>
                        </div>
                    `).join('')}
                </div>
                <div class="order-total">
                    <span>Итого:</span>
                    <span>${order.total} ₽</span>
                </div>
            </div>
            
            <div class="action-buttons mt-4">
                <button class="btn btn-primary" onclick="showProfilePage()">
                    <i class="fas fa-arrow-left"></i> Вернуться в профиль
                </button>
                <button class="btn btn-secondary" onclick="printOrderDetails(${order.id})">
                    <i class="fas fa-print"></i> Распечатать заказ
                </button>
            </div>
        </div>
    `;
}

function printOrderDetails(orderId) {
    const orders = JSON.parse(localStorage.getItem('userOrders')) || {};
    const userOrders = orders[user?.id] || [];
    const order = userOrders.find(o => o.id === orderId);
    
    if (!order) {
        showToast('Заказ не найден', 'error');
        return;
    }
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Заказ #${order.id} - ArtCanvas</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #333; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f2f2f2; }
                .total { font-weight: bold; font-size: 18px; }
                .header { text-align: center; margin-bottom: 30px; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>ArtCanvas</h1>
                <p>Магазин товаров для творчества</p>
                <p>Заказ #${order.id}</p>
                <p>Дата: ${new Date(order.date).toLocaleDateString()}</p>
            </div>
            
            <div>
                <h3>Информация о заказе</h3>
                <p><strong>Статус:</strong> ${order.status}</p>
                <p><strong>Способ доставки:</strong> ${order.deliveryMethod}</p>
                <p><strong>Способ оплаты:</strong> ${order.paymentMethod}</p>
            </div>
            
            <div>
                <h3>Информация о покупателе</h3>
                <p><strong>Имя:</strong> ${order.customerName}</p>
                <p><strong>Email:</strong> ${order.customerEmail}</p>
                <p><strong>Телефон:</strong> ${order.customerPhone}</p>
                <p><strong>Адрес доставки:</strong> ${order.deliveryAddress}</p>
            </div>
            
            <h3>Состав заказа</h3>
            <table>
                <thead>
                    <tr>
                        <th>Товар</th>
                        <th>Количество</th>
                        <th>Цена за шт.</th>
                        <th>Сумма</th>
                    </tr>
                </thead>
                <tbody>
                    ${order.items.map(item => `
                        <tr>
                            <td>${item.title}</td>
                            <td>${item.quantity}</td>
                            <td>${item.price} ₽</td>
                            <td>${item.price * item.quantity} ₽</td>
                        </tr>
                    `).join('')}
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="3" style="text-align: right;"><strong>Итого:</strong></td>
                        <td class="total">${order.total} ₽</td>
                    </tr>
                </tfoot>
            </table>
            
            <div style="margin-top: 30px; text-align: center;">
                <p>Спасибо за покупку!</p>
                <p>ArtCanvas - качественные материалы для творчества</p>
                <p>тел.: +7 (999) 999-99-99 | email: info@artcanvas.ru</p>
            </div>
            
            <script>
                window.onload = function() { window.print(); }
            <\/script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

function logout() {
    user = null;
    localStorage.removeItem('user');
    updateUserUI();
    closeAll();
    showToast('Вы вышли из аккаунта');
    showHome();
}

// Reviews Functions
function saveReviews() {
    localStorage.setItem('reviews', JSON.stringify(currentReviews));
    localStorage.setItem('userReviews', JSON.stringify(userReviews));
}

function addReview(productId, rating, text) {
    if (!user) {
        showToast('Для добавления отзыва необходимо войти в аккаунт', 'error');
        return;
    }
    
    const userReviewsList = userReviews[user.id] || [];
    const existingReview = userReviewsList.find(review => review.productId === productId);
    
    if (existingReview) {
        showToast('Вы уже оставляли отзыв на этот товар', 'error');
        return;
    }
    
    if (!currentReviews[productId]) {
        currentReviews[productId] = [];
    }
    
    const review = {
        id: Date.now(),
        productId: productId,
        userId: user.id,
        userName: user.name,
        rating: rating,
        text: text,
        date: new Date().toISOString()
    };
    
    currentReviews[productId].push(review);
    
    if (!userReviews[user.id]) {
        userReviews[user.id] = [];
    }
    userReviews[user.id].push(review);
    
    saveReviews();
    
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        const reviews = currentReviews[productId];
        const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
        product.rating = Math.round(avgRating * 10) / 10;
        product.reviewsCount = reviews.length;
    }
    
    showToast('Отзыв добавлен');
    showProduct(productId);
}

function getProductReviews(productId) {
    return currentReviews[productId] || [];
}

function renderReviews(productId) {
    const reviews = getProductReviews(productId);
    
    if (reviews.length === 0) {
        return `
            <div class="review-item">
                <p>Пока нет отзывов. Будьте первым!</p>
            </div>
        `;
    }
    
    return reviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <div class="review-author">${escapeHTML(review.userName)}</div>
                <div class="review-date">${new Date(review.date).toLocaleDateString()}</div>
            </div>
            <div class="review-rating">
                ${'★'.repeat(review.rating)}${'☆'.repeat(5-review.rating)}
            </div>
            <div class="review-text">${escapeHTML(review.text)}</div>
        </div>
    `).join('');
}

// Page Rendering Functions
function showHome() {
    const bestsellers = [...allProducts]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8);
    
    main.innerHTML = `
        <div class="hero">
            <div class="hero-content">
                <h1>Творчество начинается здесь</h1>
                <p>Все для художников: от первых красок до профессионального оборудования. Качественные материалы по доступным ценам.</p>
                <button class="btn btn-primary btn-lg" onclick="showCategory('Мольберты')">
                    <i class="fas fa-paint-brush"></i> Начать покупки
                </button>
            </div>
        </div>
        
        <h2 class="section-title">Популярные категории</h2>
        <div class="category-grid">
            ${Object.entries(categories).map(([name, products]) => `
                <div class="category-card" onclick="showCategory('${name}')">
                    <img src="${products[0].image}" alt="${name}">
                    <div class="category-overlay">
                        <h3>${name}</h3>
                        <p>${products.length} товаров</p>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="features">
            <div class="feature">
                <i class="fas fa-shipping-fast"></i>
                <h4>Быстрая доставка</h4>
                <p>По Москве - 1-2 дня, по России - от 3 дней</p>
            </div>
            <div class="feature">
                <i class="fas fa-shield-alt"></i>
                <h4>Гарантия качества</h4>
                <p>Все товары проверяются перед отправкой</p>
            </div>
            <div class="feature">
                <i class="fas fa-headset"></i>
                <h4>Поддержка 24/7</h4>
                <p>Помощь в выборе и консультации</p>
            </div>
            <div class="feature">
                <i class="fas fa-undo"></i>
                <h4>Возврат 14 дней</h4>
                <p>Легкий возврат и обмен товаров</p>
            </div>
        </div>
        
        <h2 class="section-title">Хиты продаж</h2>
        <div class="product-grid">
            ${bestsellers.map(product => `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.title}">
                        ${product.oldPrice ? `<div class="product-badge">-${Math.round((1 - product.price/product.oldPrice)*100)}%</div>` : ''}
                        ${product.tags?.includes('хит') ? `<div class="product-badge" style="top: 45px; background-color: var(--accent);">Хит</div>` : ''}
                    </div>
                    <div class="product-info">
                        <div class="product-title">${product.title}</div>
                        <div class="product-price">
                            ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice} ₽</span>` : ''}
                            ${product.price} ₽
                        </div>
                        <div class="product-rating">
                            <div class="stars">
                                ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))}
                            </div>
                            <span class="rating-count">(${product.reviewsCount})</span>
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-secondary" onclick="showProduct(${product.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-primary" onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus"></i> В корзину
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function showAbout() {
    main.innerHTML = `
        <h1 class="section-title">О компании ArtCanvas</h1>
        
        <div class="about-hero">
            <div class="about-hero-content">
                <h2>Творчество без границ</h2>
                <p>С 2020 года мы вдохновляем художников по всей России</p>
            </div>
        </div>
        
        <div class="about-content">
            <div class="about-section">
                <h3>Наша история</h3>
                <p>ArtCanvas начал свой путь в 2020 году как небольшой магазин для художников. Сегодня мы - одна из крупнейших компаний по продаже художественных материалов в России.</p>
            </div>
            
            <div class="about-section">
                <h3>Наша миссия</h3>
                <p>Мы верим, что искусство должно быть доступно каждому. Наша цель — предоставить художникам качественные материалы по справедливым ценам, чтобы творчество не знало границ.</p>
            </div>
            
            <div class="about-section">
                <h3>Наша команда</h3>
                <p>Наша команда состоит из профессиональных художников и энтузиастов, которые помогут вам выбрать подходящие материалы и поделиться своим опытом.</p>
            </div>
            
            <div class="about-section">
                <h3>Наши ценности</h3>
                <ul>
                    <li><strong>Качество</strong> — мы тщательно отбираем каждого поставщика и тестируем все товары</li>
                    <li><strong>Доступность</strong> — искусство должно быть доступно всем, независимо от уровня подготовки</li>
                    <li><strong>Поддержка</strong> — мы всегда готовы помочь советом и консультацией</li>
                    <li><strong>Развитие</strong> — мы постоянно расширяем ассортимент и улучшаем сервис</li>
                </ul>
            </div>
        </div>
        
        <div class="features mt-5">
            <div class="feature">
                <i class="fas fa-users"></i>
                <h4>50,000+ клиентов</h4>
                <p>Довольных художников по всей России</p>
            </div>
            <div class="feature">
                <i class="fas fa-box"></i>
                <h4>5,000+ товаров</h4>
                <p>В нашем каталоге представлено более 5000 наименований</p>
            </div>
            <div class="feature">
                <i class="fas fa-truck"></i>
                <h4>Доставка по РФ</h4>
                <p>Быстрая и надежная доставка в любой город России</p>
            </div>
            <div class="feature">
                <i class="fas fa-award"></i>
                <h4>Премиум качество</h4>
                <p>Все товары проходят строгий контроль качества</p>
            </div>
        </div>
        
        <div class="about-section mt-5">
            <h3>Присоединяйтесь к нашему сообществу</h3>
            <p>Следите за нами в социальных сетях, участвуйте в мастер-классах и конкурсах, делитесь своими работами с хэштегом #ArtCanvasRussia</p>
        </div>
    `;
}

function showCategory(catName) {
    closeMobileMenu();
    
    const products = categories[catName];
    if (!products) return;
    
    main.innerHTML = `
        <div class="breadcrumbs">
            <a href="#" onclick="showHome()">Главная</a>
            <span class="separator">/</span>
            <span>${catName}</span>
        </div>
        
        <h1>${catName}</h1>
        <p class="mb-4">${getCategoryDescription(catName)}</p>
        
        <div class="product-filters">
            <h3>Фильтры</h3>
            <div class="filter-group">
                <h4>Сортировать по:</h4>
                <div class="filter-options">
                    <button class="filter-btn active" onclick="sortProducts('popular')">Популярности</button>
                    <button class="filter-btn" onclick="sortProducts('price-asc')">Цена ↑</button>
                    <button class="filter-btn" onclick="sortProducts('price-desc')">Цена ↓</button>
                    <button class="filter-btn" onclick="sortProducts('rating')">Рейтингу</button>
                </div>
            </div>
        </div>
        
        <div class="product-grid">
            ${products.map(product => `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.title}">
                        ${product.oldPrice ? `<div class="product-badge">-${Math.round((1 - product.price/product.oldPrice)*100)}%</div>` : ''}
                        ${product.tags?.includes('хит') ? `<div class="product-badge" style="top: 45px; background-color: var(--accent);">Хит</div>` : ''}
                    </div>
                    <div class="product-info">
                        <div class="product-title">${product.title}</div>
                        <div class="product-price">
                            ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice} ₽</span>` : ''}
                            ${product.price} ₽
                        </div>
                        <div class="product-rating">
                            <div class="stars">
                                ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))}
                            </div>
                            <span class="rating-count">(${product.reviewsCount})</span>
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-secondary" onclick="showProduct(${product.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-primary" onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus"></i> В корзину
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function sortProducts(type) {
    const activeCategory = document.querySelector('.breadcrumbs span:last-child').textContent;
    const products = categories[activeCategory];
    if (!products) return;
    
    let sortedProducts = [...products];
    
    switch(type) {
        case 'price-asc':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'popular':
        default:
            sortedProducts.sort((a, b) => b.reviewsCount - a.reviewsCount);
            break;
    }
    
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const productGrid = document.querySelector('.product-grid');
    productGrid.innerHTML = sortedProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
                ${product.oldPrice ? `<div class="product-badge">-${Math.round((1 - product.price/product.oldPrice)*100)}%</div>` : ''}
                ${product.tags?.includes('хит') ? `<div class="product-badge" style="top: 45px; background-color: var(--accent);">Хит</div>` : ''}
            </div>
            <div class="product-info">
                <div class="product-title">${product.title}</div>
                <div class="product-price">
                    ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice} ₽</span>` : ''}
                    ${product.price} ₽
                </div>
                <div class="product-rating">
                    <div class="stars">
                        ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))}
                    </div>
                    <span class="rating-count">(${product.reviewsCount})</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-secondary" onclick="showProduct(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> В корзину
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function showProduct(productId) {
    closeMobileMenu();
    
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    currentProductView = product;
    const reviews = getProductReviews(productId);
    
    const userHasReviewed = user ? (userReviews[user.id] || []).some(review => review.productId === productId) : false;
    
    main.innerHTML = `
        <div class="breadcrumbs">
            <a href="#" onclick="showHome()">Главная</a>
            <span class="separator">/</span>
            <a href="#" onclick="showCategory('${product.category}')">${product.category}</a>
            <span class="separator">/</span>
            <span>${product.title}</span>
        </div>
        
        <div class="product-page">
            <div class="product-gallery">
                <div class="main-image" id="mainImage">
                    <img src="${product.images?.[0] || product.image}" alt="${product.title}">
                </div>
                ${product.images ? `
                    <div class="thumbnail-grid" id="thumbnails">
                        ${product.images.map((img, index) => `
                            <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeProductImage('${img}', this)">
                                <img src="${img}" alt="${product.title}">
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
            
            <div class="product-details">
                <h1>${product.title}</h1>
                
                <div class="product-rating">
                    <div class="stars">
                        ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))}
                    </div>
                    <span class="rating-count">${product.rating} (${reviews.length} отзывов)</span>
                </div>
                
                <div class="product-price-large">
                    ${product.oldPrice ? `<span class="product-old-price" style="font-size: 20px; color: var(--gray); text-decoration: line-through; margin-right: 10px;">${product.oldPrice} ₽</span>` : ''}
                    ${product.price} ₽
                </div>
                
                ${product.stock ? `
                    <div class="stock-info">
                        ${product.stock > 10 ? 
                            '<span class="tag success">В наличии</span>' : 
                            `<span class="tag warning">Осталось всего ${product.stock} шт.</span>`}
                    </div>
                ` : ''}
                
                ${product.features ? `
                    <div class="product-features">
                        <h3>Характеристики:</h3>
                        <ul>
                            ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
                
                <div class="quantity-selector">
                    <button class="quantity-btn" onclick="updateProductQuantity(-1)">-</button>
                    <input type="number" class="quantity-input" id="productQuantity" value="1" min="1" max="${product.stock || 10}">
                    <button class="quantity-btn" onclick="updateProductQuantity(1)">+</button>
                </div>
                
                <div class="action-buttons">
                    <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id}, parseInt(document.getElementById('productQuantity').value))">
                        <i class="fas fa-cart-plus"></i> Добавить в корзину
                    </button>
                    <button class="btn btn-secondary" onclick="showCheckout([{id: ${product.id}, quantity: parseInt(document.getElementById('productQuantity').value)}])">
                        <i class="fas fa-bolt"></i> Купить сейчас
                    </button>
                </div>
                
                <div class="product-description">
                    <h3>Описание</h3>
                    <p>${product.description}</p>
                </div>
                
                <div class="reviews-section">
                    <div class="reviews-header">
                        <h3>Отзывы (${reviews.length})</h3>
                        ${user && !userHasReviewed ? `
                            <button class="btn btn-secondary" onclick="toggleReviewForm()">
                                <i class="fas fa-edit"></i> Написать отзыв
                            </button>
                        ` : user && userHasReviewed ? `
                            <button class="btn btn-outline" disabled>
                                <i class="fas fa-check"></i> Вы уже оставили отзыв
                            </button>
                        ` : `
                            <button class="btn btn-outline" onclick="toggleAuthModal()">
                                <i class="fas fa-sign-in-alt"></i> Войдите, чтобы оставить отзыв
                            </button>
                        `}
                    </div>
                    
                    ${user && !userHasReviewed ? `
                        <div class="review-form" id="reviewForm" style="display: none;">
                            <h4>Оставить отзыв</h4>
                            <div class="review-stars" id="reviewStars">
                                <span class="star" data-rating="1">☆</span>
                                <span class="star" data-rating="2">☆</span>
                                <span class="star" data-rating="3">☆</span>
                                <span class="star" data-rating="4">☆</span>
                                <span class="star" data-rating="5">☆</span>
                            </div>
                            <div class="form-group">
                                <textarea id="reviewText" placeholder="Расскажите о вашем опыте..." rows="4"></textarea>
                            </div>
                            <button class="btn btn-primary" onclick="submitReview(${product.id})">Отправить отзыв</button>
                        </div>
                    ` : ''}
                    
                    <div class="review-list">
                        ${renderReviews(productId)}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // ИСПРАВЛЕНИЕ: теперь переменная selectedRating глобальная (window)
    if (user && !userHasReviewed) {
        const stars = document.querySelectorAll('.star');
        window.selectedRating = 0; // глобальная переменная
        
        stars.forEach(star => {
            star.addEventListener('click', function() {
                const rating = parseInt(this.dataset.rating);
                window.selectedRating = rating;
                
                stars.forEach(s => {
                    s.classList.remove('active');
                    if (parseInt(s.dataset.rating) <= rating) {
                        s.classList.add('active');
                        s.textContent = '★';
                    } else {
                        s.textContent = '☆';
                    }
                });
            });
            
            star.addEventListener('mouseover', function() {
                const rating = parseInt(this.dataset.rating);
                stars.forEach(s => {
                    if (parseInt(s.dataset.rating) <= rating) {
                        s.textContent = '★';
                    } else {
                        s.textContent = '☆';
                    }
                });
            });
            
            star.addEventListener('mouseout', function() {
                stars.forEach(s => {
                    if (parseInt(s.dataset.rating) <= window.selectedRating) {
                        s.textContent = '★';
                    } else {
                        s.textContent = '☆';
                    }
                });
            });
        });
    }
}

function toggleReviewForm() {
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.style.display = reviewForm.style.display === 'none' ? 'block' : 'none';
    }
}

function submitReview(productId) {
    const text = document.getElementById('reviewText').value;
    if (!window.selectedRating) {
        showToast('Пожалуйста, поставьте оценку', 'error');
        return;
    }
    if (!text.trim()) {
        showToast('Пожалуйста, напишите текст отзыва', 'error');
        return;
    }
    addReview(productId, window.selectedRating, text);
}

function changeProductImage(src, element) {
    document.getElementById('mainImage').querySelector('img').src = src;
    document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('active'));
    element.classList.add('active');
}

function updateProductQuantity(change) {
    const input = document.getElementById('productQuantity');
    const max = parseInt(input.max) || 10;
    let value = parseInt(input.value) + change;
    
    if (value < 1) value = 1;
    if (value > max) value = max;
    
    input.value = value;
}

function getCategoryDescription(catName) {
    const descriptions = {
        'Мольберты': 'Профессиональные и любительские мольберты для работы в студии и на пленэре. Выберите подходящий для ваших творческих задач.',
        'Краски': 'Качественные краски для разных техник: акрил, масло, акварель и гуашь. Яркие цвета, отличная светостойкость.',
        'Кисти': 'Натуральные и синтетические кисти разных форм и размеров. Для акварели, масла, акрила и специальных техник.',
        'Холсты и поверхности': 'Грунтованные холсты на подрамнике, бумага для акварели, доски для живописи и другие поверхности.',
        'Аксессуары': 'Палитры, мастихины, разбавители, лампы и другие необходимые аксессуары для комфортной работы.',
        'Детские художественные наборы': 'Безопасные и развивающие наборы для детского творчества. Развиваем воображение с ранних лет.'
    };
    
    return descriptions[catName] || 'Качественные товары для творчества.';
}

// Checkout and Payment System
function showCheckout(items = null) {
    if (items) {
        items.forEach(item => addToCart(item.id, item.quantity));
    }
    
    if (cart.length === 0) {
        showToast('Добавьте товары в корзину', 'error');
        return;
    }
    
    closeCart();
    checkoutStep = 1;
    selectedDelivery = 'courier';
    selectedPayment = 'card';
    
    if (user) {
        checkoutData = {
            customerName: user.name || '',
            customerEmail: user.email || '',
            customerPhone: user.phone || '',
            deliveryAddress: user.address || ''
        };
    } else {
        checkoutData = {
            customerName: '',
            customerEmail: '',
            customerPhone: '',
            deliveryAddress: ''
        };
    }
    
    main.innerHTML = `
        <h1 class="section-title">Оформление заказа</h1>
        
        <div class="checkout-steps">
            <div class="checkout-step active">
                <div class="step-number">1</div>
                <div class="step-title">Данные покупателя</div>
            </div>
            <div class="checkout-step">
                <div class="step-number">2</div>
                <div class="step-title">Доставка</div>
            </div>
            <div class="checkout-step">
                <div class="step-number">3</div>
                <div class="step-title">Оплата</div>
            </div>
            <div class="checkout-step">
                <div class="step-number">4</div>
                <div class="step-title">Подтверждение</div>
            </div>
        </div>
        
        <div class="checkout-content">
            <div id="checkoutStepContent">
                ${renderCheckoutStep(1)}
            </div>
        </div>
    `;
}

function renderCheckoutStep(step) {
    switch(step) {
        case 1:
            return `
                <h2>Данные покупателя</h2>
                <form id="customerForm">
                    <div class="form-group">
                        <label>ФИО *</label>
                        <input type="text" id="customerName" required value="${escapeHTML(checkoutData.customerName)}">
                    </div>
                    
                    <div class="form-group">
                        <label>Email *</label>
                        <input type="email" id="customerEmail" required value="${escapeHTML(checkoutData.customerEmail)}">
                    </div>
                    
                    <div class="form-group">
                        <label>Телефон *</label>
                        <input type="tel" id="customerPhone" required placeholder="+7 (999) 999-99-99" value="${escapeHTML(checkoutData.customerPhone)}">
                    </div>
                    
                    <button type="button" class="btn btn-primary btn-full" onclick="saveCustomerData()">Продолжить</button>
                </form>
            `;
        case 2:
            return `
                <h2>Способ доставки</h2>
                <div class="payment-methods" id="deliveryMethods">
                    <div class="payment-method ${selectedDelivery === 'courier' ? 'active' : ''}" onclick="selectDelivery('courier')">
                        <i class="fas fa-truck"></i>
                        <div>
                            <h4>Курьерская доставка</h4>
                            <p>1-2 дня, 300 ₽ (бесплатно от 3000 ₽)</p>
                        </div>
                    </div>
                    
                    <div class="payment-method ${selectedDelivery === 'pickup' ? 'active' : ''}" onclick="selectDelivery('pickup')">
                        <i class="fas fa-store"></i>
                        <div>
                            <h4>Самовывоз</h4>
                            <p>г. Москва, ул. Творческая, д. 15</p>
                        </div>
                    </div>
                    
                    <div class="payment-method ${selectedDelivery === 'post' ? 'active' : ''}" onclick="selectDelivery('post')">
                        <i class="fas fa-mail-bulk"></i>
                        <div>
                            <h4>Почта России</h4>
                            <p>5-14 дней, от 200 ₽</p>
                        </div>
                    </div>
                </div>
                
                <div class="form-group mt-4">
                    <label>Адрес доставки</label>
                    <input type="text" id="deliveryAddress" placeholder="Город, улица, дом, квартира" value="${escapeHTML(checkoutData.deliveryAddress)}" ${selectedDelivery === 'pickup' ? 'disabled' : ''}>
                </div>
                
                <div class="action-buttons mt-4">
                    <button class="btn btn-outline" onclick="goToStep(1)">Назад</button>
                    <button class="btn btn-primary" onclick="saveDeliveryData()">Продолжить</button>
                </div>
            `;
        case 3:
            const orderTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const deliveryCost = selectedDelivery === 'courier' ? (orderTotal >= 3000 ? 0 : 300) : selectedDelivery === 'post' ? 200 : 0;
            const totalWithDelivery = orderTotal + deliveryCost;
            
            return `
                <h2>Способ оплаты</h2>
                <div class="payment-methods" id="paymentMethods">
                    <div class="payment-method ${selectedPayment === 'card' ? 'active' : ''}" onclick="selectPayment('card')">
                        <i class="fas fa-credit-card"></i>
                        <div>
                            <h4>Банковская карта</h4>
                            <p>Оплата онлайн картой Visa/MasterCard/Мир</p>
                        </div>
                    </div>
                    
                    <div class="payment-method ${selectedPayment === 'cash' ? 'active' : ''}" onclick="selectPayment('cash')">
                        <i class="fas fa-money-bill-wave"></i>
                        <div>
                            <h4>Наличные при получении</h4>
                            <p>Оплата курьеру или в пункте выдачи</p>
                        </div>
                    </div>
                    
                    <div class="payment-method ${selectedPayment === 'transfer' ? 'active' : ''}" onclick="selectPayment('transfer')">
                        <i class="fas fa-university"></i>
                        <div>
                            <h4>Банковский перевод</h4>
                            <p>Для юридических лиц</p>
                        </div>
                    </div>
                </div>
                
                ${selectedPayment === 'card' ? `
                    <div id="cardPaymentForm" class="mt-4">
                        <div class="form-group">
                            <label>Номер карты</label>
                            <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" maxlength="19">
                        </div>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                            <div class="form-group">
                                <label>Срок действия</label>
                                <input type="text" id="cardExpiry" placeholder="ММ/ГГ" maxlength="5">
                            </div>
                            
                            <div class="form-group">
                                <label>CVV/CVC</label>
                                <input type="text" id="cardCvv" placeholder="123" maxlength="3">
                            </div>
                        </div>
                    </div>
                ` : ''}
                
                <div class="order-summary">
                    <h3>Ваш заказ</h3>
                    <div class="order-items">
                        ${cart.map(item => `
                            <div class="order-item">
                                <span>${escapeHTML(item.title)} × ${item.quantity}</span>
                                <span>${item.price * item.quantity} ₽</span>
                            </div>
                        `).join('')}
                        <div class="order-item">
                            <span>Доставка (${selectedDelivery === 'courier' ? 'Курьер' : selectedDelivery === 'pickup' ? 'Самовывоз' : 'Почта России'})</span>
                            <span>${deliveryCost} ₽</span>
                        </div>
                    </div>
                    <div class="order-total">
                        <span>Итого к оплате:</span>
                        <span>${totalWithDelivery} ₽</span>
                    </div>
                </div>
                
                <div class="action-buttons mt-4">
                    <button class="btn btn-outline" onclick="goToStep(2)">Назад</button>
                    <button class="btn btn-primary" onclick="savePaymentData()">Продолжить</button>
                </div>
            `;
        case 4:
            const orderTotal2 = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const deliveryCost2 = selectedDelivery === 'courier' ? (orderTotal2 >= 3000 ? 0 : 300) : selectedDelivery === 'post' ? 200 : 0;
            const totalWithDelivery2 = orderTotal2 + deliveryCost2;
            
            return `
                <div class="text-center">
                    <h2>Подтверждение заказа</h2>
                    <p>Пожалуйста, проверьте данные заказа перед оформлением</p>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin: 30px 0;">
                        <div class="product-description">
                            <h4>Данные покупателя</h4>
                            <p><strong>Имя:</strong> ${escapeHTML(checkoutData.customerName)}</p>
                            <p><strong>Email:</strong> ${escapeHTML(checkoutData.customerEmail)}</p>
                            <p><strong>Телефон:</strong> ${escapeHTML(checkoutData.customerPhone)}</p>
                        </div>
                        
                        <div class="product-description">
                            <h4>Доставка</h4>
                            <p><strong>Способ:</strong> ${selectedDelivery === 'courier' ? 'Курьер' : selectedDelivery === 'pickup' ? 'Самовывоз' : 'Почта России'}</p>
                            <p><strong>Адрес:</strong> ${selectedDelivery === 'pickup' ? 'Самовывоз из магазина' : escapeHTML(checkoutData.deliveryAddress)}</p>
                            <p><strong>Стоимость:</strong> ${deliveryCost2} ₽</p>
                        </div>
                        
                        <div class="product-description">
                            <h4>Оплата</h4>
                            <p><strong>Способ:</strong> ${selectedPayment === 'card' ? 'Банковская карта' : selectedPayment === 'cash' ? 'Наличные при получении' : 'Банковский перевод'}</p>
                        </div>
                    </div>
                    
                    <div class="order-summary">
                        <h3>Итоговая стоимость</h3>
                        <div class="order-items">
                            ${cart.map(item => `
                                <div class="order-item">
                                    <span>${escapeHTML(item.title)} × ${item.quantity}</span>
                                    <span>${item.price * item.quantity} ₽</span>
                                </div>
                            `).join('')}
                            <div class="order-item">
                                <span>Доставка</span>
                                <span>${deliveryCost2} ₽</span>
                            </div>
                        </div>
                        <div class="order-total">
                            <span>Итого к оплате:</span>
                            <span>${totalWithDelivery2} ₽</span>
                        </div>
                    </div>
                    
                    <div class="action-buttons mt-4">
                        <button class="btn btn-outline" onclick="goToStep(3)">Назад</button>
                        <button class="btn btn-primary" onclick="confirmOrder()">Подтвердить заказ</button>
                    </div>
                </div>
            `;
    }
}

function saveCustomerData() {
    const name = document.getElementById('customerName')?.value;
    const email = document.getElementById('customerEmail')?.value;
    const phone = document.getElementById('customerPhone')?.value;
    
    if (!name || !email || !phone) {
        showToast('Заполните все обязательные поля', 'error');
        return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Введите корректный email', 'error');
        return;
    }
    
    const phonePattern = /^(\+7|7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
    if (!phonePattern.test(phone.replace(/\s/g, ''))) {
        showToast('Введите корректный номер телефона', 'error');
        return;
    }
    
    checkoutData.customerName = name;
    checkoutData.customerEmail = email;
    checkoutData.customerPhone = phone;
    
    goToStep(2);
}

function saveDeliveryData() {
    if (selectedDelivery !== 'pickup') {
        const address = document.getElementById('deliveryAddress')?.value;
        if (!address) {
            showToast('Введите адрес доставки', 'error');
            return;
        }
        checkoutData.deliveryAddress = address;
    } else {
        checkoutData.deliveryAddress = 'г. Москва, ул. Творческая, д. 15 (самовывоз)';
    }
    
    goToStep(3);
}

function savePaymentData() {
    if (selectedPayment === 'card') {
        const cardNumber = document.getElementById('cardNumber')?.value;
        const cardExpiry = document.getElementById('cardExpiry')?.value;
        const cardCvv = document.getElementById('cardCvv')?.value;
        
        if (!cardNumber || !cardExpiry || !cardCvv) {
            showToast('Заполните все поля карты', 'error');
            return;
        }
        
        if (!/^\d{16,19}$/.test(cardNumber.replace(/\s/g, ''))) {
            showToast('Введите корректный номер карты', 'error');
            return;
        }
        
        if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
            showToast('Введите срок действия в формате ММ/ГГ', 'error');
            return;
        }
        
        if (!/^\d{3}$/.test(cardCvv)) {
            showToast('Введите корректный CVV/CVC код', 'error');
            return;
        }
    }
    
    goToStep(4);
}

function selectDelivery(type) {
    selectedDelivery = type;
    
    document.querySelectorAll('#deliveryMethods .payment-method').forEach(el => el.classList.remove('active'));
    event.currentTarget.classList.add('active');
    
    const addressInput = document.getElementById('deliveryAddress');
    if (addressInput) {
        if (type === 'pickup') {
            addressInput.disabled = true;
            addressInput.value = 'г. Москва, ул. Творческая, д. 15 (самовывоз)';
        } else {
            addressInput.disabled = false;
            if (addressInput.value === 'г. Москва, ул. Творческая, д. 15 (самовывоз)') {
                addressInput.value = checkoutData.deliveryAddress;
            }
        }
    }
}

function selectPayment(type) {
    selectedPayment = type;
    
    document.querySelectorAll('#paymentMethods .payment-method').forEach(el => el.classList.remove('active'));
    event.currentTarget.classList.add('active');
    
    if (document.getElementById('checkoutStepContent')) {
        const stepContent = document.getElementById('checkoutStepContent');
        stepContent.innerHTML = renderCheckoutStep(3);
    }
}

function goToStep(step) {
    checkoutStep = step;
    document.getElementById('checkoutStepContent').innerHTML = renderCheckoutStep(step);
    
    document.querySelectorAll('.checkout-step').forEach((el, index) => {
        el.classList.remove('active', 'completed');
        if (index + 1 === step) {
            el.classList.add('active');
        } else if (index + 1 < step) {
            el.classList.add('completed');
        }
    });
}

function confirmOrder() {
    document.getElementById('orderEmail').textContent = checkoutData.customerEmail;
    orderConfirmationModal.classList.add('active');
    overlay.classList.add('active');
    
    const orderTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryCost = selectedDelivery === 'courier' ? (orderTotal >= 3000 ? 0 : 300) : selectedDelivery === 'post' ? 200 : 0;
    const totalWithDelivery = orderTotal + deliveryCost;
    
    window.pendingOrder = {
        id: Math.floor(Math.random() * 1000000),
        date: new Date().toISOString(),
        items: [...cart],
        customerName: checkoutData.customerName,
        customerEmail: checkoutData.customerEmail,
        customerPhone: checkoutData.customerPhone,
        deliveryMethod: selectedDelivery === 'courier' ? 'Курьер' : selectedDelivery === 'pickup' ? 'Самовывоз' : 'Почта России',
        deliveryAddress: checkoutData.deliveryAddress,
        paymentMethod: selectedPayment === 'card' ? 'Банковская карта' : selectedPayment === 'cash' ? 'Наличные при получении' : 'Банковский перевод',
        total: totalWithDelivery,
        status: 'В обработке'
    };
    
    document.getElementById('printOrderBtn').style.display = 'inline-block';
}

function sendOrderConfirmation() {
    const sendEmail = document.getElementById('sendEmailCopy').checked;
    const order = window.pendingOrder;
    
    if (user) {
        const orders = JSON.parse(localStorage.getItem('userOrders')) || {};
        if (!orders[user.id]) {
            orders[user.id] = [];
        }
        
        orders[user.id].push(order);
        localStorage.setItem('userOrders', JSON.stringify(orders));
        
        if (!user.phone || !user.address) {
            user.phone = order.customerPhone;
            user.address = order.deliveryAddress;
            localStorage.setItem('user', JSON.stringify(user));
            
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const userIndex = users.findIndex(u => u.id === user.id);
            if (userIndex !== -1) {
                users[userIndex] = user;
                localStorage.setItem('users', JSON.stringify(users));
            }
        }
    } else {
        const guestOrders = JSON.parse(localStorage.getItem('guestOrders')) || [];
        guestOrders.push(order);
        localStorage.setItem('guestOrders', JSON.stringify(guestOrders));
    }
    
    cart = [];
    saveCart();
    updateCartCounter();
    
    closeModal('orderConfirmationModal');
    
    main.innerHTML = `
        <div class="text-center">
            <div style="font-size: 72px; color: var(--success); margin-bottom: 20px;">
                <i class="fas fa-check-circle"></i>
            </div>
            
            <h2>Заказ оформлен!</h2>
            
            <div class="order-summary" style="max-width: 500px; margin: 30px auto;">
                <h3>Детали заказа</h3>
                <p><strong>Номер заказа:</strong> #${order.id}</p>
                <p><strong>Дата:</strong> ${new Date(order.date).toLocaleDateString()}</p>
                <p><strong>Сумма:</strong> ${order.total} ₽</p>
                <p><strong>Статус:</strong> ${order.status}</p>
                ${sendEmail ? '<p><strong>Копия заказа отправлена на email</strong></p>' : ''}
            </div>
            
            <p>Информация о заказе ${sendEmail ? 'отправлена на ваш email и ' : ''}сохранена. Наш менеджер свяжется с вами для подтверждения.</p>
            
            <div class="action-buttons mt-4" style="max-width: 400px; margin: 0 auto;">
                <button class="btn btn-primary" onclick="showHome()">
                    <i class="fas fa-home"></i> На главную
                </button>
                <button class="btn btn-secondary" onclick="printOrder()">
                    <i class="fas fa-print"></i> Распечатать заказ
                </button>
                ${user ? `<button class="btn btn-outline" onclick="showProfilePage()">
                    <i class="fas fa-user"></i> В профиль
                </button>` : ''}
            </div>
        </div>
    `;
    
    showToast(`Заказ #${order.id} успешно оформлен! ${sendEmail ? 'Копия отправлена на email.' : ''}`);
}

function completeOrderWithoutEmail() {
    const order = window.pendingOrder;
    
    if (user) {
        const orders = JSON.parse(localStorage.getItem('userOrders')) || {};
        if (!orders[user.id]) {
            orders[user.id] = [];
        }
        
        orders[user.id].push(order);
        localStorage.setItem('userOrders', JSON.stringify(orders));
        
        if (!user.phone || !user.address) {
            user.phone = order.customerPhone;
            user.address = order.deliveryAddress;
            localStorage.setItem('user', JSON.stringify(user));
            
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const userIndex = users.findIndex(u => u.id === user.id);
            if (userIndex !== -1) {
                users[userIndex] = user;
                localStorage.setItem('users', JSON.stringify(users));
            }
        }
    } else {
        const guestOrders = JSON.parse(localStorage.getItem('guestOrders')) || [];
        guestOrders.push(order);
        localStorage.setItem('guestOrders', JSON.stringify(guestOrders));
    }
    
    cart = [];
    saveCart();
    updateCartCounter();
    
    closeModal('orderConfirmationModal');
    
    main.innerHTML = `
        <div class="text-center">
            <div style="font-size: 72px; color: var(--success); margin-bottom: 20px;">
                <i class="fas fa-check-circle"></i>
            </div>
            
            <h2>Заказ оформлен!</h2>
            
            <div class="order-summary" style="max-width: 500px; margin: 30px auto;">
                <h3>Детали заказа</h3>
                <p><strong>Номер заказа:</strong> #${order.id}</p>
                <p><strong>Дата:</strong> ${new Date(order.date).toLocaleDateString()}</p>
                <p><strong>Сумма:</strong> ${order.total} ₽</p>
                <p><strong>Статус:</strong> ${order.status}</p>
            </div>
            
            <p>Информация о заказе сохранена. Наш менеджер свяжется с вами для подтверждения.</p>
            
            <div class="action-buttons mt-4" style="max-width: 400px; margin: 0 auto;">
                <button class="btn btn-primary" onclick="showHome()">
                    <i class="fas fa-home"></i> На главную
                </button>
                <button class="btn btn-secondary" onclick="printOrder()">
                    <i class="fas fa-print"></i> Распечатать заказ
                </button>
                ${user ? `<button class="btn btn-outline" onclick="showProfilePage()">
                    <i class="fas fa-user"></i> В профиль
                </button>` : ''}
            </div>
        </div>
    `;
    
    showToast(`Заказ #${order.id} успешно оформлен!`);
}

function printOrder() {
    const order = window.pendingOrder;
    if (!order) return;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Заказ #${order.id} - ArtCanvas</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #333; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f2f2f2; }
                .total { font-weight: bold; font-size: 18px; }
                .header { text-align: center; margin-bottom: 30px; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>ArtCanvas</h1>
                <p>Магазин товаров для творчества</p>
                <p>Заказ #${order.id}</p>
                <p>Дата: ${new Date(order.date).toLocaleDateString()}</p>
            </div>
            
            <div>
                <h3>Информация о заказе</h3>
                <p><strong>Статус:</strong> ${order.status}</p>
                <p><strong>Способ доставки:</strong> ${order.deliveryMethod}</p>
                <p><strong>Способ оплаты:</strong> ${order.paymentMethod}</p>
            </div>
            
            <div>
                <h3>Информация о покупателе</h3>
                <p><strong>Имя:</strong> ${order.customerName}</p>
                <p><strong>Email:</strong> ${order.customerEmail}</p>
                <p><strong>Телефон:</strong> ${order.customerPhone}</p>
                <p><strong>Адрес доставки:</strong> ${order.deliveryAddress}</p>
            </div>
            
            <h3>Состав заказа</h3>
            <table>
                <thead>
                    <tr>
                        <th>Товар</th>
                        <th>Количество</th>
                        <th>Цена за шт.</th>
                        <th>Сумма</th>
                    </tr>
                </thead>
                <tbody>
                    ${order.items.map(item => `
                        <tr>
                            <td>${item.title}</td>
                            <td>${item.quantity}</td>
                            <td>${item.price} ₽</td>
                            <td>${item.price * item.quantity} ₽</td>
                        </tr>
                    `).join('')}
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="3" style="text-align: right;"><strong>Доставка:</strong></td>
                        <td>${order.total - order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)} ₽</td>
                    </tr>
                    <tr>
                        <td colspan="3" style="text-align: right;"><strong>Итого:</strong></td>
                        <td class="total">${order.total} ₽</td>
                    </tr>
                </tfoot>
            </table>
            
            <div style="margin-top: 30px; text-align: center;">
                <p>Спасибо за покупку!</p>
                <p>ArtCanvas - качественные материалы для творчества</p>
                <p>тел.: +7 (999) 999-99-99 | email: info@artcanvas.ru</p>
            </div>
            
            <script>
                window.onload = function() { window.print(); }
            <\/script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// Other Pages
function showContacts() {
    main.innerHTML = `
        <h1 class="section-title">Контакты</h1>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; margin-top: 40px;">
            <div class="product-description">
                <h3><i class="fas fa-map-marker-alt"></i> Адрес магазина</h3>
                <p>г. Москва, ул. Творческая, д. 15</p>
                <p class="mt-2"><strong>Метро:</strong> Третьяковская</p>
                <p><strong>Режим работы:</strong> 10:00 - 20:00 (ежедневно)</p>
            </div>
            
            <div class="product-description">
                <h3><i class="fas fa-phone"></i> Контактная информация</h3>
                <p><strong>Телефон:</strong> +7 (999) 999-99-99</p>
                <p><strong>Email:</strong> info@artcanvas.ru</p>
                <p><strong>Для оптовых заказов:</strong> wholesale@artcanvas.ru</p>
                <p class="mt-2"><strong>Техническая поддержка:</strong> support@artcanvas.ru</p>
            </div>
            
            <div class="product-description">
                <h3><i class="fas fa-clock"></i> Режим работы</h3>
                <p><strong>Магазин:</strong> 10:00 - 20:00 (ежедневно)</p>
                <p><strong>Служба доставки:</strong> 9:00 - 21:00</p>
                <p><strong>Онлайн-консультации:</strong> 24/7</p>
                <p><strong>Обработка заказов:</strong> круглосуточно</p>
            </div>
        </div>
        
        <div class="product-description mt-4">
            <h3>Как добраться</h3>
            <p>Наш магазин находится в центре Москвы, в 5 минутах ходьбы от метро Третьяковская. Рядом есть парковка для автомобилей.</p>
        </div>
        
        <div class="action-buttons mt-4" style="max-width: 400px; margin: 0 auto;">
            <button class="btn btn-primary" onclick="showDelivery()">
                <i class="fas fa-truck"></i> Условия доставки
            </button>
            <button class="btn btn-secondary" onclick="showReturn()">
                <i class="fas fa-undo"></i> Возврат товара
            </button>
        </div>
    `;
}

function showDelivery() {
    main.innerHTML = `
        <h1 class="section-title">Доставка и оплата</h1>
        
        <div class="product-description">
            <h2>Способы доставки</h2>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin: 30px 0;">
                <div class="feature">
                    <i class="fas fa-truck"></i>
                    <h4>Курьерская доставка</h4>
                    <p>По Москве в пределах МКАД: 300 ₽ (бесплатно от 3000 ₽)</p>
                    <p>Срок: 1-2 рабочих дня</p>
                </div>
                
                <div class="feature">
                    <i class="fas fa-store"></i>
                    <h4>Самовывоз</h4>
                    <p>г. Москва, ул. Творческая, д. 15</p>
                    <p>Бесплатно, в течение 1 часа после подтверждения заказа</p>
                </div>
                
                <div class="feature">
                    <i class="fas fa-shipping-fast"></i>
                    <h4>Доставка по России</h4>
                    <p>Транспортными компаниями: СДЭК, Boxberry, Почта России</p>
                    <p>Срок: 3-14 дней, стоимость рассчитывается при оформлении</p>
                </div>
            </div>
            
            <h2 class="mt-4">Способы оплаты</h2>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin: 30px 0;">
                <div class="feature">
                    <i class="fas fa-credit-card"></i>
                    <h4>Банковской картой</h4>
                    <p>Visa, MasterCard, Мир</p>
                    <p>Безопасная оплата онлайн</p>
                </div>
                
                <div class="feature">
                    <i class="fas fa-money-bill-wave"></i>
                    <h4>Наличными</h4>
                    <p>При получении заказа</p>
                    <p>Курьеру или в пункте выдачи</p>
                </div>
                
                <div class="feature">
                    <i class="fas fa-university"></i>
                    <h4>Банковский перевод</h4>
                    <p>Для юридических лиц</p>
                    <p>По счету с НДС</p>
                </div>
            </div>
            
            <h2 class="mt-4">Гарантии</h2>
            <ul>
                <li>Все товары проходят проверку перед отправкой</li>
                <li>Гарантия на товары от производителя</li>
                <li>Возврат в течение 14 дней</li>
                <li>Консультация по подбору материалов</li>
            </ul>
        </div>
    `;
}

function showReturn() {
    main.innerHTML = `
        <h1 class="section-title">Возврат и обмен</h1>
        
        <div class="product-description">
            <h2>Условия возврата</h2>
            <p>Вы можете вернуть товар в течение 14 дней с момента получения, если:</p>
            <ul>
                <li>Товар не был в употреблении</li>
                <li>Сохранен товарный вид и упаковка</li>
                <li>Имеются все ярлыки и этикетки</li>
                <li>Сохранен чек или иное подтверждение покупки</li>
            </ul>
            
            <h2 class="mt-4">Процедура возврата</h2>
            <ol>
                <li>Свяжитесь с нами по телефону или email</li>
                <li>Заполните заявление на возврат</li>
                <li>Отправьте товар нам (при возврате брака мы компенсируем стоимость доставки)</li>
                <li>Получите денежные средства в течение 10 рабочих дней</li>
            </ol>
            
            <h2 class="mt-4">Товары, не подлежащие возврату</h2>
            <p>Согласно законодательству РФ, не подлежат возврату товары, упаковка которых повреждена или вскрыта:</p>
            <ul>
                <li>Краски, лаки, растворители</li>
                <li>Кисти и другие расходные материалы</li>
                <li>Товары, изготовленные по индивидуальному заказу</li>
            </ul>
            
            <h2 class="mt-4">Контакты для возврата</h2>
            <p><strong>Телефон:</strong> +7 (999) 999-99-99</p>
            <p><strong>Email:</strong> returns@artcanvas.ru</p>
            <p><strong>Адрес для возврата:</strong> г. Москва, ул. Творческая, д. 15</p>
        </div>
    `;
}

// Search Functionality
function searchProducts() {
    const query = document.getElementById('searchInput')?.value.trim().toLowerCase();
    if (!query) return;
    
    const results = allProducts.filter(product => 
        product.title.toLowerCase().includes(query) || 
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.tags?.some(tag => tag.toLowerCase().includes(query))
    );
    
    if (results.length === 0) {
        main.innerHTML = `
            <div class="text-center">
                <h2>Результаты поиска</h2>
                <p>По запросу "${escapeHTML(query)}" ничего не найдено.</p>
                <button class="btn btn-primary mt-4" onclick="showHome()">
                    <i class="fas fa-home"></i> Вернуться на главную
                </button>
            </div>
        `;
        return;
    }
    
    main.innerHTML = `
        <h1>Результаты поиска: "${escapeHTML(query)}"</h1>
        <p>Найдено товаров: ${results.length}</p>
        
        <div class="product-grid mt-4">
            ${results.map(product => `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.title}">
                        ${product.tags?.includes('хит') ? `<div class="product-badge" style="background-color: var(--accent);">Хит</div>` : ''}
                    </div>
                    <div class="product-info">
                        <div class="product-title">${product.title}</div>
                        <div class="product-price">${product.price} ₽</div>
                        <div style="font-size: 12px; color: var(--gray); margin-bottom: 10px;">${product.category}</div>
                        <div class="product-actions">
                            <button class="btn btn-secondary" onclick="showProduct(${product.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-primary" onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus"></i> В корзину
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Helper function to format phone number
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})$/);
    if (match) {
        return `+${match[1]} (${match[2]}) ${match[3]}-${match[4]}-${match[5]}`;
    }
    return phone;
}

// Handle image loading errors
document.addEventListener('DOMContentLoaded', function() {
    document.body.addEventListener('error', function(e) {
        if (e.target.tagName === 'IMG') {
            e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f0f0f0"/><text x="200" y="150" font-family="Arial" font-size="16" text-anchor="middle" fill="%23999">Изображение не загружено</text></svg>';
        }
    }, true);
});
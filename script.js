// === ПРЕМИАЛЬНЫЙ ЗАГРУЗОЧНЫЙ ЭКРАН ===
function initPreloader() {
    const preloader = document.getElementById('preloader');
    const progressFill = document.querySelector('.preloader-fill');
    const percentage = document.querySelector('.preloader-percentage');
    const message = document.querySelector('.preloader-message');
    
    const messages = [
        'Загружаем лучшую экипировку...',
        'Подготавливаем каталог товаров...',
        'Настраиваем систему поиска...',
        'Загружаем изображения...',
        'Проверяем наличие товаров...',
        'Готовим персональные рекомендации...',
        'Завершаем загрузку...'
    ];
    
    let progress = 0;
    let messageIndex = 0;
    
    const updateProgress = () => {
        progress += Math.random() * 15 + 5; // Случайный прирост 5-20%
        
        if (progress > 100) progress = 100;
        
        progressFill.style.width = progress + '%';
        percentage.textContent = Math.round(progress) + '%';
        
        // Обновляем сообщение каждые 15%
        const newMessageIndex = Math.floor(progress / 15);
        if (newMessageIndex < messages.length && newMessageIndex !== messageIndex) {
            messageIndex = newMessageIndex;
            message.textContent = messages[messageIndex];
        }
        
        if (progress < 100) {
            setTimeout(updateProgress, 200 + Math.random() * 300);
        } else {
            // Завершение загрузки
            setTimeout(() => {
                preloader.classList.add('hidden');
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500);
            }, 500);
        }
    };
    
    // Начинаем загрузку
    setTimeout(updateProgress, 500);
}

// Вызываем загрузочный экран при загрузке страницы
window.addEventListener('load', initPreloader);

// === КОНЕЦ ЗАГРУЗОЧНОГО ЭКРАНА ===

// Данные товаров M.Geox

const products = [

    // Мотокостюмы Leatt - 5 карточек

    {

        id: 1,

        name: "Мотокостюм Leatt",

        brand: "Leatt",

        category: "motocross",

        price: 12500,

        oldPrice: 15800,

        color: "Зеленый",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["M", "L", "XL"],

        article: "LEA001-GRN",

        composition: "Полиэстер, нейлон",

        country: "Китай",

        image: "images/leatt-зеленый.jpg",

        features: ["Водонепроницаемый", "Вентиляция", "Защитные вставки"],

        description: "Профессиональный мотокостюм Leatt зеленого цвета для эндуро.",

        stock: 8,

        images: [

            "images/leatt-зеленый.jpg"

        ],

        colors: ["Зеленый"]

    },

    {

        id: 2,

        name: "Мотокостюм Leatt",

        brand: "Leatt",

        category: "motocross",

        price: 12500,

        oldPrice: 15800,

        color: "Синий",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["S", "M", "L"],

        article: "LEA002-BLU",

        composition: "Полиэстер, нейлон",

        country: "Китай",

        image: "images/leatt-синий.jpg",

        features: ["Водонепроницаемый", "Вентиляция", "Защитные вставки"],

        description: "Профессиональный мотокостюм Leatt синего цвета для эндуро.",

        stock: 6,

        images: [

            "images/leatt-синий.jpg"

        ],

        colors: ["Синий"]

    },

    {

        id: 3,

        name: "Мотокостюм Leatt",

        brand: "Leatt",

        category: "motocross",

        price: 12500,

        oldPrice: 15800,

        color: "Черный",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["M", "L", "XL"],

        article: "LEA003-BLK",

        composition: "Полиэстер, нейлон",

        country: "Китай",

        image: "images/leatt-черный.jpg",

        features: ["Водонепроницаемый", "Вентиляция", "Защитные вставки"],

        description: "Профессиональный мотокостюм Leatt черного цвета для эндуро.",

        stock: 10,

        images: [

            "images/leatt-черный.jpg"

        ],

        colors: ["Черный"]

    },

    {

        id: 4,

        name: "Мотокостюм Leatt",

        brand: "Leatt",

        category: "motocross",

        price: 12500,

        oldPrice: 15800,

        color: "Бирюзовый",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["S", "M", "L"],

        article: "LEA004-TUR",

        composition: "Полиэстер, нейлон",

        country: "Китай",

        image: "images/leatt-бирюзовый.jpg",

        features: ["Водонепроницаемый", "Вентиляция", "Защитные вставки"],

        description: "Профессиональный мотокостюм Leatt бирюзового цвета для эндуро.",

        stock: 7,

        images: [

            "images/leatt-бирюзовый.jpg"

        ],

        colors: ["Бирюзовый"]

    },

    {

        id: 5,

        name: "Мотокостюм Leatt",

        brand: "Leatt",

        category: "motocross",

        price: 12500,

        oldPrice: 15800,

        color: "Красный-синий-черный кварц",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["M", "L"],

        article: "LEA005-RBK",

        composition: "Полиэстер, нейлон",

        country: "Китай",

        image: "images/leatt-красныйсинийчерный.jpg",

        features: ["Водонепроницаемый", "Вентиляция", "Защитные вставки"],

        description: "Профессиональный мотокостюм Leatt цвета красный-синий-черный кварц.",

        stock: 5,

        images: [

            "images/leatt-красныйсинийчерный.jpg"

        ],

        colors: ["Красный-синий-черный кварц"]

    },



    // Мотокостюм Oneal - 1 карточка

    {

        id: 6,

        name: "Мотокостюм Oneal",

        brand: "Oneal",

        category: "motocross",

        price: 11800,

        oldPrice: 14500,

        color: "Серый",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["S", "M", "L", "XL"],

        article: "ONE001-GRY",

        composition: "Полиэстер, нейлон",

        country: "Китай",

        image: "images/oneal-черный.jpg",

        features: ["Водонепроницаемый", "Вентиляция", "Светоотражающие элементы"],

        description: "Профессиональный мотокостюм Oneal серого цвета.",

        stock: 12,

        images: [

            "images/oneal-черный.jpg"

        ],

        colors: ["Серый"]

    },



    // Мотокостюмы Fox - 6 карточек

    {

        id: 7,

        name: "Мотокостюм Fox",

        brand: "Fox",

        category: "motocross",

        price: 13500,

        oldPrice: 16500,

        color: "Черно-белый",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["M", "L", "XL"],

        article: "FOX001-BW",

        composition: "Полиэстер, нейлон",

        country: "США",

        image: "images/fox-чернобелый.jpg",

        features: ["Водонепроницаемый", "Вентиляция", "Фирменный принт"],

        description: "Профессиональный мотокостюм Fox черно-белого цвета.",

        stock: 9,

        images: [

            "images/fox-чернобелый.jpg"

        ],

        colors: ["Черно-белый"]

    },

    {

        id: 8,

        name: "Мотокостюм Fox",

        brand: "Fox",

        category: "motocross",

        price: 13500,

        oldPrice: 16500,

        color: "Зеленый",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["S", "M", "L"],

        article: "FOX002-GRN",

        composition: "Полиэстер, нейлон",

        country: "США",

        image: "images/fox-зеленый.jpg",

        features: ["Водонепроницаемый", "Вентиляция", "Фирменный принт"],

        description: "Профессиональный мотокостюм Fox зеленого цвета.",

        stock: 8,

        images: [

            "images/fox-зеленый.jpg"

        ],

        colors: ["Зеленый"]

    },

    {

        id: 9,

        name: "Мотокостюм Fox",

        brand: "Fox",

        category: "motocross",

        price: 13500,

        oldPrice: 16500,

        color: "Черный",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["M", "L", "XL"],

        article: "FOX003-BLK",

        composition: "Полиэстер, нейлон",

        country: "США",

        image: "images/fox-черный.jpg",

        features: ["Водонепроницаемый", "Вентиляция", "Фирменный принт"],

        description: "Профессиональный мотокостюм Fox черного цвета.",

        stock: 11,

        images: [

            "images/fox-черный.jpg"

        ],

        colors: ["Черный"]

    },

    {

        id: 10,

        name: "Мотокостюм Fox",

        brand: "Fox",

        category: "motocross",

        price: 13500,

        oldPrice: 16500,

        color: "Камуфляжный",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["S", "M"],

        article: "FOX004-CAM",

        composition: "Полиэстер, нейлон",

        country: "США",

        image: "images/fox-камуфляжный.jpg",

        features: ["Водонепроницаемый", "Вентиляция", "Фирменный принт"],

        description: "Профессиональный мотокостюм Fox камуфляжной расцветки.",

        stock: 6,

        images: [

            "images/fox-камуфляжный.jpg"

        ],

        colors: ["Камуфляжный"]

    },

    {

        id: 11,

        name: "Мотокостюм Fox",

        brand: "Fox",

        category: "motocross",

        price: 13500,

        oldPrice: 16500,

        color: "Синий",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["M", "L", "XL"],

        article: "FOX005-BLU",

        composition: "Полиэстер, нейлон",

        country: "США",

        image: "images/fox-синий.jpg",

        features: ["Водонепроницаемый", "Вентиляция", "Фирменный принт"],

        description: "Профессиональный мотокостюм Fox синего цвета.",

        stock: 10,

        images: [

            "images/fox-синий.jpg"

        ],

        colors: ["Синий"]

    },

    {

        id: 12,

        name: "Мотокостюм Fox",

        brand: "Fox",

        category: "motocross",

        price: 13500,

        oldPrice: 16500,

        color: "Красный",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["S", "M", "L"],

        article: "FOX006-RED",

        composition: "Полиэстер, нейлон",

        country: "США",

        image: "images/fox-красный.jpg",

        features: ["Водонепроницаемый", "Вентиляция", "Фирменный принт"],

        description: "Профессиональный мотокостюм Fox красного цвета.",

        stock: 7,

        images: [

            "images/fox-красный.jpg"

        ],

        colors: ["Красный"]

    },



    // Джерси Oneal - 3 карточки

    {

        id: 13,

        name: "Джерси Oneal",

        brand: "Oneal",

        category: "motocross",

        price: 4500,

        oldPrice: 5800,

        color: "Синий",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["S", "M", "L", "XL"],

        article: "ONEJ001-BLU",

        composition: "Полиэстер",

        country: "Китай",

        image: "images/oneal-синий.jpg",

        features: ["Дышащий материал", "Свободный крой", "Фирменный принт"],

        description: "Джерси Oneal синего цвета для мотокросса.",

        stock: 15,

        images: [

            "images/oneal-синий.jpg"

        ],

        colors: ["Синий"]

    },

    {

        id: 14,

        name: "Джерси Oneal",

        brand: "Oneal",

        category: "motocross",

        price: 4500,

        oldPrice: 5800,

        color: "Оранжевый",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["M", "L", "XL"],

        article: "ONEJ002-ORG",

        composition: "Полиэстер",

        country: "Китай",

        image: "images/oneal-оранжевый.jpg",

        features: ["Дышащий материал", "Свободный крой", "Фирменный принт"],

        description: "Джерси Oneal оранжевого цвета для мотокросса.",

        stock: 12,

        images: [

            "images/oneal-оранжевый.jpg"

        ],

        colors: ["Оранжевый"]

    },

    {

        id: 15,

        name: "Джерси Oneal",

        brand: "Oneal",

        category: "motocross",

        price: 4500,

        oldPrice: 5800,

        color: "Белый",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["S", "M", "L"],

        article: "ONEJ003-WHT",

        composition: "Полиэстер",

        country: "Китай",

        image: "images/oneal-белый.jpg",

        features: ["Дышащий материал", "Свободный крой", "Фирменный принт"],

        description: "Джерси Oneal белого цвета для мотокросса.",

        stock: 18,

        images: [

            "images/oneal-белый.jpg"

        ],

        colors: ["Белый"]

    },



    // Джерси Leatt - 3 карточки

    {

        id: 16,

        name: "Джерси Leatt",

        brand: "Leatt",

        category: "motocross",

        price: 5200,

        oldPrice: 6500,

        color: "Черный",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["M", "L", "XL"],

        article: "LEAJ001-BLK",

        composition: "Полиэстер",

        country: "Китай",

        image: "images/leatt-черныйджерси.jpg",

        features: ["Дышащий материал", "Свободный крой", "Технология DryFit"],

        description: "Джерси Leatt черного цвета для мотокросса.",

        stock: 14,

        images: [

            "images/leatt-черныйджерси.jpg"

        ],

        colors: ["Черный"]

    },

    {

        id: 17,

        name: "Джерси Leatt",

        brand: "Leatt",

        category: "motocross",

        price: 5200,

        oldPrice: 6500,

        color: "Желто-синий",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["S", "M", "L"],

        article: "LEAJ002-YB",

        composition: "Полиэстер",

        country: "Китай",

        image: "images/leatt-желтосиний.jpg",

        features: ["Дышащий материал", "Свободный крой", "Технология DryFit"],

        description: "Джерси Leatt желто-синего цвета для мотокросса.",

        stock: 9,

        images: [

            "images/leatt-желтосиний.jpg"

        ],

        colors: ["Желто-синий"]

    },

    {

        id: 18,

        name: "Джерси Leatt",

        brand: "Leatt",

        category: "motocross",

        price: 5200,

        oldPrice: 6500,

        color: "Бело-черный",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["M", "L", "XL"],

        article: "LEAJ003-WB",

        composition: "Полиэстер",

        country: "Китай",

        image: "images/leatt-чернобелый.jpg",

        features: ["Дышащий материал", "Свободный крой", "Технология DryFit"],

        description: "Джерси Leatt бело-черного цвета для мотокросса.",

        stock: 11,

        images: [

            "images/leatt-чернобелый.jpg"

        ],

        colors: ["Бело-черный"]

    },



    // Джерси FastHouse - 2 карточки

    {

        id: 19,

        name: "Джерси FastHouse",

        brand: "FastHouse",

        category: "motocross",

        price: 3800,

        oldPrice: 4800,

        color: "Серый",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["S", "M", "L"],

        article: "FHJ001-GRY",

        composition: "Полиэстер",

        country: "Китай",

        image: "images/fasthouse-серый.jpg",

        features: ["Дышащий материал", "Облегающий крой", "Светоотражающие элементы"],

        description: "Джерси FastHouse серого цвета для мотокросса.",

        stock: 16,

        images: [

            "images/fasthouse-серый.jpg"

        ],

        colors: ["Серый"]

    },

    {

        id: 20,

        name: "Джерси FastHouse",

        brand: "FastHouse",

        category: "motocross",

        price: 3800,

        oldPrice: 4800,

        color: "Черный",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["M", "L", "XL"],

        article: "FHJ002-BLK",

        composition: "Полиэстер",

        country: "Китай",

        image: "images/fasthouse-черный.jpg",

        features: ["Дышащий материал", "Облегающий крой", "Светоотражающие элементы"],

        description: "Джерси FastHouse черного цвета для мотокросса.",

        stock: 13,

        images: [

            "images/fasthouse-черный.jpg"

        ],

        colors: ["Черный"]

    },



    // Джерси Fox - 1 карточка

    {

        id: 21,

        name: "Джерси Fox",

        brand: "Fox",

        category: "motocross",

        price: 5800,

        oldPrice: 7200,

        color: "Бело-черный",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["S", "M", "L", "XL"],

        article: "FOXJ001-WB",

        composition: "Полиэстер",

        country: "США",

        image: "images/fox-джерсибелочерный.jpg",

        features: ["Дышащий материал", "Свободный крой", "Фирменный логотип"],

        description: "Джерси Fox бело-черного цвета для мотокросса.",

        stock: 10,

        images: [

            "images/fox-джерсибелочерный.jpg"

        ],

        colors: ["Бело-черный"]

    },



    // Рашгарды - UFC категория

    {

        id: 22,

        name: "Рашгард Venum",

        brand: "Venum",

        category: "ufc",

        price: 6200,

        oldPrice: 7800,

        color: "Золотой",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["M", "L", "XL"],

        article: "VEN001-GLD",

        composition: "Полиэстер, спандекс",

        country: "Таиланд",

        image: "images/venum-золотой.jpg",

        features: ["Компрессионный", "Влагоотводящий", "Долговечный"],

        description: "Рашгард Venum золотого цвета для MMA тренировок.",

        stock: 8,

        images: [

            "images/venum-золотой.jpg"

        ],

        colors: ["Золотой"]

    },

    {

        id: 23,

        name: "Рашгард Venum",

        brand: "Venum",

        category: "ufc",

        price: 6200,

        oldPrice: 7800,

        color: "Серебристый",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["S", "M", "L"],

        article: "VEN002-SIL",

        composition: "Полиэстер, спандекс",

        country: "Таиланд",

        image: "images/venum-серебристый.jpg",

        features: ["Компрессионный", "Влагоотводящий", "Долговечный"],

        description: "Рашгард Venum серебристого цвета для MMA тренировок.",

        stock: 6,

        images: [

            "images/venum-серебристый.jpg"

        ],

        colors: ["Серебристый"]

    },

    {

        id: 24,

        name: "Рашгард Tiger Muay Thai",

        brand: "Tiger Muay Thai",

        category: "ufc",

        price: 5500,

        oldPrice: 6800,

        color: "Оранжевый",

        sizes: ["S", "M", "L", "XL"],

        availableSizes: ["M", "L", "XL"],

        article: "TMT001-ORG",

        composition: "Полиэстер, спандекс",

        country: "Таиланд",

        image: "images/Tiger Muay Thai.jpg",

        features: ["Компрессионный", "Влагоотводящий", "Фирменный принт"],

        description: "Рашгард Tiger Muay Thai оранжевого цвета для MMA.",

        stock: 9,

        images: [

            "images/Tiger Muay Thai.jpg"

        ],

        colors: ["Оранжевый"]

    }

];

// Экспортируем products в window для использования в AI примерочной
window.products = products;


// Состояние приложения

let state = {

    currentUser: null,

    favorites: [],

    cart: [],

    currentSection: 'home',

    searchQuery: '',

    currentSize: {},

    recentlyViewed: []
};



// Переменные для слайдера

let currentSlide = 0;

let slideInterval;



// Инициализация приложения

document.addEventListener('DOMContentLoaded', function() {

    // Темная тема

    const toggle = document.getElementById('theme-toggle');

    const currentTheme = localStorage.getItem('theme') || 'light';

    
    
    if (currentTheme === 'dark') {

        document.documentElement.setAttribute('data-theme', 'dark');

        toggle.checked = true;

    }

    
    
    toggle.addEventListener('change', function() {

        if (this.checked) {

            document.documentElement.setAttribute('data-theme', 'dark');

            localStorage.setItem('theme', 'dark');

        } else {

            document.documentElement.removeAttribute('data-theme');

            localStorage.setItem('theme', 'light');

        }

    });



    // === УЛУЧШЕННЫЙ AI ПОМОЩНИК ===
    class AIAssistant {
        constructor() {
            this.init();
            this.setupEventListeners();
        }

        init() {
            this.aiToggle = document.querySelector('.ai-toggle');
            this.aiChat = document.querySelector('.ai-chat');
            this.aiClose = document.querySelector('.ai-close');
            this.aiInput = document.querySelector('.ai-input input');
            this.aiSend = document.querySelector('.ai-input button');
            this.aiMessages = document.querySelector('.ai-messages');
            
            this.addWelcomeMessage();
        }

        setupEventListeners() {
            this.aiToggle.addEventListener('click', () => this.toggle());
            this.aiClose.addEventListener('click', () => this.close());
            this.aiSend.addEventListener('click', () => this.handleUserMessage());
            this.aiInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.handleUserMessage();
            });
        }

        toggle() {
            this.aiChat.style.display = this.aiChat.style.display === 'flex' ? 'none' : 'flex';
        }

        close() {
            this.aiChat.style.display = 'none';
        }

        addWelcomeMessage() {
            const welcomeMessages = [
                "👋 Привет! Я ваш персональный помощник M.Geox!",
                "Я помогу подобрать экипировку, ответить на вопросы о товарах и дать профессиональные советы.",
                "Спрашивайте о размерах, материалах, брендах, доставке или любых других вопросах!"
            ];
            
            welcomeMessages.forEach((msg, index) => {
                setTimeout(() => this.addMessage(msg), index * 1000);
            });
        }

        addMessage(text, isUser = false) {
        const message = document.createElement('div');

            message.className = isUser ? 'ai-message user' : 'ai-message bot';
            message.innerHTML = text;
            this.aiMessages.appendChild(message);
            this.aiMessages.scrollTop = this.aiMessages.scrollHeight;
        }

        handleUserMessage() {
            const text = this.aiInput.value.trim();
        if (!text) return;



            this.addMessage(text, true);
            this.aiInput.value = '';


            // Показываем индикатор печати
            this.showTypingIndicator();

            // Генерируем интеллектуальный ответ
        setTimeout(() => {

                this.hideTypingIndicator();
                const response = this.generateIntelligentResponse(text);
                this.addMessage(response);
            }, 1500 + Math.random() * 1000);
        }

        showTypingIndicator() {
            const indicator = document.createElement('div');
            indicator.className = 'ai-message bot typing-indicator';
            indicator.innerHTML = '<span>Печатает...</span>';
            this.aiMessages.appendChild(indicator);
            this.aiMessages.scrollTop = this.aiMessages.scrollHeight;
        }

        hideTypingIndicator() {
            const indicator = this.aiMessages.querySelector('.typing-indicator');
            if (indicator) indicator.remove();
        }

        generateIntelligentResponse(message) {
            const lowerMessage = message.toLowerCase();
            
            // Анализ намерений пользователя
            if (this.isGreeting(lowerMessage)) {
                return this.getGreetingResponse();
            }
            
            if (this.isSizeQuestion(lowerMessage)) {
                return this.getSizeAdvice();
            }
            
            if (this.isDeliveryQuestion(lowerMessage)) {
                return this.getDeliveryInfo();
            }
            
            if (this.isBrandQuestion(lowerMessage)) {
                return this.getBrandRecommendation(lowerMessage);
            }
            
            if (this.isProductQuestion(lowerMessage)) {
                return this.getProductRecommendation(lowerMessage);
            }
            
            if (this.isPriceQuestion(lowerMessage)) {
                return this.getPricingInfo();
            }
            
            if (this.isQualityQuestion(lowerMessage)) {
                return this.getQualityInfo();
            }
            
            if (this.isReturnQuestion(lowerMessage)) {
                return this.getReturnInfo();
            }
            
            if (this.isWarrantyQuestion(lowerMessage)) {
                return this.getWarrantyInfo();
            }
            
            if (this.isMaterialQuestion(lowerMessage)) {
                return this.getMaterialInfo();
            }
            
            if (this.isProtectionQuestion(lowerMessage)) {
                return this.getProtectionAdvice();
            }
            
            if (this.isCareQuestion(lowerMessage)) {
                return this.getCareAdvice();
            }
            
            if (this.isRecommendationRequest(lowerMessage)) {
                return this.getPersonalRecommendations();
            }
            
            if (this.isComparisonRequest(lowerMessage)) {
                return this.getComparisonInfo();
            }
            
            if (this.isNewProductsRequest(lowerMessage)) {
                return this.getNewProductsInfo();
            }
            
            if (this.isDiscountRequest(lowerMessage)) {
                return this.getDiscountInfo();
            }
            
            if (this.isContactRequest(lowerMessage)) {
                return this.getContactInfo();
            }
            
            // Общий ответ с предложением помощи
            return this.getGeneralResponse();
        }

        // Методы анализа намерений
        isGreeting(message) {
            const greetings = ['привет', 'здравствуй', 'добрый', 'hi', 'hello', 'салют'];
            return greetings.some(greeting => message.includes(greeting));
        }

        isSizeQuestion(message) {
            const sizeKeywords = ['размер', 'размеры', 'подобрать размер', 'какой размер', 's', 'm', 'l', 'xl'];
            return sizeKeywords.some(keyword => message.includes(keyword));
        }

        isDeliveryQuestion(message) {
            const deliveryKeywords = ['доставка', 'доставить', 'курьер', 'почта', 'срок', 'время доставки'];
            return deliveryKeywords.some(keyword => message.includes(keyword));
        }

        isBrandQuestion(message) {
            const brandKeywords = ['бренд', 'марка', 'производитель', 'leatt', 'fox', 'oneal', 'venum', 'tiger'];
            return brandKeywords.some(keyword => message.includes(keyword));
        }

        isProductQuestion(message) {
            const productKeywords = ['товар', 'костюм', 'экипировка', 'шлем', 'перчатки', 'ботинки', 'джерси'];
            return productKeywords.some(keyword => message.includes(keyword));
        }

        isPriceQuestion(message) {
            const priceKeywords = ['цена', 'стоимость', 'сколько стоит', 'дешево', 'дорого', 'скидка', 'акция'];
            return priceKeywords.some(keyword => message.includes(keyword));
        }

        isQualityQuestion(message) {
            const qualityKeywords = ['качество', 'качественный', 'надежный', 'прочный', 'долговечный'];
            return qualityKeywords.some(keyword => message.includes(keyword));
        }

        isReturnQuestion(message) {
            const returnKeywords = ['возврат', 'обмен', 'вернуть', 'заменить', 'гарантия'];
            return returnKeywords.some(keyword => message.includes(keyword));
        }

        isWarrantyQuestion(message) {
            const warrantyKeywords = ['гарантия', 'гарантийный', 'ремонт', 'сервис'];
            return warrantyKeywords.some(keyword => message.includes(keyword));
        }

        isMaterialQuestion(message) {
            const materialKeywords = ['материал', 'ткань', 'состав', 'полиэстер', 'нейлон', 'кожа'];
            return materialKeywords.some(keyword => message.includes(keyword));
        }

        isProtectionQuestion(message) {
            const protectionKeywords = ['защита', 'безопасность', 'защитный', 'протектор', 'амортизация'];
            return protectionKeywords.some(keyword => message.includes(keyword));
        }

        isCareQuestion(message) {
            const careKeywords = ['уход', 'стирка', 'чистка', 'хранение', 'содержание'];
            return careKeywords.some(keyword => message.includes(keyword));
        }

        isRecommendationRequest(message) {
            const recKeywords = ['рекомендуй', 'посоветуй', 'что выбрать', 'что лучше', 'подбери'];
            return recKeywords.some(keyword => message.includes(keyword));
        }

        isComparisonRequest(message) {
            const compKeywords = ['сравни', 'разница', 'отличия', 'лучше', 'хуже', 'против'];
            return compKeywords.some(keyword => message.includes(keyword));
        }

        isNewProductsRequest(message) {
            const newKeywords = ['новинки', 'новые товары', 'последние', 'актуальные'];
            return newKeywords.some(keyword => message.includes(keyword));
        }

        isDiscountRequest(message) {
            const discountKeywords = ['скидка', 'акция', 'распродажа', 'дешевле', 'экономия'];
            return discountKeywords.some(keyword => message.includes(keyword));
        }

        isContactRequest(message) {
            const contactKeywords = ['контакты', 'телефон', 'адрес', 'связаться', 'поддержка'];
            return contactKeywords.some(keyword => message.includes(keyword));
        }

        // Методы генерации ответов
        getGreetingResponse() {
            const responses = [
                "👋 Привет! Рад вас видеть в M.Geox! Чем могу помочь?",
                "👋 Добро пожаловать! Я готов помочь с выбором экипировки!",
                "👋 Здравствуйте! Задавайте любые вопросы о наших товарах!"
            ];
            return responses[Math.floor(Math.random() * responses.length)];
        }

        getSizeAdvice() {
            return `📏 <strong>Подбор размера:</strong><br><br>
            <strong>Для мотокостюмов:</strong><br>
            • Измерьте обхват груди, талии и бедер<br>
            • S: 86-90см, M: 90-94см, L: 94-98см, XL: 98-102см<br><br>
            <strong>Для UFC экипировки:</strong><br>
            • Учитывайте свободный крой для движений<br>
            • Рекомендую на размер больше для комфорта<br><br>
            💡 <em>Нужна помощь с конкретным товаром? Укажите ваш рост и вес!</em>`;
        }

        getDeliveryInfo() {
            return `🚚 <strong>Доставка M.Geox:</strong><br><br>
            <strong>📦 Курьерская доставка:</strong><br>
            • По России: 1-3 рабочих дня<br>
            • Бесплатно при заказе от 5000₽<br>
            • Стоимость: 300₽ (при заказе до 5000₽)<br><br>
            <strong>🏪 Самовывоз:</strong><br>
            • Ростов-на-Дону, ул. Примерная, 123<br>
            • Бесплатно, готово к выдаче через 2 часа<br><br>
            💡 <em>Отслеживание заказа в личном кабинете!</em>`;
        }

        getBrandRecommendation(message) {
            if (message.includes('leatt')) {
                return `🏆 <strong>Leatt - премиум защита:</strong><br><br>
                • Профессиональная защита для мотокросса<br>
                • Инновационные технологии амортизации<br>
                • Высокое качество материалов<br>
                • Рекомендую для серьезных гонщиков<br><br>
                💰 Цены: от 12500₽<br>
                ⭐ Рейтинг: 4.8/5`;
            }
            
            if (message.includes('fox')) {
                return `🦊 <strong>Fox Racing - легенда мотокросса:</strong><br><br>
                • Классический американский бренд<br>
                • Яркий дизайн и фирменные принты<br>
                • Отличное соотношение цена/качество<br>
                • Подходит для всех уровней<br><br>
                💰 Цены: от 13500₽<br>
                ⭐ Рейтинг: 4.7/5`;
            }
            
            if (message.includes('oneal')) {
                return `⚡ <strong>Oneal - доступная надежность:</strong><br><br>
                • Качественная экипировка по разумной цене<br>
                • Широкий размерный ряд<br>
                • Долговечные материалы<br>
                • Идеально для начинающих<br><br>
                💰 Цены: от 4500₽<br>
                ⭐ Рейтинг: 4.5/5`;
            }
            
            return `🏷️ <strong>Наши бренды:</strong><br><br>
            <strong>🏆 Leatt</strong> - премиум защита для профессионалов<br>
            <strong>🦊 Fox Racing</strong> - классика мотокросса<br>
            <strong>⚡ Oneal</strong> - доступное качество<br>
            <strong>🥊 Venum</strong> - UFC экипировка<br>
            <strong>🐅 Tiger Muay Thai</strong> - тайский бокс<br><br>
            💡 <em>Какой вид спорта вас интересует?</em>`;
        }

        getProductRecommendation(message) {
            if (message.includes('костюм') || message.includes('экипировка')) {
                return `👕 <strong>Рекомендации по костюмам:</strong><br><br>
                <strong>🏆 Для профессионалов:</strong><br>
                • Leatt - максимальная защита<br>
                • Цена: 12500₽, скидка до 20%<br><br>
                <strong>🦊 Для любителей:</strong><br>
                • Fox Racing - стиль и качество<br>
                • Цена: 13500₽, яркие расцветки<br><br>
                <strong>⚡ Для начинающих:</strong><br>
                • Oneal - доступная цена<br>
                • Цена: 11800₽, все размеры<br><br>
                💡 <em>Нужна помощь с выбором? Опишите ваш уровень катания!</em>`;
            }
            
            if (message.includes('джерси')) {
                return `👕 <strong>Джерси для мотокросса:</strong><br><br>
                <strong>🔥 Популярные модели:</strong><br>
                • Oneal - от 4500₽ (скидка 20%)<br>
                • Leatt - от 5200₽ (технология DryFit)<br><br>
                <strong>🎨 Расцветки:</strong><br>
                • Классические: черный, белый, синий<br>
                • Яркие: оранжевый, красный<br><br>
                💡 <em>Джерси подбирается свободно для комфорта!</em>`;
            }
            
            return `🛍️ <strong>Наши категории товаров:</strong><br><br>
            <strong>🏍️ Мотокросс:</strong><br>
            • Костюмы Leatt, Fox, Oneal<br>
            • Джерси и аксессуары<br>
            • Защитная экипировка<br><br>
            <strong>🥊 UFC/MMA:</strong><br>
            • Экипировка Venum<br>
            • Tiger Muay Thai<br>
            • Перчатки и шорты<br><br>
            💡 <em>Что именно вас интересует?</em>`;
        }

        getPricingInfo() {
            return `💰 <strong>Ценовая политика M.Geox:</strong><br><br>
            <strong>🏷️ Актуальные скидки:</strong><br>
            • До 20% на костюмы Leatt<br>
            • До 15% на Fox Racing<br>
            • Джерси Oneal со скидкой 20%<br><br>
            <strong>💳 Способы оплаты:</strong><br>
            • Наличные при самовывозе<br>
            • Карты Visa, Mastercard, МИР<br>
            • Рассрочка 0% до 12 месяцев<br><br>
            <strong>🎁 Бонусы:</strong><br>
            • Бесплатная доставка от 5000₽<br>
            • Подарок при заказе от 10000₽<br><br>
            💡 <em>Хотите узнать цену конкретного товара?</em>`;
        }

        getQualityInfo() {
            return `⭐ <strong>Качество товаров M.Geox:</strong><br><br>
            <strong>🏆 Гарантии качества:</strong><br>
            • Только оригинальные бренды<br>
            • Сертификаты соответствия<br>
            • Гарантия от производителя<br><br>
            <strong>🔍 Контроль качества:</strong><br>
            • Проверка каждой единицы<br>
            • Тестирование на прочность<br>
            • Соответствие стандартам безопасности<br><br>
            <strong>📊 Статистика:</strong><br>
            • 99.2% довольных клиентов<br>
            • Средний рейтинг товаров: 4.7/5<br>
            • Возврат менее 1% товаров<br><br>
            💡 <em>Все товары проходят строгий контроль!</em>`;
        }

        getReturnInfo() {
            return `🔄 <strong>Возврат и обмен:</strong><br><br>
            <strong>⏰ Сроки:</strong><br>
            • Возврат: 14 дней с покупки<br>
            • Обмен: 30 дней с покупки<br>
            • Гарантийный ремонт: 12 месяцев<br><br>
            <strong>📋 Условия:</strong><br>
            • Товарный вид сохранен<br>
            • Бирочки и упаковка<br>
            • Чек или документ о покупке<br><br>
            <strong>🚚 Процедура:</strong><br>
            • Курьер заберет товар<br>
            • Проверка в течение 3 дней<br>
            • Возврат денег на карту<br><br>
            💡 <em>Есть вопросы по возврату? Обращайтесь!</em>`;
        }

        getWarrantyInfo() {
            return `🛡️ <strong>Гарантийное обслуживание:</strong><br><br>
            <strong>⏱️ Сроки гарантии:</strong><br>
            • Костюмы: 12 месяцев<br>
            • Джерси: 6 месяцев<br>
            • Аксессуары: 3 месяца<br><br>
            <strong>🔧 Что покрывает гарантия:</strong><br>
            • Производственные дефекты<br>
            • Разрывы швов<br>
            • Проблемы с молниями<br><br>
            <strong>❌ Не покрывает:</strong><br>
            • Механические повреждения<br>
            • Следы износа<br>
            • Неправильную эксплуатацию<br><br>
            💡 <em>Гарантия начинается с момента покупки!</em>`;
        }

        getMaterialInfo() {
            return `🧵 <strong>Материалы экипировки:</strong><br><br>
            <strong>👕 Основные ткани:</strong><br>
            • Полиэстер - прочность и долговечность<br>
            • Нейлон - легкость и эластичность<br>
            • Смесовые ткани - лучшие свойства<br><br>
            <strong>🔬 Технологии:</strong><br>
            • DryFit - отведение влаги<br>
            • CoolMax - терморегуляция<br>
            • Ripstop - устойчивость к разрывам<br><br>
            <strong>🌡️ Свойства:</strong><br>
            • Дышащие материалы<br>
            • Быстрое высыхание<br>
            • Устойчивость к УФ<br><br>
            💡 <em>Все материалы сертифицированы!</em>`;
        }

        getProtectionAdvice() {
            return `🛡️ <strong>Защита в мотокроссе:</strong><br><br>
            <strong>🏆 Уровни защиты:</strong><br>
            • CE Level 1 - базовая защита<br>
            • CE Level 2 - усиленная защита<br>
            • CE Level 3 - максимальная защита<br><br>
            <strong>🦴 Защитные зоны:</strong><br>
            • Плечи и локти - протекторы<br>
            • Колени и голени - наколенники<br>
            • Спина - защитный панцирь<br>
            • Грудь - грудная защита<br><br>
            <strong>💡 Рекомендации:</strong><br>
            • Начинающим - Level 1-2<br>
            • Профессионалам - Level 3<br>
            • Регулярно проверяйте износ<br><br>
            💡 <em>Безопасность превыше всего!</em>`;
        }

        getCareAdvice() {
            return `🧽 <strong>Уход за экипировкой:</strong><br><br>
            <strong>🧺 Стирка:</strong><br>
            • Температура: 30°C<br>
            • Ручная стирка предпочтительна<br>
            • Не отбеливать<br>
            • Не гладить утюгом<br><br>
            <strong>🌬️ Сушка:</strong><br>
            • Естественная сушка<br>
            • Избегать прямых солнечных лучей<br>
            • Не использовать сушилку<br><br>
            <strong>📦 Хранение:</strong><br>
            • В сухом месте<br>
            • На плечиках<br>
            • Защита от моли<br><br>
            💡 <em>Правильный уход продлевает срок службы!</em>`;
        }

        getPersonalRecommendations() {
            return `🎯 <strong>Персональные рекомендации:</strong><br><br>
            <strong>🏍️ Для начинающих:</strong><br>
            • Oneal - доступная цена<br>
            • Размеры S-XXL<br>
            • Базовый уровень защиты<br><br>
            <strong>🏆 Для опытных:</strong><br>
            • Leatt - максимальная защита<br>
            • Профессиональные технологии<br>
            • Премиум материалы<br><br>
            <strong>🥊 Для UFC/MMA:</strong><br>
            • Venum - профессиональная экипировка<br>
            • Tiger Muay Thai - тайский бокс<br>
            • Свободный крой для движений<br><br>
            💡 <em>Расскажите о вашем опыте и целях!</em>`;
        }

        getComparisonInfo() {
            return `⚖️ <strong>Сравнение брендов:</strong><br><br>
            <strong>🏆 Leatt vs Fox:</strong><br>
            • Leatt: защита, технологии, цена выше<br>
            • Fox: стиль, традиции, доступность<br><br>
            <strong>⚡ Oneal vs премиум:</strong><br>
            • Oneal: доступность, надежность<br>
            • Премиум: технологии, статус<br><br>
            <strong>🥊 Venum vs Tiger:</strong><br>
            • Venum: UFC, профессиональный уровень<br>
            • Tiger: тайский бокс, традиции<br><br>
            💡 <em>Какой аспект важнее: цена, качество или стиль?</em>`;
        }

        getNewProductsInfo() {
            return `🆕 <strong>Новинки M.Geox:</strong><br><br>
            <strong>🔥 Только поступило:</strong><br>
            • Leatt 2024 - новые технологии<br>
            • Fox Racing Limited Edition<br>
            • Oneal Spring Collection<br><br>
            <strong>🎁 Специальные предложения:</strong><br>
            • Скидки до 30% на новинки<br>
            • Подарки при покупке<br>
            • Эксклюзивные расцветки<br><br>
            <strong>📱 Уведомления:</strong><br>
            • Подпишитесь на новости<br>
            • Первыми узнавайте о новинках<br>
            • Эксклюзивные предложения<br><br>
            💡 <em>Хотите быть в курсе новинок?</em>`;
        }

        getDiscountInfo() {
            return `🎁 <strong>Акции и скидки:</strong><br><br>
            <strong>🔥 Текущие акции:</strong><br>
            • До 20% на костюмы Leatt<br>
            • 15% скидка на Fox Racing<br>
            • Джерси Oneal - 20%<br><br>
            <strong>💳 Способы экономии:</strong><br>
            • Клубная карта - до 10%<br>
            • Оптовые скидки от 5 штук<br>
            • Сезонные распродажи<br><br>
            <strong>🎯 Как получить скидку:</strong><br>
            • Зарегистрируйтесь на сайте<br>
            • Добавьте товары в корзину<br>
            • Скидка применится автоматически<br><br>
            💡 <em>Есть промокод? Введите при оформлении!</em>`;
        }

        getContactInfo() {
            return `📞 <strong>Контакты M.Geox:</strong><br><br>
            <strong>📱 Телефоны:</strong><br>
            • +7 (863) 123-45-67 - заказы<br>
            • +7 (863) 123-45-68 - консультации<br>
            • WhatsApp: +7 (999) 123-45-67<br><br>
            <strong>🏪 Адрес:</strong><br>
            • Ростов-на-Дону<br>
            • ул. Примерная, 123<br>
            • Пн-Пт: 9:00-20:00<br>
            • Сб-Вс: 10:00-18:00<br><br>
            <strong>📧 Email:</strong><br>
            • info@mgeox.ru<br>
            • support@mgeox.ru<br><br>
            💡 <em>Обращайтесь в любое время!</em>`;
        }

        getGeneralResponse() {
            const responses = [
                `🤔 <strong>Интересный вопрос!</strong><br><br>
                Я готов помочь с выбором экипировки, размерами, доставкой или любыми другими вопросами о наших товарах.<br><br>
                💡 <em>Попробуйте спросить о конкретном товаре или бренде!</em>`,
                
                `💬 <strong>Хорошо, что спросили!</strong><br><br>
                Я специализируюсь на мотокросс и UFC экипировке. Могу помочь с подбором размера, выбором бренда или дать совет по уходу за экипировкой.<br><br>
                💡 <em>Что именно вас интересует?</em>`,
                
                `🎯 <strong>Отличный вопрос!</strong><br><br>
                Как ваш персональный консультант, я готов ответить на любые вопросы о товарах, размерах, материалах, доставке или гарантии.<br><br>
                💡 <em>Задавайте более конкретные вопросы для лучших ответов!</em>`
            ];
            
            return responses[Math.floor(Math.random() * responses.length)];
        }
    }

    // Инициализация AI помощника
    new AIAssistant();


    // Загрузка состояния из localStorage

    loadState();

    // ... остальной твой код

    // Загрузка состояния из localStorage

    loadState();

    
    
    // Инициализация навигации

    initNavigation();

    
    
    // Инициализация товаров

    initProducts();

    
    
    // Инициализация форм авторизации

    initAuthForms();

    
    
    // Инициализация слайдера

    initSlider();

    
    
    // Инициализация модальных окон

    initModals();

    
    
    // Инициализация автодополнения поиска

    initAutocomplete();

    
    
    // Инициализация выпадающего меню профиля

    initProfileDropdown();

    
    
    // Обновление интерфейса

    updateUI();

});



// Загрузка состояния из localStorage

function loadState() {

    const savedState = localStorage.getItem('mgeoxState');

    if (savedState) {

        const parsedState = JSON.parse(savedState);

        state = { ...state, ...parsedState };

    }

}



// Сохранение состояния в localStorage

function saveState() {

    localStorage.setItem('mgeoxState', JSON.stringify(state));

}



// Инициализация навигации

function initNavigation() {

    // Обработчики для навигационных ссылок

    document.querySelectorAll('.nav-link').forEach(link => {

        link.addEventListener('click', function(e) {

            e.preventDefault();

            const section = this.getAttribute('data-section');

            if (section) {

                showSection(section);

                
                
                // Обновление активного пункта меню

                document.querySelectorAll('.nav-link').forEach(item => {

                    item.classList.remove('active');

                });

                this.classList.add('active');

            }

        });

    });

    
    
    // Обработчики для ссылок пользовательских действий

    document.getElementById('favoritesLink').addEventListener('click', function(e) {

        e.preventDefault();

        showSection('favorites');

    });

    
    
    document.getElementById('cartLink').addEventListener('click', function(e) {

        e.preventDefault();

        showSection('cart');

    });

    
    
    // Обработчики для ссылок в подвале

    document.getElementById('footer-favorites').addEventListener('click', function(e) {

        e.preventDefault();

        showSection('favorites');

    });

    
    
    document.getElementById('footer-cart').addEventListener('click', function(e) {

        e.preventDefault();

        showSection('cart');

    });

    
    
    // Обработчики для ссылок в подвале (информация)

    document.getElementById('footer-delivery').addEventListener('click', function(e) {

        e.preventDefault();

        document.getElementById('delivery-modal').style.display = 'block';

    });

    
    
    document.getElementById('footer-payment').addEventListener('click', function(e) {

        e.preventDefault();

        document.getElementById('payment-modal').style.display = 'block';

    });

    
    
    document.getElementById('footer-warranty').addEventListener('click', function(e) {

        e.preventDefault();

        document.getElementById('warranty-modal').style.display = 'block';

    });

    
    
    // Обработчик для логотипа

    document.querySelector('.logo').addEventListener('click', function(e) {

        e.preventDefault();

        showSection('home');

        
        
        // Обновление активного пункта меню

        document.querySelectorAll('.nav-link').forEach(item => {

            item.classList.remove('active');

        });

        document.querySelector('.nav-link[data-section="home"]').classList.add('active');

    });

    
    
    // Обработчик для поиска

    document.getElementById('searchInput').addEventListener('input', function() {

        showAutocomplete(this.value);

    });

    
    
    document.getElementById('searchButton').addEventListener('click', function() {

        performSearch(document.getElementById('searchInput').value);

    });

    
    
    document.getElementById('searchInput').addEventListener('keypress', function(e) {

        if (e.key === 'Enter') {

            performSearch(this.value);

        }

    });

}



// Инициализация выпадающего меню профиля

function initProfileDropdown() {

    const loginLink = document.getElementById('loginLink');

    const profileDropdown = document.getElementById('profileDropdown');

    const profileLink = document.getElementById('profileLink');

    const ordersLink = document.getElementById('ordersLink');

    const reviewsLink = document.getElementById('reviewsLink');
    const logoutLink = document.getElementById('logoutLink');

    
    
    loginLink.addEventListener('click', function(e) {

        e.preventDefault();

        if (state.currentUser) {

            profileDropdown.classList.toggle('active');

        } else {

            document.getElementById('auth-modal').style.display = 'block';

        }

    });

    
    
    profileLink.addEventListener('click', function(e) {

        e.preventDefault();

        showSection('profile');

        profileDropdown.classList.remove('active');

        displayProfile();

    });

    
    
    ordersLink.addEventListener('click', function(e) {

        e.preventDefault();

        showSection('profile');

        profileDropdown.classList.remove('active');

        displayProfile();

    });

    
    reviewsLink.addEventListener('click', function(e) {
        e.preventDefault();
        showSection('profile');
        profileDropdown.classList.remove('active');
        // Переключаемся на вкладку отзывов
        setTimeout(() => {
            switchProfileTab('my-reviews');
        }, 100);
    });
    
    
    logoutLink.addEventListener('click', function(e) {

        e.preventDefault();

        state.currentUser = null;

        profileDropdown.classList.remove('active');

        updateUI();

        showNotification();

    });

    
    
    // Закрытие выпадающего меню при клике вне его

    document.addEventListener('click', function(e) {

        if (!e.target.closest('.user-profile')) {

            profileDropdown.classList.remove('active');

        }

    });

}



// Инициализация слайдера

function initSlider() {

    // Автопереключение слайдов

    startSlider();

    
    
    // Обработчики для точек навигации

    document.querySelectorAll('.slider-dot').forEach(dot => {

        dot.addEventListener('click', function() {

            const slideIndex = parseInt(this.getAttribute('data-slide'));

            goToSlide(slideIndex);

        });

    });

    
    
    // Остановка автопереключения при наведении

    const slider = document.querySelector('.hero-slider');

    slider.addEventListener('mouseenter', stopSlider);

    slider.addEventListener('mouseleave', startSlider);

}



// Запуск автопереключения слайдов

function startSlider() {

    slideInterval = setInterval(() => {

        nextSlide();

    }, 5000);

}



// Остановка автопереключения слайдов

function stopSlider() {

    clearInterval(slideInterval);

}



// Переход к следующему слайду

function nextSlide() {

    currentSlide = (currentSlide + 1) % 4;

    updateSlider();

}



// Переход к конкретному слайду

function goToSlide(slideIndex) {

    currentSlide = slideIndex;

    updateSlider();

}



// Обновление отображения слайдера

function updateSlider() {

    const slides = document.querySelector('.slides');

    const dots = document.querySelectorAll('.slider-dot');

    
    
    slides.style.transform = `translateX(-${currentSlide * 25}%)`;

    
    
    dots.forEach((dot, index) => {

        if (index === currentSlide) {

            dot.classList.add('active');

        } else {

            dot.classList.remove('active');

        }

    });

}



// Инициализация модальных окон

function initModals() {

    // Обработчики для открытия модальных окон

    document.getElementById('delivery-link').addEventListener('click', function(e) {

        e.preventDefault();

        document.getElementById('delivery-modal').style.display = 'block';

    });

    
    
    document.getElementById('payment-link').addEventListener('click', function(e) {

        e.preventDefault();

        document.getElementById('payment-modal').style.display = 'block';

    });

    
    
    // Обработчики для верхней панели

    document.getElementById('about-link').addEventListener('click', function(e) {

        e.preventDefault();

        document.getElementById('about-modal').style.display = 'block';

    });

    
    
    document.getElementById('news-link').addEventListener('click', function(e) {

        e.preventDefault();

        document.getElementById('news-modal').style.display = 'block';

    });

    
    
    document.getElementById('contacts-link').addEventListener('click', function(e) {

        e.preventDefault();

        document.getElementById('contacts-modal').style.display = 'block';

    });

    
    
    // Обработчики для закрытия модальных окон

    document.querySelectorAll('.close-modal').forEach(button => {

        button.addEventListener('click', function() {

            this.closest('.modal').style.display = 'none';

        });

    });

    
    
    // Закрытие модальных окон при клике вне контента

    document.querySelectorAll('.modal').forEach(modal => {

        modal.addEventListener('click', function(e) {

            if (e.target === this) {

                this.style.display = 'none';

            }

        });

    });

}



// Инициализация автодополнения поиска

function initAutocomplete() {

    // Обработчик для выбора элемента автодополнения

    document.getElementById('autocomplete').addEventListener('click', function(e) {

        const item = e.target.closest('.autocomplete-item');

        if (item) {

            const productId = parseInt(item.getAttribute('data-id'));

            selectAutocompleteItem(productId);

        }

    });

    
    
    // Скрытие автодополнения при клике вне

    document.addEventListener('click', function(e) {

        if (!e.target.closest('.search-bar')) {

            document.getElementById('autocomplete').style.display = 'none';

        }

    });

}



// Показать автодополнение

function showAutocomplete(query) {

    const autocomplete = document.getElementById('autocomplete');

    
    
    if (!query.trim()) {

        autocomplete.style.display = 'none';

        return;

    }

    
    
    const matches = products.filter(product => 

        product.name.toLowerCase().includes(query.toLowerCase()) ||

        product.brand.toLowerCase().includes(query.toLowerCase()) ||

        product.color.toLowerCase().includes(query.toLowerCase())

    ).slice(0, 5);

    
    
    if (matches.length === 0) {

        autocomplete.style.display = 'none';

        return;

    }

    
    
    autocomplete.innerHTML = matches.map(product => {

        const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

        return `

            <div class="autocomplete-item" data-id="${product.id}">

                <img src="${product.image}" alt="${product.name}">

                <div class="autocomplete-item-info">

                    <div class="autocomplete-item-name">${product.name}</div>

                    <div class="autocomplete-item-price">${formatPrice(product.price)} ₽ ${discount > 0 ? `<span style="color: #ff4444; font-size: 12px;">-${discount}%</span>` : ''}</div>

                </div>

            </div>

        `;

    }).join('');

    
    
    autocomplete.style.display = 'block';

}



// Функция для обработки выбора из автодополнения

function selectAutocompleteItem(productId) {

    showProductPage(productId);

    document.getElementById('autocomplete').style.display = 'none';

    document.getElementById('searchInput').value = '';

}



// Выполнение поиска

function performSearch(query) {

    if (!query.trim()) return;

    
    
    state.searchQuery = query;

    showSection('search');

    
    
    const filteredProducts = products.filter(product => 

        product.name.toLowerCase().includes(query.toLowerCase()) ||

        product.brand.toLowerCase().includes(query.toLowerCase()) ||

        product.color.toLowerCase().includes(query.toLowerCase()) ||

        product.features.some(feature => 

            feature.toLowerCase().includes(query.toLowerCase())

        )

    );

    
    
    displaySearchResults(filteredProducts, query);

}



// Отображение результатов поиска

function displaySearchResults(results, query) {

    const container = document.getElementById('search-results');

    const queryElement = document.getElementById('searchQuery');

    const countElement = document.getElementById('resultsCount');

    
    
    queryElement.textContent = `"${query}"`;

    countElement.textContent = results.length;

    
    
    if (results.length === 0) {

        container.innerHTML = `

            <div class="empty-state">

                <i class="fas fa-search"></i>

                <h3>Ничего не найдено</h3>

                <p>Попробуйте изменить запрос или посмотрите другие товары в каталоге</p>

            </div>

        `;

    } else {

        displayProducts(container, results);

    }

}



// Показать раздел - ОБНОВЛЕННАЯ ВЕРСИЯ

function showSection(sectionId) {

    // Скрыть все разделы

    document.querySelectorAll('.page-section').forEach(section => {

        section.classList.remove('active');

    });

    
    
    // Показать выбранный раздел

    document.getElementById(sectionId).classList.add('active');

    state.currentSection = sectionId;

    
    
    // СБРОС ФИЛЬТРОВ ПРИ ПЕРЕХОДЕ НА ГЛАВНУЮ ИЛИ ДРУГИЕ РАЗДЕЛЫ

    if (sectionId === 'home') {

        // Перезагружаем товары на главной

        const homeProducts = products.slice(0, 6);

        displayProducts(document.getElementById('home-products'), homeProducts);

        
        
        // Сбрасываем заголовки в других разделах

        resetSectionTitles();

        
        
        // Удаляем кнопки сброса фильтра

        removeResetFilterButtons();

    } else if (sectionId === 'motocross') {

        // Показываем все товары мотокросса (сбрасываем фильтр)

        const motocrossProducts = products.filter(p => p.category === 'motocross');

        displayProducts(document.getElementById('motocross-products'), motocrossProducts);

        
        
        // Восстанавливаем стандартный заголовок

        const sectionTitle = document.querySelector('#motocross .section-title');

        if (sectionTitle) {

            sectionTitle.textContent = 'Экипировка для мотокросса';

        }

        
        
        // Удаляем кнопку сброса фильтра

        removeResetFilterButton('motocross');

    } else if (sectionId === 'ufc') {

        // Показываем все товары UFC (сбрасываем фильтр)

        const ufcProducts = products.filter(p => p.category === 'ufc');

        displayProducts(document.getElementById('ufc-products'), ufcProducts);

        
        
        // Восстанавливаем стандартный заголовок

        const sectionTitle = document.querySelector('#ufc .section-title');

        if (sectionTitle) {

            sectionTitle.textContent = 'Одежда для UFC';

        }

        
        
        // Удаляем кнопку сброса фильтра

        removeResetFilterButton('ufc');

    }

    
    
    // Обновить UI в зависимости от раздела

    if (sectionId === 'favorites') {

        displayFavorites();

    } else if (sectionId === 'cart') {

        displayCart();

    } else if (sectionId === 'profile') {

        displayProfile();

    }

    
    
    updateUI();

    
    
    // Прокрутка к верху страницы

    window.scrollTo(0, 0);

}



// Новая функция для сброса заголовков разделов

function resetSectionTitles() {

    const motocrossTitle = document.querySelector('#motocross .section-title');

    const ufcTitle = document.querySelector('#ufc .section-title');

    
    
    if (motocrossTitle) motocrossTitle.textContent = 'Экипировка для мотокросса';

    if (ufcTitle) ufcTitle.textContent = 'Одежда для UFC';

}





function updateSectionContent(sectionId) {

    if (sectionId === 'ufc') {

        const ufcProducts = products.filter(p => p.category === 'ufc');

        displayProducts(document.getElementById('ufc-products'), ufcProducts);

    }

}



// Инициализация товаров - ИСПРАВЛЕННАЯ ВЕРСИЯ

function initProducts() {

    // Добавление товаров на главную страницу

    const homeProducts = products.slice(0, 6);

    const motocrossProducts = products.filter(p => p.category === 'motocross');

    const ufcProducts = products.filter(p => p.category === 'ufc'); // ДОБАВЛЕНО

    
    
    displayProducts(document.getElementById('home-products'), homeProducts);

    displayProducts(document.getElementById('motocross-products'), motocrossProducts);

    displayProducts(document.getElementById('ufc-products'), ufcProducts); // ДОБАВЛЕНО

}



// Отображение товаров

function displayProducts(container, productsList) {

    container.innerHTML = '';

    
    
    if (productsList.length === 0) {

        container.innerHTML = `

            <div class="empty-state">

                <i class="fas fa-box-open"></i>

                <h3>Товары не найдены</h3>

                <p>Попробуйте изменить параметры поиска</p>

            </div>

        `;

        return;

    }

    
    
    productsList.forEach(product => {

        const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

        const isFavorite = state.favorites.some(p => p.id === product.id);

        const selectedSize = state.currentSize[product.id] || product.availableSizes[0];

        
        
        const productCard = document.createElement('div');

        productCard.className = 'product-card';

        productCard.setAttribute('data-product-id', product.id);

        productCard.innerHTML = `

            <div class="product-image">

                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x250?text=Фото+товара'">

                ${discount > 0 ? `<div class="product-badge">-${discount}%</div>` : ''}

                <button class="share-btn" data-product-id="${product.id}" onclick="event.stopPropagation(); openShareModal(${product.id})">

                    <i class="fas fa-share-alt"></i>

                </button>

            </div>

            <div class="product-info">

                <div class="product-category">${product.category === 'motocross' ? 'Мотокросс' : 'UFC'}</div>

                <h3 class="product-title">${product.name}</h3>

                <div class="product-brand">Бренд: ${product.brand}</div>

                <div class="product-color">Цвет: ${product.color}</div>

                
                
                <div class="product-sizes">

                    ${product.sizes.map(size => `

                        <div class="size-option ${product.availableSizes.includes(size) ? '' : 'disabled'} ${size === selectedSize ? 'active' : ''}" 

                            data-size="${size}">

                            ${size}

                        </div>

                    `).join('')}

                </div>

                
                
                <div class="product-price">

                    <span class="current-price">${formatPrice(product.price)} ₽</span>

                    ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)} ₽</span>` : ''}

                    ${discount > 0 ? `<span class="discount">-${discount}%</span>` : ''}

                </div>

                
                
                <div class="product-actions">

                    <button class="btn-icon ${isFavorite ? 'active' : ''}" title="Добавить в избранное" data-action="favorite">

                        <i class="fas fa-heart"></i>

                    </button>

                    <button class="btn btn-primary" data-action="add-to-cart">

                        В корзину

                    </button>

                </div>

            </div>

        `;

        
        
        // Добавляем обработчики событий

        const favoriteBtn = productCard.querySelector('[data-action="favorite"]');

        const addToCartBtn = productCard.querySelector('[data-action="add-to-cart"]');

        const sizeOptions = productCard.querySelectorAll('.size-option:not(.disabled)');

        
        
        // Обработчик для избранного

        favoriteBtn.addEventListener('click', function(e) {

            e.stopPropagation();

            toggleFavorite(product.id);

        });

        
        
        // Обработчик для добавления в корзину

        addToCartBtn.addEventListener('click', function(e) {

            e.stopPropagation();

            addToCart(product.id);

        });

        
        
        // Обработчики для выбора размера

        sizeOptions.forEach(option => {

            option.addEventListener('click', function(e) {

                e.stopPropagation();

                const size = this.getAttribute('data-size');

                selectSize(product.id, size, productCard);

            });

        });

        
        
        // Обработчик клика на карточку товара

        productCard.addEventListener('click', function() {

            showProductPage(product.id);

        });

        
        
        container.appendChild(productCard);

    });

}



// Выбор размера

function selectSize(productId, size, productCard = null) {

    state.currentSize[productId] = size;

    
    
    // Обновляем отображение размеров

    if (productCard) {

        productCard.querySelectorAll('.size-option').forEach(option => {

            option.classList.remove('active');

        });

        productCard.querySelector(`.size-option[data-size="${size}"]`).classList.add('active');

    }

    
    
    saveState();

}



// Показать страницу товара - ОБНОВЛЕННАЯ ВЕРСИЯ

function showProductPage(productId) {

    const product = products.find(p => p.id === productId);

    if (!product) return;

    
    
    // Добавляем товар в недавно просмотренные

    if (!state.recentlyViewed.some(p => p.id === productId)) {

        state.recentlyViewed.unshift(product);

        if (state.recentlyViewed.length > 5) {

            state.recentlyViewed.pop();

        }

        saveState();

    }

    
    
    const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

    const selectedSize = state.currentSize[productId] || product.availableSizes[0];

    const isFavorite = state.favorites.some(p => p.id === product.id);

    
    
    const productPageContent = document.getElementById('product-page-content');

    productPageContent.innerHTML = `

        <div class="product-detail">

            <div class="product-gallery">

                <div class="product-main-image">

                    <img src="${product.images[0]}" alt="${product.name}" id="main-product-image">

                </div>

                <div class="product-thumbnails">

                    ${product.images.map((img, index) => `

                        <div class="product-thumbnail ${index === 0 ? 'active' : ''}" data-image="${img}">

                            <img src="${img}" alt="${product.name}">

                        </div>

                    `).join('')}

                </div>

            </div>

            
            
            <div class="product-detail-info">

                <h1 class="product-detail-title">${product.name}</h1>

                <div class="product-detail-brand">Бренд: ${product.brand}</div>

                
                
                <div class="product-detail-price">

                    ${formatPrice(product.price)} ₽

                    ${product.oldPrice ? `<span class="old-price" style="font-size: 20px; margin-left: 10px;">${formatPrice(product.oldPrice)} ₽</span>` : ''}

                    ${discount > 0 ? `<span class="discount">-${discount}%</span>` : ''}

                </div>

                
                
                <div class="product-detail-colors">

                    <strong>Цвет:</strong> ${product.color}

                    <div class="color-options">

                        ${product.colors.map(color => `

                            <div class="color-option ${color === product.color ? 'active' : ''}" style="background-color: ${getColorHex(color)}" title="${color}" data-color="${color}"></div>

                        `).join('')}

                    </div>

                </div>

                
                
                <div class="product-detail-sizes">

                    <strong>Размеры:</strong>

                    <div class="product-sizes">

                        ${product.sizes.map(size => `

                            <div class="size-option ${product.availableSizes.includes(size) ? '' : 'disabled'} ${size === selectedSize ? 'active' : ''}" 

                                data-size="${size}" data-product-id="${productId}">

                                ${size}

                            </div>

                        `).join('')}

                    </div>

                </div>

                
                
                <div class="product-detail-stock">

                    <strong>Наличие:</strong> ${product.stock > 0 ? `${product.stock} шт.` : 'Нет в наличии'}

                </div>

                
                
                <div class="product-detail-actions">

                    <button class="btn btn-primary buy-now-btn" data-action="buy-now" data-product-id="${productId}">

                        Купить сейчас

                    </button>

                    <button class="btn btn-secondary add-to-cart-btn" data-action="add-to-cart" data-product-id="${productId}">

                        В корзину

                    </button>

                    <button class="btn-icon ${isFavorite ? 'active' : ''}" title="Добавить в избранное" data-action="favorite" data-product-id="${productId}">

                        <i class="fas fa-heart"></i>

                    </button>

                    <button class="product-share-btn" onclick="event.stopPropagation(); openShareModal(${productId})" title="Поделиться товаром">

                        <i class="fas fa-share-alt"></i>

                    </button>


                </div>

            </div>

        </div>

        
        
        <div class="product-tabs">

            <div class="tabs-header">

                <button class="tab-btn active" data-tab="description">Описание</button>

                <button class="tab-btn" data-tab="specs">Характеристики</button>

                <button class="tab-btn" data-tab="reviews">Отзывы</button>

            </div>

            
            
            <div class="tab-content active" id="description-tab">

                <h3>Описание товара</h3>

                <p>${product.description}</p>

                <h4>Особенности:</h4>

                <ul>

                    ${product.features.map(feature => `<li>${feature}</li>`).join('')}

                </ul>

            </div>

            
            
            <div class="tab-content" id="specs-tab">

                <h3>Характеристики</h3>

                <table class="specs-table">

                    <tr>

                        <td>Артикул</td>

                        <td>${product.article}</td>

                    </tr>

                    <tr>

                        <td>Бренд</td>

                        <td>${product.brand}</td>

                    </tr>

                    <tr>

                        <td>Состав</td>

                        <td>${product.composition}</td>

                    </tr>

                    <tr>

                        <td>Страна производства</td>

                        <td>${product.country}</td>

                    </tr>

                    <tr>

                        <td>Категория</td>

                        <td>${product.category === 'motocross' ? 'Мотокросс' : 'UFC'}</td>

                    </tr>

                </table>

            </div>

            
            
            <div class="tab-content" id="reviews-tab">

                <h3>Отзывы</h3>

                <div id="reviews-container">
                <p>Пока нет отзывов о данном товаре. Будьте первым!</p>

                    <button class="btn btn-primary" id="add-review-btn" style="margin-top: 20px;">Оставить отзыв</button>
            </div>
        </div>
        
        </div>

        
        
        ${state.recentlyViewed.length > 0 ? `

        <div class="recently-viewed">

            <h2>Недавно просмотренные</h2>

            <div class="recently-viewed-grid">

                ${state.recentlyViewed.map(p => `

                    <div class="product-card" data-product-id="${p.id}">

                        <div class="product-image">

                            <img src="${p.image}" alt="${p.name}">

                        </div>

                        <div class="product-info">

                            <h3 class="product-title">${p.name}</h3>

                            <div class="product-brand">${p.brand}</div>

                            <div class="product-price">

                                <span class="current-price">${formatPrice(p.price)} ₽</span>

                            </div>

                        </div>

                    </div>

                `).join('')}

            </div>

        </div>

        ` : ''}

    `;

    
    
    // Инициализация событий для страницы товара

    initProductPageEvents(productId);

    
    // Обновляем отзывы при загрузке страницы товара
    updateReviewsDisplay(productId);
    
    showSection('product');

}



// Инициализация событий на странице товара - УПРОЩЕННАЯ ВЕРСИЯ

function initProductPageEvents(productId) {

    console.log('Инициализация событий для товара:', productId);

    
    
    // Обработчики для миниатюр изображений

    document.querySelectorAll('.product-thumbnail').forEach(thumb => {

        thumb.addEventListener('click', function() {

            const imgSrc = this.getAttribute('data-image');

            document.getElementById('main-product-image').src = imgSrc;

            
            
            // Обновляем активную миниатюру

            document.querySelectorAll('.product-thumbnail').forEach(t => {

                t.classList.remove('active');

            });

            this.classList.add('active');

        });

    });

    
    
    // Обработчики для вкладок

    document.querySelectorAll('.tab-btn').forEach(btn => {

        btn.addEventListener('click', function() {

            const tabName = this.getAttribute('data-tab');

            
            
            // Скрываем все вкладки

            document.querySelectorAll('.tab-content').forEach(tab => {

                tab.classList.remove('active');

            });

            
            
            // Убираем активный класс со всех кнопок

            document.querySelectorAll('.tab-btn').forEach(b => {

                b.classList.remove('active');

            });

            
            
            // Показываем выбранную вкладку

            document.getElementById(`${tabName}-tab`).classList.add('active');

            this.classList.add('active');

        });

    });

    
    
    // Обработчики для размеров

    document.querySelectorAll('.size-option:not(.disabled)').forEach(option => {

        option.addEventListener('click', function() {

            const size = this.getAttribute('data-size');

            const productId = this.getAttribute('data-product-id');

            
            
            // Обновляем активный размер

            document.querySelectorAll('.size-option').forEach(opt => {

                opt.classList.remove('active');

            });

            this.classList.add('active');

            
            
            // Сохраняем выбранный размер

            state.currentSize[productId] = size;

            saveState();

        });

    });

    
    
    // Обработчик для избранного

const favoriteBtn = document.getElementById('favoriteBtn');

if (favoriteBtn) {

    favoriteBtn.addEventListener('click', function(e) {

        e.preventDefault();

        e.stopPropagation();

        console.log('Клик по избранному для товара:', productId);

        toggleFavorite(productId);

        // Обновляем вид кнопки

        this.classList.toggle('active');

    });

}



// Обработчик для добавления в корзину

const addToCartBtn = document.getElementById('addToCartBtn');

if (addToCartBtn) {

    addToCartBtn.addEventListener('click', function(e) {

        e.preventDefault();

        e.stopPropagation();

        console.log('Клик по корзине для товара:', productId);

        
        
        const selectedSize = state.currentSize[productId];

        if (!selectedSize) {

            showNotification();

            return;

        }

        
        
        addToCart(productId);

    });

}



// Обработчик для покупки сейчас

const buyNowBtn = document.getElementById('buyNowBtn');

if (buyNowBtn) {

    buyNowBtn.addEventListener('click', function(e) {

        e.preventDefault();

        e.stopPropagation();

        console.log('Клик по купить сейчас для товара:', productId);

        
        
        const selectedSize = state.currentSize[productId];

        if (!selectedSize) {

            showNotification();

            return;

        }

        
        
        buyNow(productId);

    });

}

    
    
    // Обработчики для цветов

    document.querySelectorAll('.color-option').forEach(option => {

        option.addEventListener('click', function() {

            const color = this.getAttribute('data-color');

            
            
            // Обновляем активный цвет

            document.querySelectorAll('.color-option').forEach(opt => {

                opt.classList.remove('active');

            });

            this.classList.add('active');

            
            
            showNotification(currentLanguage === 'ru' ? `Выбран цвет: ${color}` : `Selected color: ${color}`);

        });

    });

    
    
    // Обработчики для недавно просмотренных товаров

    document.querySelectorAll('.recently-viewed .product-card').forEach(card => {

        card.addEventListener('click', function() {

            const viewedProductId = parseInt(this.getAttribute('data-product-id'));

            showProductPage(viewedProductId);

        });

    });

}



// Функция для выбора цвета (добавьте эту новую функцию)

function selectColor(color, element) {

    // Обновляем активный цвет

    document.querySelectorAll('.color-option').forEach(option => {

        option.classList.remove('active');

    });

    element.classList.add('active');

    
    
    // Здесь можно добавить логику смены цвета товара

    showNotification(currentLanguage === 'ru' ? `Выбран цвет: ${color}` : `Selected color: ${color}`);

}



// Обновленная функция переключения вкладок

function switchTab(tabName, buttonElement) {

    // Скрываем все вкладки

    document.querySelectorAll('.tab-content').forEach(tab => {

        tab.classList.remove('active');

    });

    
    
    // Убираем активный класс со всех кнопок

    document.querySelectorAll('.tab-btn').forEach(btn => {

        btn.classList.remove('active');

    });

    
    
    // Показываем выбранную вкладку

    document.getElementById(`${tabName}-tab`).classList.add('active');

    buttonElement.classList.add('active');

}



// Смена изображения товара

function changeProductImage(src, element) {

    document.getElementById('main-product-image').src = src;

    
    
    // Обновляем активную миниатюру

    document.querySelectorAll('.product-thumbnail').forEach(thumb => {

        thumb.classList.remove('active');

    });

    element.classList.add('active');

}



// Переключение вкладок

function switchTab(tabName) {

    // Скрываем все вкладки

    document.querySelectorAll('.tab-content').forEach(tab => {

        tab.classList.remove('active');

    });

    
    
    // Убираем активный класс со всех кнопок

    document.querySelectorAll('.tab-btn').forEach(btn => {

        btn.classList.remove('active');

    });

    
    
    // Показываем выбранную вкладку

    document.getElementById(`${tabName}-tab`).classList.add('active');

    event.currentTarget.classList.add('active');

}



// Выбор цвета

function selectColor(color) {

    // Обновляем активный цвет

    document.querySelectorAll('.color-option').forEach(option => {

        option.classList.remove('active');

    });

    event.currentTarget.classList.add('active');

}



// Получение HEX-кода цвета

function getColorHex(color) {

    const colorMap = {

        'Бирюзовый': '#40E0D0',

        'Синий': '#0000FF',

        'Зеленый': '#008000',

        'Черный': '#000000',

        'Синий-белый': '#4169E1',

        'Красный': '#FF0000',

        'Красный-черный': '#800000',

        'Оранжевый': '#FFA500'

    };

    return colorMap[color] || '#CCCCCC';

}



// Форматирование цены

function formatPrice(price) {

    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

}



// Купить сейчас - ПЕРЕРАБОТАННАЯ ВЕРСИЯ

function buyNow(productId) {

    console.log('Функция buyNow вызвана для товара:', productId);

    
    
    if (!state.currentUser) {

        document.getElementById('auth-modal').style.display = 'block';

        showNotification();

        return;

    }

    
    
    const product = products.find(p => p.id === productId);

    if (!product) return;

    
    
    const selectedSize = state.currentSize[productId] || product.availableSizes[0];

    
    
    if (!selectedSize) {

        showNotification();

        return;

    }

    
    
    // Создаем заказ для быстрой покупки

    const quickOrder = {

        id: Date.now(), // уникальный ID заказа

        product: product,

        size: selectedSize,

        quantity: 1,

        totalPrice: product.price,

        date: new Date().toLocaleDateString('ru-RU')

    };

    
    
    // Показываем страницу оформления заказа

    showQuickOrderPage(quickOrder);

}



// Показать страницу быстрого заказа

function showQuickOrderPage(order) {

    const productPageContent = document.getElementById('product-page-content');

    
    
    productPageContent.innerHTML = `

        <div class="quick-order-container">

            <div class="order-header">

                <h1><i class="fas fa-bolt"></i> Быстрый заказ</h1>

                <p>Оформление заказа без добавления в корзину</p>

            </div>

            
            
            <div class="order-steps">

                <div class="step active">

                    <div class="step-number">1</div>

                    <div class="step-text">Товар</div>

                </div>

                <div class="step">

                    <div class="step-number">2</div>

                    <div class="step-text">Данные</div>

                </div>

                <div class="step">

                    <div class="step-number">3</div>

                    <div class="step-text">Оплата</div>

                </div>

                <div class="step">

                    <div class="step-number">4</div>

                    <div class="step-text">Подтверждение</div>

                </div>

            </div>

            
            
            <div class="order-content">

                <div class="order-product-card">

                    <div class="product-image">

                        <img src="${order.product.image}" alt="${order.product.name}">

                    </div>

                    <div class="product-details">

                        <h3>${order.product.name}</h3>

                        <div class="product-info">

                            <div class="info-row">

                                <span class="label">Бренд:</span>

                                <span class="value">${order.product.brand}</span>

                            </div>

                            <div class="info-row">

                                <span class="label">Цвет:</span>

                                <span class="value">${order.product.color}</span>

                            </div>

                            <div class="info-row">

                                <span class="label">Размер:</span>

                                <span class="value">${order.size}</span>

                            </div>

                            <div class="info-row">

                                <span class="label">Количество:</span>

                                <span class="value">${order.quantity} шт.</span>

                            </div>

                        </div>

                        <div class="price-section">

                            <div class="total-price">${formatPrice(order.totalPrice)} ₽</div>

                            ${order.product.oldPrice ? 

                                `<div class="old-price">${formatPrice(order.product.oldPrice)} ₽</div>` : ''}

                        </div>

                    </div>

                </div>

                
                
                <div class="order-form">

                    <h3>Данные для доставки</h3>

                    <div class="form-grid">

                        <div class="form-group">

                            <label for="order-name">ФИО *</label>

                            <input type="text" id="order-name" placeholder="Иванов Иван Иванович" value="${state.currentUser.name}">

                        </div>

                        <div class="form-group">

                            <label for="order-phone">Телефон *</label>

                            <input type="tel" id="order-phone" placeholder="+7 (999) 999-99-99">

                        </div>

                        <div class="form-group">

                            <label for="order-email">Email *</label>

                            <input type="email" id="order-email" placeholder="your@email.com" value="${state.currentUser.email}">

                        </div>

                        <div class="form-group full-width">

                            <label for="order-address">Адрес доставки *</label>

                            <input type="text" id="order-address" placeholder="Город, улица, дом, квартира">

                        </div>

                        <div class="form-group">

                            <label for="order-comment">Комментарий к заказу</label>

                            <textarea id="order-comment" placeholder="Дополнительные пожелания..."></textarea>

                        </div>

                    </div>

                    
                    
                    <div class="delivery-methods">

                        <h4>Способ доставки</h4>

                        <div class="delivery-options">

                            <label class="delivery-option">

                                <input type="radio" name="delivery" value="courier" checked>

                                <div class="option-content">

                                    <i class="fas fa-truck"></i>

                                    <div class="option-text">

                                        <div class="option-title">Курьерская доставка</div>

                                        <div class="option-price">Бесплатно</div>

                                        <div class="option-desc">Доставка за 1-3 дня</div>

                                    </div>

                                </div>

                            </label>

                            <label class="delivery-option">

                                <input type="radio" name="delivery" value="pickup">

                                <div class="option-content">

                                    <i class="fas fa-store"></i>

                                    <div class="option-text">

                                        <div class="option-title">Самовывоз</div>

                                        <div class="option-price">Бесплатно</div>

                                        <div class="option-desc">Ростов-на-Дону</div>

                                    </div>

                                </div>

                            </label>

                        </div>

                    </div>

                    
                    
                    <div class="payment-methods">

                        <h4>Способ оплаты</h4>

                        <div class="payment-options">

                            <label class="payment-option">

                                <input type="radio" name="payment" value="card" checked>

                                <div class="option-content">

                                    <i class="fas fa-credit-card"></i>

                                    <div class="option-text">

                                        <div class="option-title">Банковская карта</div>

                                        <div class="option-desc">Visa, Mastercard, МИР</div>

                                    </div>

                                </div>

                            </label>

                            <label class="payment-option">

                                <input type="radio" name="payment" value="cash">

                                <div class="option-content">

                                    <i class="fas fa-money-bill-wave"></i>

                                    <div class="option-text">

                                        <div class="option-title">Наличными</div>

                                        <div class="option-desc">При получении</div>

                                    </div>

                                </div>

                            </label>

                        </div>

                    </div>

                    
                    
                    <div class="order-summary">

                        <div class="summary-row">

                            <span>Товар:</span>

                            <span>${formatPrice(order.product.price)} ₽</span>

                        </div>

                        <div class="summary-row">

                            <span>Доставка:</span>

                            <span>Бесплатно</span>

                        </div>

                        <div class="summary-row total">

                            <span>Итого:</span>

                            <span>${formatPrice(order.totalPrice)} ₽</span>

                        </div>

                    </div>

                    
                    
                    <div class="order-actions">

                        <button class="btn btn-secondary" onclick="showProductPage(${order.product.id})">

                            <i class="fas fa-arrow-left"></i> Назад к товару

                        </button>

                        <button class="btn btn-primary" onclick="processQuickOrder(${order.id})">

                            Оформить заказ <i class="fas fa-arrow-right"></i>

                        </button>

                    </div>

                </div>

            </div>

        </div>

    `;

    
    
    showSection('product');

}



// Обработка быстрого заказа

function processQuickOrder(orderId) {

    // Здесь будет логика обработки заказа

    // Пока просто покажем уведомление об успехе

    
    
    showNotification();

    
    
    // Через 2 секунды возвращаем на главную

    setTimeout(() => {

        showSection('home');

    }, 3000);

}



// ДОБАВЛЕНИЕ В КОРЗИНУ - ИСПРАВЛЕННАЯ ФУНКЦИЯ

function addToCart(productId) {

    const product = products.find(p => p.id === productId);

    if (!product) {

        console.error('Товар не найден:', productId);

        return;

    }

    
    
    const selectedSize = state.currentSize[productId] || product.availableSizes[0];

    
    
    if (!selectedSize) {

        showNotification();

        return;

    }

    
    
    // Проверяем, есть ли уже такой товар в корзине

    const existingItemIndex = state.cart.findIndex(item => 

        item.id === productId && item.size === selectedSize

    );

    
    
    if (existingItemIndex !== -1) {

        // Увеличиваем количество существующего товара

        state.cart[existingItemIndex].quantity += 1;

    } else {

        // Добавляем новый товар в корзину

        const cartItem = {

            id: product.id,

            name: product.name,

            brand: product.brand,

            price: product.price,

            image: product.image,

            size: selectedSize,

            quantity: 1

        };

        state.cart.push(cartItem);

    }

    
    
    saveState();

    updateUI();

    
    
    // Показываем уведомление

    showNotification(currentLanguage === 'ru' ? `Товар "${product.name}" (${selectedSize}) добавлен в корзину!` : `Product "${product.name}" (${selectedSize}) added to cart!`);

    
    
    console.log('Корзина после добавления:', state.cart);

}



// Показать уведомление

function showNotification(message) {

    // Удаляем существующие уведомления

    document.querySelectorAll('.notification').forEach(notification => {

        notification.remove();

    });

    
    
    // Создаем элемент уведомления

    const notification = document.createElement('div');

    notification.className = 'notification';

    notification.innerHTML = `

        <i class="fas fa-check-circle"></i>${message}

    `;

    document.body.appendChild(notification);

    
    
    // Удаляем уведомление через 3 секунды

    setTimeout(() => {

        if (notification.parentNode) {

            notification.remove();

        }

    }, 3000);

}



// Добавление в избранное

function toggleFavorite(productId) {

    const product = products.find(p => p.id === productId);

    const productIndex = state.favorites.findIndex(item => item.id === productId);

    
    
    if (productIndex === -1) {

        // Добавить в избранное

        if (product) {

            state.favorites.push(product);

            showNotification(currentLanguage === 'ru' ? `Товар "${product.name}" добавлен в избранное!` : `Product "${product.name}" added to favorites!`);

        }

    } else {

        // Удалить из избранного

        state.favorites.splice(productIndex, 1);

        showNotification(currentLanguage === 'ru' ? `Товар "${product.name}" удален из избранного!` : `Product "${product.name}" removed from favorites!`);

    }

    
    
    saveState();

    updateUI();

    
    
    // Обновить отображение кнопки на странице товара

    const buttons = document.querySelectorAll(`[data-action="favorite"]`);

    buttons.forEach(button => {

        const isFavorite = state.favorites.some(p => p.id === productId);

        button.classList.toggle('active', isFavorite);

        // Обновляем иконку

        const icon = button.querySelector('i');

        if (icon) {

            if (isFavorite) {

                icon.className = 'fas fa-heart';

            } else {

                icon.className = 'fas fa-heart';

            }

        }

    });

}



// Отображение избранного

function displayFavorites() {

    const favoritesContainer = document.getElementById('favorites-container');

    
    
    if (state.favorites.length === 0) {

        favoritesContainer.innerHTML = `

            <div class="empty-state">

                <i class="fas fa-heart"></i>

                <h3>В избранном пока ничего нет</h3>

                <p>Добавляйте товары в избранное, чтобы не потерять</p>

            </div>

        `;

    } else {

        displayProducts(favoritesContainer, state.favorites);

    }

}



// Отображение корзины

function displayCart() {

    const cartContainer = document.getElementById('cart-container');

    
    
    if (state.cart.length === 0) {

        cartContainer.innerHTML = `

            <div class="empty-state">

                <i class="fas fa-shopping-cart"></i>

                <h3>Корзина пуста</h3>

                <p>Добавьте товары в корзину, чтобы сделать заказ</p>

            </div>

        `;

    } else {

        cartContainer.innerHTML = '';

        
        
        let totalPrice = 0;

        
        
        state.cart.forEach((item, index) => {

            totalPrice += item.price * item.quantity;

            const cartItem = document.createElement('div');

            cartItem.className = 'product-card';

            cartItem.innerHTML = `

                <div class="product-image">

                    <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/300x250?text=Фото+товара'">

                </div>

                <div class="product-info">

                    <div class="product-category">Мотокросс</div>

                    <h3 class="product-title">${item.name}</h3>

                    <div class="product-brand">Бренд: ${item.brand}</div>

                    <div class="product-color">Размер: ${item.size}</div>

                    <div class="product-quantity">

                        Количество: 

                        <button class="quantity-btn" data-action="decrease" data-index="${index}">-</button>

                        <span class="quantity-value">${item.quantity}</span>

                        <button class="quantity-btn" data-action="increase" data-index="${index}">+</button>

                    </div>

                    
                    
                    <div class="product-price">

                        <span class="current-price">${formatPrice(item.price * item.quantity)} ₽</span>

                    </div>

                    
                    
                    <div class="product-actions">

                        <button class="btn btn-secondary" data-action="remove" data-index="${index}">

                            <i class="fas fa-trash"></i> Удалить

                        </button>

                    </div>

                </div>

            `;

            
            
            cartContainer.appendChild(cartItem);

        });

        
        
        // Добавляем обработчики для кнопок в корзине

        initCartEvents();

        

        
        
        // ИТОГОВАЯ СУММА - НОВЫЙ КОД (ВСТАВИТЬ ЭТО)

const totalElement = document.createElement('div');

totalElement.style.cssText = 'grid-column: 1/-1; text-align: center; padding: 30px; background: white; border-radius: 16px; box-shadow: var(--shadow); margin-top: 30px;';

totalElement.innerHTML = `

    <h3 style="margin-bottom: 15px;">Итоговая сумма</h3>

    <div class="product-price" style="justify-content: center;">

        <span class="current-price" style="font-size: 28px;">${formatPrice(totalPrice)} ₽</span>

    </div>

    <button class="btn btn-primary" id="checkout-from-cart" style="margin-top: 20px; padding: 15px 30px; font-size: 18px;">

        <i class="fas fa-bolt"></i> Оформить заказ

    </button>

`;

cartContainer.appendChild(totalElement);



// Добавляем обработчик для кнопки оформления заказа из корзины

document.getElementById('checkout-from-cart').addEventListener('click', function() {

    checkoutFromCart();

});

    }

}



// Инициализация событий в корзине

function initCartEvents() {

    // Обработчики для кнопок количества

    document.querySelectorAll('.quantity-btn[data-action="decrease"]').forEach(btn => {

        btn.addEventListener('click', function() {

            const index = parseInt(this.getAttribute('data-index'));

            changeQuantity(index, -1);

        });

    });

    
    
    document.querySelectorAll('.quantity-btn[data-action="increase"]').forEach(btn => {

        btn.addEventListener('click', function() {

            const index = parseInt(this.getAttribute('data-index'));

            changeQuantity(index, 1);

        });

    });

    
    
    // Обработчики для кнопок удаления

    document.querySelectorAll('[data-action="remove"]').forEach(btn => {

        btn.addEventListener('click', function() {

            const index = parseInt(this.getAttribute('data-index'));

            removeFromCart(index);

        });

    });

}



// Изменение количества товара в корзине

function changeQuantity(index, change) {

    if (state.cart[index]) {

        state.cart[index].quantity += change;

        
        
        if (state.cart[index].quantity <= 0) {

            removeFromCart(index);

        } else {

            saveState();

            updateUI();

            displayCart();

        }

    }

}



// Удаление из корзины

function removeFromCart(index) {

    if (state.cart[index]) {

        const item = state.cart[index];

        state.cart.splice(index, 1);

        saveState();

        updateUI();

        displayCart();

        showNotification(currentLanguage === 'ru' ? `Товар "${item.name}" удален из корзины!` : `Product "${item.name}" removed from cart!`);

    }

}



// Отображение профиля

function displayProfile() {

    const profileContainer = document.getElementById('profile-container');

    
    
    if (!state.currentUser) {

        profileContainer.innerHTML = `

            <div class="empty-state">

                <i class="fas fa-user"></i>

                <h3>Войдите в аккаунт</h3>

                <p>Чтобы просматривать профиль, войдите в систему</p>

                <button class="btn btn-primary" onclick="document.getElementById('auth-modal').style.display='block'" style="margin-top: 20px;">

                    Войти в аккаунт

                </button>

            </div>

        `;

        return;

    }

    
    
    const orderCount = state.cart.reduce((total, item) => total + item.quantity, 0);

    const favoritesCount = state.favorites.length;

    
    
    profileContainer.innerHTML = `

        <div class="profile-header">

            <div class="profile-avatar">

                ${state.currentUser.name.charAt(0).toUpperCase()}

            </div>

            <div class="profile-info">

                <h3>${state.currentUser.name}</h3>

                <p>${state.currentUser.email}</p>

            </div>

        </div>

        
        
        <div class="profile-stats">

            <div class="stat-card">

                <div class="stat-number">${orderCount}</div>

                <div class="stat-label">Товаров в корзине</div>

            </div>

            <div class="stat-card">

                <div class="stat-number">${favoritesCount}</div>

                <div class="stat-label">Избранных товаров</div>

            </div>

            <div class="stat-card">

                <div class="stat-number">${state.recentlyViewed.length}</div>

                <div class="stat-label">Просмотрено товаров</div>

            </div>

        </div>

        
        
        <div class="profile-tabs">

            <div class="tabs-header">

                <button class="tab-btn active" onclick="switchProfileTab('recently-viewed')">Недавно просмотренные</button>

                <button class="tab-btn" onclick="switchProfileTab('favorites')">Избранное</button>

                <button class="tab-btn" onclick="switchProfileTab('my-reviews')">Мои отзывы</button>
            </div>

            
            
            <div class="tab-content active" id="recently-viewed-tab">

                <div style="padding: 30px;">

                    ${state.recentlyViewed.length > 0 ? 

                        `<div class="products-grid">

                            ${state.recentlyViewed.map(product => `

                                <div class="product-card" data-product-id="${product.id}">

                                    <div class="product-image">

                                        <img src="${product.image}" alt="${product.name}">

                                    </div>

                                    <div class="product-info">

                                        <h3 class="product-title">${product.name}</h3>

                                        <div class="product-brand">${product.brand}</div>

                                        <div class="product-price">

                                            <span class="current-price">${formatPrice(product.price)} ₽</span>

                                        </div>

                                    </div>

                                </div>

                            `).join('')}

                        </div>` 

                        : '<p>Вы еще не просматривали товары</p>'

                    }

                </div>

            </div>

            
            
            <div class="tab-content" id="favorites-tab">

                <div style="padding: 30px;">

                    ${state.favorites.length > 0 ? 

                        `<div class="products-grid">

                            ${state.favorites.map(product => `

                                <div class="product-card" data-product-id="${product.id}">

                                    <div class="product-image">

                                        <img src="${product.image}" alt="${product.name}">

                                    </div>

                                    <div class="product-info">

                                        <h3 class="product-title">${product.name}</h3>

                                        <div class="product-brand">${product.brand}</div>

                                        <div class="product-price">

                                            <span class="current-price">${formatPrice(product.price)} ₽</span>

                                        </div>

                                    </div>

                                </div>

                            `).join('')}

                        </div>` 

                        : '<p>В избранном пока ничего нет</p>'

                    }

                </div>

            </div>

            
            <div class="tab-content" id="my-reviews-tab">
                <div style="padding: 30px;">
                    ${getUserReviewsHTML()}
        </div>
            </div>
        </div>

    `;

    
    
    // Добавляем обработчики для товаров в профиле

    document.querySelectorAll('#profile-container .product-card').forEach(card => {

        card.addEventListener('click', function() {

            const productId = parseInt(this.getAttribute('data-product-id'));

            showProductPage(productId);

        });

    });

}



// Функция для переключения вкладок профиля

function switchProfileTab(tabName) {

    // Скрываем все вкладки

    document.querySelectorAll('#profile-container .tab-content').forEach(tab => {

        tab.classList.remove('active');

    });

    
    
    // Убираем активный класс со всех кнопок

    document.querySelectorAll('#profile-container .tab-btn').forEach(btn => {

        btn.classList.remove('active');

    });

    
    
    // Показываем выбранную вкладку

    document.getElementById(`${tabName}-tab`).classList.add('active');

    event.currentTarget.classList.add('active');

}



// Инициализация форм авторизации

function initAuthForms() {

    // Переключение между формами входа и регистрации

    document.getElementById('show-register').addEventListener('click', function(e) {

        e.preventDefault();

        document.getElementById('login-form').style.display = 'none';

        document.getElementById('register-form').style.display = 'block';

        clearErrors('register');

        clearForm('register');

    });

    
    
    document.getElementById('show-login').addEventListener('click', function(e) {

        e.preventDefault();

        document.getElementById('login-form').style.display = 'block';

        document.getElementById('register-form').style.display = 'none';

        clearErrors('login');

        clearForm('login');

    });

    
    
    // Обработчики для кнопок входа и регистрации

    document.getElementById('login-btn').addEventListener('click', function() {

        handleLogin();

    });

    
    
    document.getElementById('register-btn').addEventListener('click', function() {

        handleRegister();

    });

    
    
    // Обработчики для Enter в формах

    document.getElementById('login-password').addEventListener('keypress', function(e) {

        if (e.key === 'Enter') {

            handleLogin();

        }

    });

    
    
    document.getElementById('register-confirm').addEventListener('keypress', function(e) {

        if (e.key === 'Enter') {

            handleRegister();

        }

    });

    
    
    // Валидация в реальном времени

    initRealTimeValidation();

}



// Валидация email

function validateEmail(email, formType) {

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {

        return { isValid: false, message: 'Email обязателен для заполнения' };

    }

    if (!emailRegex.test(email)) {

        return { isValid: false, message: 'Введите корректный email адрес' };

    }

    return { isValid: true };

}



// Валидация пароля

function validatePassword(password, formType) {

    if (!password) {

        return { isValid: false, message: 'Пароль обязателен для заполнения' };

    }

    if (password.length < 8) {

        return { isValid: false, message: 'Пароль должен содержать минимум 8 символов' };

    }

    if (!/(?=.*[a-zA-Z])/.test(password)) {

        return { isValid: false, message: 'Пароль должен содержать английские буквы' };

    }

    if (!/(?=.*\d)/.test(password)) {

        return { isValid: false, message: 'Пароль должен содержать хотя бы одну цифру' };

    }

    return { isValid: true };

}



// Валидация подтверждения пароля

function validateConfirmPassword(password, confirmPassword) {

    if (password !== confirmPassword) {

        return { isValid: false, message: 'Пароли не совпадают' };

    }

    return { isValid: true };

}



// Валидация имени

function validateName(name) {

    if (!name) {

        return { isValid: false, message: 'Имя обязательно для заполнения' };

    }

    if (name.length < 2) {

        return { isValid: false, message: 'Имя должно содержать минимум 2 символа' };

    }

    return { isValid: true };

}



// Обработка входа

function handleLogin() {

    const email = document.getElementById('login-email').value;

    const password = document.getElementById('login-password').value;

    
    
    const errors = [];

    
    
    // Валидация email

    const emailValidation = validateEmail(email, 'login');

    if (!emailValidation.isValid) {

        errors.push(emailValidation.message);

        markFieldError('login-email', true);

    } else {

        markFieldError('login-email', false);

    }

    
    
    // Валидация пароля

    const passwordValidation = validatePassword(password, 'login');

    if (!passwordValidation.isValid) {

        errors.push(passwordValidation.message);

        markFieldError('login-password', true);

    } else {

        markFieldError('login-password', false);

    }

    
    
    // Показ ошибок

    if (errors.length > 0) {

        showErrors('login', errors);

        return;

    }

    
    
    // Имитация успешного входа

    performLogin(email, password);

}



// Обработка регистрации

function handleRegister() {

    const name = document.getElementById('register-name').value;

    const email = document.getElementById('register-email').value;

    const password = document.getElementById('register-password').value;

    const confirmPassword = document.getElementById('register-confirm').value;

    
    
    const errors = [];

    
    
    // Валидация имени

    const nameValidation = validateName(name);

    if (!nameValidation.isValid) {

        errors.push(nameValidation.message);

        markFieldError('register-name', true);

    } else {

        markFieldError('register-name', false);

    }

    
    
    // Валидация email

    const emailValidation = validateEmail(email, 'register');

    if (!emailValidation.isValid) {

        errors.push(emailValidation.message);

        markFieldError('register-email', true);

    } else {

        markFieldError('register-email', false);

    }

    
    
    // Валидация пароля

    const passwordValidation = validatePassword(password, 'register');

    if (!passwordValidation.isValid) {

        errors.push(passwordValidation.message);

        markFieldError('register-password', true);

    } else {

        markFieldError('register-password', false);

    }

    
    
    // Валидация подтверждения пароля

    const confirmValidation = validateConfirmPassword(password, confirmPassword);

    if (!confirmValidation.isValid) {

        errors.push(confirmValidation.message);

        markFieldError('register-confirm', true);

    } else {

        markFieldError('register-confirm', false);

    }

    
    
    // Показ ошибок

    if (errors.length > 0) {

        showErrors('register', errors);

        return;

    }

    
    
    // Имитация успешной регистрации

    performRegistration(name, email, password);

}



// Выполнение входа

function performLogin(email, password) {

    // Проверка существующих пользователей

    const users = JSON.parse(localStorage.getItem('mgeoxUsers') || '[]');

    const user = users.find(u => u.email === email && u.password === password);

    
    
    if (user) {

        state.currentUser = {

            name: user.name,

            email: user.email

        };

        
        
        saveState();

        updateUI();

        document.getElementById('auth-modal').style.display = 'none';

        showNotification(currentLanguage === 'ru' ? `Добро пожаловать, ${state.currentUser.name}!` : `Welcome, ${state.currentUser.name}!`);

        clearForm('login');

        clearErrors('login');

    } else {

        showErrors('login', ['Неверный email или пароль']);

    }

}



// Выполнение регистрации

function performRegistration(name, email, password) {

    // Проверка существующих пользователей

    const users = JSON.parse(localStorage.getItem('mgeoxUsers') || '[]');

    
    
    // Проверка на существующий email

    if (users.find(u => u.email === email)) {

        showErrors('register', ['Пользователь с таким email уже существует']);

        return;

    }

    
    
    // Добавление нового пользователя

    const newUser = {

        name: name,

        email: email,

        password: password,

        registrationDate: new Date().toISOString()

    };

    
    
    users.push(newUser);

    localStorage.setItem('mgeoxUsers', JSON.stringify(users));

    
    
    // Автоматический вход после регистрации

    state.currentUser = {

        name: name,

        email: email

    };

    
    
    saveState();

    updateUI();

    document.getElementById('auth-modal').style.display = 'none';

    showNotification(currentLanguage === 'ru' ? `Регистрация прошла успешно! Добро пожаловать, ${name}!` : `Registration successful! Welcome, ${name}!`);

    clearForm('register');

    clearErrors('register');

}



// Показать ошибки

function showErrors(formType, errors) {

    const errorsContainer = document.getElementById(`${formType}-errors`);

    errorsContainer.innerHTML = `

        <ul>

            ${errors.map(error => `<li>${error}</li>`).join('')}

        </ul>

    `;

    errorsContainer.style.display = 'block';

}



// Очистить ошибки

function clearErrors(formType) {

    const errorsContainer = document.getElementById(`${formType}-errors`);

    errorsContainer.style.display = 'none';

    errorsContainer.innerHTML = '';

    
    
    // Сброс стилей полей

    document.querySelectorAll(`#${formType}-form input`).forEach(input => {

        markFieldError(input.id, false);

    });

}



// Отметить поле с ошибкой

function markFieldError(fieldId, hasError) {

    const field = document.getElementById(fieldId);

    const formGroup = field.closest('.form-group');

    
    
    if (hasError) {

        formGroup.classList.add('error');

    } else {

        formGroup.classList.remove('error');

    }

}



// Очистить форму

function clearForm(formType) {

    document.querySelectorAll(`#${formType}-form input`).forEach(input => {

        input.value = '';

    });

}



// Валидация в реальном времени

function initRealTimeValidation() {

    // Валидация email при вводе

    document.getElementById('login-email').addEventListener('blur', function() {

        const validation = validateEmail(this.value, 'login');

        if (!validation.isValid && this.value) {

            markFieldError('login-email', true);

        } else {

            markFieldError('login-email', false);

        }

    });

    
    
    document.getElementById('register-email').addEventListener('blur', function() {

        const validation = validateEmail(this.value, 'register');

        if (!validation.isValid && this.value) {

            markFieldError('register-email', true);

        } else {

            markFieldError('register-email', false);

        }

    });

    
    
    // Валидация пароля при вводе

    document.getElementById('register-password').addEventListener('blur', function() {

        const validation = validatePassword(this.value, 'register');

        if (!validation.isValid && this.value) {

            markFieldError('register-password', true);

        } else {

            markFieldError('register-password', false);

        }

    });

    
    
    // Валидация подтверждения пароля

    document.getElementById('register-confirm').addEventListener('blur', function() {

        const password = document.getElementById('register-password').value;

        const confirmPassword = this.value;

        
        
        if (password && confirmPassword) {

            const validation = validateConfirmPassword(password, confirmPassword);

            if (!validation.isValid) {

                markFieldError('register-confirm', true);

            } else {

                markFieldError('register-confirm', false);

            }

        }

    });

}



// Обновление интерфейса

function updateUI() {

    // Обновление счетчиков избранного и корзины

    document.getElementById('favoritesCount').textContent = state.favorites.length;

    
    
    const cartTotal = state.cart.reduce((total, item) => total + item.quantity, 0);

    document.getElementById('cartCount').textContent = cartTotal;

    
    
    // Обновление ссылки входа/профиля

    const loginLink = document.getElementById('loginLink');

    const profileDropdown = document.getElementById('profileDropdown');

    const userProfile = document.querySelector('.user-profile');

    
    
    if (state.currentUser) {

        loginLink.innerHTML = '<i class="fas fa-user"></i><span>Профиль</span>';

        userProfile.classList.add('logged-in');

    } else {

        loginLink.innerHTML = '<i class="fas fa-user"></i><span>Войти</span>';

        userProfile.classList.remove('logged-in');

        profileDropdown.classList.remove('active');

    }

    
    
    saveState();



}



// Функция для фильтрации товаров по брендам

function filterProductsByBrand(brand) {

    const brandNames = {

        'fox': 'Fox',

        'oneal': 'Oneal', 

        'leatt': 'Leatt',

        'fasthouse': 'FastHouse',

        'venum': 'Venum',

        'tiger': 'Tiger Muay Thai'
    };

    
    
    // Определяем категорию бренда

    const ufcBrands = ['venum', 'tiger'];
    const motocrossBrands = ['fox', 'oneal', 'leatt', 'fasthouse'];

    
    
    let targetSection = 'motocross';

    let sectionTitle = 'Экипировка для мотокросса';

    
    
    if (ufcBrands.includes(brand)) {

        targetSection = 'ufc';

        sectionTitle = 'Одежда для UFC';

    }

    
    
    // Показываем нужную секцию

    showSection(targetSection);

    
    
    // Получаем продукты для текущей секции

    const productsToFilter = products.filter(p => p.category === targetSection);

    const container = document.getElementById(`${targetSection}-products`);

    
    
    // Если выбран конкретный бренд - фильтруем

    if (brand !== 'all') {

        const filteredProducts = productsToFilter.filter(product => 

            product.brand.toLowerCase() === brandNames[brand].toLowerCase()

        );

        
        
        // Обновляем заголовок

        const sectionTitleElement = document.querySelector(`#${targetSection} .section-title`);

        if (sectionTitleElement) {

            sectionTitleElement.textContent = `${sectionTitle} - ${brandNames[brand]}`;

        }

        
        
        displayProducts(container, filteredProducts);

        
        
        // Добавляем кнопку сброса фильтра

        addResetFilterButton(targetSection);

    } else {

        // Показываем все товары категории

        const sectionTitleElement = document.querySelector(`#${targetSection} .section-title`);

        if (sectionTitleElement) {

            sectionTitleElement.textContent = sectionTitle;

        }

        
        
        displayProducts(container, productsToFilter);

    }

}



// Обработка кликов по брендам

function initBrandsFilter() {

    const brandCards = document.querySelectorAll('.brand-card[data-brand]');

    
    
    brandCards.forEach(card => {

        card.addEventListener('click', function(e) {

            e.preventDefault();

            const brand = this.getAttribute('data-brand');

            
            
            // Фильтруем товары по бренду (функция сама определит секцию)

            filterProductsByBrand(brand);

            
            
            // Прокручиваем к товарам

            setTimeout(() => {

                const currentSection = document.querySelector('.page-section.active');

                if (currentSection) {

                    currentSection.scrollIntoView({

                        behavior: 'smooth'

                    });

                }

            }, 100);

        });

    });

}function initBrandsFilter() {

    const brandCards = document.querySelectorAll('.brand-card[data-brand]');

    
    
    brandCards.forEach(card => {

        card.addEventListener('click', function(e) {

            e.preventDefault();

            const brand = this.getAttribute('data-brand');

            
            
            // Фильтруем товары по бренду (функция сама определит секцию)

            filterProductsByBrand(brand);

            
            
            // Прокручиваем к товарам

            setTimeout(() => {

                const currentSection = document.querySelector('.page-section.active');

                if (currentSection) {

                    currentSection.scrollIntoView({

                        behavior: 'smooth'

                    });

                }

            }, 100);

        });

    });

}



// Инициализация фильтра брендов

document.addEventListener('DOMContentLoaded', function() {

    initBrandsFilter();

});



// Функция для добавления кнопки сброса фильтра

function addResetFilterButton(sectionId) {

    const section = document.getElementById(sectionId);

    const existingResetBtn = section.querySelector('.reset-filter-btn');

    
    
    if (existingResetBtn) {

        existingResetBtn.remove();

    }

    
    
    const resetBtn = document.createElement('button');

    resetBtn.className = 'btn btn-secondary reset-filter-btn';

    resetBtn.textContent = 'Показать все товары';

    resetBtn.style.margin = '0 auto 20px auto';

    resetBtn.style.display = 'block';

    
    
    resetBtn.addEventListener('click', function() {

        if (sectionId === 'motocross') {

            const motocrossProducts = products.filter(p => p.category === 'motocross');

            displayProducts(document.getElementById('motocross-products'), motocrossProducts);

            document.querySelector('#motocross .section-title').textContent = 'Экипировка для мотокросса';

        } else if (sectionId === 'ufc') {

            const ufcProducts = products.filter(p => p.category === 'ufc');

            displayProducts(document.getElementById('ufc-products'), ufcProducts);

            document.querySelector('#ufc .section-title').textContent = 'Одежда для UFC';

        }

        
        
        this.remove();

    });

    
    
    const container = section.querySelector('.container .section');

    const productsGrid = container.querySelector('.products-grid');

    container.insertBefore(resetBtn, productsGrid);

}



// Функция для удаления кнопки сброса фильтра

function removeResetFilterButton(sectionId) {

    const section = document.getElementById(sectionId);

    const resetBtn = section.querySelector('.reset-filter-btn');

    if (resetBtn) {

        resetBtn.remove();

    }

}



// Функция для удаления всех кнопок сброса фильтра

function removeResetFilterButtons() {

    document.querySelectorAll('.reset-filter-btn').forEach(btn => {

        btn.remove();

    });

}



// Функция для сброса заголовков разделов

function resetSectionTitles() {

    const motocrossTitle = document.querySelector('#motocross .section-title');

    const ufcTitle = document.querySelector('#ufc .section-title');

    
    
    if (motocrossTitle) motocrossTitle.textContent = 'Экипировка для мотокросса';

    if (ufcTitle) ufcTitle.textContent = 'Одежда для UFC';

}



// Обработчик для кнопок в слайдере

document.addEventListener('DOMContentLoaded', function() {

    // Обработчики для кнопок в слайдере

    document.querySelectorAll('.hero-slider .btn[data-section]').forEach(button => {

        button.addEventListener('click', function(e) {

            e.preventDefault();

            const targetSection = this.getAttribute('data-section');

            showSection(targetSection);

            
            
            // Обновление активного пункта меню

            document.querySelectorAll('.nav-link').forEach(item => {

                item.classList.remove('active');

            });

            document.querySelector(`.nav-link[data-section="${targetSection}"]`).classList.add('active');

        });

    });

});



// Глобальные обработчики для страницы товара

document.addEventListener('click', function(e) {

    // Обработчик для кнопки "В корзину" на странице товара

    if (e.target.closest('.add-to-cart-btn') || e.target.closest('[data-action="add-to-cart"]')) {

        e.preventDefault();

        e.stopPropagation();

        
        
        // Находим ID товара из URL или другим способом

        const productId = getCurrentProductId();

        if (productId) {

            const selectedSize = state.currentSize[productId];

            if (!selectedSize) {

                showNotification();

                return;

            }

            addToCart(productId);

        }

    }

    
    
    // Обработчик для кнопки избранного на странице товара

    if (e.target.closest('.btn-icon') || e.target.closest('[data-action="favorite"]')) {

        const btn = e.target.closest('.btn-icon') || e.target.closest('[data-action="favorite"]');

        if (btn && (btn.querySelector('i.fa-heart') || btn.getAttribute('data-action') === 'favorite')) {

            e.preventDefault();

            e.stopPropagation();

            
            
            const productId = getCurrentProductId();

            if (productId) {

                toggleFavorite(productId);

                btn.classList.toggle('active');

            }

        }

    }

    
    
    // Обработчик для кнопки "Купить сейчас"

    if (e.target.closest('.buy-now-btn') || e.target.closest('[data-action="buy-now"]')) {

        e.preventDefault();

        e.stopPropagation();

        
        
        const productId = getCurrentProductId();

        if (productId) {

            const selectedSize = state.currentSize[productId];

            if (!selectedSize) {

                showNotification();

                return;

            }

            buyNow(productId);

        }

    }


});



// Функция для получения ID текущего товара

function getCurrentProductId() {

    // Попробуем найти productId разными способами

    const urlParams = new URLSearchParams(window.location.search);

    let productId = urlParams.get('productId');

    
    
    if (!productId) {

        // Ищем в data-атрибутах на странице

        const productElement = document.querySelector('[data-product-id]');

        if (productElement) {

            productId = productElement.getAttribute('data-product-id');

        }

    }

    
    
    // Если не нашли, используем последний просмотренный товар

    if (!productId && state.recentlyViewed.length > 0) {

        productId = state.recentlyViewed[0].id;

    }

    
    
    return productId ? parseInt(productId) : null;

}



// Оформление заказа из корзины

function checkoutFromCart() {

    console.log('Оформление заказа из корзины');

    
    
    if (!state.currentUser) {

        document.getElementById('auth-modal').style.display = 'block';

        showNotification();

        return;

    }

    
    
    if (state.cart.length === 0) {

        showNotification();

        return;

    }

    
    
    // Создаем заказ из всех товаров в корзине

    const cartOrder = {

        id: Date.now(),

        items: [...state.cart], // копируем все товары из корзины

        totalPrice: state.cart.reduce((total, item) => total + (item.price * item.quantity), 0),

        date: new Date().toLocaleDateString('ru-RU'),

        type: 'cart' // помечаем, что это заказ из корзины

    };

    
    
    // Показываем страницу оформления заказа

    showCartOrderPage(cartOrder);

}



// Показать страницу заказа из корзины

function showCartOrderPage(order) {

    const productPageContent = document.getElementById('product-page-content');

    
    
    // Генерируем HTML для всех товаров в заказе

    const itemsHTML = order.items.map(item => `

        <div class="cart-order-item">

            <div class="item-image">

                <img src="${item.image}" alt="${item.name}">

            </div>

            <div class="item-details">

                <h4>${item.name}</h4>

                <div class="item-info">

                    <span class="item-brand">${item.brand}</span>

                    <span class="item-size">Размер: ${item.size}</span>

                    <span class="item-quantity">Количество: ${item.quantity}</span>

                </div>

                <div class="item-price">${formatPrice(item.price * item.quantity)} ₽</div>

            </div>

        </div>

    `).join('');

    
    
    productPageContent.innerHTML = `

        <div class="quick-order-container">

            <div class="order-header">

                <h1><i class="fas fa-shopping-cart"></i> Оформление заказа из корзины</h1>

                <p>Заказ ${order.items.length} товара(ов) на сумму ${formatPrice(order.totalPrice)} ₽</p>

            </div>

            
            
            <div class="order-steps">

                <div class="step active">

                    <div class="step-number">1</div>

                    <div class="step-text">Товары</div>

                </div>

                <div class="step">

                    <div class="step-number">2</div>

                    <div class="step-text">Данные</div>

                </div>

                <div class="step">

                    <div class="step-number">3</div>

                    <div class="step-text">Оплата</div>

                </div>

                <div class="step">

                    <div class="step-number">4</div>

                    <div class="step-text">Подтверждение</div>

                </div>

            </div>

            
            
            <div class="order-content">

                <div class="order-products-list">

                    <h3>Товары в заказе (${order.items.length})</h3>

                    <div class="cart-order-items">

                        ${itemsHTML}

                    </div>

                    
                    
                    <div class="order-summary-card">

                        <div class="summary-row">

                            <span>Товары (${order.items.length}):</span>

                            <span>${formatPrice(order.totalPrice)} ₽</span>

                        </div>

                        <div class="summary-row">

                            <span>Доставка:</span>

                            <span>Бесплатно</span>

                        </div>

                        <div class="summary-row total">

                            <span>Итого:</span>

                            <span>${formatPrice(order.totalPrice)} ₽</span>

                        </div>

                    </div>

                </div>

                
                
                <div class="order-form">

                    <h3>Данные для доставки</h3>

                    <div class="form-grid">

                        <div class="form-group">

                            <label for="cart-order-name">ФИО *</label>

                            <input type="text" id="cart-order-name" placeholder="Иванов Иван Иванович" value="${state.currentUser.name}">

                        </div>

                        <div class="form-group">

                            <label for="cart-order-phone">Телефон *</label>

                            <input type="tel" id="cart-order-phone" placeholder="+7 (999) 999-99-99">

                        </div>

                        <div class="form-group">

                            <label for="cart-order-email">Email *</label>

                            <input type="email" id="cart-order-email" placeholder="your@email.com" value="${state.currentUser.email}">

                        </div>

                        <div class="form-group full-width">

                            <label for="cart-order-address">Адрес доставки *</label>

                            <input type="text" id="cart-order-address" placeholder="Город, улица, дом, квартира">

                        </div>

                        <div class="form-group full-width">

                            <label for="cart-order-comment">Комментарий к заказу</label>

                            <textarea id="cart-order-comment" placeholder="Дополнительные пожелания..."></textarea>

                        </div>

                    </div>

                    
                    
                    <div class="delivery-methods">

                        <h4>Способ доставки</h4>

                        <div class="delivery-options">

                            <label class="delivery-option">

                                <input type="radio" name="cart-delivery" value="courier" checked>

                                <div class="option-content">

                                    <i class="fas fa-truck"></i>

                                    <div class="option-text">

                                        <div class="option-title">Курьерская доставка</div>

                                        <div class="option-price">Бесплатно</div>

                                        <div class="option-desc">Доставка за 1-3 дня</div>

                                    </div>

                                </div>

                            </label>

                            <label class="delivery-option">

                                <input type="radio" name="cart-delivery" value="pickup">

                                <div class="option-content">

                                    <i class="fas fa-store"></i>

                                    <div class="option-text">

                                        <div class="option-title">Самовывоз</div>

                                        <div class="option-price">Бесплатно</div>

                                        <div class="option-desc">Ростов-на-Дону</div>

                                    </div>

                                </div>

                            </label>

                        </div>

                    </div>

                    
                    
                    <div class="payment-methods">

                        <h4>Способ оплаты</h4>

                        <div class="payment-options">

                            <label class="payment-option">

                                <input type="radio" name="cart-payment" value="card" checked>

                                <div class="option-content">

                                    <i class="fas fa-credit-card"></i>

                                    <div class="option-text">

                                        <div class="option-title">Банковская карта</div>

                                        <div class="option-desc">Visa, Mastercard, МИР</div>

                                    </div>

                                </div>

                            </label>

                            <label class="payment-option">

                                <input type="radio" name="cart-payment" value="cash">

                                <div class="option-content">

                                    <i class="fas fa-money-bill-wave"></i>

                                    <div class="option-text">

                                        <div class="option-title">Наличными</div>

                                        <div class="option-desc">При получении</div>

                                    </div>

                                </div>

                            </label>

                        </div>

                    </div>

                    
                    
                    <div class="cart-order-summary">

                        <div class="summary-row">

                            <span>Товары:</span>

                            <span>${formatPrice(order.totalPrice)} ₽</span>

                        </div>

                        <div class="summary-row">

                            <span>Доставка:</span>

                            <span>Бесплатно</span>

                        </div>

                        <div class="summary-row total">

                            <span>Итого к оплате:</span>

                            <span>${formatPrice(order.totalPrice)} ₽</span>

                        </div>

                    </div>

                    
                    
                    <div class="order-actions">

                        <button class="btn btn-secondary" onclick="showSection('cart')">

                            <i class="fas fa-arrow-left"></i> Назад в корзину

                        </button>

                        <button class="btn btn-primary" onclick="processCartOrder(${order.id})">

                            Подтвердить заказ <i class="fas fa-check"></i>

                        </button>

                    </div>

                </div>

            </div>

        </div>

    `;

    
    
    showSection('product');

}



// Обработка заказа из корзины

function processCartOrder(orderId) {

    showNotification();

    
    
    // Очищаем корзину после успешного оформления

    state.cart = [];

    saveState();

    updateUI();

    
    
    // Через 2 секунды возвращаем на главную

    setTimeout(() => {

        showSection('home');

    }, 3000);

}



// Функции для модальных окон преимуществ

function openAdvantageModal(type) {

    const modal = document.getElementById('advantage-modal');

    const title = document.getElementById('advantage-modal-title');

    const content = document.getElementById('advantage-modal-content');

    
    
    // Заполняем контент в зависимости от типа

    switch(type) {

        case 'delivery':

            title.textContent = 'Быстрая доставка';

            content.innerHTML = getDeliveryContent();

            break;

        case 'quality':

            title.textContent = 'Гарантия качества';

            content.innerHTML = getQualityContent();

            break;

        case 'support':

            title.textContent = 'Профессиональная поддержка';

            content.innerHTML = getSupportContent();

            break;

        case 'return':

            title.textContent = 'Легкий возврат';

            content.innerHTML = getReturnContent();

            break;

    }

    
    
    modal.style.display = 'block';

}



function closeAdvantageModal() {

    document.getElementById('advantage-modal').style.display = 'none';

}



// Контент для доставки

function getDeliveryContent() {

    return `

        <div class="advantage-details">

            <p>Мы обеспечиваем быструю и надежную доставку по всей России</p>

            
            
            <div class="advantage-stats">

                <div class="advantage-stat">

                    <div class="advantage-stat-number">1-3 дня</div>

                    <div class="advantage-stat-label">Срок доставки</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">85+</div>

                    <div class="advantage-stat-label">Городов РФ</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">0₽</div>

                    <div class="advantage-stat-label">При заказе от 5000₽</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">24/7</div>

                    <div class="advantage-stat-label">Отслеживание</div>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-truck"></i>

                <div class="advantage-feature-content">

                    <h4>Курьерская доставка</h4>

                    <p>Доставка до двери в удобное для вас время. Курьер свяжется за 1 час до прибытия.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-store"></i>

                <div class="advantage-feature-content">

                    <h4>Самовывоз из Ростова-на-Дону</h4>

                    <p>Бесплатный самовывоз из нашего шоу-рума. Посмотрите товары вживую перед покупкой.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-box"></i>

                <div class="advantage-feature-content">

                    <h4>Постаматы и пункты выдачи</h4>

                    <p>Более 5000 пунктов выдачи по всей стране. Получите заказ в удобном месте.</p>

                </div>

            </div>

        </div>

    `;

}



// Контент для гарантии качества

function getQualityContent() {

    return `

        <div class="advantage-details">

            <p>Мы гарантируем 100% оригинальность и качество всей продукции</p>

            
            
            <div class="advantage-benefits">

                <h4>Наши гарантии</h4>

                <ul>

                    <li><i class="fas fa-check"></i> Только официальные поставщики</li>

                    <li><i class="fas fa-check"></i> Сертификаты на все товары</li>

                    <li><i class="fas fa-check"></i> Гарантия производителя</li>

                    <li><i class="fas fa-check"></i> Проверка перед отправкой</li>

                    <li><i class="fas fa-check"></i> Защита от подделок</li>

                </ul>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-award"></i>

                <div class="advantage-feature-content">

                    <h4>Официальный дилер</h4>

                    <p>Мы являемся официальными дилерами всех представленных брендов: Fox, Leatt, Oneal, Venum и других.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-certificate"></i>

                <div class="advantage-feature-content">

                    <h4>Сертификаты качества</h4>

                    <p>Все товары имеют сертификаты соответствия и прошли необходимые испытания.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-shield-alt"></i>

                <div class="advantage-feature-content">

                    <h4>Гарантия до 2 лет</h4>

                    <p>Предоставляем расширенную гарантию на всю продукцию от 6 месяцев до 2 лет.</p>

                </div>

            </div>

        </div>

    `;

}



// Контент для поддержки

function getSupportContent() {

    return `

        <div class="advantage-details">

            <p>Профессиональные консультации от опытных спортсменов и специалистов</p>

            
            
            <div class="advantage-stats">

                <div class="advantage-stat">

                    <div class="advantage-stat-number">24/7</div>

                    <div class="advantage-stat-label">Поддержка</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">5+ лет</div>

                    <div class="advantage-stat-label">Опыт консультантов</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">15 мин</div>

                    <div class="advantage-stat-label">Среднее время ответа</div>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-user-tie"></i>

                <div class="advantage-feature-content">

                    <h4>Профессиональные консультанты</h4>

                    <p>Наши консультанты - действующие спортсмены с опытом работы более 5 лет.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-ruler-combined"></i>

                <div class="advantage-feature-content">

                    <h4>Помощь в подборе размеров</h4>

                    <p>Поможем подобрать идеальный размер по вашим параметрам и предпочтениям.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-tools"></i>

                <div class="advantage-feature-content">

                    <h4>Техническая поддержка</h4>

                    <p>Консультации по использованию, уходу и обслуживанию экипировки.</p>

                </div>

            </div>

            
            
            <div class="advantage-benefits">

                <h4>Способы связи</h4>

                <ul>

                    <li><i class="fas fa-phone"></i> Телефон: +7 (938) 122-24-69</li>

                    <li><i class="fas fa-envelope"></i> Email: mgeox@internet.ru</li>

                    <li><i class="fab fa-telegram"></i> Telegram: @shok_sb</li>

                    <li><i class="fab fa-whatsapp"></i> WhatsApp: +7 (938) 122-24-69</li>

                </ul>

            </div>

        </div>

    `;

}



// Контент для возвратов

function getReturnContent() {

    return `

        <div class="advantage-details">

            <p>Простая и удобная процедура возврата в течение 30 дней</p>

            
            
            <div class="advantage-stats">

                <div class="advantage-stat">

                    <div class="advantage-stat-number">30 дней</div>

                    <div class="advantage-stat-label">На возврат</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">0₽</div>

                    <div class="advantage-stat-label">За вызов курьера</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">1-3 дня</div>

                    <div class="advantage-stat-label">Возврат денег</div>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-calendar-alt"></i>

                <div class="advantage-feature-content">

                    <h4>30 дней на возврат</h4>

                    <p>Верните товар в течение 30 дней с момента получения без объяснения причин.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-truck-loading"></i>

                <div class="advantage-feature-content">

                    <h4>Бесплатный вызов курьера</h4>

                    <p>Мы бесплатно отправим курьера для забора возвращаемого товара.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-money-bill-wave"></i>

                <div class="advantage-feature-content">

                    <h4>Быстрый возврат денег</h4>

                    <p>Деньги возвращаются на вашу карту в течение 1-3 рабочих дней.</p>

                </div>

            </div>

            
            
            <div class="advantage-benefits">

                <h4>Условия возврата</h4>

                <ul>

                    <li><i class="fas fa-check"></i> Товарный вид сохранен</li>

                    <li><i class="fas fa-check"></i> Бироки и ярлыки на месте</li>

                    <li><i class="fas fa-check"></i> Упаковка не повреждена</li>

                    <li><i class="fas fa-check"></i> Отсутствуют следы использования</li>

                </ul>

            </div>

        </div>

    `;

}



// Закрытие модального окна при клике вне контента

document.addEventListener('click', function(e) {

    const modal = document.getElementById('advantage-modal');

    if (e.target === modal) {

        closeAdvantageModal();

    }

});





// Функции для модальных окон преимуществ

function openAdvantageModal(type) {

    const modal = document.getElementById('advantage-modal');

    const title = document.getElementById('advantage-modal-title');

    const content = document.getElementById('advantage-modal-content');

    
    
    // Заполняем контент в зависимости от типа

    switch(type) {

        case 'delivery':

            title.textContent = 'Быстрая доставка';

            content.innerHTML = getDeliveryContent();

            break;

        case 'quality':

            title.textContent = 'Гарантия качества';

            content.innerHTML = getQualityContent();

            break;

        case 'support':

            title.textContent = 'Профессиональная поддержка';

            content.innerHTML = getSupportContent();

            break;

        case 'return':

            title.textContent = 'Легкий возврат';

            content.innerHTML = getReturnContent();

            break;

    }

    
    
    modal.style.display = 'block';

}



function closeAdvantageModal() {

    document.getElementById('advantage-modal').style.display = 'none';

}



// Контент для доставки

function getDeliveryContent() {

    return `

        <div class="advantage-details">

            <p>Мы обеспечиваем быструю и надежную доставку по всей России</p>

            
            
            <div class="advantage-stats">

                <div class="advantage-stat">

                    <div class="advantage-stat-number">1-3 дня</div>

                    <div class="advantage-stat-label">Срок доставки</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">85+</div>

                    <div class="advantage-stat-label">Городов РФ</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">0₽</div>

                    <div class="advantage-stat-label">При заказе от 5000₽</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">24/7</div>

                    <div class="advantage-stat-label">Отслеживание</div>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-truck"></i>

                <div class="advantage-feature-content">

                    <h4>Курьерская доставка</h4>

                    <p>Доставка до двери в удобное для вас время. Курьер свяжется за 1 час до прибытия.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-store"></i>

                <div class="advantage-feature-content">

                    <h4>Самовывоз из Ростова-на-Дону</h4>

                    <p>Бесплатный самовывоз из нашего шоу-рума. Посмотрите товары вживую перед покупкой.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-box"></i>

                <div class="advantage-feature-content">

                    <h4>Постаматы и пункты выдачи</h4>

                    <p>Более 5000 пунктов выдачи по всей стране. Получите заказ в удобном месте.</p>

                </div>

            </div>

        </div>

    `;

}



// Контент для гарантии качества

function getQualityContent() {

    return `

        <div class="advantage-details">

            <p>Мы гарантируем 100% оригинальность и качество всей продукции</p>

            
            
            <div class="advantage-benefits">

                <h4>Наши гарантии</h4>

                <ul>

                    <li><i class="fas fa-check"></i> Только официальные поставщики</li>

                    <li><i class="fas fa-check"></i> Сертификаты на все товары</li>

                    <li><i class="fas fa-check"></i> Гарантия производителя</li>

                    <li><i class="fas fa-check"></i> Проверка перед отправкой</li>

                    <li><i class="fas fa-check"></i> Защита от подделок</li>

                </ul>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-award"></i>

                <div class="advantage-feature-content">

                    <h4>Официальный дилер</h4>

                    <p>Мы являемся официальными дилерами всех представленных брендов: Fox, Leatt, Oneal, Venum и других.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-certificate"></i>

                <div class="advantage-feature-content">

                    <h4>Сертификаты качества</h4>

                    <p>Все товары имеют сертификаты соответствия и прошли необходимые испытания.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-shield-alt"></i>

                <div class="advantage-feature-content">

                    <h4>Гарантия до 2 лет</h4>

                    <p>Предоставляем расширенную гарантию на всю продукцию от 6 месяцев до 2 лет.</p>

                </div>

            </div>

        </div>

    `;

}



// Контент для поддержки

function getSupportContent() {

    return `

        <div class="advantage-details">

            <p>Профессиональные консультации от опытных спортсменов и специалистов</p>

            
            
            <div class="advantage-stats">

                <div class="advantage-stat">

                    <div class="advantage-stat-number">24/7</div>

                    <div class="advantage-stat-label">Поддержка</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">5+ лет</div>

                    <div class="advantage-stat-label">Опыт консультантов</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">15 мин</div>

                    <div class="advantage-stat-label">Среднее время ответа</div>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-user-tie"></i>

                <div class="advantage-feature-content">

                    <h4>Профессиональные консультанты</h4>

                    <p>Наши консультанты - действующие спортсмены с опытом работы более 5 лет.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-ruler-combined"></i>

                <div class="advantage-feature-content">

                    <h4>Помощь в подборе размеров</h4>

                    <p>Поможем подобрать идеальный размер по вашим параметрам и предпочтениям.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-tools"></i>

                <div class="advantage-feature-content">

                    <h4>Техническая поддержка</h4>

                    <p>Консультации по использованию, уходу и обслуживанию экипировки.</p>

                </div>

            </div>

            
            
            <div class="advantage-benefits">

                <h4>Способы связи</h4>

                <ul>

                    <li><i class="fas fa-phone"></i> Телефон: +7 (938) 122-24-69</li>

                    <li><i class="fas fa-envelope"></i> Email: mgeox@internet.ru</li>

                    <li><i class="fab fa-telegram"></i> Telegram: @shok_sb</li>

                    <li><i class="fab fa-whatsapp"></i> WhatsApp: +7 (938) 122-24-69</li>

                </ul>

            </div>

        </div>

    `;

}



// Контент для возвратов

function getReturnContent() {

    return `

        <div class="advantage-details">

            <p>Простая и удобная процедура возврата в течение 30 дней</p>

            
            
            <div class="advantage-stats">

                <div class="advantage-stat">

                    <div class="advantage-stat-number">30 дней</div>

                    <div class="advantage-stat-label">На возврат</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">0₽</div>

                    <div class="advantage-stat-label">За вызов курьера</div>

                </div>

                <div class="advantage-stat">

                    <div class="advantage-stat-number">1-3 дня</div>

                    <div class="advantage-stat-label">Возврат денег</div>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-calendar-alt"></i>

                <div class="advantage-feature-content">

                    <h4>30 дней на возврат</h4>

                    <p>Верните товар в течение 30 дней с момента получения без объяснения причин.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-truck-loading"></i>

                <div class="advantage-feature-content">

                    <h4>Бесплатный вызов курьера</h4>

                    <p>Мы бесплатно отправим курьера для забора возвращаемого товара.</p>

                </div>

            </div>

            
            
            <div class="advantage-feature">

                <i class="fas fa-money-bill-wave"></i>

                <div class="advantage-feature-content">

                    <h4>Быстрый возврат денег</h4>

                    <p>Деньги возвращаются на вашу карту в течение 1-3 рабочих дней.</p>

                </div>

            </div>

            
            
            <div class="advantage-benefits">

                <h4>Условия возврата</h4>

                <ul>

                    <li><i class="fas fa-check"></i> Товарный вид сохранен</li>

                    <li><i class="fas fa-check"></i> Бироки и ярлыки на месте</li>

                    <li><i class="fas fa-check"></i> Упаковка не повреждена</li>

                    <li><i class="fas fa-check"></i> Отсутствуют следы использования</li>

                </ul>

            </div>

        </div>

    `;

}



// Закрытие модального окна при клике вне контента

document.addEventListener('click', function(e) {

    const modal = document.getElementById('advantage-modal');

    if (e.target === modal) {

        closeAdvantageModal();

    }

});



// Темная тема

function initTheme() {

    const toggle = document.getElementById('theme-toggle');

    const currentTheme = localStorage.getItem('theme') || 'light';

    
    
    if (currentTheme === 'dark') {

        document.documentElement.setAttribute('data-theme', 'dark');

        toggle.checked = true;

    }

    
    
    toggle.addEventListener('change', function() {

        if (this.checked) {

            document.documentElement.setAttribute('data-theme', 'dark');

            localStorage.setItem('theme', 'dark');

        } else {

            document.documentElement.removeAttribute('data-theme');

            localStorage.setItem('theme', 'light');

        }

    });

}



// Вызови эту функцию в DOMContentLoaded

document.addEventListener('DOMContentLoaded', function() {

    initTheme(); // Добавь эту строку

    // остальной твой код...

});



// === УДАЛЕНА СИСТЕМА БОНУСОВ ===
// Система лояльности была удалена по запросу пользователя

// === СИСТЕМА ОТЗЫВОВ ===
// Добавляем отзывы в состояние
if (!state.reviews) {
    state.reviews = [];
}

// Проверка, заказывал ли пользователь товар
function hasUserOrderedProduct(productId) {
    if (!state.currentUser) return false;
    
    // Проверяем в истории заказов пользователя
    const userOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
    return userOrders.some(order => 
        order.userId === state.currentUser.id && 
        order.items.some(item => item.id === productId)
    );
}

// Показать модальное окно отзыва
function showReviewModal(productId) {
    if (!state.currentUser) {
        showNotification();
        return;
    }
    
    if (!hasUserOrderedProduct(productId)) {
        showNotification();
        return;
    }
    
    document.getElementById('review-modal').style.display = 'block';
    
    // Сохраняем ID товара для формы
    document.getElementById('review-form').dataset.productId = productId;
}

// Отправить отзыв
function submitReview(event) {
    event.preventDefault();
    
    const form = event.target;
    const productId = parseInt(form.dataset.productId);
    const rating = form.rating.value;
    const text = form.text.value;
    const pros = form.pros.value;
    const cons = form.cons.value;
    
    if (!rating || !text) {
        showNotification();
        return;
    }
    
    const review = {
        id: Date.now(),
        productId: productId,
        userId: state.currentUser.id,
        userName: state.currentUser.name,
        rating: parseInt(rating),
        text: text,
        pros: pros,
        cons: cons,
        date: new Date().toLocaleDateString('ru-RU')
    };
    
    // Добавляем отзыв
    state.reviews.push(review);
    saveState();

    
    // Закрываем модальное окно
    document.getElementById('review-modal').style.display = 'none';
    
    // Очищаем форму
    form.reset();
    
    // Обновляем отображение отзывов
    updateReviewsDisplay(productId);
    
    showNotification();
}

// Обновить отображение отзывов
function updateReviewsDisplay(productId) {
    const reviewsContainer = document.getElementById('reviews-container');
    const productReviews = state.reviews.filter(review => review.productId === productId);
    
    if (productReviews.length === 0) {
        reviewsContainer.innerHTML = `
            <p>Пока нет отзывов о данном товаре. Будьте первым!</p>
            <button class="btn btn-primary" id="add-review-btn" style="margin-top: 20px;">Оставить отзыв</button>
        `;
    } else {
        const reviewsHTML = productReviews.map(review => `
            <div class="review-item">
                <div class="review-header">
                    <div class="review-author">${review.userName}</div>
                    <div class="review-date">${review.date}</div>
                </div>
                <div class="review-rating">
                    ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
                </div>
                <div class="review-text">${review.text}</div>
                ${review.pros || review.cons ? `
                    <div class="review-pros-cons">
                        ${review.pros ? `
                            <div class="review-pros">
                                <h4>Плюсы:</h4>
                                <p>${review.pros}</p>
                            </div>
                        ` : ''}
                        ${review.cons ? `
                            <div class="review-cons">
                                <h4>Минусы:</h4>
                                <p>${review.cons}</p>
                            </div>
                        ` : ''}
                    </div>
                ` : ''}
            </div>
        `).join('');
        
        const canReview = hasUserOrderedProduct(productId);
        const addReviewBtn = canReview ? 
            `<button class="btn btn-primary" id="add-review-btn" style="margin-top: 20px;">Оставить отзыв</button>` : 
            `<p style="color: #666; font-style: italic;">Оставить отзыв можно только после покупки товара</p>`;
        
        reviewsContainer.innerHTML = `
            <div class="reviews-list">
                ${reviewsHTML}
            </div>
            ${addReviewBtn}
        `;
    }
    
    // Добавляем обработчик для кнопки отзыва
    const addReviewBtn = document.getElementById('add-review-btn');
    if (addReviewBtn) {
        addReviewBtn.addEventListener('click', () => showReviewModal(productId));
    }
}

// Инициализация системы отзывов
document.addEventListener('DOMContentLoaded', function() {
    // Обработчик формы отзыва
    document.getElementById('review-form').addEventListener('submit', submitReview);
    
    // Обработчик кнопки "Оставить отзыв"
    document.addEventListener('click', function(e) {
        if (e.target && e.target.id === 'add-review-btn') {
            const productId = parseInt(document.querySelector('.product-page').dataset.productId);
            showReviewModal(productId);
        }
    });
});

// Получить HTML отзывов пользователя
function getUserReviewsHTML() {
    if (!state.currentUser) {
        return '<p>Войдите в аккаунт для просмотра отзывов</p>';
    }
    
    const userReviews = state.reviews.filter(review => review.userId === state.currentUser.id);
    
    if (userReviews.length === 0) {
        return `
            <div class="no-reviews">
                <i class="fas fa-star"></i>
                <h3>У вас пока нет отзывов</h3>
                <p>Оставляйте отзывы о товарах после покупки, чтобы помочь другим покупателям!</p>
            </div>
        `;
    }
    
    return `
        <div class="user-reviews-list">
            ${userReviews.map(review => {
                const product = products.find(p => p.id === review.productId);
                return `
                    <div class="user-review-item">
                        <div class="review-product-info">
                            <div class="product-image">
                                <img src="${product ? product.image : 'https://via.placeholder.com/80x80?text=Товар'}" alt="${product ? product.name : 'Товар'}">
                            </div>
                            <div class="product-details">
                                <h4 class="product-name">${product ? product.name : 'Товар не найден'}</h4>
                                <div class="product-brand">${product ? product.brand : ''}</div>
                                <div class="review-date">${review.date}</div>
                            </div>
                        </div>
                        
                        <div class="review-content">
                            <div class="review-rating">
                                ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
                            </div>
                            <div class="review-text">${review.text}</div>
                            ${review.pros || review.cons ? `
                                <div class="review-pros-cons">
                                    ${review.pros ? `
                                        <div class="review-pros">
                                            <h4>Плюсы:</h4>
                                            <p>${review.pros}</p>
                                        </div>
                                    ` : ''}
                                    ${review.cons ? `
                                        <div class="review-cons">
                                            <h4>Минусы:</h4>
                                            <p>${review.cons}</p>
                                        </div>
                                    ` : ''}
                                </div>
                            ` : ''}
                        </div>
                        
                        <div class="review-actions">
                            <button class="btn btn-secondary btn-sm" onclick="viewProduct(${review.productId})">
                                <i class="fas fa-eye"></i> Посмотреть товар
                            </button>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// Функция для перехода к товару
function viewProduct(productId) {
    showProductPage(productId);
}

// === КОНЕЦ СИСТЕМЫ ОТЗЫВОВ ===
// === ДОБАВЬ ЭТОТ КОД В САМЫЙ КОНЕЦ ФАЙЛА ===

// PWA

if ('serviceWorker' in navigator) {

    navigator.serviceWorker.register('/sw.js')

        .then(() => console.log('SW registered'))

        .catch(err => console.log('SW error:', err));
        
        
        
}

// === ЖИВОЙ ГРАДИЕНТНЫЙ ФОН ===
function initAnimatedBackground() {
    const style = document.createElement('style');
    style.textContent = `
        body::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(-45deg, 
                rgba(255, 62, 108, 0.03),
                rgba(59, 130, 246, 0.03),
                rgba(139, 92, 246, 0.03),
                rgba(6, 182, 212, 0.03)
            );
            background-size: 400% 400%;
            animation: gradientShift 20s ease infinite;
            z-index: -1;
            pointer-events: none;
        }

        /* Усиление для героя */
        .hero-slider::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(-45deg, 
                rgba(255, 62, 108, 0.1),
                rgba(59, 130, 246, 0.1),
                rgba(139, 92, 246, 0.1)
            );
            background-size: 400% 400%;
            animation: gradientShift 15s ease infinite;
            z-index: 1;
            pointer-events: none;
        }

        @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
    `;
    document.head.appendChild(style);
}

// === ИНТЕРАКТИВНЫЕ АНИМАЦИИ ПРИ СКРОЛЛЕ ===
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-visible');
                entry.target.classList.remove('scroll-hidden');
            }
        });
    }, observerOptions);

    // Наблюдаем за карточками товаров и преимуществами
    document.querySelectorAll('.product-card, .advantage-card').forEach(el => {
        el.classList.add('scroll-hidden');
        observer.observe(el);
    });
}

// === УМНЫЕ РЕКОМЕНДАЦИИ ===
class SmartRecommendations {
    constructor() {
        this.recommendations = [];
    }

    getPersonalizedRecommendations() {
        if (!state.currentUser) {
            return this.getPopularProducts();
        }

        // На основе истории просмотров и покупок
        const userPreferences = this.analyzeUserPreferences();
        return this.generateRecommendations(userPreferences);
    }

    analyzeUserPreferences() {
        const preferences = {
            favoriteBrands: [],
            preferredPriceRange: { min: 0, max: Infinity },
            favoriteCategories: []
        };

        // Анализ избранного
        state.favorites.forEach(product => {
            if (!preferences.favoriteBrands.includes(product.brand)) {
                preferences.favoriteBrands.push(product.brand);
            }
            if (!preferences.favoriteCategories.includes(product.category)) {
                preferences.favoriteCategories.push(product.category);
            }
        });

        // Анализ корзины
        state.cart.forEach(item => {
            if (!preferences.favoriteBrands.includes(item.brand)) {
                preferences.favoriteBrands.push(item.brand);
            }
        });

        return preferences;
    }

    generateRecommendations(preferences) {
        return products.filter(product => {
            const brandMatch = preferences.favoriteBrands.includes(product.brand);
            const categoryMatch = preferences.favoriteCategories.includes(product.category);
            const priceMatch = product.price >= preferences.preferredPriceRange.min && 
                              product.price <= preferences.preferredPriceRange.max;

            return brandMatch || categoryMatch || priceMatch;
        }).slice(0, 6); // Максимум 6 рекомендаций
    }

    getPopularProducts() {
        // Возвращаем самые популярные товары
        return products.sort((a, b) => (b.stock - a.stock)).slice(0, 6);
    }

    displayRecommendations(containerId) {
        const recommendations = this.getPersonalizedRecommendations();
        const container = document.getElementById(containerId);
        
        if (container && recommendations.length > 0) {
            const title = state.currentUser ? 
                'Персональные рекомендации' : 'Популярные товары';
            
            container.innerHTML = `
                <h3 class="recommendations-title">${title}</h3>
                <div class="recommendations-grid">
                    ${recommendations.map(product => `
                        <div class="product-card" data-product-id="${product.id}">
                            <div class="product-image">
                                <img src="${product.image}" alt="${product.name}">
                                <div class="recommendation-badge">
                                    <i class="fas fa-star"></i> Рекомендуем
                                </div>
                            </div>
                            <div class="product-info">
                                <h4>${product.name}</h4>
                                <div class="product-price">${formatPrice(product.price)} ₽</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;

            // Добавляем обработчики событий
            container.querySelectorAll('.product-card').forEach(card => {
                card.addEventListener('click', () => {
                    const productId = parseInt(card.dataset.productId);
                    showProductPage(productId);
                });
            });
        }
    }
}

// === ДОБАВЛЯЕМ CSS ДЛЯ НОВЫХ ФИЧ ===
function injectEnhancedStyles() {
    const styles = `
        /* Стили для анимаций при скролле */
        .scroll-hidden {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .scroll-visible {
            opacity: 1;
            transform: translateY(0);
        }

        /* Стили для рекомендаций */
        .recommendations-title {
            text-align: center;
            margin: 40px 0 20px 0;
            color: var(--secondary);
            font-size: 32px;
            font-weight: 700;
        }

        .recommendations-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 25px;
            margin-top: 30px;
        }

        .recommendation-badge {
            position: absolute;
            top: 10px;
            right: 10px;
            background: var(--gradient);
            color: white;
            padding: 6px 12px;
            border-radius: 15px;
            font-size: 12px;
            font-weight: bold;
            box-shadow: 0 4px 10px rgba(0,0,0,0.2);
        }

        /* Контейнер для рекомендаций */
        #home-recommendations {
            margin-top: 60px;
            padding: 40px 0;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 20px;
        }
    `;

    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
}

// === СОЗДАЕМ КОНТЕЙНЕР ДЛЯ РЕКОМЕНДАЦИЙ ===
function addRecommendationsContainer() {
    const homeSection = document.getElementById('home');
    if (!homeSection) return;

    // Проверяем, не добавлен ли уже контейнер
    if (!document.getElementById('home-recommendations')) {
        const recommendationsHTML = `
            <div class="section">
                <div id="home-recommendations"></div>
            </div>
        `;
        
        // Ищем последний контейнер с товарами на главной
        const productsGrid = homeSection.querySelector('#home-products');
        if (productsGrid) {
            productsGrid.insertAdjacentHTML('afterend', recommendationsHTML);
        }
    }
}

// === ИНИЦИАЛИЗАЦИЯ ВСЕХ ФУНКЦИЙ ===
function initEnhancedFeatures() {
    console.log('🚀 Инициализация улучшенных функций...');
    
    // 1. Живой градиентный фон
    initAnimatedBackground();
    console.log('✅ Живой градиентный фон активирован');
    
    // 2. Анимации при скролле
    initScrollAnimations();
    console.log('✅ Анимации при скролле активированы');
    
    // 3. Умные рекомендации
    window.recommendationSystem = new SmartRecommendations();
    console.log('✅ Умные рекомендации активированы');
    
    // 4. Добавляем контейнер для рекомендаций
    addRecommendationsContainer();
    
    // 5. Добавляем CSS стили
    injectEnhancedStyles();
    
    // 6. Показываем рекомендации после загрузки
    setTimeout(() => {
        if (window.recommendationSystem) {
            window.recommendationSystem.displayRecommendations('home-recommendations');
            console.log('✅ Рекомендации отображены');
        }
    }, 1500);
}

// === АВТОМАТИЧЕСКИЙ ЗАПУСК ===
document.addEventListener('DOMContentLoaded', function() {
    // Запускаем после полной загрузки страницы
    setTimeout(() => {
        initEnhancedFeatures();
    }, 1000);
});

// === ОБНОВЛЯЕМ РЕКОМЕНДАЦИИ ПРИ ДЕЙСТВИЯХ ПОЛЬЗОВАТЕЛЯ ===
function updateRecommendationsOnUserAction() {
    // Перехватываем основные функции для обновления рекомендаций
    const originalAddToCart = window.addToCart;
    const originalToggleFavorite = window.toggleFavorite;
    
    window.addToCart = function(productId) {
        originalAddToCart.call(this, productId);
        setTimeout(() => refreshRecommendations(), 500);
    };
    
    window.toggleFavorite = function(productId) {
        originalToggleFavorite.call(this, productId);
        setTimeout(() => refreshRecommendations(), 500);
    };
}

function refreshRecommendations() {
    if (window.recommendationSystem && document.getElementById('home-recommendations')) {
        window.recommendationSystem.displayRecommendations('home-recommendations');
    }
}

// Запускаем отслеживание действий пользователя
setTimeout(updateRecommendationsOnUserAction, 2000);

// === РЕАЛЬНОЕ ВРЕМЯ С АНИМАЦИЕЙ ===
function initRealtimeClock() {
    const timeElement = document.getElementById('currentTime');
    const dateElement = document.getElementById('currentDate');
    
    if (!timeElement || !dateElement) return;
    
    const updateClock = () => {
        const now = new Date();
        
        // Форматирование времени
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');
        
        // Форматирование даты
        const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
        const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 
                       'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
        
        const dayName = days[now.getDay()];
        const day = now.getDate();
        const month = months[now.getMonth()];
        const year = now.getFullYear();
        
        // Обновление элементов с анимацией
        timeElement.style.transform = 'scale(1.05)';
        timeElement.textContent = `${hours}:${minutes}:${seconds}`;
        
        dateElement.textContent = `${dayName}, ${day} ${month} ${year}`;
        
        // Возврат к нормальному размеру
        setTimeout(() => {
            timeElement.style.transform = 'scale(1)';
        }, 200);
    };
    
    // Обновляем время каждую секунду
    updateClock();
    setInterval(updateClock, 1000);
}

// Инициализируем часы при загрузке страницы
document.addEventListener('DOMContentLoaded', initRealtimeClock);

// === СИСТЕМА ПЕРЕВОДОВ ===
const translations = {
    ru: {
        // Навигация
        'home': 'Главная',
        'motocross': 'Мотокросс',
        'ufc': 'UFC',
        'delivery': 'Доставка',
        'payment': 'Оплата',
        'about': 'О компании',
        'news': 'Новости',
        'contacts': 'Контакты',
        
        // Главная страница
        'hero-title': 'M.Geox - Профессиональная экипировка',
        'hero-description': 'Лучшие бренды для мотокросса и UFC. Качество, проверенное профессионалами.',
        'view-catalog': 'Смотреть каталог',
        'our-advantages': 'Наши преимущества:',
        'advantage-1': 'Только оригинальные бренды',
        'advantage-2': 'Профессиональные консультации',
        'advantage-3': 'Гарантия качества',
        'advantage-4': 'Быстрая доставка',
        'advantage-5': 'Выгодные цены',
        'about-brands': 'О брендах',
        
        // Слайды
        'motocross-title': 'ЭКИПИРОВКА ДЛЯ МОТОКРОССА',
        'motocross-description': 'Шлемы, защита, форма и аксессуары от ведущих мировых брендов',
        'ufc-title': 'ОДЕЖДА ДЛЯ UFC',
        'ufc-description': 'Специальная экипировка для смешанных единоборств от лучших брендов',
        'quality-title': 'ТОЛЬКО КАЧЕСТВЕННЫЕ ТОВАРЫ',
        'quality-description': 'Мы тщательно отбираем продукцию для наших клиентов. Гарантия подлинности и надежности.',
        
        // Особенности
        'key-features': 'Ключевые свойства:',
        'feature-1': 'Прочность каркаса',
        'feature-2': 'Система вентиляции',
        'feature-3': 'Современный дизайн',
        'feature-4': 'Легкий вес',
        'feature-5': 'Сертификация качества',
        
        // UFC особенности
        'ufc-features': 'Особенности:',
        'ufc-feature-1': 'Дышащие материалы',
        'ufc-feature-2': 'Максимальная подвижность',
        'ufc-feature-3': 'Прочность и износостойкость',
        'ufc-feature-4': 'Специальная защита',
        'ufc-feature-5': 'Стильный дизайн',
        
        // Гарантии
        'our-guarantees': 'Наши гарантии:',
        'guarantee-1': '100% оригинальная продукция',
        'guarantee-2': 'Сертификаты качества',
        'guarantee-3': 'Профессиональный подбор',
        'guarantee-4': 'Техническая поддержка',
        'guarantee-5': 'Гарантия возврата',
        'about-guarantees': 'О гарантиях',
        
        // Секции
        'our-advantages-section': 'Наши преимущества',
        'our-brands': 'Наши бренды',
        'popular-products': 'Популярные товары',
        'motocross-equipment': 'Экипировка для мотокросса',
        'ufc-clothing': 'Одежда для UFC',
        'favorites': 'Избранное',
        'cart': 'Корзина',
        'personal-cabinet': 'Личный кабинет',
        'search-results': 'Результаты поиска:',
        'found-products': 'Найдено товаров:',
        
        // Преимущества детально
        'fast-delivery': 'Быстрая доставка',
        'fast-delivery-desc': 'Доставляем заказы по всей стране в кратчайшие сроки от 1 дня',
        'quality-guarantee': 'Гарантия качества',
        'quality-guarantee-desc': 'Только оригинальная продукция от ведущих мировых брендов',
        'professional-support': 'Профессиональная поддержка',
        'professional-support-desc': 'Консультации по подбору экипировки от опытных специалистов',
        'easy-return': 'Легкий возврат',
        'easy-return-desc': 'Удобный возврат товара в течение 30 дней без лишних вопросов',
        
        // Эпический баннер
        'city': 'Ростов-на-Дону',
        'epic-tagline': 'Профессиональная экипировка для настоящих чемпионов',
        
        // Футер
        'footer-description': 'Интернет-магазин профессиональной экипировки для мотокросса и UFC. Мы предлагаем только качественные товары от проверенных брендов.',
        'sections': 'Разделы',
        'information': 'Информация',
        'payment-methods': 'Способы оплаты',
        'warranty-returns': 'Гарантии и возвраты',
        'copyright': '© 2023 M.Geox. Все права защищены.',
        
        // Кнопки
        'more-details': 'Подробнее',
        'add-to-cart': 'В корзину',
        'add-to-favorites': 'В избранное',
        'buy-now': 'Купить сейчас',
        
        // Общие
        'loading': 'Загрузка...',
        'error': 'Ошибка',
        'success': 'Успешно',
        'close': 'Закрыть',
        'save': 'Сохранить',
        'cancel': 'Отмена'
    },
    en: {
        // Navigation
        'home': 'Home',
        'motocross': 'Motocross',
        'ufc': 'UFC',
        'delivery': 'Delivery',
        'payment': 'Payment',
        'about': 'About',
        'news': 'News',
        'contacts': 'Contacts',
        
        // Home page
        'hero-title': 'M.Geox - Professional Equipment',
        'hero-description': 'Best brands for motocross and UFC. Quality proven by professionals.',
        'view-catalog': 'View Catalog',
        'our-advantages': 'Our Advantages:',
        'advantage-1': 'Only original brands',
        'advantage-2': 'Professional consultations',
        'advantage-3': 'Quality guarantee',
        'advantage-4': 'Fast delivery',
        'advantage-5': 'Competitive prices',
        'about-brands': 'About Brands',
        
        // Slides
        'motocross-title': 'MOTOCROSS EQUIPMENT',
        'motocross-description': 'Helmets, protection, uniforms and accessories from leading world brands',
        'ufc-title': 'UFC CLOTHING',
        'ufc-description': 'Special equipment for mixed martial arts from the best brands',
        'quality-title': 'ONLY QUALITY PRODUCTS',
        'quality-description': 'We carefully select products for our customers. Guarantee of authenticity and reliability.',
        
        // Features
        'key-features': 'Key Features:',
        'feature-1': 'Frame strength',
        'feature-2': 'Ventilation system',
        'feature-3': 'Modern design',
        'feature-4': 'Lightweight',
        'feature-5': 'Quality certification',
        
        // UFC Features
        'ufc-features': 'Features:',
        'ufc-feature-1': 'Breathable materials',
        'ufc-feature-2': 'Maximum mobility',
        'ufc-feature-3': 'Durability and wear resistance',
        'ufc-feature-4': 'Special protection',
        'ufc-feature-5': 'Stylish design',
        
        // Guarantees
        'our-guarantees': 'Our Guarantees:',
        'guarantee-1': '100% original products',
        'guarantee-2': 'Quality certificates',
        'guarantee-3': 'Professional selection',
        'guarantee-4': 'Technical support',
        'guarantee-5': 'Return guarantee',
        'about-guarantees': 'About Guarantees',
        
        // Sections
        'our-advantages-section': 'Our Advantages',
        'our-brands': 'Our Brands',
        'popular-products': 'Popular Products',
        'motocross-equipment': 'Motocross Equipment',
        'ufc-clothing': 'UFC Clothing',
        'favorites': 'Favorites',
        'cart': 'Cart',
        'personal-cabinet': 'Personal Cabinet',
        'search-results': 'Search Results:',
        'found-products': 'Products Found:',
        
        // Advantages detailed
        'fast-delivery': 'Fast Delivery',
        'fast-delivery-desc': 'We deliver orders throughout the country in the shortest time from 1 day',
        'quality-guarantee': 'Quality Guarantee',
        'quality-guarantee-desc': 'Only original products from leading world brands',
        'professional-support': 'Professional Support',
        'professional-support-desc': 'Equipment selection consultations from experienced specialists',
        'easy-return': 'Easy Return',
        'easy-return-desc': 'Convenient product return within 30 days without unnecessary questions',
        
        // Epic banner
        'city': 'Rostov-on-Don',
        'epic-tagline': 'Professional equipment for real champions',
        
        // Footer
        'footer-description': 'Online store of professional equipment for motocross and UFC. We offer only quality products from trusted brands.',
        'sections': 'Sections',
        'information': 'Information',
        'payment-methods': 'Payment Methods',
        'warranty-returns': 'Warranties and Returns',
        'copyright': '© 2023 M.Geox. All rights reserved.',
        
        // Buttons
        'more-details': 'More Details',
        'add-to-cart': 'Add to Cart',
        'add-to-favorites': 'Add to Favorites',
        'buy-now': 'Buy Now',
        
        // User actions
        'search-placeholder': 'Search catalog...',
        'favorites': 'Favorites',
        'cart': 'Cart',
        'login': 'Login',
        'profile': 'Profile',
        'orders': 'Orders',
        'my-reviews': 'My Reviews',
        'logout': 'Logout',
        
        // Product cards
        'brand': 'Brand',
        'color': 'Color',
        'size': 'Size',
        'in-cart': 'In Cart',
        'add-to-cart-btn': 'Add to Cart',
        'remove-from-cart': 'Remove from Cart',
        'add-to-favorites-btn': 'Add to Favorites',
        'remove-from-favorites': 'Remove from Favorites',
        
        // Modals
        'delivery': 'Delivery',
        'general-terms': 'General Terms',
        'delivery-terms': 'Delivery method, cost and time are agreed with the manager when placing an order.',
        'important': 'IMPORTANT',
        'delivery-important': 'Clarify technical parameters and performance characteristics of equipment BEFORE purchase. It is not the couriers\' responsibility to advise customers on purchased goods.',
        'product-check': 'Product Check on Delivery',
        'check-instructions': 'During delivery, it is recommended to immediately inspect the product and check:',
        'check-1': 'Completeness',
        'check-2': 'Product functionality',
        'check-3': 'Product compliance with what was ordered',
        'delivery-address': 'Delivery Address',
        'address-info': 'Delivery is carried out to the address specified when placing an order in the online store. After registration, the manager will contact the specified phone number to clarify the address and time.',
        'address-change': 'If the delivery address changes after the purchased goods are shipped, the waiting time for the goods may increase.',
        'payment-methods': 'Payment Methods',
        'supported-payment-systems': 'Supported Payment Systems',
        
        // Notifications
        'product-added-to-cart': 'Product added to cart',
        'product-removed-from-cart': 'Product removed from cart',
        'product-added-to-favorites': 'Product added to favorites',
        'product-removed-from-favorites': 'Product removed from favorites',
        'cart-cleared': 'Cart cleared',
        'favorites-cleared': 'Favorites cleared',
        'order-placed': 'Order placed successfully',
        'review-added': 'Review added successfully',
        'login-success': 'Login successful',
        'logout-success': 'Logout successful',
        'registration-success': 'Registration successful',
        'profile-updated': 'Profile updated',
        'password-changed': 'Password changed',
        'search-results': 'Search Results',
        'found-products': 'Found products',
        'no-products-found': 'No products found',
        'empty-cart': 'Your cart is empty',
        'empty-favorites': 'Your favorites are empty',
        'empty-search': 'No products found for your search',
        
        // Footer
        'footer-description': 'Online store of professional equipment for motocross and UFC. We offer only quality products from trusted brands.',
        'sections': 'Sections',
        'information': 'Information',
        'payment-methods': 'Payment Methods',
        'warranty-returns': 'Warranties and Returns',
        'copyright': '© 2023 M.Geox. All rights reserved.',
        
        // General
        'loading': 'Loading...',
        'error': 'Error',
        'success': 'Success',
        'close': 'Close',
        'save': 'Save',
        'cancel': 'Cancel'
    }
};

// Текущий язык
let currentLanguage = 'ru';

// Функция переключения языка
function switchLanguage(lang) {
    currentLanguage = lang;
    
    // Обновляем активную кнопку
    document.querySelectorAll('.language-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`lang-${lang}`).classList.add('active');
    
    // Переводим все элементы с data-translate
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
    
    // Переводим placeholder для поиска
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        const placeholderKey = searchInput.getAttribute('data-translate-placeholder');
        if (placeholderKey && translations[currentLanguage][placeholderKey]) {
            searchInput.placeholder = translations[currentLanguage][placeholderKey];
        }
    }
    
    // Сохраняем выбранный язык
    localStorage.setItem('selectedLanguage', lang);
    
    // Обновляем дату и время на новом языке
    updateClockLanguage();
}

// Функция обновления часов на новом языке
function updateClockLanguage() {
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const now = new Date();
        const days = currentLanguage === 'ru' 
            ? ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота']
            : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const months = currentLanguage === 'ru'
            ? ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 
               'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
            : ['January', 'February', 'March', 'April', 'May', 'June',
               'July', 'August', 'September', 'October', 'November', 'December'];
        
        const dayName = days[now.getDay()];
        const day = now.getDate();
        const month = months[now.getMonth()];
        const year = now.getFullYear();
        
        dateElement.textContent = `${dayName}, ${day} ${month} ${year}`;
    }
}

// Инициализация языковой системы
function initLanguageSystem() {
    // Получаем сохраненный язык или используем русский по умолчанию
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'ru';
    
    // Устанавливаем активную кнопку
    document.getElementById(`lang-${savedLanguage}`).classList.add('active');
    
    // Переключаем на сохраненный язык
    switchLanguage(savedLanguage);
    
    // Добавляем обработчики для кнопок переключения языка
    document.querySelectorAll('.language-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            switchLanguage(lang);
        });
    });
}

// Инициализируем языковую систему при загрузке страницы
document.addEventListener('DOMContentLoaded', initLanguageSystem);

// Функция для показа модального окна брендов
function showBrandsModal() {
    // Можно создать модальное окно с брендами или перенаправить в раздел
    showSection('motocross');
    showNotification('Переходим в раздел Мотокросс', 'info');
}

// Функция для работы кнопок "Подробнее"
function setupDetailButtons() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-secondary')) {
            const section = e.target.getAttribute('data-section');
            if (section) {
                showSection(section);
                showNotification(currentLanguage === 'ru' ? `Переходим в раздел ${section.toUpperCase()}` : `Going to ${section.toUpperCase()} section`, 'info');
            }
        }
    });
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    setupDetailButtons();
});

// Функция для прокрутки к брендам
function scrollToBrands() {
    const brandsSection = document.querySelector('.brands-grid');
    if (brandsSection) {
        brandsSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'center'
        });
    }
}

// Функция открытия модального окна материалов
function openMaterialsModal(type) {
    let modalId;
    if (type === 'motocross') {
        modalId = 'motocross-materials-modal';
    } else if (type === 'ufc') {
        modalId = 'ufc-materials-modal';
    }
    
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        // Убираем блокировку прокрутки
        // document.body.style.overflow = 'hidden';
    }
}

// Функция открытия модального окна гарантий
function openWarrantyModal() {
    const modal = document.getElementById('warranty-modal');
    if (modal) {
        modal.style.display = 'block';
        // Убираем блокировку прокрутки
        // document.body.style.overflow = 'hidden';
    }
}

// Обновленная функция для кнопок "Смотреть каталог"
document.addEventListener('DOMContentLoaded', function() {
    // Обработчики для кнопок "Смотреть каталог"
    document.querySelectorAll('.btn-primary[data-section]').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
        });
    });
});

// === ФУНКЦИИ ДЛЯ КНОПКИ "ПОДЕЛИТЬСЯ" ===
let currentProductToShare = null;
let isSharingSite = false;

function openShareModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentProductToShare = product;
    isSharingSite = false;
    const overlay = document.getElementById('shareOverlay');
    if (overlay) {
        overlay.classList.add('active');
    }
}

function openShareSiteModal() {
    currentProductToShare = null;
    isSharingSite = true;
    const overlay = document.getElementById('shareOverlay');
    if (overlay) {
        overlay.classList.add('active');
    }
}

function closeShareModal() {
    const overlay = document.getElementById('shareOverlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
    currentProductToShare = null;
    isSharingSite = false;
}

function shareToSocial(socialType) {
    let productUrl = '';
    let shareText = '';
    
    if (isSharingSite) {
        // Делимся сайтом
        productUrl = window.location.origin + window.location.pathname;
        shareText = 'M.Geox - Профессиональная экипировка для мотокросса и UFC. Лучшие бренды и качество!';
    } else if (currentProductToShare) {
        // Делимся товаром
        productUrl = `${window.location.origin}${window.location.pathname}?product=${currentProductToShare.id}`;
        const productName = currentProductToShare.name;
        const productPrice = currentProductToShare.price;
        shareText = `Посмотрите на ${productName} всего за ${productPrice}₽ на M.Geox!`;
    } else {
        return;
    }
    
    let shareUrl = '';
    
    switch(socialType) {
        case 'vk':
            shareUrl = `https://vk.com/share.php?url=${encodeURIComponent(productUrl)}&title=${encodeURIComponent(shareText)}`;
            break;
        case 'telegram':
            shareUrl = `https://t.me/share/url?url=${encodeURIComponent(productUrl)}&text=${encodeURIComponent(shareText)}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + productUrl)}`;
            break;
        case 'viber':
            shareUrl = `viber://forward?text=${encodeURIComponent(shareText + ' ' + productUrl)}`;
            break;
        case 'copy':
            navigator.clipboard.writeText(productUrl).then(() => {
                showNotification('Ссылка скопирована в буфер обмена!', 'success');
            });
            closeShareModal();
            return;
        case 'email':
            shareUrl = `mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(productUrl)}`;
            break;
        default:
            return;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
        closeShareModal();
    }
}

// Инициализация обработчиков для модального окна поделиться
document.addEventListener('DOMContentLoaded', function() {
    // Обработчик закрытия модального окна по кнопке
    const closeBtn = document.getElementById('closeShareModal');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeShareModal);
    }
    
    // Обработчик закрытия модального окна по клику на overlay
    const overlay = document.getElementById('shareOverlay');
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                closeShareModal();
            }
        });
    }
    
    // Обработчики для кнопок соцсетей
    document.querySelectorAll('.share-social-item').forEach(item => {
        item.addEventListener('click', function() {
            const socialType = this.getAttribute('data-share');
            shareToSocial(socialType);
        });
    });
});


// --- 75 ПОПУЛЯРНЫХ ГОРОДОВ РОССИИ ---
const CITY_LIST = [
    "Москва", "Санкт-Петербург", "Новосибирск", "Екатеринбург", "Казань", "Нижний Новгород", "Челябинск", "Самара", "Омск", "Ростов-на-Дону",
    "Уфа", "Красноярск", "Пермь", "Воронеж", "Волгоград", "Краснодар", "Саратов", "Тюмень", "Тольятти", "Ижевск",
    "Барнаул", "Ульяновск", "Иркутск", "Хабаровск", "Ярославль", "Владивосток", "Махачкала", "Томск", "Оренбург", "Кемерово",
    "Новокузнецк", "Рязань", "Астрахань", "Набережные Челны", "Пенза", "Киров", "Липецк", "Балашиха", "Чебоксары", "Калининград",
    "Тула", "Курск", "Ставрополь", "Севастополь", "Сочи", "Улан-Удэ", "Тверь", "Магнитогорск", "Иваново", "Брянск",
    "Белгород", "Сургут", "Владимир", "Нижний Тагил", "Архангельск", "Чита", "Калуга", "Симферополь", "Смоленск", "Волжский",
    "Курган", "Орёл", "Череповец", "Вологда", "Саранск", "Владикавказ", "Якутск", "Мурманск", "Подольск", "Тамбов",
    "Грозный", "Стерлитамак", "Петрозаводск", "Кострома", "Нижневартовск"
].sort();

// --- ТИПЫ ЖИВОТНЫХ ---
const PET_TYPES = [
    { id: 'all', name: 'Все', icon: 'fas fa-paw' },
    { id: 'dog', name: 'Собаки', icon: 'fas fa-dog' },
    { id: 'cat', name: 'Кошки', icon: 'fas fa-cat' },
    { id: 'bird', name: 'Птицы', icon: 'fas fa-dove' },
    { id: 'rodent', name: 'Грызуны', icon: 'fas fa-otter' },
    { id: 'fish', name: 'Рыбы', icon: 'fas fa-fish' }
];

// --- ГЕНЕРАТОРЫ СЛУЧАЙНЫХ ДАННЫХ ---
const NICKNAMES = ['Max', 'Luna', 'Charlie', 'Bella', 'Lucy', 'Cooper', 'Daisy', 'Milo', 'Zoe', 'Rocky', 'Lily', 'Buddy', 'Coco', 'Bear', 'Molly', 'Tucker', 'Sadie', 'Leo', 'Chloe', 'Jack', 'Stella', 'Jake', 'Maggie', 'Duke', 'Sophie', 'Winston', 'Bailey', 'Harley', 'Nala', 'Zeus', 'Lola', 'Oscar', 'Penny', 'Rex', 'Ruby', 'Teddy', 'Rosie', 'Simba', 'Ellie', 'Bentley', 'Mia', 'Oliver', 'Zara', 'Toby', 'Ginger', 'Murphy', 'Pepper', 'Sam', 'Cleo', 'Rusty'];

const DOG_BREEDS = ['Немецкая овчарка', 'Лабрадор', 'Хаски', 'Корги', 'Джек-рассел', 'Мопс', 'Бульдог', 'Доберман', 'Ротвейлер', 'Пудель'];
const CAT_BREEDS = ['Мейн-кун', 'Сиамская', 'Британская', 'Сфинкс', 'Персидская', 'Бенгальская', 'Русская голубая', 'Шотландская', 'Абиссинская', 'Ориентал'];
const BIRD_BREEDS = ['Волнистый попугай', 'Корелла', 'Жако', 'Ара', 'Какаду', 'Неразлучник', 'Амазон', 'Канарейка', 'Зяблик', 'Розелла'];
const RODENT_BREEDS = ['Сирийский хомяк', 'Морская свинка', 'Шиншилла', 'Дегу', 'Кролик', 'Крыса', 'Мышь', 'Бурундук', 'Соня', 'Джунгарский хомяк'];
const FISH_BREEDS = ['Золотая рыбка', 'Гуппи', 'Скалярия', 'Гурами', 'Меченосец', 'Тернеция', 'Данио', 'Барбус', 'Петушок', 'Неон'];

function getRandomBreed(type) {
    const breeds = { dog: DOG_BREEDS, cat: CAT_BREEDS, bird: BIRD_BREEDS, rodent: RODENT_BREEDS, fish: FISH_BREEDS };
    const list = breeds[type] || DOG_BREEDS;
    return list[Math.floor(Math.random() * list.length)];
}

function getRandomNickname() {
    return NICKNAMES[Math.floor(Math.random() * NICKNAMES.length)] + Math.floor(Math.random() * 100);
}

function getRandomAvatar() {
    const avatars = [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200',
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200',
        'https://images.unsplash.com/photo-1531427186602-0a595a9d9f4f?w=200',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200'
    ];
    return avatars[Math.floor(Math.random() * avatars.length)];
}

function getRandomPhone() {
    return `+7 (9${Math.floor(Math.random()*100).toString().padStart(2,'0')}) ${Math.floor(Math.random()*1000).toString().padStart(3,'0')}-${Math.floor(Math.random()*100).toString().padStart(2,'0')}-${Math.floor(Math.random()*100).toString().padStart(2,'0')}`;
}

function getRandomEmail() {
    const domains = ['gmail.com', 'mail.ru', 'yandex.ru', 'hotmail.com'];
    return `${NICKNAMES[Math.floor(Math.random()*NICKNAMES.length)].toLowerCase()}${Math.floor(Math.random()*100)}@${domains[Math.floor(Math.random()*domains.length)]}`;
}

// --- БАЗА ДАННЫХ ---
const DB = {
    init() {
        if (!localStorage.getItem('pet_users')) localStorage.setItem('pet_users', JSON.stringify([]));
        if (!localStorage.getItem('pet_pets')) {
            const pets = [
                // --- 5 СОБАК ---
                { id: 1, name: 'Бадди', breed: 'Лабрадор', age: 3, weight: 28.5, description: 'Энергичный и дружелюбный, обожает апорт и долгие прогулки', img: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400', type: 'dog', owner: 'owner_1', ownerType: 'person', ownerName: 'Анна С.', ownerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200', ownerReviews: 12, ownerCity: 'Москва', ownerContact: '+7 (916) 123-45-67', city: 'Москва', forFoster: false },
                { id: 2, name: 'Рекс', breed: 'Немецкая овчарка', age: 5, weight: 35.0, description: 'Умный и преданный, отлично ладит с детьми, нуждается в активном хозяине', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyVFPaRih_Ad543vUpTrKQK2nCrZ0rSny91Q&s', type: 'dog', owner: 'owner_2', ownerType: 'shelter', ownerName: 'Приют "Верный друг"', ownerAvatar: 'https://images.unsplash.com/photo-1531427186602-0a595a9d9f4f?w=200', ownerReviews: 87, ownerCity: 'Санкт-Петербург', ownerContact: 'info@verny-drug.ru', city: 'Санкт-Петербург', forFoster: true },
                { id: 3, name: 'Лола', breed: 'Корги', age: 2, weight: 11.0, description: 'Жизнерадостная и ласковая, отлично подходит для квартиры, любит играть', img: 'https://s3.pet-yes.com/files/64c8d01b86dcf/91c8edfa9cdaa5e52bd433aa73b8af35.png', type: 'dog', owner: 'owner_3', ownerType: 'person', ownerName: 'Иван П.', ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200', ownerReviews: 5, ownerCity: 'Екатеринбург', ownerContact: '+7 (922) 123-45-67', city: 'Екатеринбург', forFoster: false },
                { id: 4, name: 'Тайсон', breed: 'Хаски', age: 4, weight: 24.0, description: 'Независимый и умный, с красивыми голубыми глазами, требует длительных прогулок', img: 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=400', type: 'dog', owner: 'owner_4', ownerType: 'person', ownerName: 'Ольга К.', ownerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200', ownerReviews: 8, ownerCity: 'Новосибирск', ownerContact: '+7 (913) 123-45-67', city: 'Новосибирск', forFoster: true },
                { id: 5, name: 'Молли', breed: 'Мопс', age: 6, weight: 8.5, description: 'Спокойная и ласковая собака-компаньон, обожает лежать на коленях', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv_gpRxdQq4v7pAl9ofZk_iLZmPsR4li7Yfw&s', type: 'dog', owner: 'owner_5', ownerType: 'shelter', ownerName: 'Приют "Лапка"', ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200', ownerReviews: 112, ownerCity: 'Казань', ownerContact: 'lapka.priut@mail.ru', city: 'Казань', forFoster: false },

                // --- 5 КОШЕК ---
                { id: 6, name: 'Симба', breed: 'Мейн-кун', age: 2, weight: 9.5, description: 'Величественный и добрый кот, очень пушистый и любит внимание', img: 'https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?w=400', type: 'cat', owner: 'owner_6', ownerType: 'person', ownerName: 'Мария С.', ownerAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200', ownerReviews: 3, ownerCity: 'Нижний Новгород', ownerContact: '+7 (920) 123-45-67', city: 'Нижний Новгород', forFoster: false },
                { id: 7, name: 'Луна', breed: 'Британская', age: 4, weight: 6.0, description: 'Спокойная и независимая кошка с плюшевой шерстью, идеальна для квартиры', img: 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400', type: 'cat', owner: 'owner_7', ownerType: 'shelter', ownerName: 'Приют "Котопёс"', ownerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200', ownerReviews: 65, ownerCity: 'Самара', ownerContact: 'kotopes@yandex.ru', city: 'Самара', forFoster: true },
                { id: 8, name: 'Багира', breed: 'Бенгальская', age: 3, weight: 7.0, description: 'Активная и грациозная, с леопардовым окрасом, любит лазать и играть', img: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400', type: 'cat', owner: 'owner_8', ownerType: 'person', ownerName: 'Алексей В.', ownerAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200', ownerReviews: 7, ownerCity: 'Омск', ownerContact: '+7 (950) 123-45-67', city: 'Омск', forFoster: false },
                { id: 9, name: 'Соня', breed: 'Персидская', age: 7, weight: 5.5, description: 'Очень спокойная и ласковая, любит, когда её расчёсывают и гладят', img: 'https://images.unsplash.com/photo-1571566882372-1598d88abd90?w=400', type: 'cat', owner: 'owner_9', ownerType: 'shelter', ownerName: 'Приют "Добрые руки"', ownerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200', ownerReviews: 78, ownerCity: 'Ростов-на-Дону', ownerContact: 'dobrye-ruki@gmail.com', city: 'Ростов-на-Дону', forFoster: true },
                { id: 10, name: 'Оскар', breed: 'Шотландская', age: 1, weight: 4.0, description: 'Игривый и любопытный котёнок, быстро привыкает к новому дому', img: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400', type: 'cat', owner: 'owner_10', ownerType: 'person', ownerName: 'Дарья Л.', ownerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200', ownerReviews: 2, ownerCity: 'Уфа', ownerContact: 'darya.l@mail.ru', city: 'Уфа', forFoster: false },

                // --- 5 ПТИЦ ---
                { id: 11, name: 'Кеша', breed: 'Волнистый попугай', age: 2, weight: 0.04, description: 'Разговорчивый и весёлый, может выучить несколько слов, любит игрушки', img: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400', type: 'bird', owner: 'owner_11', ownerType: 'person', ownerName: 'Сергей И.', ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200', ownerReviews: 4, ownerCity: 'Челябинск', ownerContact: '+7 (912) 123-45-67', city: 'Челябинск', forFoster: false },
                { id: 12, name: 'Рикки', breed: 'Корелла', age: 3, weight: 0.09, description: 'Ручной и ласковый попугай с хохолком, любит сидеть на плече', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSojXqqa7BcPDv53VU6Z5pbLJgXYQ6sla04Wg&s', type: 'bird', owner: 'owner_12', ownerType: 'shelter', ownerName: 'Приют "Зоодом"', ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200', ownerReviews: 43, ownerCity: 'Красноярск', ownerContact: 'zoodom24@mail.ru', city: 'Красноярск', forFoster: true },
                { id: 13, name: 'Гоша', breed: 'Жако', age: 10, weight: 0.4, description: 'Очень умный попугай-долгожитель, отлично имитирует звуки и речь', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTuQhULtwFI00qak4RMgFcR6nXhhtjvWeRDQ&s', type: 'bird', owner: 'owner_13', ownerType: 'person', ownerName: 'Татьяна М.', ownerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200', ownerReviews: 9, ownerCity: 'Воронеж', ownerContact: '+7 (903) 123-45-67', city: 'Воронеж', forFoster: false },
                { id: 14, name: 'Чика', breed: 'Канарейка', age: 1, weight: 0.02, description: 'Прекрасный певец с красивым жёлтым оперением, радует по утрам', img: 'https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=400', type: 'bird', owner: 'owner_14', ownerType: 'person', ownerName: 'Елена В.', ownerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200', ownerReviews: 6, ownerCity: 'Краснодар', ownerContact: 'elena.v@yandex.ru', city: 'Краснодар', forFoster: false },
                { id: 15, name: 'Коко', breed: 'Неразлучник', age: 2, weight: 0.05, description: 'Пара неразлучников, очень дружные и активные, ищут заботливые руки', img: 'https://images.unsplash.com/photo-1522858547137-f1dcec554f55?w=400', type: 'bird', owner: 'owner_15', ownerType: 'shelter', ownerName: 'Приют "Верный друг"', ownerAvatar: 'https://images.unsplash.com/photo-1531427186602-0a595a9d9f4f?w=200', ownerReviews: 87, ownerCity: 'Санкт-Петербург', ownerContact: 'info@verny-drug.ru', city: 'Санкт-Петербург', forFoster: true },

                // --- 5 ГРЫЗУНОВ ---
                { id: 16, name: 'Пушистик', breed: 'Сирийский хомяк', age: 1, weight: 0.15, description: 'Милый и ручной, любит бегать в колесе и прятать еду за щёки', img: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400', type: 'rodent', owner: 'owner_16', ownerType: 'person', ownerName: 'Никита Ф.', ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200', ownerReviews: 1, ownerCity: 'Волгоград', ownerContact: '+7 (905) 123-45-67', city: 'Волгоград', forFoster: false },
                { id: 17, name: 'Буся', breed: 'Морская свинка', age: 2, weight: 0.9, description: 'Общительная и спокойная, издаёт забавные звуки, любит овощи и сено', img: 'https://zoocenter58.ru/u/ckupload/files/s1200%20%282%29.jpg', type: 'rodent', owner: 'owner_17', ownerType: 'person', ownerName: 'Светлана Д.', ownerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200', ownerReviews: 3, ownerCity: 'Саратов', ownerContact: 'sveta.d@mail.ru', city: 'Саратов', forFoster: true },
                { id: 18, name: 'Шустрик', breed: 'Шиншилла', age: 5, weight: 0.6, description: 'Мягкая и любопытная, обожает песочные ванны и прыгать по полкам', img: 'https://zoopark-rostov.ru/images/photo/Шиншилла_1.jpg', type: 'rodent', owner: 'owner_18', ownerType: 'shelter', ownerName: 'Приют "Зоодом"', ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200', ownerReviews: 43, ownerCity: 'Красноярск', ownerContact: 'zoodom24@mail.ru', city: 'Красноярск', forFoster: false },
                { id: 19, name: 'Снежок', breed: 'Кролик', age: 2, weight: 2.5, description: 'Белый и пушистый, с висячими ушами, очень ласковый и любит сидеть на ручках', img: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400', type: 'rodent', owner: 'owner_19', ownerType: 'person', ownerName: 'Андрей Б.', ownerAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200', ownerReviews: 8, ownerCity: 'Тюмень', ownerContact: '+7 (912) 345-67-89', city: 'Тюмень', forFoster: true },
                { id: 20, name: 'Лариска', breed: 'Крыса', age: 1, weight: 0.35, description: 'Умная и ручная девочка, отлично обучается трюкам, очень чистоплотная', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp1nfKfsBkHGiSCJI84qn2CgJQqcjbHFS3hw&s', type: 'rodent', owner: 'owner_20', ownerType: 'shelter', ownerName: 'Приют "Лапка"', ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200', ownerReviews: 112, ownerCity: 'Казань', ownerContact: 'lapka.priut@mail.ru', city: 'Казань', forFoster: false },

                // --- 5 РЫБОК ---
                { id: 21, name: 'Золотинка', breed: 'Золотая рыбка', age: 1, weight: 0.02, description: 'Классическая золотая рыбка с яркой чешуёй, неприхотлива в уходе', img: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=400', type: 'fish', owner: 'owner_21', ownerType: 'person', ownerName: 'Ирина Г.', ownerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200', ownerReviews: 2, ownerCity: 'Ижевск', ownerContact: 'irina.g@yandex.ru', city: 'Ижевск', forFoster: false },
                { id: 22, name: 'Неон', breed: 'Неон', age: 1, weight: 0.001, description: 'Стайка из 5 неонов с яркой светящейся полоской, украсят любой аквариум', img: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=400', type: 'fish', owner: 'owner_22', ownerType: 'person', ownerName: 'Павел С.', ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200', ownerReviews: 5, ownerCity: 'Барнаул', ownerContact: '+7 (903) 123-45-67', city: 'Барнаул', forFoster: true },
                { id: 23, name: 'Скалярия', breed: 'Скалярия', age: 2, weight: 0.03, description: 'Грациозная и величественная рыбка с длинными плавниками, мирная', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6KOoyW8mZ7TI5BzRF8YfueIH_InqYIXFoVw&s', type: 'fish', owner: 'owner_23', ownerType: 'shelter', ownerName: 'Приют "Котопёс"', ownerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200', ownerReviews: 65, ownerCity: 'Самара', ownerContact: 'kotopes@yandex.ru', city: 'Самара', forFoster: false },
                { id: 24, name: 'Бетта', breed: 'Петушок', age: 1, weight: 0.005, description: 'Яркий синий петушок с роскошным хвостом, содержать одного', img: 'https://irecommend.ru/sites/default/files/imagecache/copyright1/user-images/69199/WJYqNTS2IWDCTmWPIEuQ.jpg', type: 'fish', owner: 'owner_24', ownerType: 'person', ownerName: 'Юлия М.', ownerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200', ownerReviews: 4, ownerCity: 'Ульяновск', ownerContact: 'yulia.m@mail.ru', city: 'Ульяновск', forFoster: false },
                { id: 25, name: 'Гуппи', breed: 'Гуппи', age: 1, weight: 0.002, description: 'Стайка разноцветных гуппи, очень активные и живородящие, легко размножаются', img: 'https://aquarium-style.ru/media/zoo/images/A5p99_141389fdda74f1120bcbc09c9ef2248a.png', type: 'fish', owner: 'owner_25', ownerType: 'shelter', ownerName: 'Приют "Добрые руки"', ownerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200', ownerReviews: 78, ownerCity: 'Ростов-на-Дону', ownerContact: 'dobrye-ruki@gmail.com', city: 'Ростов-на-Дону', forFoster: true }
            ];
            localStorage.setItem('pet_pets', JSON.stringify(pets));
        }
        if (!localStorage.getItem('pet_favorites')) localStorage.setItem('pet_favorites', JSON.stringify({}));
        if (!localStorage.getItem('pet_chats')) localStorage.setItem('pet_chats', JSON.stringify({}));
        if (!localStorage.getItem('pet_reviews')) localStorage.setItem('pet_reviews', JSON.stringify({}));
        if (!localStorage.getItem('pet_currentUser')) localStorage.setItem('pet_currentUser', JSON.stringify(null));
        if (!localStorage.getItem('pet_theme')) localStorage.setItem('pet_theme', 'light');
        if (!localStorage.getItem('pet_avatars')) localStorage.setItem('pet_avatars', JSON.stringify({}));
    },
    getUsers() { return JSON.parse(localStorage.getItem('pet_users')); },
    saveUser(user) { const users = this.getUsers(); users.push(user); localStorage.setItem('pet_users', JSON.stringify(users)); },
    updateUser(identifier, updates) {
        const users = this.getUsers();
        const idx = users.findIndex(u => u.email === identifier || u.phone === identifier);
        if (idx !== -1) { users[idx] = { ...users[idx], ...updates }; localStorage.setItem('pet_users', JSON.stringify(users)); if (DB.getCurrentUser()?.email === identifier || DB.getCurrentUser()?.phone === identifier) DB.setCurrentUser(users[idx]); }
    },
    findUser(login, password) { return this.getUsers().find(u => (u.email === login || u.phone === login) && u.password === password); },
    findUserByEmailOrPhone(login) { return this.getUsers().find(u => u.email === login || u.phone === login); },
    getPets() { return JSON.parse(localStorage.getItem('pet_pets')); },
    addPet(pet) { const pets = this.getPets(); pet.id = Date.now(); pets.push(pet); localStorage.setItem('pet_pets', JSON.stringify(pets)); },
    updatePet(petId, updates) {
        const pets = this.getPets();
        const idx = pets.findIndex(p => p.id === petId);
        if (idx !== -1) { pets[idx] = { ...pets[idx], ...updates }; localStorage.setItem('pet_pets', JSON.stringify(pets)); }
    },
    getUserPets(userId) { return this.getPets().filter(p => p.owner === userId); },
    deletePet(petId) {
        const pets = this.getPets().filter(p => p.id !== petId);
        localStorage.setItem('pet_pets', JSON.stringify(pets));
        const favs = this.getFavorites();
        for (const uid in favs) favs[uid] = favs[uid].filter(id => id !== petId);
        localStorage.setItem('pet_favorites', JSON.stringify(favs));
    },
    getFavorites() { return JSON.parse(localStorage.getItem('pet_favorites')); },
    addFavorite(userId, petId) {
        const favs = this.getFavorites();
        if (!favs[userId]) favs[userId] = [];
        if (!favs[userId].includes(petId)) { favs[userId].push(petId); localStorage.setItem('pet_favorites', JSON.stringify(favs)); }
    },
    removeFavorite(userId, petId) {
        const favs = this.getFavorites();
        if (favs[userId]) { favs[userId] = favs[userId].filter(id => id !== petId); localStorage.setItem('pet_favorites', JSON.stringify(favs)); }
    },
    getUserFavorites(userId) { return this.getFavorites()[userId] || []; },
    isFavorite(userId, petId) { return this.getUserFavorites(userId).includes(petId); },
    getChats() { return JSON.parse(localStorage.getItem('pet_chats')); },
    saveChat(chatId, messages) { const chats = this.getChats(); chats[chatId] = messages; localStorage.setItem('pet_chats', JSON.stringify(chats)); },
    getUserChats(userId) {
        const chats = this.getChats();
        const userChats = [];
        for (const chatId in chats) {
            if (chatId.includes(userId) && chats[chatId].length > 0) {
                const petId = chatId.split('_').find(p => !p.includes('@') && !p.includes('+') && !p.includes('system'));
                const pet = this.getPets().find(p => p.id == petId);
                userChats.push({ chatId, pet, lastMessage: chats[chatId][chats[chatId].length - 1], messages: chats[chatId] });
            }
        }
        return userChats;
    },
    getReviews() { return JSON.parse(localStorage.getItem('pet_reviews') || '{}'); },
    addReview(ownerId, review) {
        const reviews = this.getReviews();
        if (!reviews[ownerId]) reviews[ownerId] = [];
        reviews[ownerId].push({ ...review, date: new Date().toLocaleDateString() });
        localStorage.setItem('pet_reviews', JSON.stringify(reviews));
    },
    getOwnerReviews(ownerId) { return this.getReviews()[ownerId] || []; },
    getCurrentUser() { return JSON.parse(localStorage.getItem('pet_currentUser')); },
    setCurrentUser(user) { localStorage.setItem('pet_currentUser', JSON.stringify(user)); },
    getTheme() { return localStorage.getItem('pet_theme') || 'light'; },
    setTheme(theme) { localStorage.setItem('pet_theme', theme); },
    getAvatars() { return JSON.parse(localStorage.getItem('pet_avatars') || '{}'); },
    saveAvatar(userId, avatarData) { const avatars = this.getAvatars(); avatars[userId] = avatarData; localStorage.setItem('pet_avatars', JSON.stringify(avatars)); },
    getAvatar(userId) { return this.getAvatars()[userId] || null; }
};

DB.init();
if (DB.getTheme() === 'dark') document.body.classList.add('dark-theme');

// --- Глобальное состояние ---
let currentPage = 'auth';
let currentPetIndex = 0;
let filteredPets = [];
let currentChatId = null;
let currentUser = DB.getCurrentUser();
let activeFilter = 'all';
let accountType = 'person';
let justRegisteredUser = null;
let editingPetId = null;
let isGuest = false;
let selectedPet = null;
let selectedOwner = null;

let registrationState = { step: 'name', name: '', birthdate: '', email: '', phone: '', password: '', city: '', street: '', description: '', shelterName: '' };

const app = document.getElementById('app');
const nav = document.getElementById('bottom-nav');

const GUEST_USER = { type: 'person', name: 'Гость', email: 'guest@guest.com', phone: '', city: 'Тула', description: '', isGuest: true };

function isValidEmail(email) { const allowed = ['gmail.com', 'mail.com', 'yandex.ru']; const parts = email.split('@'); return parts.length === 2 && allowed.includes(parts[1].toLowerCase()); }
function isValidPhone(phone) { return /^(\+7|8)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/.test(phone); }
function isValidNickname(name) { return name.length >= 4 && name.length <= 16 && !/^\d+$/.test(name); }
function isValidPassword(pass) { return pass.length >= 6; }
function isValidPetName(name) { return name && name.length >= 2 && name.length <= 20 && name[0] === name[0].toUpperCase(); }

function filterPets() {
    let pets = DB.getPets().filter(p => p.owner !== (currentUser?.email || currentUser?.phone));
    if (activeFilter !== 'all') pets = pets.filter(p => p.type === activeFilter);
    const userCity = currentUser?.city || 'Тула';
    pets = pets.map(p => ({ ...p, city: userCity, ownerCity: userCity }));
    return pets;
}

function render() {
    if (!currentUser) {
        nav.style.display = 'none';
        if (currentPage === 'register') renderRegistration();
        else if (currentPage === 'accountType') renderAccountType();
        else if (currentPage === 'welcome') renderWelcome();
        else renderAuth();
    } else {
        nav.style.display = 'flex';
        const pages = { home: renderHome, favorites: renderFavorites, myListings: renderMyListings, chats: renderChatsList, profile: renderProfile, chat: renderChat, createListing: renderCreateListing, editListing: renderEditListing, petDetail: renderPetDetail, ownerProfile: renderOwnerProfile };
        (pages[currentPage] || renderHome)();
    }
    updateNavActive();
    document.body.style.overflow = (currentPage === 'home' && currentUser) ? 'hidden' : '';
    app.style.overflow = (currentPage === 'home' && currentUser) ? 'hidden' : '';
}

function updateNavActive() { document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.page === currentPage)); }

function showConfirmModal(title, message, onConfirm) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `<div class="modal"><h3>${title}</h3><p>${message}</p><div class="modal-actions"><button class="btn-outline" id="modal-cancel">Отмена</button><button class="btn" id="modal-confirm">Выйти</button></div></div>`;
    document.body.appendChild(modal);
    document.getElementById('modal-cancel').onclick = () => modal.remove();
    document.getElementById('modal-confirm').onclick = () => { modal.remove(); onConfirm(); };
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
}

function renderWelcome() {
    const userName = justRegisteredUser?.name || justRegisteredUser?.shelterName || 'друг';
    app.innerHTML = `<div class="auth-container"><div class="auth-box"><div class="app-title">${userName}, рады тебя видеть!</div><p style="text-align:center;color:var(--text-secondary);margin:10px 0 30px;">Аккаунт создан</p><button class="btn" id="welcome-login-btn">Войти</button></div></div>`;
    document.getElementById('welcome-login-btn').onclick = () => { currentPage = 'auth'; justRegisteredUser = null; renderAuth(); };
}

function renderAuth() {
    app.innerHTML = `<div class="auth-container"><div class="auth-box"><div class="app-title">PetPick</div><button class="btn" id="login-btn">Войти</button><button class="btn btn-outline" id="create-profile-btn">Создать профиль</button><button class="btn btn-outline" id="guest-btn" style="margin-top:10px;border-color:var(--text-secondary);color:var(--text-secondary);"><i class="fas fa-user"></i> Войти как гость</button></div></div>`;
    document.getElementById('login-btn').onclick = renderLoginForm;
    document.getElementById('create-profile-btn').onclick = () => { currentPage = 'accountType'; renderAccountType(); };
    document.getElementById('guest-btn').onclick = () => { isGuest = true; currentUser = { ...GUEST_USER }; DB.setCurrentUser(currentUser); currentPage = 'home'; render(); };
}

function renderLoginForm() {
    app.innerHTML = `<div class="auth-container"><div class="auth-box"><div class="app-title">Вход</div><div class="auth-form"><input type="text" id="login-input" placeholder="Email или телефон"><input type="password" id="login-password" placeholder="Пароль"><div id="login-error" class="error-message"></div><button class="btn" id="login-submit">Войти</button><div class="link" id="back-to-auth">Назад</div></div><button class="btn btn-outline" id="guest-login-btn" style="margin-top:10px;border-color:var(--text-secondary);color:var(--text-secondary);"><i class="fas fa-user"></i> Войти как гость</button></div></div>`;
    document.getElementById('login-submit').onclick = login;
    document.getElementById('back-to-auth').onclick = renderAuth;
    document.getElementById('guest-login-btn').onclick = () => { isGuest = true; currentUser = { ...GUEST_USER }; DB.setCurrentUser(currentUser); currentPage = 'home'; render(); };
}

function login() {
    const login = document.getElementById('login-input').value.trim();
    const pass = document.getElementById('login-password').value;
    const err = document.getElementById('login-error');
    if (!login) { err.textContent = 'Введите email или телефон'; return; }
    if (!pass) { err.textContent = 'Введите пароль'; return; }
    const user = DB.findUser(login, pass);
    if (user) { isGuest = false; currentUser = user; DB.setCurrentUser(user); currentPage = 'home'; render(); }
    else { err.textContent = 'Неверный логин или пароль'; }
}

function renderAccountType() {
    app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-to-auth"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Выберите тип аккаунта</div><div class="account-type-selector"><div class="account-type-btn ${accountType==='person'?'active':''}" data-type="person"><i class="fas fa-user"></i><span>Персона</span></div><div class="account-type-btn ${accountType==='shelter'?'active':''}" data-type="shelter"><i class="fas fa-home"></i><span>Приют</span></div></div></div><button class="continue-btn" id="continue-type">Продолжить</button></div>`;
    document.getElementById('back-to-auth').onclick = () => { currentPage = 'auth'; render(); };
    document.querySelectorAll('.account-type-btn').forEach(btn => btn.onclick = () => { accountType = btn.dataset.type; document.querySelectorAll('.account-type-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); });
    document.getElementById('continue-type').onclick = () => { currentPage = 'register'; registrationState = { step: accountType === 'person' ? 'name' : 'shelterName', name: '', birthdate: '', email: '', phone: '', password: '', city: '', street: '', description: '', shelterName: '' }; renderRegistration(); };
}

function renderRegistration() {
    const s = registrationState;
    if (s.step === 'name') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Как тебя зовут?</div><div class="input-with-icon"><i class="fas fa-user"></i><input type="text" id="reg-name" placeholder="Ваше имя" maxlength="16" value="${s.name}"></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { currentPage = 'accountType'; renderAccountType(); };
        document.getElementById('continue-btn').onclick = () => { const name = document.getElementById('reg-name').value.trim(); if (!isValidNickname(name)) { document.getElementById('error-msg').textContent = 'Имя от 4 до 16 символов, не только цифры'; return; } s.name = name; s.step = 'birthdate'; renderRegistration(); };
    } else if (s.step === 'birthdate') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Дата рождения</div><div class="input-with-icon"><i class="fas fa-calendar"></i><input type="text" id="reg-birthdate" placeholder="ДД.ММ.ГГГГ" value="${s.birthdate}"></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'name'; renderRegistration(); };
        const inp = document.getElementById('reg-birthdate');
        inp.addEventListener('input', e => { let v = e.target.value.replace(/\D/g,''); if(v.length>=2) v=v.slice(0,2)+'.'+v.slice(2); if(v.length>=5) v=v.slice(0,5)+'.'+v.slice(5,9); e.target.value = v.slice(0,10); });
        document.getElementById('continue-btn').onclick = () => {
            const bd = inp.value.trim(); const m = bd.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
            if (!m) { document.getElementById('error-msg').textContent = 'Формат ДД.ММ.ГГГГ'; return; }
            const d = +m[1], mo = +m[2], y = +m[3]; const date = new Date(y, mo-1, d);
            if (date.getDate() !== d || date.getMonth() !== mo-1) { document.getElementById('error-msg').textContent = 'Некорректная дата'; return; }
            const age = new Date().getFullYear() - y - (new Date().getMonth() < mo-1 || (new Date().getMonth() === mo-1 && new Date().getDate() < d) ? 1 : 0);
            if (age < 14) { document.getElementById('error-msg').textContent = 'Минимум 14 лет'; return; }
            if (age > 100) { document.getElementById('error-msg').textContent = 'Слишком большой возраст'; return; }
            s.birthdate = bd; s.step = 'email'; renderRegistration();
        };
    } else if (s.step === 'email') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Твоя почта</div><div class="input-with-icon"><i class="fas fa-envelope"></i><input type="email" id="reg-email" placeholder="example@gmail.com" value="${s.email}"></div><div id="error-msg" class="error-message"></div><button class="btn btn-outline btn-small" id="no-email-btn">Нет почты?</button></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'birthdate'; renderRegistration(); };
        document.getElementById('continue-btn').onclick = () => { const email = document.getElementById('reg-email').value.trim(); if (!isValidEmail(email)) { document.getElementById('error-msg').textContent = 'Используйте gmail.com, mail.com или yandex.ru'; return; } if (DB.findUserByEmailOrPhone(email)) { document.getElementById('error-msg').textContent = 'Уже используется'; return; } s.email = email; s.phone = ''; s.step = 'password'; renderRegistration(); };
        document.getElementById('no-email-btn').onclick = () => { s.step = 'phone'; renderRegistration(); };
    } else if (s.step === 'phone') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Номер телефона</div><div class="input-with-icon"><i class="fas fa-phone"></i><input type="tel" id="reg-phone" placeholder="+7 (999) 123-45-67" value="${s.phone}"></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'email'; renderRegistration(); };
        document.getElementById('continue-btn').onclick = () => { const phone = document.getElementById('reg-phone').value.trim(); if (!isValidPhone(phone)) { document.getElementById('error-msg').textContent = 'Некорректный номер'; return; } if (DB.findUserByEmailOrPhone(phone)) { document.getElementById('error-msg').textContent = 'Уже используется'; return; } s.phone = phone; s.email = ''; s.step = 'password'; renderRegistration(); };
    } else if (s.step === 'password' || s.step === 'shelterPassword') {
        const isShelter = s.step === 'shelterPassword';
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Придумай пароль</div><div class="input-with-icon"><i class="fas fa-lock"></i><input type="password" id="reg-pass" placeholder="Минимум 6 символов" value="${s.password}"><i class="fas fa-eye password-toggle" id="toggle-pass" style="right:15px;left:auto;"></i></div><div class="input-with-icon"><i class="fas fa-lock"></i><input type="password" id="reg-pass-confirm" placeholder="Повтори пароль"><i class="fas fa-eye password-toggle" id="toggle-confirm" style="right:15px;left:auto;"></i></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">${isShelter ? 'Зарегистрироваться' : 'Продолжить'}</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = isShelter ? 'shelterPhone' : (s.email ? 'email' : 'phone'); renderRegistration(); };
        const pi = document.getElementById('reg-pass'), ci = document.getElementById('reg-pass-confirm');
        document.getElementById('toggle-pass').onclick = () => { pi.type = pi.type === 'password' ? 'text' : 'password'; };
        document.getElementById('toggle-confirm').onclick = () => { ci.type = ci.type === 'password' ? 'text' : 'password'; };
        document.getElementById('continue-btn').onclick = () => {
            const p1 = pi.value, p2 = ci.value;
            if (!isValidPassword(p1)) { document.getElementById('error-msg').textContent = 'Минимум 6 символов'; return; }
            if (p1 !== p2) { document.getElementById('error-msg').textContent = 'Пароли не совпадают'; return; }
            s.password = p1;
            if (isShelter) {
                const newUser = { type: 'shelter', shelterName: s.shelterName, city: s.city, street: s.street, phone: s.phone, email: '', password: s.password, description: '' };
                DB.saveUser(newUser); justRegisteredUser = newUser; currentPage = 'welcome';
                registrationState = { step: 'name', name: '', birthdate: '', email: '', phone: '', password: '', city: '', street: '', description: '', shelterName: '' };
                render();
            } else { s.step = 'city'; renderRegistration(); }
        };
    } else if (s.step === 'city') {
        const opts = CITY_LIST.map(c => `<option value="${c}">`).join('');
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Твой город</div><div class="onboarding-input-wrapper"><i class="fas fa-map-marker-alt"></i><input type="text" id="reg-city" placeholder="Начните вводить" class="onboarding-input" list="city-list" autocomplete="off" value="${s.city}"><datalist id="city-list">${opts}</datalist></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Зарегистрироваться</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'password'; renderRegistration(); };
        document.getElementById('continue-btn').onclick = () => {
            const city = document.getElementById('reg-city').value.trim();
            if (!city || !CITY_LIST.includes(city)) { document.getElementById('error-msg').textContent = 'Выберите город из списка'; return; }
            const newUser = { type: 'person', name: s.name, birthdate: s.birthdate, email: s.email, phone: s.phone, password: s.password, city: city, description: '' };
            DB.saveUser(newUser); justRegisteredUser = newUser; currentPage = 'welcome';
            registrationState = { step: 'name', name: '', birthdate: '', email: '', phone: '', password: '', city: '', street: '', description: '', shelterName: '' };
            render();
        };
    } else if (s.step === 'shelterName') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Название приюта</div><div class="input-with-icon"><i class="fas fa-home"></i><input type="text" id="reg-shelter" placeholder="Название" maxlength="50" value="${s.shelterName}"></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { currentPage = 'accountType'; renderAccountType(); };
        document.getElementById('continue-btn').onclick = () => { const name = document.getElementById('reg-shelter').value.trim(); if (name.length < 2) { document.getElementById('error-msg').textContent = 'Минимум 2 символа'; return; } s.shelterName = name; s.step = 'shelterCity'; renderRegistration(); };
    } else if (s.step === 'shelterCity') {
        const opts = CITY_LIST.map(c => `<option value="${c}">`).join('');
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Город приюта</div><div class="onboarding-input-wrapper"><i class="fas fa-map-marker-alt"></i><input type="text" id="reg-city" placeholder="Начните вводить" class="onboarding-input" list="city-list" autocomplete="off" value="${s.city}"><datalist id="city-list">${opts}</datalist></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'shelterName'; renderRegistration(); };
        document.getElementById('continue-btn').onclick = () => { const city = document.getElementById('reg-city').value.trim(); if (!city || !CITY_LIST.includes(city)) { document.getElementById('error-msg').textContent = 'Выберите город из списка'; return; } s.city = city; s.step = 'shelterStreet'; renderRegistration(); };
    } else if (s.step === 'shelterStreet') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Адрес приюта</div><div class="input-with-icon"><i class="fas fa-road"></i><input type="text" id="reg-street" placeholder="Улица и номер дома" value="${s.street}"></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'shelterCity'; renderRegistration(); };
        document.getElementById('continue-btn').onclick = () => { const street = document.getElementById('reg-street').value.trim(); if (street.length < 5) { document.getElementById('error-msg').textContent = 'Введите полный адрес'; return; } s.street = street; s.step = 'shelterPhone'; renderRegistration(); };
    } else if (s.step === 'shelterPhone') {
        app.innerHTML = `<div class="onboarding-container"><div class="onboarding-header"><button class="back-btn" id="back-btn"><i class="fas fa-arrow-left"></i></button></div><div class="onboarding-content"><div class="onboarding-title">Телефон владельца</div><div class="input-with-icon"><i class="fas fa-phone"></i><input type="tel" id="reg-phone" placeholder="+7 (999) 123-45-67" value="${s.phone}"></div><div id="error-msg" class="error-message"></div></div><button class="continue-btn" id="continue-btn">Продолжить</button></div>`;
        document.getElementById('back-btn').onclick = () => { s.step = 'shelterStreet'; renderRegistration(); };
        document.getElementById('continue-btn').onclick = () => { const phone = document.getElementById('reg-phone').value.trim(); if (!isValidPhone(phone)) { document.getElementById('error-msg').textContent = 'Некорректный номер'; return; } if (DB.findUserByEmailOrPhone(phone)) { document.getElementById('error-msg').textContent = 'Номер уже используется'; return; } s.phone = phone; s.step = 'shelterPassword'; renderRegistration(); };
    }
}

// --- ГЛАВНЫЙ ЭКРАН ---
function renderHome() {
    filteredPets = filterPets();
    const userId = currentUser.email || currentUser.phone;
    app.innerHTML = `<div class="page-container" style="overflow:hidden;height:100%;display:flex;flex-direction:column;"><div class="header" style="flex-shrink:0;"><div class="header-top"><h2>PetPick</h2><div class="city-badge"><i class="fas fa-map-marker-alt"></i> ${currentUser.city}</div></div><div class="filter-chips">${PET_TYPES.map(t => `<div class="filter-chip ${activeFilter===t.id?'active':''}" data-filter="${t.id}"><i class="${t.icon}"></i> ${t.name}</div>`).join('')}</div></div>${filteredPets.length===0?`<div style="text-align:center;padding:60px 20px;color:var(--text-secondary);flex:1;display:flex;flex-direction:column;justify-content:center;"><i class="fas fa-paw" style="font-size:48px;margin-bottom:20px;opacity:0.5;"></i><h3>Питомцев пока нет</h3></div>`:((()=>{if(currentPetIndex>=filteredPets.length)currentPetIndex=0;const pet=filteredPets[currentPetIndex];return`<div style="flex:1;display:flex;flex-direction:column;justify-content:center;overflow:hidden;"><div class="swipe-container" style="height:auto;flex:1;max-height:560px;"><div class="card" id="current-card" style="position:relative;height:100%;"><div class="card-img" style="background-image:url('${pet.img}');height:60%;">${pet.forFoster?'<span style="position:absolute;top:15px;left:15px;background:var(--success-color);color:white;padding:6px 12px;border-radius:30px;font-size:12px;">Передержка</span>':''}</div><div class="card-info" style="height:40%;overflow-y:auto;"><h3>${pet.name}, ${pet.age} ${pet.age===1?'год':pet.age<5?'года':'лет'}</h3><p><i class="fas fa-paw"></i> ${pet.breed}</p><p><i class="fas fa-map-marker-alt"></i> ${pet.city||'Не указан'}</p><div class="card-description"><p>${pet.description||''}</p></div></div></div></div><div class="swipe-buttons" style="flex-shrink:0;padding:16px 0;"><div class="circle-btn nope" id="swipe-left"><i class="fas fa-times"></i></div><div class="circle-btn like" id="swipe-right"><i class="fas fa-heart"></i></div></div></div>`})())}</div>`;
    if(filteredPets.length>0){const pet=filteredPets[currentPetIndex];const card=document.getElementById('current-card');let startX=0,currentX=0,isDragging=false,hasMoved=false;card.addEventListener('click',e=>{if(!hasMoved){selectedPet=pet;currentPage='petDetail';render();}hasMoved=false;});card.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;currentX=startX;card.style.transition='none';isDragging=false;hasMoved=false;});card.addEventListener('touchmove',e=>{e.preventDefault();currentX=e.touches[0].clientX;const diff=currentX-startX;if(Math.abs(diff)>10){isDragging=true;hasMoved=true;}if(isDragging)card.style.transform=`translateX(${diff}px) rotate(${diff*0.1}deg)`;});card.addEventListener('touchend',e=>{card.style.transition='transform 0.3s ease';const diff=currentX-startX;if(isDragging&&Math.abs(diff)>100){if(diff>0){card.style.transform='translateX(500px) rotate(30deg)';DB.addFavorite(userId,pet.id);setTimeout(()=>{currentPetIndex++;renderHome();},200);}else{card.style.transform='translateX(-500px) rotate(-30deg)';setTimeout(()=>{currentPetIndex++;renderHome();},200);}}else{card.style.transform='';}setTimeout(()=>{isDragging=false;hasMoved=false;},100);});document.getElementById('swipe-left').addEventListener('click',e=>{e.stopPropagation();card.style.transition='transform 0.3s ease';card.style.transform='translateX(-500px) rotate(-30deg)';setTimeout(()=>{currentPetIndex++;renderHome();},200);});document.getElementById('swipe-right').addEventListener('click',e=>{e.stopPropagation();card.style.transition='transform 0.3s ease';card.style.transform='translateX(500px) rotate(30deg)';DB.addFavorite(userId,pet.id);setTimeout(()=>{currentPetIndex++;renderHome();},200);});}
    document.querySelectorAll('.filter-chip').forEach(chip=>chip.addEventListener('click',()=>{activeFilter=chip.dataset.filter;currentPetIndex=0;renderHome();}));
}

function renderPetDetail() {
    if(!selectedPet){currentPage='home';render();return;}
    const pet=selectedPet;
    app.innerHTML=`<div class="page-container"><div style="display:flex;align-items:center;gap:10px;margin-bottom:15px;"><i class="fas fa-arrow-left" id="back-btn" style="cursor:pointer;"></i><h2>${pet.name}</h2></div><div style="border-radius:20px;overflow:hidden;margin-bottom:20px;"><img src="${pet.img}" style="width:100%;height:300px;object-fit:cover;"></div><div style="background:var(--bg-color);border-radius:20px;padding:20px;margin-bottom:20px;"><h3 style="margin-bottom:15px;">О питомце</h3><p><i class="fas fa-paw" style="width:25px;color:var(--accent);"></i> <strong>Порода:</strong> ${pet.breed}</p><p><i class="fas fa-birthday-cake" style="width:25px;color:var(--accent);"></i> <strong>Возраст:</strong> ${pet.age} ${pet.age===1?'год':pet.age<5?'года':'лет'}</p><p><i class="fas fa-weight-scale" style="width:25px;color:var(--accent);"></i> <strong>Вес:</strong> ${pet.weight} кг</p><p><i class="fas fa-map-marker-alt" style="width:25px;color:var(--accent);"></i> <strong>Местонахождение:</strong> ${currentUser?.city || pet.city}</p><p><i class="fas fa-home" style="width:25px;color:var(--accent);"></i> <strong>Передержка:</strong> ${pet.forFoster?'Да':'Нет'}</p><p style="margin-top:15px;padding-top:15px;border-top:1px solid var(--border-color);"><i class="fas fa-info-circle" style="width:25px;color:var(--accent);"></i> ${pet.description}</p></div><div style="background:var(--bg-color);border-radius:20px;padding:20px;cursor:pointer;" id="owner-section"><div style="display:flex;align-items:center;gap:15px;"><div style="width:60px;height:60px;border-radius:50%;background-image:url('${pet.ownerAvatar}');background-size:cover;"></div><div style="flex:1;"><h4>${pet.ownerName}</h4><p style="color:var(--text-secondary);"><i class="fas fa-check-circle" style="color:var(--success-color);"></i> Надёжный владелец</p></div><i class="fas fa-chevron-right" style="color:var(--text-secondary);"></i></div></div></div>`;
    document.getElementById('back-btn').onclick=()=>{currentPage='home';render();};
    document.getElementById('owner-section').onclick=()=>{selectedOwner={name:pet.ownerName,avatar:pet.ownerAvatar,reviews:pet.ownerReviews,city:pet.ownerCity,contact:pet.ownerContact,type:pet.ownerType,id:pet.owner};currentPage='ownerProfile';render();};
}

function renderOwnerProfile() {
    if(!selectedOwner){currentPage='home';render();return;}
    const owner=selectedOwner;
    const reviews=DB.getOwnerReviews(owner.id)||[];
    const author=isGuest?'Гость':(currentUser.name||'Пользователь');
    const hasUserReview=reviews.some(r=>r.author===author);
    const randomReviews=Math.floor(Math.random()*100)+1;
    
    let html=`<div class="page-container owner-profile-container">`;
    
    // Кнопка назад
    html+=`<div class="owner-back-btn"><i class="fas fa-arrow-left" id="back-btn"></i></div>`;
    
    // Аватар
    html+=`<div class="owner-avatar"><img src="${owner.avatar}" alt="${owner.name}"></div>`;
    
    // Имя и тип
    html+=`<h2 class="owner-name">${owner.name}</h2>`;
    html+=`<div class="owner-type-badge">${owner.type==='shelter'?'Приют':'Частное лицо'}</div>`;
    
    // Рандомное количество отзывов
    html+=`<div class="owner-reviews"><i class="fas fa-star"></i> ${randomReviews} отзывов</div>`;
    
    // Город
    html+=`<div class="owner-info-row"><i class="fas fa-map-marker-alt"></i> <span>${owner.city}</span></div>`;
    
    // Телефон или email
    html+=`<div class="owner-info-row"><i class="fas fa-${owner.contact.includes('@')?'envelope':'phone'}"></i> <span>${owner.contact}</span></div>`;
    
    // Отзыв пользователя (если есть)
    if(hasUserReview){
        const myReview=reviews.find(r=>r.author===author);
        html+=`<div class="owner-review-section"><h3>Ваш отзыв</h3><div class="owner-review-card"><div class="review-header"><div class="review-avatar"><i class="fas fa-user"></i></div><div class="review-info"><div class="review-author">${myReview.author}</div><div class="review-date">${myReview.date}</div></div></div><div class="review-text">${myReview.text}</div></div></div>`;
    }
    
    // Форма отзыва
    html+=`<div class="owner-review-form"><h3>${hasUserReview?'Изменить отзыв':'Оставить отзыв'}</h3><textarea id="review-text" placeholder="Напишите ваш отзыв...">${hasUserReview?reviews.find(r=>r.author===author).text:''}</textarea><div id="review-error" class="error-message"></div><div id="review-success" class="success-message"></div><button class="btn" id="submit-review"><i class="fas fa-paper-plane"></i> Отправить</button></div>`;
    
    // Пустое место снизу для масштабирования
    html+=`<div class="owner-bottom-spacer"></div>`;
    
    html+=`</div>`;
    
    app.innerHTML=html;
    
    document.getElementById('back-btn').onclick=()=>{currentPage='petDetail';render();};
    document.getElementById('submit-review').onclick=()=>{
        const text=document.getElementById('review-text').value.trim();
        const err=document.getElementById('review-error');
        const suc=document.getElementById('review-success');
        err.textContent=suc.textContent='';
        if(text.length<5){err.textContent='Отзыв должен содержать минимум 5 символов';return;}
        DB.addReview(owner.id,{author,text});
        suc.textContent='Отзыв отправлен!';
        setTimeout(()=>renderOwnerProfile(),1000);
    };
}

function renderFavorites() {
    const userId=currentUser.email||currentUser.phone;
    const pets=DB.getPets().filter(p=>DB.getUserFavorites(userId).includes(p.id));
    app.innerHTML=`<div class="page-container"><div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;"><i class="fas fa-arrow-left" id="back-btn" style="cursor:pointer;"></i><h2>Избранное</h2></div>${pets.length?`<div class="favorites-list">${pets.map(p=>`<div class="favorite-item" data-petid="${p.id}"><div class="favorite-img" style="background-image:url('${p.img}')"></div><div class="favorite-info"><h4>${p.name}, ${p.age} ${p.age===1?'год':p.age<5?'года':'лет'}</h4><p>${p.breed}</p></div><div style="display:flex;gap:8px;"><button class="favorite-chat-btn" data-id="${p.id}">Написать</button><button class="btn-outline btn-small" data-remove="${p.id}" style="border-radius:30px;padding:8px 12px;color:#ff4757;border-color:#ff4757;"><i class="fas fa-trash"></i></button></div></div>`).join('')}</div>`:'<p style="text-align:center;">Нет избранных</p>'}</div>`;
    document.getElementById('back-btn').onclick=()=>{currentPage='home';render();};
    document.querySelectorAll('.favorite-item').forEach(item=>item.addEventListener('click',e=>{if(!e.target.closest('button')){const petId=+item.dataset.petid;selectedPet=DB.getPets().find(p=>p.id===petId);currentPage='petDetail';render();}}));
    document.querySelectorAll('.favorite-chat-btn').forEach(btn=>btn.onclick=e=>{e.stopPropagation();const pet=DB.getPets().find(p=>p.id==btn.dataset.id);if(pet){currentChatId=`${userId}_${pet.id}`;if(!DB.getChats()[currentChatId])DB.saveChat(currentChatId,[]);currentPage='chat';render();}});
    document.querySelectorAll('[data-remove]').forEach(btn=>btn.onclick=e=>{e.stopPropagation();DB.removeFavorite(userId,+btn.dataset.remove);renderFavorites();});
}

function renderChatsList() {
    const userId=currentUser.email||currentUser.phone;
    const chats=DB.getUserChats(userId);
    app.innerHTML=`<div class="page-container"><h2>Чаты</h2>${chats.length?`<div class="chats-list">${chats.map(c=>`<div class="chat-item" data-id="${c.chatId}"><div class="chat-avatar" style="background-image:url('${c.pet?.img||''}')"></div><div class="chat-info"><h4>${c.pet?.name||'Питомец'}</h4><p>${c.lastMessage?.text||'Нет сообщений'}</p></div><i class="fas fa-chevron-right"></i></div>`).join('')}</div>`:'<p style="text-align:center;">Нет чатов</p>'}</div>`;
    document.querySelectorAll('.chat-item').forEach(i=>i.onclick=()=>{currentChatId=i.dataset.id;currentPage='chat';render();});
}

function renderChat() {
    const userId=currentUser.email||currentUser.phone;
    const pet=DB.getPets().find(p=>p.id==currentChatId.split('_')[1]);
    const msgs=DB.getChats()[currentChatId]||[];
    app.innerHTML=`<div class="page-container chat-window"><div class="chat-header"><i class="fas fa-arrow-left" id="back-btn" style="cursor:pointer;"></i><div class="chat-avatar" style="background-image:url('${pet?.img||''}')"></div><h3>${pet?.name||'Питомец'}</h3></div><div class="messages" id="msg-container">${msgs.map(m=>`<div class="message ${m.sender===userId?'own':''}">${m.text}</div>`).join('')}</div><div class="chat-input-container"><div class="chat-input-wrapper"><input type="text" id="chat-input" placeholder="Сообщение..."><button class="btn" id="send-btn"><i class="fas fa-paper-plane"></i></button></div></div></div>`;
    document.getElementById('msg-container').scrollTop=document.getElementById('msg-container').scrollHeight;
    document.getElementById('back-btn').onclick=()=>{currentPage='chats';render();};
    const send=()=>{const txt=document.getElementById('chat-input').value.trim();if(!txt)return;const chats=DB.getChats();if(!chats[currentChatId])chats[currentChatId]=[];chats[currentChatId].push({sender:userId,text:txt});setTimeout(()=>{chats[currentChatId].push({sender:'pet',text:['Привет!','Как дела?','👍'][Math.floor(Math.random()*3)]});DB.saveChat(currentChatId,chats[currentChatId]);if(currentPage==='chat')renderChat();},500);DB.saveChat(currentChatId,chats[currentChatId]);document.getElementById('chat-input').value='';renderChat();};
    document.getElementById('send-btn').onclick=send;
    document.getElementById('chat-input').onkeypress=e=>{if(e.key==='Enter')send();};
}

function renderMyListings() {
    const userId=currentUser.email||currentUser.phone;
    const my=DB.getUserPets(userId);
    app.innerHTML=`<div class="page-container"><h2>Мои объявления</h2><button class="btn add-listing-btn" id="add-btn"><i class="fas fa-plus"></i> Создать объявление</button>${my.length?`<div class="listings-list">${my.map(p=>`<div class="listing-item" data-petid="${p.id}"><div class="listing-img" style="background-image:url('${p.img}')"></div><div class="listing-info"><h4>${p.name}, ${p.age} ${p.age===1?'год':p.age<5?'года':'лет'}</h4><p>${p.breed}</p>${p.forFoster?'<span style="color:var(--success-color);"><i class="fas fa-home"></i> Передержка</span>':''}</div><div style="display:flex;gap:8px;"><button class="btn-outline btn-small" data-edit="${p.id}" style="border-radius:30px;padding:8px 12px;"><i class="fas fa-pen"></i></button><button class="btn-outline btn-small" data-del="${p.id}" style="border-radius:30px;padding:8px 12px;color:#ff4757;border-color:#ff4757;"><i class="fas fa-trash"></i></button></div></div>`).join('')}</div>`:'<p style="text-align:center;">Нет объявлений</p>'}</div>`;
    document.querySelectorAll('.listing-item').forEach(item=>item.addEventListener('click',e=>{if(!e.target.closest('button')){selectedPet=DB.getPets().find(p=>p.id===+item.dataset.petid);currentPage='petDetail';render();}}));
    document.getElementById('add-btn').onclick=()=>{currentPage='createListing';render();};
    document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=e=>{e.stopPropagation();editingPetId=+b.dataset.edit;currentPage='editListing';render();});
    document.querySelectorAll('[data-del]').forEach(b=>b.onclick=e=>{e.stopPropagation();if(confirm('Удалить объявление?')){DB.deletePet(+b.dataset.del);renderMyListings();}});
}

function renderEditListing() {
    const pet=DB.getPets().find(p=>p.id===editingPetId);
    if(!pet){currentPage='myListings';render();return;}
    app.innerHTML=`<div class="page-container"><div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;"><i class="fas fa-arrow-left" id="back-btn" style="cursor:pointer;"></i><h2>Редактировать</h2></div><div class="create-listing-form"><div class="form-group"><label><i class="fas fa-paw"></i> Имя</label><input type="text" id="pet-name" value="${pet.name}"></div><div class="form-group"><label><i class="fas fa-tag"></i> Тип</label><select id="pet-type">${PET_TYPES.filter(t=>t.id!=='all').map(t=>`<option value="${t.id}" ${pet.type===t.id?'selected':''}>${t.name}</option>`).join('')}</select></div><div class="form-group"><label><i class="fas fa-dna"></i> Порода</label><input type="text" id="pet-breed" value="${pet.breed}"></div><div class="form-group"><label><i class="fas fa-birthday-cake"></i> Возраст</label><input type="number" id="pet-age" min="0" max="30" value="${pet.age}"></div><div class="form-group"><label><i class="fas fa-weight-scale"></i> Вес (кг)</label><input type="number" id="pet-weight" step="0.1" min="0.1" max="100" value="${pet.weight}"></div><div class="form-group"><label><i class="fas fa-align-left"></i> Описание</label><textarea id="pet-desc">${pet.description}</textarea></div><div class="form-group"><label><i class="fas fa-camera"></i> Фото</label><div class="photo-upload-area" id="photo-up"><i class="fas fa-cloud-upload-alt"></i><p>Нажмите для изменения</p></div><input type="file" id="pet-photo" accept="image/*" style="display:none;"><div id="photo-prev" class="photo-preview" style="background-image:url('${pet.img}');"></div></div><div class="switch-group"><span><i class="fas fa-home"></i> Передержка</span><label class="switch"><input type="checkbox" id="pet-foster" ${pet.forFoster?'checked':''}><span class="slider"></span></label></div><div id="form-error" class="error-message"></div><div id="form-status"></div><button class="btn btn-success" id="submit-btn">Сохранить</button></div></div>`;
    document.getElementById('back-btn').onclick=()=>{currentPage='myListings';render();};
    let newPhotoData='';const photoInp=document.getElementById('pet-photo'),photoUp=document.getElementById('photo-up'),photoPrev=document.getElementById('photo-prev');
    photoUp.onclick=()=>photoInp.click();
    photoInp.onchange=e=>{const f=e.target.files[0];if(f){const r=new FileReader();r.onload=ev=>{newPhotoData=ev.target.result;photoPrev.style.backgroundImage=`url('${newPhotoData}')`;photoUp.style.display='none';};r.readAsDataURL(f);}};
    document.getElementById('submit-btn').onclick=()=>{const name=document.getElementById('pet-name').value.trim();const type=document.getElementById('pet-type').value;const breed=document.getElementById('pet-breed').value.trim();const age=+document.getElementById('pet-age').value;const weight=+document.getElementById('pet-weight').value;const desc=document.getElementById('pet-desc').value.trim();const foster=document.getElementById('pet-foster').checked;const err=document.getElementById('form-error');err.textContent='';if(!isValidPetName(name)){err.textContent='Имя с большой буквы, 2-20 символов';return;}if(!breed){err.textContent='Укажите породу';return;}if(isNaN(age)||age<0||age>30){err.textContent='Возраст 0-30 лет';return;}if(isNaN(weight)||weight<0.1||weight>100){err.textContent='Вес 0.1-100 кг';return;}if(!desc){err.textContent='Добавьте описание';return;}const statusDiv=document.getElementById('form-status');statusDiv.innerHTML='<div style="color:var(--accent);"><i class="fas fa-spinner fa-spin"></i> Обработка...</div>';document.getElementById('submit-btn').disabled=true;let seconds=5;const timer=setInterval(()=>{seconds--;if(seconds>0)statusDiv.innerHTML=`<div style="color:var(--accent);">Обработка... ${seconds} сек</div>`;else{clearInterval(timer);const updates={name,type,breed,age,weight,description:desc,forFoster:foster};if(newPhotoData)updates.img=newPhotoData;DB.updatePet(editingPetId,updates);statusDiv.innerHTML='<div style="color:var(--success-color);">Успешно!</div>';setTimeout(()=>{currentPage='myListings';render();},1500);}},1000);};
}

function renderCreateListing() {
    const userId=currentUser.email||currentUser.phone;
    app.innerHTML=`<div class="page-container"><div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;"><i class="fas fa-arrow-left" id="back-btn" style="cursor:pointer;"></i><h2>Новое объявление</h2></div><div class="create-listing-form"><div class="form-group"><label><i class="fas fa-paw"></i> Имя</label><input type="text" id="pet-name" placeholder="Барсик"></div><div class="form-group"><label><i class="fas fa-tag"></i> Тип</label><select id="pet-type">${PET_TYPES.filter(t=>t.id!=='all').map(t=>`<option value="${t.id}">${t.name}</option>`).join('')}</select></div><div class="form-group"><label><i class="fas fa-dna"></i> Порода</label><input type="text" id="pet-breed" placeholder="Мейн-кун"></div><div class="form-group"><label><i class="fas fa-birthday-cake"></i> Возраст</label><input type="number" id="pet-age" min="0" max="30"></div><div class="form-group"><label><i class="fas fa-weight-scale"></i> Вес (кг)</label><input type="number" id="pet-weight" step="0.1" min="0.1" max="100"></div><div class="form-group"><label><i class="fas fa-align-left"></i> Описание</label><textarea id="pet-desc"></textarea></div><div class="form-group"><label><i class="fas fa-camera"></i> Фото</label><div class="photo-upload-area" id="photo-up"><i class="fas fa-cloud-upload-alt"></i><p>Нажмите для загрузки</p></div><input type="file" id="pet-photo" accept="image/*" style="display:none;"><div id="photo-prev" class="photo-preview hidden"></div></div><div class="switch-group"><span><i class="fas fa-home"></i> Передержка</span><label class="switch"><input type="checkbox" id="pet-foster"><span class="slider"></span></label></div><div id="form-error" class="error-message"></div><div id="form-status"></div><button class="btn btn-success" id="submit-btn">Выложить</button></div></div>`;
    document.getElementById('back-btn').onclick=()=>{currentPage='myListings';render();};
    let photoData='';const photoInp=document.getElementById('pet-photo'),photoUp=document.getElementById('photo-up'),photoPrev=document.getElementById('photo-prev');
    photoUp.onclick=()=>photoInp.click();
    photoInp.onchange=e=>{const f=e.target.files[0];if(f){const r=new FileReader();r.onload=ev=>{photoData=ev.target.result;photoPrev.style.backgroundImage=`url('${photoData}')`;photoPrev.classList.remove('hidden');photoUp.classList.add('hidden');};r.readAsDataURL(f);}};
    document.getElementById('submit-btn').onclick=()=>{const name=document.getElementById('pet-name').value.trim();const type=document.getElementById('pet-type').value;const breed=document.getElementById('pet-breed').value.trim();const age=+document.getElementById('pet-age').value;const weight=+document.getElementById('pet-weight').value;const desc=document.getElementById('pet-desc').value.trim();const foster=document.getElementById('pet-foster').checked;const err=document.getElementById('form-error');err.textContent='';if(!isValidPetName(name)){err.textContent='Имя с большой буквы, 2-20 символов';return;}if(!breed){err.textContent='Укажите породу';return;}if(isNaN(age)||age<0||age>30){err.textContent='Возраст 0-30 лет';return;}if(isNaN(weight)||weight<0.1||weight>100){err.textContent='Вес 0.1-100 кг';return;}if(!desc){err.textContent='Добавьте описание';return;}if(!photoData){err.textContent='Загрузите фото';return;}const statusDiv=document.getElementById('form-status');statusDiv.innerHTML='<div style="color:var(--accent);"><i class="fas fa-spinner fa-spin"></i> Обработка...</div>';document.getElementById('submit-btn').disabled=true;let seconds=5;const timer=setInterval(()=>{seconds--;if(seconds>0)statusDiv.innerHTML=`<div style="color:var(--accent);">Обработка... ${seconds} сек</div>`;else{clearInterval(timer);DB.addPet({id:Date.now(),name,breed,age,weight,description:desc,img:photoData,type,owner:userId,city:currentUser.city,forFoster:foster,ownerType:currentUser.type||'person',ownerName:currentUser.name||currentUser.shelterName||'Пользователь',ownerAvatar:DB.getAvatar(userId)||getRandomAvatar(),ownerReviews:0,ownerCity:currentUser.city,ownerContact:currentUser.email||currentUser.phone});statusDiv.innerHTML='<div style="color:var(--success-color);">Успешно!</div>';setTimeout(()=>{currentPage='myListings';render();},1500);}},1000);};
}

// --- ПРОФИЛЬ ---
function renderProfile() {
    if (isGuest) {
        app.innerHTML = `
            <div class="page-container">
                <div class="profile-header">
                    <div class="profile-avatar">
                        <div class="avatar-placeholder">
                            <i class="fas fa-user"></i>
                        </div>
                    </div>
                    <h2>Гость</h2>
                    <div class="profile-type-badge">Гостевой режим</div>
                </div>
                <div class="theme-toggle">
                    <span><i class="fas fa-moon"></i> Тёмная тема</span>
                    <label class="switch">
                        <input type="checkbox" id="theme-tog" ${DB.getTheme() === 'dark' ? 'checked' : ''}>
                        <span class="slider"></span>
                    </label>
                </div>
                <button class="btn btn-outline" id="login-btn" style="border-radius: 30px; margin-top: 20px;">
                    <i class="fas fa-sign-in-alt"></i> Вход
                </button>
            </div>
        `;
        document.getElementById('theme-tog').onchange = e => { DB.setTheme(e.target.checked ? 'dark' : 'light'); document.body.classList.toggle('dark-theme', e.target.checked); };
        document.getElementById('login-btn').onclick = () => { isGuest = false; DB.setCurrentUser(null); currentUser = null; currentPage = 'auth'; render(); };
        return;
    }
    const isPerson = currentUser.type === 'person';
    const userId = currentUser.email || currentUser.phone;
    const av = DB.getAvatar(userId);
    app.innerHTML = `<div class="page-container"><div class="profile-header"><div class="profile-avatar" id="prof-av" style="${av?`background-image:url('${av}')`:''}">${!av?`<div class="avatar-placeholder"><i class="fas fa-${isPerson?'user':'home'}"></i></div>`:''}<div class="avatar-overlay"><i class="fas fa-camera"></i></div></div><input type="file" id="av-inp" accept="image/*" style="display:none;"><h2>${isPerson?currentUser.name:currentUser.shelterName}</h2><div class="profile-type-badge">${isPerson?'Персона':'Приют'}</div></div><div class="profile-info">${isPerson?`<p><i class="fas fa-envelope"></i> ${currentUser.email||currentUser.phone}</p><p><i class="fas fa-map-marker-alt"></i> ${currentUser.city}</p><p><i class="fas fa-calendar"></i> ${currentUser.birthdate}</p>`:`<p><i class="fas fa-phone"></i> ${currentUser.phone}</p><p><i class="fas fa-map-marker-alt"></i> ${currentUser.city}</p><p><i class="fas fa-road"></i> ${currentUser.street}</p>`}</div><div class="description-edit-area"><div class="description-label"><span><i class="fas fa-info-circle"></i> ${isPerson?'О себе':'О приюте'}</span><button class="btn-outline btn-small" id="edit-desc" style="border-radius:30px;"><i class="fas fa-pen"></i></button></div><div id="desc-view">${currentUser.description||(isPerson?'Добавьте описание...':'Добавьте описание приюта...')}</div><div id="desc-edit" class="hidden"><textarea id="desc-inp" class="description-textarea">${currentUser.description||''}</textarea><div class="description-actions"><button class="btn" id="save-desc">Сохранить</button><button class="btn-outline" id="cancel-desc">Отмена</button></div></div></div><div class="theme-toggle"><span><i class="fas fa-moon"></i> Тёмная тема</span><label class="switch"><input type="checkbox" id="theme-tog" ${DB.getTheme()==='dark'?'checked':''}><span class="slider"></span></label></div><button class="btn btn-outline logout-btn" id="logout-btn">Выйти</button></div>`;
    document.getElementById('prof-av').onclick = () => document.getElementById('av-inp').click();
    document.getElementById('av-inp').onchange = e => { const f = e.target.files[0]; if (f) { const r = new FileReader(); r.onload = ev => { DB.saveAvatar(userId, ev.target.result); document.getElementById('prof-av').style.backgroundImage = `url('${ev.target.result}')`; document.getElementById('prof-av').innerHTML = '<div class="avatar-overlay"><i class="fas fa-camera"></i></div>'; }; r.readAsDataURL(f); } };
    const v = document.getElementById('desc-view'), ed = document.getElementById('desc-edit');
    document.getElementById('edit-desc').onclick = () => { v.classList.add('hidden'); ed.classList.remove('hidden'); };
    document.getElementById('cancel-desc').onclick = () => { v.classList.remove('hidden'); ed.classList.add('hidden'); };
    document.getElementById('save-desc').onclick = () => { const nd = document.getElementById('desc-inp').value.trim(); currentUser.description = nd; DB.updateUser(userId, { description: nd }); v.textContent = nd || (isPerson ? 'Добавьте описание...' : 'Добавьте описание приюта...'); v.classList.remove('hidden'); ed.classList.add('hidden'); };
    document.getElementById('theme-tog').onchange = e => { DB.setTheme(e.target.checked ? 'dark' : 'light'); document.body.classList.toggle('dark-theme', e.target.checked); };
    document.getElementById('logout-btn').onclick = () => showConfirmModal('Выход', 'Вы уверены?', () => { isGuest = false; DB.setCurrentUser(null); currentUser = null; currentPage = 'auth'; render(); });
}

document.addEventListener('click', e => { const n = e.target.closest('.nav-item'); if (n) { currentPage = n.dataset.page; currentPetIndex = 0; render(); } });
render();
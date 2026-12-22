# «Прокат Столица»: итоги проверки 22 декабря 2026, задание для Codex

Независимая проверка живого сайта https://prokat-stolitsa.ru/ после ночных работ. На сайте при проверке ничего не менялось. Сайт ведёт Codex, Claude туда ничего не выкатывает.

## Что делать, по порядку

1. **Сначала взять свежие файлы с сервера.** Локальная версия 56 устарела, выкатка из неё сотрёт ночную работу.
2. **Починить форму заявки (P0).** Сейчас заявка никуда не отправляется. Прежний запрет «формы не трогать» для этой задачи снят.
3. **Исправить P1 до запуска рекламы 11 января.** Начать с размеров «2 × 2 м», фраз про поставщика и источник, галки согласия и Метрики.
4. **P2 сделать, если останется время.**

Получателя заявок и номер счётчика Метрики узнать у Марии, не придумывать. Верный размер, цену или единицу расчёта тоже не угадывать: если узнать не удалось, убрать неверное и написать «уточним при заказе».

Полный список ночных задач и материалов
https://maria177777773.github.io/previews/nochnye-zadachi-2026-12-22/

Этот же текст в Markdown
https://maria177777773.github.io/previews/prokat-proverka-2026-12-22/zadanie.md

## Готово, когда

- тестовая заявка с телефоном дошла до получателя, при ошибке отправки посетитель видит телефон и мессенджеры;
- списки А, В, Г и Д внизу страницы разобраны полностью, по каждому адресу указано, что сделано;
- все адреса из карты сайта отвечают 200, новых битых ссылок нет;
- есть копия для отката и таблица «Было / Сделано / Проверено / Осталось».

## Как проверяли


Проверка только на чтение, на сайте ничего не менялось. Снимок от 22.12.2026: 148 из 148 сверенных страниц совпали с живыми побайтно, счётчики ниже сняты по всем 2 751 адресу из sitemap. Все адреса от `https://prokat-stolitsa.ru`. P0 чинить первым, P1 до рекламы 11.01, P2 по возможности. Полные списки адресов внизу.

## P0

| URL | Улика | Уровень | Как исправить |
|---|---|---|---|
| Все страницы с формой заявки, проверено на `/katalog/stseny/podium-8x4/` | Заполнил имя и телефон, нажал «Получить скидку 5%»: ни одного сетевого запроса с данными. Открывается окно с кнопками Telegram, Max (ссылки без текста) и «Скопировать заявку». В `interactions.js` нет fetch, XHR и sendBeacon, в остальных восьми скриптах страницы отправки заявки тоже нет, `form.onsubmit` вызывает только `draftPreview(txt)`. Клиент закрыл окно: телефон потерян | P0 | Отправлять заявку на свой сервер (бот, почта или amoCRM): имя, телефон, состав, адрес страницы, UTM. После ответа 200 показать «Заявка принята», при ошибке показать телефон и мессенджеры. Мессенджеры оставить дополнением. Проверить: тестовая заявка дошла до получателя |

## P1

| URL | Улика | Уровень | Как исправить |
|---|---|---|---|
| 87 карточек, список А. Примеры: `/katalog/ekrany/noutbuk-apple-macbook-pro-13/`, `/katalog/ekrany/planshet-apple-ipad-mini/`, `/katalog/kejtering/polovnik-40-sm/`, `/katalog/kejtering/chaynik-elektricheskiy/` | В характеристиках «Размеры 2 × 2 м» у ноутбуков, планшетов, проекторов, посуды; на карточках проекторов есть и схема 2 м на 2 м. Для предмета это неверный размер. Значение пришло из `catalog.csv`, похоже на заглушку или зону установки | P1 | У предметов убрать размер, схему и расчёты от него. У баров и аттракционов подписать «Площадка 2 × 2 м», если источник это подтверждает. Поправить данные, затем пересобрать |
| 252 карточек, список Б. Примеры: `/katalog/stseny/podium-8x4/`, `/katalog/kejtering/borsch/`, `/katalog/ekrany/noutbuk-hp-pavilion-g7/` | Вместо фото векторный рисунок (`media/collection37/*.svg`, `media/collection36/*.svg`) | P1 | Поставить реальное фото или сгенерировать в стиле серии. Поиск: `collection3[67]/.*\.svg` в главном фото |
| 40 страниц, список В. Примеры: `/katalog/attrakciony/aviasimulyator-vr/`, `/katalog/kejtering/podstavka-pod-gorelku-dlya-marmita/` | «Запросите у поставщика монтажную схему»: сайт проката отправляет клиента к чужому поставщику или прокатчику. Ещё 26 страниц просят «запросить у оператора» (список В2, мягче: оператор может быть наш) | P1 | Дать факт или «пришлём схему», «уточним при заказе». Список вычитан: уместные упоминания (5 страниц, например `lozhechnyy-tir`) убраны |
| Список Г. Примеры: `/katalog/svet/pushka-sledyaschego-sveta-prtkm-575/`, `/katalog/shatry/tent-maroli/`, `/katalog/zvuk/zvukovoy-komplekt-6-kvt-na-100-150-chelovek/` | Внутренняя кухня в тексте: «В источнике названы…», «по данным партнёра», «в составе по данным источника» | P1 | Оставить только факт: «В комплекте блок питания и разъёмы ШР», «Вместимость до 3 человек». Ещё 39 страниц со словом «заявленн…» просмотреть |
| `/katalog/attrakciony/aviasimulyator-vr/`, `/katalog/shatry/tent-sidney-12x10/` | Сайт сам показывает противоречие: «в описании есть расхождение, габариты 2,5 × 2,5 м превышают участок»; «Произведение сторон даёт 120 м², в карточке указано 135 м²» | P1 | Выяснить верный размер, исправить характеристику, фразу удалить |
| 103 площадки из 393, список Д. Примеры: `/ploshchadki/ag-loft-urban/`, `/ploshchadki/geo-loft/` | «В каталоге указана сумма от 50 000 ₽ без единицы расчёта. До бронирования уточните, за какой период она действует» | P1 | Узнать единицу (час, день, депозит) и подписать. Не узнали: убрать сумму, написать «Стоимость уточним под вашу дату» |
| `/katalog/fotozony/fotozona-novogodnyaya-dozhdik/` | Ответ в FAQ, он же meta description: «Раздайте участникам крупные цифры и попросите по очереди поднимать их перед собой» | P1 | Description заменить: что это, размер, цена. FAQ заменить вопросами об аренде: монтаж, розетка, срок |
| `/katalog/attrakciony/kachalka-ferrari/` | «Устройте общий автосалон», в комплекте «Стойка ресепшн RP-6», в похожих «Просекко понг» | P1 | Переписать FAQ (возраст, вес, питание), комплект и похожие собрать из детских аттракционов |
| `/katalog/stulya/ps-d60a46a1/`, `/katalog/stulya/ps-c53a70e8/` | «Что уточнить у визажиста при заказе стула»; «Уточните у родителей и поставщика ограничения каждой модели» | P1 | Заменить на размеры, нагрузку, количество в наличии, доставку |
| Все страницы | Счётчиков нет: 0 совпадений `mc.yandex`, `metrika`, `gtag`, внешних запросов 0 | P1 | До рекламы поставить Метрику, цели на отправку формы, телефон и мессенджеры |
| Все страницы с формой | Галка согласия на обработку данных отмечена заранее (`checked`) | P1 | Снять `checked`, без галки не отправлять, рядом показать подсказку |

## P2, коротко

- **FAQ по шаблону.** «Какова разница в цене с вариантом…» на 461 карточке, «Какие характеристики у…» на 351. На `/katalog/attrakciony/avtomat-basketbol-novogodniy/` сравнивается цена за 3 часа с ценой за сутки. К первому ответу механически приклеено «в аренду в Москве от N ₽».
- **«Пример комплекта».** На 169 карточках один стул или кресло; на 33 карточках сцен «Выступление со зрителями» с 1 стулом. Поставить количество под число гостей.
- **`/katalog/fotozony/novogodnyaya-retro-fotozona/`.** FAQ про старый телевизор, в источниках его нет (телефоны, чемоданы, граммофоны, часы). Сверить с фото.
- **Не тот раздел.** `/katalog/stseny/dezinfektsiya-territorii/`, `/katalog/mebel/morozilka-lar-vitrina-350-l/`, `/katalog/svet/naduvnaya-gorka-pushka/`, `/katalog/kejtering/polosa-prepyatstviy-nlo-letayuschaya-tarelka/`; в «Кейтеринге» ещё тепловые пушки Master и чаша олимпийского огня.
- **Фото не о том.** `/katalog/kejtering/podstavka-pod-gorelku-dlya-marmita/`: на фото мармит целиком.
- **Чужие персонажи и бренды на фото, решить, оставлять ли.** `/katalog/attrakciony/batut-s-gorkoy-gubka/`, `/katalog/fotozony/fotozona-mortal-combat/`, `/katalog/fotozony/fotozona-futbol-naya-messi/`, `/katalog/fotozony/fotozona-morfologiya/` (логотип Philips).
- **Одно фото у разных товаров.** 17 групп, 36 карточек: например, три прямые светодиодные фотозоны, комплекты звука 3 и 6 кВт, тепловые пушки 44 и 80 кВт, пирамиды 105 и 99.
- **Повторяющиеся товары в `/katalog/zvuk/`.** Meyer Sound UPM-1P, DAS Vantec 15A, Yamaha CL5 и M7CL-48, Mackie DL1608, Behringer X-32, ATEM Mini Extreme ISO.
- **Цена в title.** `/katalog/fotobudki/` «от 21 500 ₽», а в разделе есть 19 000 и 21 000 ₽. `/katalog/stseny/` «от 25 000 ₽», есть подиумы от 18 000 ₽.
- **Прочее.** Длинное тире в title на 425 страницах (394 из раздела площадок). `/katalog/stulya/index.html` отвечает 200, нужен 301 на `/katalog/stulya/`. JSON-LD `sameAs` ведёт на сам сайт. На `/kontakty/` нет реквизитов. `/akcii/` почти пустая.

## Проверено, замечаний нет

- Ответ 200 у главной, 19 разделов из ночного отчёта, robots, sitemap, sitemap-images, llms.txt. Неизвестный адрес даёт 404 с фирменной страницей. http, www и адрес без слеша дают 301 за один переход. Битых внутренних ссылок в снимке 0.
- Главная, `podium-8x4` и `kachalka-ferrari` на 1440 и 390: без ошибок консоли, битых картинок и горизонтальной прокрутки. Маска телефона с флажком работает.
- Цена на странице, в JSON-LD и в `catalog.csv` совпадает. У 332 карточек с фактами и источником числа совпали с источником, 12 из них сверены вживую. Это сверка с источником: ошибку самого источника (список А) она не ловит.
- В HTML нет rent-beri, TODO, undefined, «0 ₽», WhatsApp. Водяных знаков на 176 просмотренных фото не увидел.
- Новые title стоят на всех 19 разделах, к ним добавлено « / Прокат Столица». `/katalog/generatory/` и `/katalog/karaoke/` дают 404: не опубликованы.
- Решено владельцем, не трогать: «больше 3 000 позиций», «Гарантия лучшей цены», фото партнёров, согласованные владельцем.

## Не проверено

- Характеристики примерно 1 570 карточек с источниками сверены только по цене.
- Происхождение каждого фото не устанавливалось.
- Из ночных отчётов, сам не проверял: неработающий фид `data/feed.yml`, повторы фото на главной и в «Сценах», одинаковые alt «ракурс», дубли караоке за 26 000 и 27 000 ₽, фото ведущего в «Персонале».

## Списки

### А. «Размеры 2 × 2 м» (87)
- `/katalog/attrakciony/` (18): 5-palok, bashennyy-kran, futbol-vr, interaktivnyy-stol-24-dyuyma-fhd, interaktivnyy-stol-27-dyuymov-fhd, kover-samolet, kran, kuler-dlya-vody-nastol-nyy, kuvalda, labirint, pristavka-x-box-one-i-360, proboina, sborka-razborka-oruzhiya, shou-zhzhenka, simulyator-skeytborda, simulyator-snouborda, totalizator-vibro-patrony, virtual-nyy-vratar
- `/katalog/dekor/` (1): rekvizit-sssr
- `/katalog/ekrany/` (37): igrovoy-noutbuk-hp-omen-17, klaviatura-magic-keyboard-dlya-ipad-pro-12-9, noutbuk-apple-macbook-pro-13-retina-touch-bar-m1, noutbuk-apple-macbook-pro-13-touch-bar-m2, noutbuk-apple-macbook-pro-13, noutbuk-apple-macbook-pro-14-m2, noutbuk-apple-macbook-pro-15, noutbuk-apple-macbook-pro-16-m2-max, noutbuk-apple-macbook-pro-16, noutbuk-dell630, noutbuk-hp-probook-4520s-i5, noutbuk-hp-probook-4520s, noutbuk-lenovo-e530, noutbuk-lenovo-ideapad-330, planshet-apple-ipad-air-2, planshet-apple-ipad-air-3, planshet-apple-ipad-air-9-7, planshet-apple-ipad-mini-3, planshet-apple-ipad-mini, planshet-apple-ipad-pro-10-5, planshet-apple-ipad-pro-11-m1-2021, planshet-apple-ipad-pro-11, planshet-apple-ipad-pro-12-9-2018, planshet-apple-ipad-pro-12-9-m1-2021, planshet-apple-ipad-pro-12-9, planshet-apple-ipad-pro-9-7-2021, planshet-lenovo-tab-4-tb-8504x, planshet-samsung-galaxy-tab-a-7, proektor-barco-hdx-w18, proektor-benq-mh550, proektor-benq-mp523, proektor-epson-eb-so3, proektor-epson-eh-tw5650, proektor-epson-eh-tw610, proektor-nec-px750u, proektor-panasonic-vw545n-wxga, proektor-vivitek-dh833
- `/katalog/fotozony/` (1): novogodnyaya-fotozona-v-eko-stile
- `/katalog/kejtering/` (29): bar-na-korporativ, bar-na-svad-bu, bar-novogodnyaya-himiya, bar-u-santy, bar-v-probirkah, bubble-tea-bar, chaynik-elektricheskiy, detoks-bar, holodil-nik-1400-l, holodil-nik-na-kolesah-600-l, kastryulya-dlya-induktsionnoy-plity, kastryulya, kocherga-40-sm, kofeynik-2-l, konteyner-bar-6-yacheek-plastik, kuler-dlya-vody-napol-nyy, mobil-nyy-bar, molekulyarnyy-bar, novogodniy-bar, polovnik-40-sm, rozhdestvenskiy-bar, russkiy-bar, samovary-drovyanye, samovary-elektricheskie, skovoroda-gril, termos-armeyskiy-20-l, termos-kofeynik-metallicheskiy, termos-kofeynik, welcome-bar
- `/katalog/shatry/` (1): korner-2x2-m-rozhdestvenskiy

У `korner-2x2-m-rozhdestvenskiy` размер верный, он есть в названии.

### Б. Рисунок вместо фото (252)
- `/katalog/attrakciony/` (119): aerobeysbol, balans-bord, basketbol-bandzhi, begovely, biatlonnyy-tir, bil-yard-sssr, bouling-interaktivnyy, bouling-mega, darts-pritsepi-hvostik, detskaya-kachalka-korablik, detskaya-kachalka-mashinka, detskaya-kachalka-tank, dostavka-pitstsy, doynaya-korova, doynaya-koza, dzhenga-po-russki, fakel-sportivnyy, fletbol, florbol, futbol-nyy-gol-f, futbol-po-russki, futbol-v-binoklyah, futbol-vozdushnyy, futbologol-f, gimnasticheskiy-kozel, kol-tsebros-olen, korobeynik, korporativnaya-kartina, kovrik-gimnasticheskiy, kovrik-tantseval-nyy, kulinarnoe-kazino-zheleynoe, labirint-kruglyy, lazernyy-labirint, lovushka-bokserskaya, lozhechnyy-tir, maslenichnyy-stolb, master-klass-adresnik-dlya-sobak, master-klass-bombochki-dlya-vanny, master-klass-buton-erki, master-klass-chaynyy-kupazh, master-klass-dekor-bannyh-shapok, master-klass-dekor-fotoramok, master-klass-dekor-solntsezaschitnyh-ochkov, master-klass-figurnoe-panno-iz-polimernoy-gliny, master-klass-kapholder, master-klass-kartina-iz-gipsa, master-klass-kosmos-v-banke, master-klass-kovrovaya-vyshivka, master-klass-kukla-horovodnitsa, master-klass-lapti, master-klass-lettering, master-klass-linogravyura, master-klass-lovets-solntsa, master-klass-marmorirovanie, master-klass-modelirovanie-iz-vozdushnyh-sharov, master-klass-obvesy-na-sumku, master-klass-origami, master-klass-parfyum, master-klass-pesochnaya-kartina, master-klass-pletenie-fenechek, master-klass-pletenie-iz-bisera, master-klass-risovanie-kofe, master-klass-risovanie-na-mini-holstah, master-klass-risovanie-vinom, master-klass-rospis-futbolok, master-klass-rospis-i-dekor-derevyannogo-manekena, master-klass-rospis-keramiki, master-klass-rospis-ptichek-svistulek, master-klass-rospis-shopperov, master-klass-rospis-tolstovok-i-dzhinsovok, master-klass-sad-horoshih-privychek, master-klass-samokrutki, master-klass-sborka-bannyh-venikov, master-klass-sbornaya-kartina, master-klass-skrab, master-klass-skvorechniki, master-klass-slaymy, master-klass-sozdanie-buketov, master-klass-starorusskie-venki, master-klass-string-art, master-klass-suhaya-pena-dlya-vanny, master-klass-tay-day, master-klass-tsvetochnyy-alfavit, master-klass-vitrazhi, master-klass-vozdushnye-zmei, nastol-nyy-futbol-sssr, nastol-nyy-hokkey-super-chexx, neyro-risovanie, petank, peyntbol-nye-figury, peyntbol-nyy-tir, pnevmofigura-olimpiyskie-kol-tsa, shafflbord-shaybord, shahmaty-nastol-nye, silomer-futbol, silomer-german, silomer-greblya, silomer-hokkey, silomer-molotoboets, silomer-narkotikam-boy, silomer-velosiped, silomer-vertikal-nyy, sleklayn-slackline, spidminton, sumo-bor-ba, sumobyki, sumohokkey, tennis-mini-pong, tir-voennyy, tsepochnaya-karusel-detskaya, velozaryadka, voleybol-komandnyy, vr-hokkey, vr-hot-dj, vr-muzykal-naya-bitva-na-barabanah, vr-muzykal-nyy-dzheday, vr-spetsnaz, vr-veselaya-gotovka, vyezdnoy-kinoteatr
- `/katalog/dekor/` (11): flazhkovaya-lenta, flisovyy-pled-bezhevyy, izgotovlenie-neonovoy-vyveski, kover-traditional, poncho-korichnevo-krasnoe, seryy-pled-v-kletku, skatert-kruglaya-3-m-belaya, skatert-pryamougol-naya-barhatnaya-kapuchino, skatert-pryamougol-naya-belaya-1-4x2-4-m, streych-skatert-d78-dlya-kokteyl-nogo-stola-belaya, zerkal-naya-kolonna-h100
- `/katalog/ekrany/` (24): fotoprinter-dnp-ds-rx1hs, interaktivnyy-stol-32-dyuyma-fhd, noutbuk-hp-6910p, noutbuk-hp-pavilion-g7, noutbuk-lenovo-b590, noutbuk-packard-bell-easynote-ts11, printer-brother-dcp-l2550dw, printer-brother-hl-l2300d, printer-brother-hl-l2320d, printer-canon-imageclass-lbp6030w, printer-canon-imageclass-mf445dw, printer-epson-ecotank-l3150, printer-epson-workforce-al-m200dn, printer-hp-laserjet-pro-m102w, printer-hp-laserjet-pro-m15w, printer-hp-laserjet-pro-m203dw, printer-hp-laserjet-pro-m404n, printer-samsung-xpress-m2020, printer-samsung-xpress-m2070w, proektor-barco-hdx-w20-flex, proektor-barco-rlm-w14, proektor-sanyo-plc-xf45, proektor-sanyo-plc-xf47, registratsiya-na-100-chelovek
- `/katalog/fotozony/` (6): fotomozaika, fotozona-serdechki, gigantskaya-selfi-palka, izgotovlenie-bukv-i-tsifr-115-sm, press-voll-teleskopicheskiy, vk-fotoprinter
- `/katalog/kejtering/` (36): assorti-gribov-lesnaya-polyana, barbekyu, borsch, boyler-s-sistemoy-dlya-varki-kofe, buterbrody-armeyskie, detskiy-bar, detskiy-ice-cream-bar, grechnevaya-kasha-s-sosiskami, grissini-s-parmskoy-vetchinoy, klassicheskiy-kal-yan, kulinarnaya-stantsiya-stroganina, kulinarnaya-stantsiya-utka-na-vertele, led, letniy-furshet, makaronovarka, makarony-s-sosiskami, nozh, perlovaya-kasha-s-myasom, pivnoy-bar, polevaya-grechnevaya-kasha-s-myasom, polevaya-kasha-s-gribami, polevaya-kuhnya-v-ofis, reshetki, ris-s-myasom, shampura, shumovka, soteynik, sous-vide-bar, stantsiya-russkaya-pech, steyki, sup-gorohovyy, sup-gribnoy, sup-kurinyy, sup-shurpa, termoboksy-90-l, voda
- `/katalog/mebel/` (1): organizatsiya-kamery-hraneniya
- `/katalog/shatry/` (12): arochnyy-shater-dyuna-6x6-m, kiosk-street-belyy, korner-kiosk-2x3-m, korner-kiosk-2x4-m, pagoda-london-5x10-m-s-ostekleniem, pagoda-london-5x10-m, pagoda-london-5x15-m-s-ostekleniem, pagoda-london-5x15-m, pagoda-london-5x5-m-s-ostekleniem, pagoda-london-5x5-m, shater-pavil-on-15x30-m, shater-pavil-on-15x35-m
- `/katalog/stseny/` (42): arochnaya-stsena-10x8-m-metallik, arochnaya-stsena-12x10-metallik, avtomobil-nyy-podium-4x6, avtomobil-nyy-podium-kruglyy-d-3-m, avtomobil-nyy-podium-kruglyy-d-6-m, ballon-s-propanom-24l-dlya-gazovogo-obogrevatelya, dezinfektsiya-territorii, dizel-nyy-generator-16-kvt-dca-25s, dizel-nyy-generator-20-kvt-dca-30s, dizel-nyy-generator-30-kvt-dca-45s, dvuskatnaya-stsena-14x10-metallik, lestnitsa-modul-naya, odnoskatnaya-stsena-10x8-m-metallik, odnoskatnaya-stsena-12x10-metallik, odnoskatnaya-stsena-14x10-metallik, odnoskatnaya-stsena-8x6-metallik, perila-dlya-stanka, podium-1x1, podium-2x1, podium-2x2, podium-3x2, podium-4x2, podium-4x3, podium-4x4, podium-5x5, podium-6x5, podium-6x7, podium-8x4, podium-8x6, podium-8x8, podium-chetvert-kruga-100x1-4, podium-dlya-pokaza-mod-10x2, podium-dlya-pokaza-mod-10x4, podium-kruglyy-d-2-m, podium-so-stupen-kami-8x2, podium-u-obraznyy, podium-y-obraznyy, podium-zakruglennyy-4x3, see-125a-400v, silovaya-kommutatsiya-do-20-kvt, silovaya-kommutatsiya-do-40-kvt, silovaya-kommutatsiya-do-80-kvt
- `/katalog/zvuk/` (1): karaoke-mashina

### В. Поставщик, прокатчик (42 фраз на 40 страницах)
- `/katalog/attrakciony/aviasimulyator-vr/` Запросите у поставщика монтажную схему до подтверждения места.
- `/katalog/attrakciony/avtomat-s-gazirovkoy/` Сообщите поставщику число стаканов каждого вкуса и объём порции.
- `/katalog/attrakciony/avtomat-s-gazirovkoy/` Проведите опрос о любимых сиропах школьных лет и сверьте лидеров голосования с ассортиментом поставщика автомата.
- `/katalog/attrakciony/batut-boks/` Достаточность зазора должен подтвердить поставщик.
- `/katalog/attrakciony/batut-s-dvizhuscheysya-past-yu-akuna-matata/` Запросите у поставщика план с крайними положениями подвижной части.
- `/katalog/attrakciony/detskoe-napol-noe-pokrytie/` Уточните у поставщика, какие элементы подойдут для обхода колонны.
- `/katalog/attrakciony/golograficheskiy-ventilyator-fan-30a/` Размер защитного ограждения уточните отдельно у поставщика.
- `/katalog/attrakciony/golograficheskiy-ventilyator-nastol-nyy-kvadratnyy/` Положение устройства подтвердите у поставщика.
- `/katalog/attrakciony/igrovoy-avtomat-mir-loterey/` Уточните у поставщика транспортные размеры и подходящий маршрут заноса.
- `/katalog/attrakciony/kacheli-bogatyr-il-ya-muromets/` Площадку для викторины по былинам вынесите за границы движения качелей по схеме поставщика.
- `/katalog/attrakciony/kostyum-dlya-estafet-brevna/` Передайте рост игрока поставщику и уточните, где окажутся отверстия для обзора.
- `/katalog/attrakciony/odnorukiy-bandit-telefon/` Уточните у поставщика ориентацию лицевой панели и место для подключения.
- `/katalog/attrakciony/polosa-prepyatstviy-koloss/` Останется три метра на оба конца, поэтому места старта и сбора группы проверьте по схеме поставщика.
- `/katalog/attrakciony/reklamnyy-robot/` Передайте поставщику обе версии текста.
- `/katalog/attrakciony/rodeo-balans/` Требования к питанию самого батута запросите у поставщика отдельно, прежде чем передавать заявку площадке.
- `/katalog/attrakciony/skalodrom-6-metrov/` Дополнительные зоны нанесите по схеме поставщика.
- `/katalog/attrakciony/skalodrom-grusha/` Для конструкции высотой 3,5 м запросите у поставщика необходимый запас сверху.
- `/katalog/attrakciony/vodnaya-gorka/` Какие сведения запросить у поставщика «Стеллы» для администрации парка?
- `/katalog/attrakciony/yarmarochnyy-skalodrom/` Передайте её вместе с планом размещения и запросите технические условия у поставщика.
- `/katalog/dekor/dekorativnyy-kamin/` Разметьте контур 1,2 × 0,4 м по схеме поставщика.
- `/katalog/dekor/novogodnyaya-arkada/` Согласуйте, с какого момента прокатчик отсчитывает время.
- `/katalog/dekor/risovarka/` Для окончательного решения уточните у поставщика требования к отступам, выводу кабеля и высоте с открытой крышкой.
- `/katalog/elki/pnevmofigura-ded-moroz/` Запросите у поставщика запись звука работающей фигуры.
- `/katalog/fotozony/batut-fotozona-novogodniy-tron/` Запросите у прокатчика схему с отступами и местом для входа и выхода детей.
- `/katalog/fotozony/fotozona-freezelight/` Требуемый зазор уточните у прокатчика.
- `/katalog/fotozony/retro-fotozona-23-fevralya/` Требуемый зазор уточните у прокатчика.
- `/katalog/fotozony/selfi-zerkalo-s-lampami/` Зона установки от 2,5 × 2,5 м, точную площадку уточните у прокатчика.
- `/katalog/kejtering/gazovyy-gril/` Уточните у поставщика габариты в транспортном виде.
- `/katalog/kejtering/podstavka-pod-gorelku-dlya-marmita/` По этим данным поставщик сможет проверить совпадение посадочных мест.
- `/katalog/kejtering/podstavka-pod-gorelku-dlya-marmita/` Уточните у поставщика число горелок для каждой модели и количество подставок в комплекте.
- `/katalog/mebel/kushetka-meditsinskaya/` Для узких поворотов передайте поставщику план коридора с шириной в обе стороны.
- `/katalog/mebel/morozilka-lar-vitrina-350-l/` Запросите у поставщика допустимый уровень заполнения и проверьте выкладку на одной коробке.
- `/katalog/stoly/streych-skatert-dlya-pryamougol-nogo-stola-belaya/` Даже если общая поверхность совпадает с размером 180 × 75 см, покажите поставщику фото опор и стыка.
- `/katalog/stulya/ps-c53a70e8/` Уточните у родителей и поставщика ограничения каждой модели.
- `/katalog/svet/aeromen-kolonna-s-podsvetkoy/` Запросите у прокатчика общий вес с упаковкой и дополнительными принадлежностями.
- `/katalog/zvuk/kolonka-b-2-d-b-audiotechnik/` Передайте прокатчику перечень уже установленной акустики и требования артиста к низким частотам.
- `/katalog/ekrany/printer-hp-laserjet-pro-m404n/` Укажите поставщику, за сколько минут их нужно получить.
- `/katalog/stseny/avtomobil-nyy-podium-kruglyy-d-3-m/` Согласуйте назначение и нагрузку с поставщиком.
- `/katalog/kejtering/induktsionnaya-plita-vok/` Запросите мощность конкретного аппарата и условия подключения у поставщика.
- `/katalog/mebel/vysokaya-cherno-serebristaya-vitrina-shirinoy-100-sm/` Сверьте массу образцов с допустимой нагрузкой на каждую полку у поставщика.
- `/katalog/dekor/chernaya-dekorativnaya-kolonna-h80/` Укажите вес и площадь опоры скульптуры и согласуйте допустимую нагрузку с прокатчиком.
- `/katalog/dekor/derevyannaya-loshadka-s-rospis-yu-pod-hohlomu/` Сначала уточните назначение модели и ограничения у прокатчика.

### В2. Оператор (29 фраз на 26 страницах)
- `/katalog/attrakciony/batut-s-gorkoy-piratskiy-ostrov/` Запросите у оператора график проверки батута и инструктажа до объявления первого рейса.
- `/katalog/attrakciony/byk-rodeo/` Узнайте у оператора, какие режимы предусмотрены для разных участников.
- `/katalog/attrakciony/kachalka-ferrari/` Запросите у оператора возрастные и другие ограничения для этой модели.
- `/katalog/attrakciony/naduvnye-kacheli/` Запросите у оператора положение выхода из купола.
- `/katalog/attrakciony/naduvnye-vodnye-kacheli/` Запросите у оператора правила допуска детей и сопровождения взрослыми.
- `/katalog/attrakciony/neulovimyy-myach/` Спросите у оператора, сколько дополнительного пространства требуется для ловли шарика и где отвести место ожидающим.
- `/katalog/attrakciony/polosa-prepyatstviy-truby/` Запросите у оператора последовательность препятствий и изобразите её значками труб, барьеров и тоннелей.
- `/katalog/attrakciony/robosobaka/` Для демонстрации в движении запросите у оператора отдельную схему маршрута.
- `/katalog/attrakciony/robot-promouter/` Подготовьте тексты для каждого сеанса и уточните у оператора, сколько занимает смена сообщения.
- `/katalog/attrakciony/vr-igra-dzhon-uik/` Кратко представьте героя и уточните у оператора цель игрового эпизода.
- `/katalog/attrakciony/vr-platforma/` Запросите у оператора видео движения платформы во время выбранного сюжета и список ограничений для посетителей.
- `/katalog/attrakciony/zorb/` Уточните у оператора, достаточно ли этого для проверки маршрута и инструктажа.
- `/katalog/attrakciony/zorb/` Для расчёта всей зоны запросите у оператора отдельную схему трассы со стартом и финишем.
- `/katalog/fotobudki/` Запросите полный рабочий контур у оператора.
- `/katalog/fotobudki/3d-selfi-360-na-svad-bu/` Запросите полный рабочий контур у оператора.
- `/katalog/fotozony/fotozona-budka-priznaniy-na-svad-bu/` Произнесите пробное пожелание и уточните у оператора длительность записи.
- `/katalog/fotozony/fotozona-bullet-time-voennaya/` Уточните у оператора сигнал начала движения.
- `/katalog/fotozony/fotozona-klipmeyker/` Запросите у оператора отдельные фрагменты для монтажа.
- `/katalog/fotozony/pryamaya-3x2-5-svetodiodnaya-fotozona/` Запросите у оператора размеры видимой части экрана в пикселях.
- `/katalog/fotozony/pryamaya-3x2-5-svetodiodnaya-fotozona/` Сохраните эти пропорции в эскизе, а точный размер файла запросите у оператора.
- `/katalog/kejtering/myagkoe-morozhenoe/` Запросите у оператора скорость работы с выбранными стаканчиками и посыпками.
- `/katalog/kejtering/polosa-prepyatstviy-nlo-letayuschaya-tarelka/` Границы зоны для участников уточните у оператора.
- `/katalog/svet/generator-myl-nyh-puzyrey-antari-b-200/` Запросите у оператора расход за минуту в выбранном режиме и умножьте на полученное время.
- `/katalog/svet/led-shar-diametrom-1-5m-shag-2-5/` Запросите у оператора развёртку сферического экрана.
- `/katalog/svet/led-shar-diametrom-1-5m-shag-2-5/` Попросите у оператора развёртку поверхности и повторите знак в нескольких секторах.
- `/katalog/attrakciony/lazernyy-labirint/` Для лабиринта со световыми лучами покажите окна и уточните у оператора требования к освещению.
- `/katalog/attrakciony/silomer-velosiped/` Уточните у оператора продолжительность попытки вместе с настройкой тренажёра для следующего участника.
- `/katalog/attrakciony/vr-muzykal-nyy-dzheday/` Сначала уточните у оператора, можно ли повторно запускать выбранную композицию и сохранять результат попытки.
- `/katalog/attrakciony/vr-veselaya-gotovka/` Уточните у оператора, какие блюда встречаются в игре.

### Г. Источник, партнёр, карточка, описание (27 фраз)
- `/katalog/attrakciony/arena-put-lidera/` В описании указана длина от 120 м.
- `/katalog/attrakciony/attraktsion-bitva-robotov/` В карточке указана аренда от 28 000 ₽ за сутки.
- `/katalog/attrakciony/aviasimulyator-vr/` В описании есть расхождение.
- `/katalog/attrakciony/avos-ka/` В карточке указан один участник.
- `/katalog/attrakciony/batut-kenguru-tramplin/` Для мачт и жгутов проверьте ещё и высоту свободного пространства над площадкой, в карточке указано 6 м.
- `/katalog/attrakciony/golograficheskiy-ventilyator-fan-42w/` По данным партнёра, яркости хватает для дневного света и открытых площадок.
- `/katalog/attrakciony/komandnaya-raketa/` Сама ракета занимает 1,05 м² (3,5 × 0,3 м), но для запуска нужна дистанция: в источнике указано помещение 20 × 4 × 3 м.
- `/katalog/attrakciony/totalizator-tarakan-i-bega/` Да, в описании указаны настоящие тараканы.
- `/katalog/fotozony/fotozona-oblozhka-zhurnala/` По данным карточки это подтвердить нельзя.
- `/katalog/fotozony/fotozona-plaha-s-toporom/` В карточке указан период 6 часов.
- `/katalog/shatry/tematicheskie-palatki/` Вместимость по данным партнёра: до 3 человек.
- `/katalog/shatry/tent-maroli/` Вместимость по данным партнёра: до 3 человек.
- `/katalog/shatry/tent-sidney-12x10/` Произведение сторон даёт 120 м², в карточке указано 135 м².
- `/katalog/shatry/tent-sidney-20x18/` В карточке указана высота 8,6 м.
- `/katalog/stoly/oval-nyy-stol-dlya-peregovorov-korichnevyy/` В карточке указаны 220 см и 3,7 м, то есть 220 и 370 см.
- `/katalog/svet/naduvnaya-gorka-pushka/` В описании указано до 20 участников.
- `/katalog/svet/pushka-sledyaschego-sveta-prtkm-575/` В источнике названы блок питания и разъёмы ШР.
- `/katalog/zvuk/qsc-k12-2-akusticheskaya-2-kvt-aktivnaya-sistema/` Для K12.2 в карточке указана мощность 2 кВт, но при замене также важны разъёмы, место установки и настройки акустики.
- `/katalog/zvuk/zvukovoy-komplekt-3kvt-na-30-90-chelovek/` В составе по данным источника: 2 колонки, 2 стойки под колонки, коммутация и микшерный пульт.
- `/katalog/zvuk/zvukovoy-komplekt-6-kvt-na-100-150-chelovek/` В составе по данным источника: 4 колонки, 4 стойки под колонки, коммутация и микшерный пульт.
- `/katalog/zvuk/zvukovoy-komplekt-na-1-5-kvt-na-20-75-chelovek/` В составе по данным источника: 2 колонки, 2 стойки под колонки, коммутация и микшерный пульт.
- `/koncert-festival/` Для комплекта звука 7 кВт в описании указано шесть часов.
- `/katalog/attrakciony/dostavka-pitstsy/` В описании указаны шесть частей пиццы, поднос и пять жердей.
- `/katalog/attrakciony/master-klass-sborka-bannyh-venikov/` В описании указаны натуральные травы и листья.
- `/katalog/stulya/ps-00551338/` В карточке указана полная высота со спинкой, 101 см.
- `/katalog/stulya/ps-b63a0e4f/` В карточке указана полная высота 82 см.
- `/katalog/stulya/ps-dc3a0c4b/` По данным карточек ряд станет короче на 32 см при тех же промежутках.

### Д. Площадки с ценой без единицы (103)
- `/ploshchadki/` (103): geo-loft, loftprostranstvo-parallel, 1930-moscow, ag-loft-urban, amalteya-hall, archiloft, arena-mnevniki, armatur, banketnyj-zal-schastlivye-vremena, banketnyy-zal-allyur, banketnyy-zal-estet, banketnyy-zal-favorit, banketnyy-zal-grafskiy, banketnyy-zal-kaminnyy, banketnyy-zal-kantri, banketnyy-zal-olimp, banketnyy-zal-omega-rooftop, banketnyy-zal-pegas, banketnyy-zal-river-loft, baza-otdyha-petrovskiy-bereg, baza-otdyha-round-lake, berezki-club, biznestsentr-skolteh, biznestsentr-tumo, bogema-loft-balance, bogema-loft-bronza, bogema-loft-estetika, bogema-loft-idealista, bogema-loft-multiroom, crystal-ballroom, cube-moscow, dom-kultury-fotofaktura, dom-kultury-rassvet, empire-sky-loft, erzia-event, event-hall-metelitsa, flexity-ovchinnikovskaya, futurione, giperkub, greygreen, hlebozavod-9-boylernaya, iksha-river-club, kampus-mshu-skolkovo, kinokontsertnyy-kompleks-mosfilm, konferenc-zal-otel-aeropolis, konferentszal-matreshka-v-skolkovo, konferentszal-v-otele-astro-plaza, konnosportivnyy-klub-na-begovoy, kontsertnyy-zal-barviha-luxury-village, kontsertnyy-zal-base, kulturnyy-centr-hlebozavod-9, lapino-event-hall, loft-idealista, loft-na-kurskoy, loft-na-serpuhovskoy, loft-prostranstvo-goelro, loftprostranstvo-gold, loftprostranstvo-neft, lovely-loft, malyy-zal-osobnyaka-yusupovyh, marea, mira-hall, mnogofunktsionalnyy-plyazh-uletay, muzeyusadba-muravevyhapostolov, muzykalnyy-teatr-gelikonopera, natsionalnyy-konnyy-park-rus, omega-belorusskaya-bounce, orbita-den-i-noch, osnovnoy-zal-osobnyaka-yusupovyh, osobnyak-na-maloj-ordynke, osobnyak-na-volhonke, osobnyak-saltykova-bolshoj-banketnyj-zal, osobnyak-smirnovyh, otel-standart-zal-lunohod, palaty-a-d-drutskogo, park-matreshka, restoran-bellini, restoran-poshablim, restorannyy-kompleks-kaluzhskaya-zastava, river-palace-banketnyy-teplohod, sistema-gallery, sportivnyy-stadion-meteor, stadion-kurchatovets, stadion-salyut, stadion-yantar, studio-holl, tancevalnyy-zal-monarh, teatr-na-trubnoy, teatr-vishnevyy-sad, tehnopark-skolkovo, the-great-yakimanka-hall, uchebnovystavochnyy-kompleks-timiryazev, usadba-baryshnikova, vk-stadium, volga-hall, vorobevy-holl, vystavochnyy-kompleks-art-space, yaht-klub-burevestnik, yaht-klub-komandor, yahtklub-gals, yahtklub-troitskoe, zagorodnyj-klub-k-club, zal-mansarda

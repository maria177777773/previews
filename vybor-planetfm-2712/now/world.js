// globus/dannye/{stancii,strany,goroda}.json. Only HTTPS streams verified by GET.
// name, stream, city, latitude, longitude, country, ISO, featured city, timezone, languages
const world = [
  ["Radio Ici & Maintenant","https://s64.radiolize.com/radio/8090/radio.mp3","Париж",48.857,2.352,"Франция","FR",1,"Europe/Paris",["fr"]],
  ["J1 HITS","https://jenny.torontocast.com:2000/stream/J1HITS?_=184325","Токио",35.676,139.65,"Япония","JP",1,"Asia/Tokyo",[]],
  ["RADIO DIMENSIONE RELAX","https://az1.mediacp.eu/listen/radiodimensionerelax/radio.mp3","Рим",41.903,12.496,"Италия","IT",1,"Europe/Rome",["it"]],
  ["Radio Fury Fusion","https://radyo.turcloud.com.tr/listen/radio_fury_fusion/radio.mp3","Стамбул",41.021,28.926,"Турция","TR",1,"Europe/Istanbul",["en","tr"]],
  ["Radio Callao Madrid","https://server8.emitironline.com:18176/stream","Мадрид",40.417,-3.704,"Испания","ES",1,"Europe/Madrid",["es"]],
  ["Bushwick Radio","https://streaming.live365.com/a62613","Нью-Йорк",40.861,-73.884,"США","US",1,"America/New_York",["en"]],
  ["راديو وياك · Radiowayak","https://work.radiowayak.org/listen/live/live.mp3","Каир",30.044,31.236,"Египет","EG",1,"Africa/Cairo",[]],
  ["Radio UNAM 96.1","https://tv.radiohosting.online:9484/stream","Мехико",19.434,-99.133,"Мексика","MX",1,"America/Mexico_City",["es"]],
  ["bombaybeats","https://strmreg.1.fm/bombaybeats_mobile_mp3","Мумбаи",19.076,72.877,"Индия","IN",1,"Asia/Kolkata",["hi"]],
  ["Refuge Worldwide","https://streaming.radio.co/s3699c5e49/listen","Берлин",52.52,13.405,"Германия","DE",1,"Europe/Berlin",[]],
  ["ELEKTRA RADIO","https://cast3.hoost.com.br:8952/stream","Рио-де-Жанейро",-22.907,-43.173,"Бразилия","BR",1,"America/Sao_Paulo",[]],
  ["2MBS Fine Music","https://radio12.shoutcast.net.au:2020/stream/2MBS-ICE","Сидней",-33.87,151.21,"Австралия","AU",1,"Australia/Sydney",["en"]],
  ["Культура","https://icecast-vgtrk.cdnvideo.ru/kulturafm_aac_64kbps","Москва",55.788,37.578,"Россия","RU",1,"Europe/Moscow",[]],
  ["CAPITAL","https://media-ssl.musicradio.com/CapitalUK","Лондон",51.507,-0.128,"Великобритания","GB",1,"Europe/London",["en"]],
  ["ORF Hitradio Ö3","https://orf-live.ors-shoutcast.at/oe3-q2a","Вена",48.208,16.373,"Австрия","AT",1,"Europe/Vienna",["de"]],
  ["La 100, 99.9 FM","https://playerservices.streamtheworld.com/api/livestream-redirect/FM999_56.mp3","Буэнос-Айрес",-34.602,-58.437,"Аргентина","AR",1,"America/Argentina/Buenos_Aires",["es"]],
  ["LOVE 972","https://playerservices.streamtheworld.com/api/livestream-redirect/LOVE972FM_PREM.aac","Сингапур",1.295,103.792,"Сингапур","SG",1,"Asia/Singapore",["zh"]],
  ["yojosuknam Radio","https://stream.yojosuknam.com/live.mp3","Ыйджонбу",37.738,127.034,"Южная Корея","KR",0,"Asia/Seoul",["en","ko"]],
  ["93.5 Top Radio FM","https://a10.asurahosting.com:8250/radio.mp3","Бангкок",13.726,100.508,"Таиланд","TH",1,"Asia/Bangkok",[]],
  ["Indie X FM","https://kathy.torontocast.com:2695/stream","Лос-Анджелес",34.052,-118.244,"США","US",1,"America/Los_Angeles",["en"]],
  ["M80 Rádio · Ballads","https://stream-icy.bauermedia.pt/m80ballads.aac","Лиссабон",38.707,-9.141,"Португалия","PT",1,"Europe/Lisbon",["pt"]],
  ["Marrakech Plus","https://cast5.my-control-panel.com/proxy/marrakec/stream","Марракеш",31.629,-7.981,"Марокко","MA",1,"Africa/Casablanca",["ar","fr"]],
  ["The Rock","https://digitalstreams.mediaworks.nz/rock_net_icy","Окленд",-36.878,174.767,"Новая Зеландия","NZ",1,"Pacific/Auckland",[]],
  ["DJ Radio Dubai","https://listen.radioking.com/radio/623812/stream/685903","Дубай",25.205,55.271,"ОАЭ","AE",1,"Asia/Dubai",["en"]],
  ["RTFM.fm","https://stream.rtfm.fm/aac256","Новосибирск",55.03,82.92,"Россия","RU",1,"Asia/Novosibirsk",["de","en","ru"]],
  ["Спутник 107.0 FM","https://online.sputnik107.ru/sputnik107?v=1715804319955","Екатеринбург",56.839,60.606,"Россия","RU",1,"Asia/Yekaterinburg",[]],
  ["Jamm FM Amsterdam","https://ats.jammfm.nl/stream320.php","Амстердам",52.37,4.895,"Нидерланды","NL",1,"Europe/Amsterdam",[]],
  ["БИМ-радио","https://bimradio.hostingradio.ru/bimradio128.mp3","Казань",55.796,49.109,"Россия","RU",1,"Europe/Moscow",[]],
  ["Radio Udaan","https://stream.radioudaan.com/listen/radio_udaan/radio.mp3","Дели",28.678,77.18,"Индия","IN",0,"Asia/Kolkata",["hi"]],
  ["SumerFm Iraq","https://l3.itworkscdn.net/itwaudio/9012/stream","Багдад",33.305,44.386,"Ирак","IQ",0,"Asia/Baghdad",["ar"]],
  ["Mettaswara Koplo","https://mettaswara.com:8700//koplo","Джакарта",-6.202,106.821,"Индонезия","ID",0,"Asia/Jakarta",["jv"]],
  ["Hum FM 106.2","https://server.mediacast4u.stream/8002/stream","Карачи",24.795,67.071,"Пакистан","PK",0,"Asia/Karachi",["en","ur"]],
  ["El Bahdja","https://webradio3.tda.dz:8001/ElBahdja_64K.mp3","Алжир",36.748,3.068,"Алжир","DZ",0,"Africa/Algiers",["ar","fr"]],
  ["News Radio","https://a2.asurahosting.com:8160/radio.mp3","Бангалор",12.939,77.622,"Индия","IN",0,"Asia/Kolkata",["en","hi"]],
  ["Mix Megapol 104,3","https://live-bauerse-fm.sharp-stream.com/mixmegapol_instream_se_mp3","Стокгольм",59.327,18.015,"Швеция","SE",0,"Europe/Stockholm",["sv"]],
  ["Radyo Karadeniz","https://radyomar.80.yayin.com.tr/;","Ардешен",41.192,40.99,"Турция","TR",0,"Europe/Istanbul",["tr"]],
  ["Kiss FM 100","https://atunwadigital.streamguys1.com/kiss100fm","Найроби",-1.287,36.815,"Кения","KE",0,"Africa/Nairobi",[]],
  ["Citi FM","https://citi973fm.radioca.st/index.html:80/;stream.mp3","Кумаси",6.595,-1.406,"Гана","GH",0,"Africa/Accra",["en"]],
  ["Colombia Salsa Dura","https://play10.tikast.com/proxy/colsalsadura?mp=/stream","Манисалес",5.051,-75.505,"Колумбия","CO",0,"America/Bogota",["es"]],
  ["Suara Soneta","https://a2.siar.us//listen//suarasoneta//radio.mp3","Банюванги",-8.215,114.374,"Индонезия","ID",0,"Asia/Jakarta",["id"]],
  ["RTS 92.5 RSI","https://10gb1.acangroup.org:8000/rsi","Дакар",14.711,-17.456,"Сенегал","SN",0,"Africa/Dakar",["fr"]],
  ["ThobelaFM","https://playerservices.streamtheworld.com/api/livestream-redirect/THOBELAAAC.aac","Полокване",-23.87,29.432,"ЮАР","ZA",0,"Africa/Johannesburg",[]],
  ["Almunir Radio","https://live.munir.ly/proxy/almunirtip/stream","Триполи",32.894,13.18,"Ливия","LY",0,"Africa/Tripoli",["ar"]],
  ["Radio Panamericana","https://mdstrm.com/audio/6598b62dded1380470f4e539/icecast.audio","Лима",-12.05,-77.04,"Перу","PE",0,"America/Lima",["es"]],
  ["Radio Red Phuket","https://stream.chiliradio.app/radiored","Ко-Ланта",7.543,99.062,"Таиланд","TH",0,"Asia/Bangkok",["en","th"]],
  ["101.7 Your Love FM","https://radio.1017yourlovefm.com/listen/sanibpwersa/radio.mp3","Мандалуёнг",14.574,121.003,"Филиппины","PH",0,"Asia/Manila",[]],
  ["Mareb Radio","https://radio.al7eah.net/8034/stream","Шибам",15.553,48.516,"Йемен","YE",0,"Asia/Aden",["ar"]],
  ["Radio Foorti","https://radiofoorti.fm/api/stream","Дакка",23.683,90.417,"Бангладеш","BD",0,"Asia/Dhaka",["bn"]],
  ["Jeddah","https://base44.app/api/apps/6a1fdf6444e437e5f3a701be/files/mp/public/6a1fdf6444e437e5f3a701be/cee738f00_WithoutLoveWhatsLife_.mp3","Джидда",21.486,39.193,"Саудовская Аравия","SA",0,"Asia/Riyadh",[]],
  ["Urbano 105.9","https://usa18.fastcast4u.com/proxy/rmoohhrw?mp=/1","Сан-Хосе",9.935,-84.08,"Коста-Рика","CR",0,"America/Costa_Rica",["es"]],
  ["Radio Nagpur Live","https://a6.asurahosting.com:8360/radio.mp3","Нагпур",21.153,79.081,"Индия","IN",0,"Asia/Kolkata",["hi"]],
  ["Mera FM 107.4","https://samaakhi107-itelservices.radioca.st/stream","Равалпинди",33.658,73.085,"Пакистан","PK",0,"Asia/Karachi",["ur"]],
  ["Народное Радио","https://live.novoeradio.by:444/live/narodnoeradio_aac128/icecast.audio","Минск",53.909,27.541,"Беларусь","BY",0,"Europe/Minsk",[]],
  ["O'zbegim Taronasi","https://fm101.uz:9943/fm101_low.aac","Ташкент",41.31,69.28,"Узбекистан","UZ",0,"Asia/Tashkent",[]],
  ["HardBestFM-Hardcore","https://fm.hardbest.cn/listen/hardcore/radio.mp3","Гаочжоу",21.931,110.853,"Китай","CN",0,"Asia/Shanghai",["en","zh"]],
  ["Piatã FM","https://streaming.livespanel.com:9430/stream","Салвадор",-13.001,-38.472,"Бразилия","BR",0,"America/Bahia",[]],
  ["REDfm","https://22273.live.streamtheworld.com/RED_FMAAC.aac","Кучинг",1.554,110.341,"Малайзия","MY",0,"Asia/Kuching",["en","zh"]],
  ["La Mejor Monterrey","https://playerservices.streamtheworld.com/api/livestream-redirect/XHSROFM_SC","Монтеррей",25.685,-100.318,"Мексика","MX",0,"America/Monterrey",["es"]],
  ["AfriRádio","https://cast4.asurahosting.com/proxy/afriradi/stream","Луанда",-8.83,13.227,"Ангола","AO",0,"Africa/Luanda",["pt"]],
  ["LOVE RADIO","https://stream.mmgmoldova.md:8443/lovefm","Теленешты",47.412,28.37,"Молдова","MD",0,"Europe/Chisinau",["ro","ru"]],
  ["Antenna Web Havana","https://cuba.radioantennaweb.com/havana","Камагуэй",21.522,-77.781,"Куба","CU",0,"America/Havana",["es"]],
  ["Falklands Radio","https://streaming.broadcastradio.com:8332/flklnd","Порт-Стэнли",-51.722,-57.81,"Фолклендские острова","FK",0,"Atlantic/Stanley",["en"]],
  ["Salsa Pal Mundo","https://usa18.fastcast4u.com/proxy/hrodri02?mp=/1","Аресибо",18.454,-66.711,"Пуэрто-Рико","PR",0,"America/Puerto_Rico",[]],
  ["Mirchi FM","https://vm65162.streamerr.co/listen/mirchi/radio.mp3","Де-Ар",-30.787,23.994,"ЮАР","ZA",0,"Africa/Johannesburg",[]],
  ["LOS40 Chile","https://playerservices.streamtheworld.com/api/livestream-redirect/LOS40_CHILEAAC.aac","Сантьяго",-33.437,-70.651,"Чили","CL",0,"America/Santiago",["es"]],
  ["Radio Manggarai 88","https://radiomanggarai88.online/listen/rm88/radio.mp3","Рутенг",-8.616,120.456,"Индонезия","ID",0,"Asia/Makassar",["id"]],
  ["Radio Mokashefeh","https://s2.radio.co/sbe3f44c5d/listen","Ардакан",32.428,53.688,"Иран","IR",0,"Asia/Tehran",["fa"]],
  ["Útvarp Saga","https://stream.utvarpsaga.is/Hljodver","Рейкьявик",64.14,-21.903,"Исландия","IS",0,"Atlantic/Reykjavik",["is"]],
  ["Dalga FM","https://live.dinle.az/dalgafm","Баку",40.387,49.797,"Азербайджан","AZ",0,"Asia/Baku",["az"]],
  ["102.9 Radio Astral","https://free.rcast.net/74066","Сан-Сальвадор",13.702,-89.203,"Сальвадор","SV",0,"America/El_Salvador",["en","es"]],
  ["EthiOldies","https://www.ethioldies.com/listen/ethioldies/radio.mp3","Сендафа",9.345,39.08,"Эфиопия","ET",0,"Africa/Addis_Ababa",[]],
  ["Radio Plus Hitz","https://altair.streamerr.co:8054/hitzlive","Махарагама",6.872,79.959,"Шри-Ланка","LK",0,"Asia/Colombo",["en","hi","ta"]],
  ["Mindful Meditation","https://www.hodlharmony.com/radio/meditation.mp3","Брейдентон",27.497,-82.574,"США","US",0,"America/New_York",[]],
  ["Radio Biwi Inter","https://sonic.mediacp.eu/8040/;","Буссе",12.686,-2.021,"Буркина-Фасо","BF",0,"Africa/Ouagadougou",["fr"]],
  ["РадиоКанск","https://azura-cast.radiokansk.ru/listen/radiokansk/live","Канск",56.196,95.706,"Россия","RU",0,"Asia/Krasnoyarsk",["en","ru"]],
  ["Los 40 Ecuador","https://streamingecuador.com:7051/stream","Кито",-0.229,-78.519,"Эквадор","EC",0,"America/Guayaquil",[]],
  ["Tarsus FM","https://tarsusfm.80.yayin.com.tr//stream","Тарсус",36.921,34.885,"Турция","TR",0,"Europe/Istanbul",[]],
  ["Magic 102.7 FM","https://iic.streamguys1.com/MAGIC","Девоншир",32.308,-64.751,"Бермудские острова","BM",0,"Atlantic/Bermuda",["en"]],
  ["Radio One","https://centova57.instainternet.com/proxy/vivavoceltd?mp=/stream","Порт-Луи",-20.223,57.623,"Маврикий","MU",0,"Indian/Mauritius",["en","fr"]],
  ["Yumi FM","https://stream.rcs.revma.com/n5vb288kmbpwv","Порт-Морсби",-9.46,147.192,"Папуа - Новая Гвинея","PG",0,"Pacific/Port_Moresby",[]],
  ["Saint FM","https://orbit.citrus3.com:8306/stream","Джеймстаун",-15.633,-5.823,"Остров Святой Елены","SH",0,"Atlantic/St_Helena",[]],
  ["CIN Khabar","https://streaming.softnep.net:10996/;stream.nsv&type=mp3&volume=60","Лалитпур",27.681,85.322,"Непал","NP",0,"Asia/Kathmandu",["ne"]],
  ["Hiti FM","https://n01.radiojar.com/u0yz7p0mb.mp3","Таити",-17.646,-149.485,"Французская Полинезия","PF",0,"Pacific/Tahiti",["en","fr"]],
  ["Hopefy Radio MG","https://hopefy.fanantenanahoanao.org/listen/hopefy_radio_mg/radio.mp3","Антананариву",-18.913,47.554,"Мадагаскар","MG",0,"Indian/Antananarivo",["mg"]],
  ["Innovation FM","https://radio.fdvi.org/live","Чикапа",-6.432,20.791,"ДР Конго","CD",0,"Africa/Lubumbashi",["fr","ln"]],
  ["Eres Radio 98.5 FM","https://sp5.servidorrprivado.com/8789/stream","Кочабамба",-17.376,-66.158,"Боливия","BO",0,"America/La_Paz",["en","es"]],
  ["HOTT 95.3FM","https://ice64.securenetsystems.net/HOTT953","Бриджтаун",13.096,-59.609,"Барбадос","BB",0,"America/Barbados",["en"]],
  ["Kosmos 94.1","https://edge.iono.fm/xice/88_high.mp3","Виндхук",-22.577,17.075,"Намибия","NA",0,"Africa/Windhoek",["af","en"]],
  ["Offshore Radio","https://live.offshoreradio.net/listen/offshore_radio/radio.mp3","Виктория",-4.619,55.451,"Сейшельские Острова","SC",0,"Indian/Mahe",["en"]],
  ["radio Rapar","https://audio-edge-ey5nr.ams.s.radiomast.io/d7e8093b-6a7e-4442-a096-37f259cb7092","Парамарибо",5.773,-55.129,"Суринам","SR",0,"America/Paramaribo",["hi"]],
  ["KYUK 640 AM","https://19253.live.streamtheworld.com/KYUKAM_SC","Бетел",60.791,-161.755,"США","US",0,"America/Anchorage",["en"]],
  ["Radio Tamanrasset","https://webradio1.tda.dz:8001/Tamanrasset_64K.mp3","Таманрассет",22.789,5.531,"Алжир","DZ",0,"Africa/Algiers",["ar","fr"]],
  ["Norðlýsið","https://liveradio.stream.fo/listen/nordlysid/web","Клаксвик",62.231,-6.598,"Фарерские острова","FO",0,"Atlantic/Faroe",["fo"]],
  ["Rock&Pop Paraguay","https://cp9.serverse.com/proxy/rockandpop/stream","Асунсьон",-25.3,-57.594,"Парагвай","PY",0,"America/Asuncion",[]],
  ["Femme Pawa FM","https://radio.vbtc.vu/femmefm","Порт-Вила",-17.741,168.316,"Вануату","VU",0,"Pacific/Efate",["bi","en","fr"]],
  ["MPR Classical Piano","https://holiday.stream.publicradio.org/peacefulpiano.mp3","Сент-Пол",44.949,-93.095,"США","US",0,"America/Chicago",["en"]],
  ["GOLD INSTRUMENTAL","https://centova2.svdns.com.br:20038/stream","Флорианополис",-27.606,-48.527,"Бразилия","BR",0,"America/Sao_Paulo",["en"]],
  ["PBS 106.7FM","https://playerservices.streamtheworld.com/api/livestream-redirect/3PBS_FMAACHIGH.aac","Мельбурн",-37.799,144.99,"Австралия","AU",0,"Australia/Melbourne",[]],
  ["KICH 630 AM","https://ice25.securenetsystems.net/PWIPWI","Чалан-Паго",13.448,144.756,"Гуам","GU",0,"Pacific/Guam",["ch","en"]],
  ["True North FM","https://vistaradio.streamb.live/SB00088","Йеллоунайф",62.452,-114.377,"Канада","CA",0,"America/Edmonton",["en"]],
  ["Esan binoculars","https://fm.imediaport.com/ebradio","Агбор",6.421,6.297,"Нигерия","NG",0,"Africa/Lagos",["en"]],
  ["Rádio Unifev","https://servidor17-4.brlogic.com:7618/live?source=7250","Вотупоранга",-20.415,-49.974,"Бразилия","BR",0,"America/Sao_Paulo",[]],
  ["Ambiente 297","https://listen.radioking.com/radio/297064/stream/343591","Санта-Крус",12.521,-69.968,"Аруба","AW",0,"America/Aruba",["en","nl"]],
  ["Sonic 102.9","https://rogers.leanstream.co/rogers/edm1029.stream/icy?environment=tunein&args=tunein_01","Эдмонтон",53.498,-113.492,"Канада","CA",0,"America/Edmonton",[]],
  ["My Dee Jay Radio","https://radio.mydeejayradio.com/listen/my_dee_jay_radio/radio.mp3","Крайстчёрч",-43.532,172.636,"Новая Зеландия","NZ",0,"Pacific/Auckland",["en","es"]],
  ["Radio Océan Indien","https://stream.vestaradio.com/RadioMRV","Морони",-11.646,43.333,"Коморские Острова","KM",0,"Indian/Comoro",["ar","fr"]],
  ["Ribeira Brava FM","https://sc1.xdevel.com/ribeirabrava","Рибейра-Брава",16.613,-24.297,"Кабо-Верде","CV",0,"Atlantic/Cape_Verde",[]],
  ["Radio Maria","https://dreamsiteradiocp2.com/proxy/rmburundi2?mp=%2Fstream","Гитега",-3.373,29.919,"Бурунди","BI",0,"Africa/Bujumbura",["fr"]],
  ["Radio Grande FM","https://stm21.srvaudio.com.br:9634/stream","Пикус",-7.085,-41.474,"Бразилия","BR",0,"America/Fortaleza",[]],
  ["Radio 3 Bodø","https://stream.radio3.no/Radio3Bodo48?rp_source=1&=&&___cb=322377588283394","Будё",67.283,14.378,"Норвегия","NO",0,"Europe/Oslo",["no"]],
  ["Radio Jujuy 104.5","https://stream.djroquesalazar.com.ar/8938/stream","Сан-Педро-де-Жужуй",-24.224,-64.865,"Аргентина","AR",0,"America/Argentina/Jujuy",["es"]],
  ["Radio Universelle","https://listen.radioking.com/radio/437315/stream/491360","Овандо",-0.228,15.828,"Республика Конго","CG",0,"Africa/Brazzaville",["fr"]],
  ["Diva FM 106.1","https://s6.e-resellers.gr:8126/stream","Триполи",37.51,22.372,"Греция","GR",0,"Europe/Athens",["el"]],
  ["Rclasicos 96.9 FM","https://s5.mexside.net:8100/stream","Санта-Ана",30.542,-111.116,"Мексика","MX",0,"America/Hermosillo",["es"]],
  ["Atractiva 101.3","https://sonicstream-puntual.grupozgh.cl/8126/;","Лос-Лагос",-39.861,-72.816,"Чили","CL",0,"America/Santiago",[]],
  ["Gem FM 91.5 Bowen","https://playerservices.streamtheworld.com/api/livestream-redirect/4GEMAAC.aac","Боуэн",-20.005,148.236,"Австралия","AU",0,"Australia/Brisbane",["en"]],
  ["Shubie FM","https://listen.radioking.com/radio/626449/stream/688756","Энфилд",45.094,-63.489,"Канада","CA",0,"America/Halifax",["en"]],
  ["Radio Mix 100,7","https://playerservices.streamtheworld.com/api/livestream-redirect/MIXFM_MANAUSAAC.aac?dist=RadiosNet","Манаус",-3.135,-59.986,"Бразилия","BR",0,"America/Manaus",[]],
  ["Rádio Praia 91.6","https://centova.radio.com.pt/proxy/548?mp=/stream","Камаша",33.063,-16.331,"Португалия","PT",0,"Atlantic/Madeira",["pt"]],
  ["Radio102","https://stream.radio102.no/radio102_hq","Хёугесунн",59.389,5.304,"Норвегия","NO",0,"Europe/Oslo",["no"]],
  ["Noongar Radio","https://firstnationsmedia.stream/8028/stream","Перт",-32.012,115.851,"Австралия","AU",0,"Australia/Perth",["en"]],
  ["VORIA FM","https://radio.bravecode.net/listen/voriafm/radio.mp3","Дар-эс-Салам",-6.767,39.232,"Танзания","TZ",0,"Africa/Dar_es_Salaam",["en","sw"]],
  ["2 Love Radio","https://ais-sa2.cdnstream1.com/2210_128.mp3","Шони",35.238,-97.119,"США","US",0,"America/Chicago",["en"]],
  ["Good Radio","https://streaming2.locucionar.com/proxy/goodradio?mp=/stream","Хесус-Мария",-30.981,-64.098,"Аргентина","AR",0,"America/Argentina/Cordoba",[]],
  ["The Vox Populi","https://s5.radio.co/s9ccc1e3bd/listen","Ватукоула",-17.713,178.065,"Фиджи","FJ",0,"Pacific/Fiji",["en","fj"]],
  ["Дорожное радио Чита","https://dorognoe.hostingradio.ru:8000/dorognoe","Чита",52.03,113.5,"Россия","RU",0,"Asia/Chita",["ru"]],
  ["CFYT 106.9","https://stream.cfyt.ca/listen/stream/radio.mp3","Доусон",64.06,-139.432,"Канада","CA",0,"America/Dawson",[]],
  ["Darhan Radio","https://stream.darhanradio.com/live","Алматы",43.24,76.9,"Казахстан","KZ",0,"Asia/Almaty",["en"]],
  ["KIXP 102.3","https://kixp-3d2b3e7e.radiocult.fm/stream","Беллингхем",48.698,-122.914,"США","US",0,"America/Los_Angeles",["en"]],
  ["MGT Rádio Love Hits","https://cast.mgtradio.net/radio/8010/radio.aac","Агуа-Боа",-14.235,-51.925,"Бразилия","BR",0,"America/Cuiaba",["pt"]],
  ["Essential Radio","https://listen.radioking.com/radio/701660/stream/766967","Лусака",-15.42,28.28,"Замбия","ZM",0,"Africa/Lusaka",["en"]],
  ["104.2 베르디 라디오","https://radio.verthi.me/stream/kr-music.aac","Сеул",37.567,126.978,"Южная Корея","KR",0,"Asia/Seoul",["ko"]],
  ["Almunir Radio","https://live.munir.ly/proxy/almunir/stream","Бенгази",32.079,20.058,"Ливия","LY",0,"Africa/Tripoli",["ar"]],
  ["143.7 Dream Love Fm","https://stream.hornhost.com/8084/stream","Бансуд",12.88,121.774,"Филиппины","PH",0,"Asia/Manila",["en"]],
  ["AFO Radio English","https://stream.rcs.revma.com/8150ezy4bshvv","Куала-Лумпур",3.137,101.689,"Малайзия","MY",0,"Asia/Kuala_Lumpur",["en"]],
  ["Radio RFI Moldova","https://asculta.radiorfi.ro/live.mp3","Кишинёв",47.006,28.862,"Молдова","MD",0,"Europe/Chisinau",["en","fr","ro"]],
  ["Radio María de la Caridad","https://usa6.fastcast4u.com/proxy/aserranog/stream","Сантьяго-де-Куба",20.026,-75.825,"Куба","CU",0,"America/Havana",["es"]],
  ["WIAC 740 AM","https://sp.unoredcdn.net:8044/stream","Сан-Хуан",18.465,-66.117,"Пуэрто-Рико","PR",0,"America/Puerto_Rico",[]],
  ["Sangu Naatham","https://radio-station.widhura.lk/listen/sangu-naatham/radio.mp3","Джафна",9.745,80.031,"Шри-Ланка","LK",0,"Asia/Colombo",["en","si","ta"]],
  ["Radio 078","https://cc6.beheerstream.com/proxy/radio078?mp=%2Fstream","Каскад",-4.68,55.492,"Сейшельские Острова","SC",0,"Indian/Mahe",["en","fr"]],
  ["Hitt Radio","https://streaming.radio.co/s4d14b9fcc/listen","Торсхавн",62.114,-6.724,"Фарерские острова","FO",0,"Atlantic/Faroe",[]],
  ["The Breeze 93.9 FM","https://www.ophanim.net:8444/s/8370","Мангилао",13.444,144.794,"Гуам","GU",0,"Pacific/Guam",["ch","en"]],
  ["Bourdex 97.9 FM Abiriba","https://a8.asurahosting.com:9080/radio.mp3","Охафия",5.673,7.801,"Нигерия","NG",0,"Africa/Lagos",[]],
  ["Rock FM 96.9","https://az10.yesstreaming.net:8060/radio.mp3","Афины",37.974,23.733,"Греция","GR",0,"Europe/Athens",["el","en"]],
  ["Nehestrat FM","https://eu8.fastcast4u.com/proxy/nehestratfm?mp=/1","Додома",-6.156,35.792,"Танзания","TZ",0,"Africa/Dar_es_Salaam",[]],
  ["Радио NS Павлодар","https://service.ns.kz/bc/live","Павлодар",52.298,76.932,"Казахстан","KZ",0,"Asia/Almaty",[]],
];
// Same-city alternatives checked against globus/dannye/stancii.json.
const alternatives={
  "0": [
    [
      "France Musique Piano Zen",
      "https://icecast.radiofrance.fr/francemusiquepianozen-hifi.aac?id=radiofrance"
    ],
    [
      "Radio Campus Paris",
      "https://www.radiocampusparis.org/stream/"
    ]
  ],
  "1": [
    [
      "Antenna Web Tokyo",
      "https://tinyurl.com/Antenna-Web-Tokyo"
    ]
  ],
  "2": [
    [
      "Cafe Roma Lounge",
      "https://cafe-roma-lounge.stream.laut.fm/cafe-roma-lounge"
    ],
    [
      "Radio Antenna 1 Roma",
      "https://a1-it.newradio.it/stream?"
    ]
  ],
  "3": [
    [
      "Radyo Mars",
      "https://yayin.radyomadyo.com:9400/stream"
    ],
    [
      "Power FM",
      "https://live.powerapp.com.tr/powerfmadver/mpeg/icecast.audio"
    ]
  ],
  "4": [
    [
      "Melodia Para Dos",
      "https://sp.totalstreaming.net:8170/stream"
    ],
    [
      "Perfect Radio Coffeemusic",
      "https://stream.radiojar.com/1uqnt5zp1v8uv.mp3"
    ]
  ],
  "5": [
    [
      "NYC 212 FM",
      "https://streaming.thevolumecontrol.com/listen/nyc_212_fm/radio.mp3"
    ],
    [
      "WFUV 90.7",
      "https://onair.wfuv.org/onair-aacplus"
    ]
  ],
  "6": [
    [
      "Radio Sotak",
      "https://radio.radiosotak.com/sotak_128"
    ],
    [
      "Radio Hits 88.2",
      "https://radiohits882.radioca.st/;"
    ]
  ],
  "7": [
    [
      "Oye 89.7",
      "https://playerservices.streamtheworld.com/api/livestream-redirect/XEOYEFMAAC_SC.aac"
    ],
    [
      "W Radio",
      "https://playerservices.streamtheworld.com/api/livestream-redirect/W_RADIO_SC"
    ]
  ],
  "8": [
    [
      "Chillwave Radio",
      "https://radio.rklab.co.in/stream.mp3"
    ],
    [
      "Pew Hits Desi",
      "https://pewhits.duckdns.org/stream/pewhitsdesi"
    ]
  ],
  "9": [
    [
      "Flux FM",
      "https://fluxfm.streamabc.net/flx-fluxfmberlin-mp3-128-5859035?sABC=69n71170%230%23759014699s404754o2p8p1q4q62r578p%23nhqvb&aw_0_1st.playerid=audio&amsparams=playerid:audio;skey:1772556656"
    ],
    [
      "98.2 Radio Paradiso",
      "https://streams.paradiso.de/Berlin/mp3-128/Web/?pkey=web-radioparadiso-de&tcstring=CPXGs4APXGs4AAFADBDECKCgAAAAAAAAAAYgAAAAAAAA.YAAAAAAAAAAA"
    ]
  ],
  "10": [
    [
      "Rádio Charme",
      "https://stm1.stmsrv.com:8546/;"
    ],
    [
      "maracutaia.fm",
      "https://stream.maracutaia.fm/"
    ]
  ],
  "11": [],
  "12": [
    [
      "Radio of Russia",
      "https://icecast-vgtrk.cdnvideo.ru/rrzonam_mp3_192kbps"
    ],
    [
      "101.RU · Дискотека СССР",
      "https://pub0201.101.ru/stream/pro/aac/64/144"
    ]
  ],
  "13": [
    [
      "Love Soul Radio London",
      "https://s1.citrus3.com:8018/stream"
    ]
  ],
  "14": [
    [
      "FM4 · ORF",
      "https://orf-live.ors-shoutcast.at/fm4-q2a"
    ]
  ],
  "16": [
    [
      "AXR Manila",
      "https://playerservices.streamtheworld.com/api/livestream-redirect/AXR_MANILA.mp3"
    ]
  ],
  "21": [
    [
      "Radio Marrakech",
      "https://listen.radioking.com/radio/654328/stream/717928"
    ]
  ],
  "23": [
    [
      "Almas FM",
      "https://radio.almasfm.com/listen/almasfm/radio.mp3"
    ]
  ],
  "26": [
    [
      "The Finest Beat Street",
      "https://beatstreet.thefinest.amsterdam/listen"
    ]
  ],
  "29": [
    [
      "Darusalam Radio",
      "https://streams.radio.co/s0975ec186/listen"
    ]
  ],
  "34": [
    [
      "SR P1",
      "https://live1.sr.se/p1-aac-32"
    ]
  ],
  "36": [
    [
      "Elixir.fm",
      "https://streaming.live365.com/a89962"
    ]
  ],
  "37": [
    [
      "Ahenfie FM 106.1",
      "https://radio.localstreamgh.com/listen/ahenfie_radio_/radio.mp3"
    ]
  ],
  "38": [
    [
      "Colombia Urbana",
      "https://play10.tikast.com/proxy/colurbana?mp=/stream"
    ]
  ],
  "43": [
    [
      "Onda De Libertad Radio",
      "https://radios.blumhost.es:8220/stream"
    ]
  ],
  "49": [
    [
      "Tiquicia Rock",
      "https://usa19.fastcast4u.com:5860/;?type=http&nocache=1690470873"
    ]
  ],
  "52": [
    [
      "Center FM",
      "https://stream2.datacenter.by/stream"
    ]
  ],
  "54": [
    [
      "HardBestFM",
      "https://fm.hardbest.cn/listen/hardstyle/radio.mp3"
    ]
  ],
  "58": [
    [
      "Radio Luanda",
      "https://paineldj5.com.br:20089/stream"
    ]
  ],
  "68": [
    [
      "Vintage Radio Azerbaijan",
      "https://trucker.autoliferadio.com:1045/stream"
    ]
  ],
  "69": [
    [
      "AURA FM 99.3",
      "https://stream.miradio.in/proxy/aura/stream"
    ]
  ],
  "75": [
    [
      "Radio Platinum Fm",
      "https://streamingecuador.com:8160/radioplatinum"
    ]
  ],
  "77": [
    [
      "CRCB Internet Radio",
      "https://or.mysonicserver.com/8042/stream"
    ]
  ],
  "78": [
    [
      "Radio 7 Mauritius",
      "https://c2.radioboss.fm/stream/1056"
    ]
  ],
  "80": [
    [
      "Radio Jamestown 107.7",
      "https://orbit.citrus3.com:2020/stream/saintfmcommunityradio/;"
    ]
  ],
  "82": [
    [
      "Tiare FM",
      "https://live.tiarefm.pf:8443/tiarefm"
    ]
  ],
  "83": [
    [
      "Fiderana Web Radio",
      "https://a9.asurahosting.com/listen/fiderana/radio.mp3"
    ]
  ],
  "85": [
    [
      "Radio San Rafael 92.5 FM",
      "https://guri.tepuyserver.net:7098/stream"
    ]
  ],
  "86": [
    [
      "Radio Bimshire 106.1 FM",
      "https://listen.radioking.com/radio/635914/stream/700051"
    ]
  ],
  "87": [
    [
      "Nam Radio Local",
      "https://music-station.live/radio/8010/radio.mp3"
    ]
  ],
  "89": [
    [
      "Radio Garuda",
      "https://a3.asurahosting.com/listen/radio_garuda_suriname/radio.mp3"
    ]
  ],
  "102": [
    [
      "Radio Canal 90 FM",
      "https://c25.radioboss.fm:8187/live"
    ]
  ],
  "106": [
    [
      "Radio Atlantico",
      "https://stream.cvhosting.uk/listen/radio_atlantico/radio.mp3"
    ]
  ],
  "111": [
    [
      "Radio Culture +242",
      "https://listen.radioking.com/radio/654067/stream/717661"
    ]
  ]
};

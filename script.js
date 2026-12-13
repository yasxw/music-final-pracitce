"use strict";

const trackData = [
  { composer: "Üzeyir Hacıbəyli", title: "“Leyli və Məcnun” operasından Müqəddimə", videoId: "b_yXEA3RKVA", startTime: 0 },
  { composer: "Üzeyir Hacıbəyli", title: "“Arşın mal alan” operettasına Uvertüra", videoId: "JbZVaH-u67E", startTime: 0 },
  { composer: "Üzeyir Hacıbəyli", title: "“Koroğlu” operasına Uvertüra", videoId: "0jRenI3B2vQ", startTime: 0 },
  { composer: "Üzeyir Hacıbəyli", title: "“Koroğlu” operasından Çənlibel xoru", videoId: "cUNtUBkDV-A", startTime: 0 },
  { composer: "Üzeyir Hacıbəyli", title: "“Sənsiz” romans-qəzəli", videoId: "UMxE0nwS4QA", startTime: 0 },
  { composer: "Müslüm Maqomayev", title: "Radio marşı", videoId: "ETwGTmIu8yg", startTime: 0 },
  { composer: "Müslüm Maqomayev", title: "“Şah İsmayıl” operasına Uvertüra", videoId: "uTo79GgPXYE", startTime: 0 },
  { composer: "Asəf Zeynallı", title: "“Muğamsayağı”", videoId: "aq2ZXn6RbAo", startTime: 0 },
  { composer: "Asəf Zeynallı", title: "“Ölkəm” romansı", videoId: "0ODzI2rouEI", startTime: 0 },
  { composer: "Niyazi", title: "“Rast” simfonik muğamı", videoId: "_VdXhOp6r6o", startTime: 0 },
  { composer: "Qara Qarayev", title: "“Leyli və Məcnun” simfonik poeması", videoId: "F8aAKMBSa5Q", startTime: 0 },
  { composer: "Qara Qarayev", title: "“Yeddi gözəl” baletindən Vals", videoId: "-w3SdpeSP9g", startTime: 0 },
  { composer: "Qara Qarayev", title: "“Yeddi gözəl” baletindən Gözəllər gözəlinin rəqsi", videoId: "9JIPbTuCQK8", startTime: 0 },
  { composer: "Qara Qarayev", title: "“İldırımlı yollarla” baletindən Ehtiraslı qızın rəqsi", videoId: "jl-owo1bi4k", startTime: 0 },
  { composer: "Soltan Hacıbəyov", title: "“Karvan” simfonik lövhəsi", videoId: "u8w9lItR05U", startTime: 0 },
  { composer: "Fikrət Əmirov", title: "“Nizami” simfoniyası", videoId: "49uzheWq2Lw", startTime: 0 },
  { composer: "Fikrət Əmirov", title: "“Min bir gecə” baletindən Bağdad bazarı", videoId: "5ilm6yahUfo", startTime: 0 },
  { composer: "Fikrət Əmirov", title: "“Azərbaycan kapriççiosu”", videoId: "HBv7DWzbMJc", startTime: 0 },
  { composer: "Fikrət Əmirov", title: "“Kürd Ovşarı” simfonik muğamı", videoId: "ubIs9_o6yrU", startTime: 20 },
  { composer: "Hacı Xanməmmədov", title: "Kamança və orkestr üçün Konsert No.2", videoId: "xglo13jg8Ig", startTime: 0 },
  { composer: "Arif Məlikov", title: "“Məhəbbət əfsanəsi” baletindən Türk qızlarının rəqsi", videoId: "Ji9B4lnp8LQ", startTime: 0 },
  { composer: "Xəyyam Mirzəzadə", title: "“Gəzinti”", videoId: "hCgkKlK2kH8", startTime: 0 },
  { composer: "Aqşin Əlizadə", title: "“Cəngi”", videoId: "2SJDAjhzAJ8", startTime: 0 },
  { composer: "Fərəc Qarayev", title: "“Qobustan kölgələri” baletindən giriş", videoId: "xiV1r14cJ5Y", startTime: 0 },
  { composer: "Cavanşir Quliyev", title: "Zurna və orkestr üçün Uvertüra", videoId: "zMc9uawLc5A", startTime: 0 }
];

const composerStudyNotes = {
  "Üzeyir Hacıbəyli": {
    az: `Üzeyir Hacıbəyli (1885–1948) Azərbaycanın ilk peşəkar bəstəkarı və milli bəstəkarlıq məktəbinin banisidir. O, 1908-ci ildə Şərqdə ilk operanı (“Leyli və Məcnun”) və ilk operettaları yazmışdır. Həmçinin 1945-ci ildə Azərbaycan himnini bəstələmiş və SSRİ Xalq artisti olmuşdur.`,
    ru: `Узеир Гаджибейли (1885–1948) — первый профессиональный композитор Азербайджана и основоположник национальной композиторской школы. В 1908 году он написал первую на Востоке оперу («Leyli və Məcnun») и первые оперетты. Также он является автором гимна Азербайджана и народным артистом СССР.`
  },
  "Müslüm Maqomayev": {
    az: `Müslüm Maqomayev (1885–1937) görkəmli Azərbaycan bəstəkarı, dirijoru və Əməkdar incəsənət xadimidir. O, Qori Seminariyasında Üzeyir Hacıbəyli ilə tanış olmuş və uzun illər opera tamaşalarına dirijorluq etmişdir. Bəstəkar “Şah İsmayıl” və “Nərgiz” operalarını yazmış, 300-dən çox xalq mahnı və rəqsini nota almışdır.`,
    ru: `Муслим Магомаев (1885–1937) — выдающийся азербайджанский композитор, дирижер и заслуженный деятель искусств. Он познакомился с Узеиром Гаджибейли в Горийской семинарии и долгие годы дирижировал оперными спектаклями. Композитор написал оперы «Şah İsmayıl» и «Nərgiz», а также переложил на ноты более 300 народных песен и танцев.`
  },
  "Asəf Zeynallı": {
    az: `Asəf Zeynallı (1909–1932) professional musiqi təhsili almış ilk Azərbaycan bəstəkarlarından biri və Üzeyir Hacıbəylinin tələbəsidir. Cəmi 23 il yaşamasına baxmayaraq, o, milli romans, fortepiano və kamera musiqisinin banilərindən sayılır. O, konservatoriyada dərs demiş və Qara Qarayev kimi bəstəkarlara müəllimlik etmişdir.`,
    ru: `Асаф Зейналлы (1909–1932) — один из первых азербайджанских композиторов, получивших профессиональное музыкальное образование, и ученик Узеира Гаджибейли. Несмотря на то что он прожил всего 23 года, он считается одним из основоположников национального романса, фортепианной и камерной музыки. Он преподавал в консерватории и был учителем таких композиторов, как Кара Караев.`
  },
  "Niyazi": {
    az: `Niyazi (1912–1984) məşhur Azərbaycan dirijoru və bəstəkarı, milli dirijorluq məktəbinin görkəmli nümayəndəsidir. O, 1938–1984-cü illərdə Azərbaycan Dövlət Simfonik Orkestrinin baş dirijoru olmuşdur. Bəstəkar kimi “Xosrov və Şirin” operası, “Zaqatala süitası” və “Rast” simfonik muğamı ilə tanınır.`,
    ru: `Ниязи (1912–1984) — известный азербайджанский дирижер и композитор, выдающийся представитель национальной дирижерской школы. В 1938–1984 годах он был главным дирижером Азербайджанского государственного симфонического оркестра. Как композитор он известен оперой «Xosrov və Şirin», «Zaqatala süitası» и симфоническим мугамом «Rast».`
  },
  "Qara Qarayev": {
    az: `Qara Qarayev (1918–1982) XX əsr Azərbaycan musiqisinin ən görkəmli bəstəkarı, SSRİ Xalq artisti və dahi pedaqoqdur. O, Moskva Konservatoriyasında Dmitri Şostakoviçin sinfində təhsil almışdır. Qarayev “Yeddi gözəl” və “İldırımlı yollarla” baletlərinin, simfoniyaların və simfonik poemaların müəllifidir.`,
    ru: `Кара Караев (1918–1982) — самый выдающийся композитор азербайджанской музыки XX века, народный артист СССР и великий педагог. Он учился в Московской консерватории в классе Дмитрия Шостаковича. Караев является автором балетов «Yeddi gözəl» и «İldırımlı yollarla», симфоний и симфонических поэм.`
  },
  "Soltan Hacıbəyov": {
    az: `Soltan Hacıbəyov (1919–1974) Üzeyir Hacıbəylinin qohumu və ənənələrinin davamçısı olan görkəmli bəstəkardır. O, Moskva Konservatoriyasında təhsil almış və Azərbaycan Dövlət Konservatoriyasının rektoru olmuşdur. Bəstəkar ilk milli simfoniyalardan birini, “Gülşən” baletini və məşhur “Karvan” əsərini yazmışdır.`,
    ru: `Солтан Гаджибеков (1919–1974) — выдающийся композитор, родственник Узеира Гаджибейли и продолжатель его традиций. Он учился в Московской консерватории и был ректором Азербайджанской государственной консерватории. Композитор написал одну из первых национальных симфоний, балет «Gülşən» и знаменитое произведение «Karvan».`
  },
  "Fikrət Əmirov": {
    az: `Fikrət Əmirov (1922–1984) dünya şöhrətli Azərbaycan bəstəkarı, SSRİ Xalq artisti və Sosialist Əməyi Qəhrəmanıdır. O, 1948-ci ildə ilk simfonik muğamları (“Şur” və “Kürd-Ovşarı”) yaradaraq dünyaya yeni janr bəxş etmişdir. Həmçinin “Sevil” operası, “Min bir gecə” baleti və “Nizami” simfoniyasının müəllifidir.`,
    ru: `Фикрет Амиров (1922–1984) — всемирно известный азербайджанский композитор, народный артист СССР и Герой Социалистического Труда. В 1948 году он создал первые симфонические мугамы («Şur» и «Kürd-Ovşarı»), подарив миру новый жанр. Также он является автором оперы «Sevil», балета «Min bir gecə» и симфонии «Nizami».`
  },
  "Hacı Xanməmmədov": {
    az: `Hacı Xanməmmədov (1918–2005) Azərbaycanın milli xalq çalğı alətləri üçün konsert janrının banisidir. O, ilk dəfə tar və orkestr üçün konsert yazmış, daha sonra kamança, qarmon və fortepiano üçün konsertlər bəstələmişdir. Yaradıcılığında muğam intonasiyalarını klassik konsert forması ilə birləşdirmişdir.`,
    ru: `Гаджи Ханмамедов (1918–2005) — основоположник жанра концерта для азербайджанских народных инструментов. Он впервые написал концерт для тара с оркестром, а позже создал концерты для кяманчи, гармони и фортепиано. В своем творчестве он соединил мугамные интонации с классической концертной формой.`
  },
  "Arif Məlikov": {
    az: `Arif Məlikov (1933–2019) dünya şöhrətli Azərbaycan balet bəstəkarı və SSRİ Xalq artistidir. Onun Nazım Hikmətin pyesi əsasında yazdığı “Məhəbbət əfsanəsi” baleti 60-dan çox ölkədə səhnəyə qoyulmuşdur. O, Qara Qarayev məktəbinin davamçısı olmuş və Bakı Musiqi Akademiyasında kafedraya rəhbərlik etmişdir.`,
    ru: `Ариф Меликов (1933–2019) — всемирно известный азербайджанский балетный композитор и народный артист СССР. Его балет «Məhəbbət əfsanəsi», написанный по пьесе Назыма Хикмета, был поставлен более чем в 60 странах. Он был продолжателем школы Кара Караева и заведовал кафедрой в Бакинской музыкальной академии.`
  },
  "Xəyyam Mirzəzadə": {
    az: `Xəyyam Mirzəzadə (1935–2018) Azərbaycanın müasir musiqi cərəyanlarının aparıcı simalarından biri və Xalq artistidir. O, simfoniyalarla yanaşı, “Babək” və “Axırıncı aşırım” kimi 30-dan çox filmə musiqi yazmışdır. Yaradıcılığında postmodernizm, caz və estrada elementlərini ənənəvi formalarla birləşdirmişdir.`,
    ru: `Хайям Мирзазаде (1935–2018) — одна из ведущих фигур современных музыкальных течений Азербайджана и народный артист. Наряду с симфониями он написал музыку более чем к 30 фильмам, включая «Babək» и «Axırıncı aşırım». В своем творчестве он объединял элементы постмодернизма, джаза и эстрады с традиционными формами.`
  },
  "Aqşin Əlizadə": {
    az: `Aqşin Əlizadə (1937–2014) Azərbaycan musiqisində müasir üslubun öncüllərindən biri və Xalq artistidir. Bakı Konservatoriyasında Cövdət Hacıyevin sinfində təhsil almışdır. O, “Babək” və “Qafqaza səyahət” baletlərinin, 5 simfoniyanın və 50-dən çox film musiqisinin müəllifidir.`,
    ru: `Акшин Ализаде (1937–2014) — один из первопроходцев современного стиля в азербайджанской музыке и народный артист. Он учился в Бакинской консерватории в классе Джовдета Гаджиева. Композитор является автором балетов «Babək» и «Qafqaza səyahət», 5 симфоний и музыки более чем к 50 фильмам.`
  },
  "Fərəc Qarayev": {
    az: `Fərəc Qarayev (1943) tanınmış Azərbaycan bəstəkarı, Xalq artisti və Qara Qarayevin oğludur. O, Bakı və Moskva konservatoriyalarında professor kimi çalışmış, Yeni Musiqi cəmiyyətinin prezidenti olmuşdur. Yaradıcılığında postmodernizm və avanqard bəstəkarlıq texnikalarından istifadə etmişdir.`,
    ru: `Фарадж Караев (1943) — известный азербайджанский композитор, народный артист и сын Кара Караева. Он работал профессором в Бакинской и Московской консерваториях, а также был президентом Общества новой музыки. В своем творчестве он использовал техники постмодернизма и авангарда.`
  },
  "Cavanşir Quliyev": {
    az: `Cavanşir Quliyev (1950) Azərbaycan bəstəkarı, Xalq artisti və novator musiqi xadimidir. O, “Yaramaz”, “Təhminə” kimi filmlərə və müstəqil Azərbaycanın ilk hərbi marşı olan “Əsgər marşı”na musiqi yazmışdır. Yaradıcılığında xalq musiqisi ladlarını və aşıq havalarını simfonik aranjemanda populyarlaşdırmışdır.`,
    ru: `Джаваншир Кулиев (1950) — азербайджанский композитор, народный артист и музыкант-новатор. Он написал музыку к фильмам «Yaramaz», «Təhminə», а также первый военный марш независимого Азербайджана — «Əsgər marşı». В своем творчестве он популяризировал народные лады и ашугские напевы в симфонической аранжировке.`
  }
};

const pieceStudyNotes = {
  "b_yXEA3RKVA": {
    genre: { az: "Muğam-opera", ru: "мугам-опера" },
    az: `Bu əsər 1908-ci ildə Bakıda səhnəyə qoyulmuş və Şərqdə opera sənətinin əsasını qoymuşdur. Librettosunu bəstəkar Füzulinin eyniadlı poeması əsasında özü yazmışdır. Musiqisi əsasən muğam və təsniflər üzərində qurulub, orkestrin ifasında kədərli və lirik əhval yaradır.`,
    ru: `Это произведение было поставлено в Баку в 1908 году и положило начало оперному искусству на Востоке. Либретто композитор написал сам по мотивам одноименной поэмы Физули. Музыка построена в основном на мугамах и теснифах, а в исполнении оркестра создается грустное и лирическое настроение.`
  },
  "JbZVaH-u67E": {
    genre: { az: "Operetta / musiqili komediya", ru: "оперетта / музыкальная комедия" },
    az: `1913-cü ildə yazılmış bu musiqili komediya Azərbaycan məişətini və xalq adət-ənənələrini əks etdirir. Əsər 40-dan artıq dilə tərcümə olunmuş və dünya teatrlarında tamaşaya qoyulmuşdur. Uvertürada şən, oynaq və rəqs xarakterli orkestr musiqisi eşidilir.`,
    ru: `Написанная в 1913 году, эта музыкальная комедия отражает быт и народные традиции Азербайджана. Произведение переведено более чем на 40 языков и ставилось в театрах по всему миру. В увертюре звучит веселая, игривая и танцевальная оркестровая музыка.`
  },
  "0jRenI3B2vQ": {
    genre: { az: "Qəhrəmani-epik klassik opera", ru: "героико-эпическая классическая опера" },
    az: `1937-ci ildə tamaşaya qoyulan “Koroğlu” Azərbaycanda ilk klassik opera və bəstəkarın yaradıcılıq zirvəsidir. Əsər xalq qəhrəmanlıq dastanının motivlərinə əsaslanır. Uvertürada orkestrin güclü, marşvari və qəhrəmanlıq ruhlu səslənməsi aydın eşidilir.`,
    ru: `Поставленная в 1937 году опера «Koroğlu» — первая классическая опера в Азербайджане и вершина творчества композитора. Произведение основано на мотивах народного героического эпоса. В увертюре отчетливо слышится мощное, маршеобразное и героическое звучание оркестра.`
  },
  "cUNtUBkDV-A": {
    genre: { az: "Klassik operadan xor", ru: "хор из классической оперы" },
    az: `1937-ci ildə səhnələşdirilən “Koroğlu” operası xalq qəhrəmanlıq dastanı əsasında yazılmış ilk klassik operadır. Bu əsər Üzeyir Hacıbəylinin yaradıcılığının zirvəsini təşkil edir. Burada xor və orkestrin birgə, təntənəli və qəhrəmanlıq ruhlu ifası eşidilir.`,
    ru: `Опера «Koroğlu», поставленная в 1937 году, является первой классической оперой, написанной на основе народного героического дастана. Это произведение представляет собой вершину творчества Узеира Гаджибейли. Здесь слышится совместное, торжественное и героическое исполнение хора и оркестра.`
  },
  "UMxE0nwS4QA": {
    genre: { az: "Romans-qəzəl", ru: "романс-газель" },
    az: `1941-ci ildə Nizami Gəncəvinin 800 illiyi münasibətilə yazılmış və Bülbülün ifasında məşhurlaşmışdır. Bəstəkar bu əsərlə Azərbaycanda romans-qəzəl janrının əsasını qoymuşdur. Əsərdə fortepianonun müşayiəti ilə solo vokalın həzin və lirik ifası eşidilir.`,
    ru: `Произведение написано в 1941 году к 800-летию Низами Гянджеви и прославилось в исполнении Бюльбюля. Этим сочинением композитор заложил основу жанра романс-газель в Азербайджане. В произведении слышится печальное и лирическое сольное пение в сопровождении фортепиано.`
  },
  "ETwGTmIu8yg": {
    genre: { az: "Orkestr marşı", ru: "оркестровый марш" },
    az: `Bu əsər 1926-cı ildə Azərbaycan radiosunun ilk yayımı üçün bəstələnmişdir. 1929-cu ildə “RV-8” radiostansiyasına ithaf edildiyi üçün “RV-8 marşı” kimi də tanınır. Musiqidə nəfəsli və zərb alətlərinin şən, enerjili marş ritmi eşidilir.`,
    ru: `Это произведение было написано в 1926 году для первого эфира азербайджанского радио. В 1929 году оно было посвящено радиостанции «RV-8», поэтому также известно как «RV-8 marşı». В музыке слышится веселый, энергичный маршевый ритм духовых и ударных инструментов.`
  },
  "uTo79GgPXYE": {
    genre: { az: "Muğam-opera", ru: "мугам-опера" },
    az: `1919-cu ildə səhnələşdirilən “Şah İsmayıl” bəstəkarın ilk irihəcmli səhnə əsəridir. Opera Şah İsmayıl Xətainin eşq macərası və hakimiyyət uğrunda mübarizəsindən bəhs edir. Uvertürada muğam intonasiyalarına əsaslanan dramatik və təntənəli orkestr musiqisi eşidilir.`,
    ru: `Поставленная в 1919 году опера «Şah İsmayıl» — первое крупное сценическое произведение композитора. Опера рассказывает о любовной истории и борьбе за власть шаха Исмаила Хатаи. В увертюре звучит драматичная и торжественная оркестровая музыка, основанная на мугамных интонациях.`
  },
  "aq2ZXn6RbAo": {
    genre: { az: "Kamera-instrumental pyes", ru: "камерно-инструментальная пьеса" },
    az: `1931-ci ildə bəstələnmiş bu əsər milli məqamları Avropa instrumental formasında təqdim edən ilk nümunələrdəndir. Bəstəkar bu pyesdə ənənəvi muğamın melodik xüsusiyyətlərini notlu musiqiyə çevirmişdir. Əsərdə skripka (və ya alt) ilə fortepianonun lirik və muğam üslublu ifası eşidilir.`,
    ru: `Написанная в 1931 году, эта пьеса является одним из первых образцов, представляющих национальные лады в европейской инструментальной форме. В ней композитор перевел мелодические особенности традиционного мугама в нотную музыку. В произведении слышится лирическое исполнение скрипки (или альта) и фортепиано в стиле мугама.`
  },
  "0ODzI2rouEI": {
    genre: { az: "Lirik romans", ru: "лирический романс" },
    az: `1928-ci ildə Cəfər Cabbarlının şeirinə yazılmış və 1931-ci ildə Bülbül tərəfindən ilk dəfə oxunmuşdur. “Ölkəm” musiqi tariximizdə ilk Avropa tipli klassik romans nümunəsi sayılır. Əsərdə fortepianonun müşayiəti ilə vokalın geniş, lirik və vətənpərvər melodiyası eşidilir.`,
    ru: `Романс написан в 1928 году на стихи Джафара Джаббарлы и впервые исполнен Бюльбюлем в 1931 году. «Ölkəm» считается первым образцом классического романса европейского типа в истории азербайджанской музыки. В произведении слышится широкая, лирическая и патриотическая вокальная мелодия в сопровождении фортепиано.`
  },
  "_VdXhOp6r6o": {
    genre: { az: "Simfonik muğam", ru: "симфонический мугам" },
    az: `1949-cu ildə orkestr üçün yazılmış bu əsər simfonik muğam janrının parlaq nümunəsidir. Birhissəli əsərdə Rast muğamının intonasiyaları və dramatik inkişafı simfonik dillə ifadə olunur. Musiqidə lirik, coşqun və gərgin epizodlar növbələşir, sonda isə sakitlik yaranır.`,
    ru: `Написанное для оркестра в 1949 году, это произведение является ярким образцом жанра симфонического мугама. В одночастном сочинении интонации и драматическое развитие мугама Раст выражены симфоническим языком. В музыке чередуются лирические, бурные и напряженные эпизоды, а в финале наступает спокойствие.`
  },
  "F8aAKMBSa5Q": {
    genre: { az: "Simfonik poema", ru: "симфоническая поэма" },
    az: `1947-ci ildə Nizami Gəncəvinin poeması əsasında və diplom işi olaraq yazılmış birhissəli əsərdir. Poema vokal-sözsüz, sırf orkestr vasitəsilə dastanın hisslərini ifadə edir. Musiqidə simfonik orkestrin dramatik, gərgin və lirik səslənməsi eşidilir.`,
    ru: `Одночастное произведение, написанное в 1947 году как дипломная работа по мотивам поэмы Низами Гянджеви. Поэма без слов и вокала, исключительно средствами оркестра передает чувства дастана. В музыке слышится драматичное, напряженное и лирическое звучание симфонического оркестра.`
  },
  "-w3SdpeSP9g": {
    genre: { az: "Baletdən vals", ru: "вальс из балета" },
    az: `1952-ci ildə Nizaminin poeması əsasında yazılmış “Yeddi gözəl” baletinin ən məşhur parçalarındandır. Bu vals saray məclisi səhnəsində səslənir və baletin konsert süitasına da daxildir. Musiqidə parlaq, coşqun və bayram əhval-ruhiyyəli üçpaylı vals ritmi eşidilir.`,
    ru: `Один из самых известных фрагментов балета «Yeddi gözəl», написанного в 1952 году по мотивам поэмы Низами. Этот вальс звучит в сцене дворцового пира и входит в концертную сюиту балета. В музыке слышится яркий, бурный и праздничный трехдольный ритм вальса.`
  },
  "9JIPbTuCQK8": {
    genre: { az: "Baletdən lirik rəqs", ru: "лирический танец из балета" },
    az: `1952-ci ildə premyerası olan “Yeddi gözəl” baletinin finalına yaxın səhnələrdən birində ifa olunur. Bu nömrə Bəhram şahın sevdiyi ideal qadın obrazını təsvir edir. Musiqidə simli alətlərin yumşaq, cazibədar və lirik melodiyası eşidilir.`,
    ru: `Исполняется в одной из сцен ближе к финалу балета «Yeddi gözəl», премьера которого состоялась в 1952 году. Этот номер рисует образ идеальной возлюбленной шаха Бахрама. В музыке слышится мягкая, чарующая и лирическая мелодия струнных инструментов.`
  },
  "jl-owo1bi4k": {
    genre: { az: "Baletdən solo rəqs", ru: "сольный танец из балета" },
    az: `1958-ci ildə Cənubi Afrikada irqçiliyə qarşı yazılmış roman əsasında bəstələnmiş baletin ikinci pərdəsindəndir. Bu solo rəqsdə baş qəhrəman qız öz daxili hisslərini və ehtirasını ifadə edir. Musiqidə kəskin, enerjili ritmlər və zərb alətlərinin dinamik səsi eşidilir.`,
    ru: `Фрагмент из второго акта балета, написанного в 1958 году по роману против расизма в Южной Африке. В этом сольном танце главная героиня выражает свои внутренние чувства и страсть. В музыке слышны резкие, энергичные ритмы и динамичное звучание ударных инструментов.`
  },
  "u8w9lItR05U": {
    genre: { az: "Simfonik lövhə", ru: "симфоническая картина" },
    az: `1945-ci ildə əvvəlcə Türkmən operasına prelüdiya kimi yazılmış, sonra müstəqil əsər kimi məşhurlaşmışdır. 1946-cı ildə Moskvada böyük uğur qazanaraq bəstəkara geniş şöhrət gətirmişdir. Musiqidə uzaqdan yaxınlaşıb yenidən uzaqlaşan karvan addımlarını xatırladan ritm və Şərq melodiyası eşidilir.`,
    ru: `Написана в 1945 году изначально как прелюдия к туркменской опере, но позже прославилась как самостоятельное произведение. В 1946 году она с большим успехом прозвучала в Москве и принесла композитору широкую известность. В музыке слышится восточная мелодия и ритм, напоминающий шаги каравана, который приближается издалека и снова удаляется.`
  },
  "49uzheWq2Lw": {
    genre: { az: "Simli orkestr üçün simfoniya", ru: "симфония для струнного оркестра" },
    az: `1947-ci ildə Nizami Gəncəvinin 800 illik yubileyi münasibətilə yazılmış dördhissəli simfoniyadır. Əsərdə şairin müdrikliyi, humanizmi və romantik ruhu musiqi dili ilə ifadə olunur. Yalnız simli alətlər orkestri tərəfindən ifa olunduğu üçün kamera-lirik və dərin səslənmə eşidilir.`,
    ru: `Четырехчастная симфония, написанная в 1947 году к 800-летнему юбилею Низами Гянджеви. В произведении музыкальным языком переданы мудрость, гуманизм и романтический дух поэта. Поскольку симфония исполняется только струнным оркестром, в ней слышится камерно-лирическое и глубокое звучание.`
  },
  "5ilm6yahUfo": {
    genre: { az: "Baletdən janr səhnəsi", ru: "жанровая сцена из балета" },
    az: `1979-cu ildə Şərq nağılları motivində yazılmış baletin ikinci pərdəsində (“Əli Baba və qırx quldur” nağılında) yer alır. Bəstəkar burada ümumşərq musiqisinin koloritini sintez etmişdir. Musiqidə səs-küylü, rəngarəng, sürətli ritmlər və zərb alətlərinin şərq boyaları eşidilir.`,
    ru: `Сцена из второго акта (сказка «Али-Баба и сорок разбойников») балета, написанного в 1979 году по мотивам восточных сказок. Композитор синтезировал здесь колорит общевосточной музыки. В музыке слышны шумные, красочные, быстрые ритмы и восточные краски ударных инструментов.`
  },
  "HBv7DWzbMJc": {
    genre: { az: "Simfonik süita / kapriççio", ru: "симфоническая сюита / каприччио" },
    az: `1961-ci ildə xalq rəqsləri və mahnılarının mövzuları əsasında yazılmış parlaq orkestr süitasıdır. Əsər 1962-ci ildə ABŞ-da dirijor Leopold Stokovski tərəfindən də ifa olunmuşdur. Musiqidə şən, sərbəst quruluşlu və bayram əhval-ruhiyyəli xalq rəqs ritmləri eşidilir.`,
    ru: `Яркая оркестровая сюита, написанная в 1961 году на основе тем народных танцев и песен. В 1962 году произведение также исполнялось в США дирижером Леопольдом Стоковским. В музыке слышны веселые, свободные по построению и праздничные ритмы народных танцев.`
  },
  "ubIs9_o6yrU": {
    genre: { az: "Simfonik muğam", ru: "симфонический мугам" },
    az: `1948-ci ildə bəstələnmiş və dünyada ilk simfonik muğam nümunələrindən biri olaraq Stalin mükafatı qazanmışdır. Əsər Şur muğamına daxil olan aşıq məqamının motivləri əsasında qurulmuşdur. Orkestrin ifasında aşıq-muğam intonasiyaları və ritmik zərb səsləri aydın eşidilir.`,
    ru: `Написан в 1948 году и удостоен Сталинской премии как один из первых в мире образцов симфонического мугама. Произведение построено на мотивах ашугского лада, входящего в мугам Шур. В исполнении оркестра отчетливо слышны ашугско-мугамные интонации и ритмичные звуки ударных.`
  },
  "xglo13jg8Ig": {
    genre: { az: "İnstrumental konsert", ru: "инструментальный концерт" },
    az: `1978-ci ildə yazılmış bu üçhissəli əsərdə kamança peşəkar solo alət kimi təqdim olunmuşdur. Əsərdə milli musiqi ünsürləri ilə klassik konsert quruluşu sintez edilmişdir. Solo kamançanın həzin, muğamsayağı səsi ilə orkestrin dialoqu aydın eşidilir.`,
    ru: `В этом трехчастном произведении, написанном в 1978 году, кяманча представлена как профессиональный сольный инструмент. В концерте синтезированы элементы национальной музыки и классическая форма. В музыке отчетливо слышен диалог оркестра с печальным, мугамным голосом сольной кяманчи.`
  },
  "Ji9B4lnp8LQ": {
    genre: { az: "Baletdən rəqs", ru: "танец из балета" },
    az: `1961-ci ildə Leninqradda premyerası olan “Məhəbbət əfsanəsi” baletinin ikinci pərdəsində yer alan rəqs nömrəsidir. Bu səhnədə şahzadə Məhmənəbanunun sarayında türkmən əsilli qızlar rəqs edir. Musiqidə dinamik, çevik rəqs ritmi və milli Şərq koloriti aydın eşidilir.`,
    ru: `Танцевальный номер из второго акта балета «Məhəbbət əfsanəsi», премьера которого состоялась в Ленинграде в 1961 году. В этой сцене во дворце принцессы Мехмене Бану танцуют девушки туркменского происхождения. В музыке отчетливо слышны динамичный, гибкий танцевальный ритм и национальный восточный колорит.`
  },
  "hCgkKlK2kH8": {
    genre: { az: "Kamera orkestri pyesi", ru: "пьеса для камерного оркестра" },
    az: `1967-ci ildə bəstələnmiş və “Muğan çöllərində” süitasına daxil edilmiş kiçikhəcmli orkestr pyesidir. Sonradan əsər ayrıca çap olunmuş və estrada-simfonik orkestr repertuarında məşhurlaşmışdır. Musiqidə yüngül, zərif və şən estrada çalarlı melodiya eşidilir.`,
    ru: `Небольшая оркестровая пьеса, написанная в 1967 году и вошедшая в сюиту «Muğan çöllərində». Позже произведение было издано отдельно и стало популярным в репертуаре эстрадно-симфонического оркестра. В музыке слышится легкая, изящная и веселая мелодия с эстрадным оттенком.`
  },
  "2SJDAjhzAJ8": {
    genre: { az: "Qoboy/zurna və orkestr üçün pyes", ru: "пьеса для гобоя/зурны и оркестра" },
    az: `1984-cü ildə qədim Azərbaycan döyüş rəqsindən ilhamlanaraq yazılmış və 1985-ci ildə Almaniyada böyük maraqla qarşılanmışdır. Alman dinləyiciləri bu əsəri “Şərq marşı” kimi qiymətləndirmişlər. Musiqidə qoboyun (və ya zurnanın) səsi ilə orkestrin döyüşkən, cəngavər ritmi eşidilir.`,
    ru: `Произведение написано в 1984 году по мотивам древнего азербайджанского боевого танца и в 1985 году было с большим интересом встречено в Германии. Немецкие слушатели охарактеризовали эту пьесу как «Восточный марш». В музыке слышится голос гобоя (или зурны) в сочетании с воинственным, боевым ритмом оркестра.`
  },
  "xiV1r14cJ5Y": {
    genre: { az: "Baletdən giriş", ru: "вступление к балету" },
    az: `1969-cu ildə Bakıda premyerası olan və xaricdə ilk dəfə Parisdə nümayiş etdirilən dördpərdəli baletdir. Balet insanın təbiətlə ünsiyyətini və daxili ziddiyyətlərini əks etdirən yenilikçi əsərdir. Musiqidə müasir harmoniya, sirli və qədim dövrü xatırladan qeyri-adi orkestr səsləri eşidilir.`,
    ru: `Четырехактный балет, премьера которого состоялась в Баку в 1969 году, а за рубежом он впервые был показан в Париже. Балет является новаторским произведением, отражающим общение человека с природой и его внутренние противоречия. В музыке слышны современная гармония и необычные, таинственные звуки оркестра, напоминающие о древности.`
  },
  "zMc9uawLc5A": {
    genre: { az: "Zurna və orkestr üçün uvertüra", ru: "увертюра для зурны и оркестра" },
    az: `1980-ci ildə bəstəkarın milli nəfəs aləti olan zurnanı simfonik orkestrin aparıcı solistinə çevirmək məqsədilə yazdığı əsərdir. Bəstəkar burada “Bağdagülü” xalq rəqsinin melodiyasını əsas mövzu kimi işləmişdir. Musiqidə zurnanın parlaq, uca səsi və orkestrin şən müşayiəti aydın eşidilir.`,
    ru: `Произведение написано в 1980 году с целью сделать национальный духовой инструмент зурну ведущим солистом симфонического оркестра. В качестве главной темы композитор использовал мелодию народного танца «Bağdagülü». В музыке отчетливо слышны яркий, громкий голос зурны и веселое сопровождение оркестра.`
  }
};

const tracks = trackData.map((track) => ({
  ...track,
  studyNotes: {
    genre: pieceStudyNotes[track.videoId].genre,
    composer: composerStudyNotes[track.composer],
    piece: { az: pieceStudyNotes[track.videoId].az, ru: pieceStudyNotes[track.videoId].ru }
  }
}));

const composerNames = [...new Set(tracks.map((track) => track.composer))].sort((a, b) => a.localeCompare(b, "az"));
const homeScreen = document.querySelector("#home-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultsScreen = document.querySelector("#results-screen");
const composerSelect = document.querySelector("#composer-select");
const composerSearch = document.querySelector("#composer-search");
const titleSelect = document.querySelector("#title-select");
const titleSearch = document.querySelector("#title-search");
const submitButton = document.querySelector("#submit-answer");
const nextButton = document.querySelector("#next-question");
const feedbackBox = document.querySelector("#feedback-box");
const studyNotesCard = document.querySelector("#study-notes");
const studyNoteTitle = document.querySelector("#study-note-title");
const studyNoteContent = document.querySelector("#study-note-content");
const studyNoteTabs = document.querySelector(".study-note-tabs");
const progressInput = document.querySelector("#audio-progress");
const playerHint = document.querySelector("#player-hint");
const videoStage = document.querySelector("#video-stage");

let player = null;
let playerReady = false;
let pendingPlay = false;
let activeSession = [];
let sessionResults = [];
let currentIndex = 0;
let currentTrack = null;
let selectedTitle = "";
let playing = false;
let answered = false;
let sessionMode = "quick";
let reviewMode = false;
let playbackTimer = null;

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function setScreen(screen) {
  homeScreen.hidden = screen !== "home";
  quizScreen.hidden = screen !== "quiz";
  resultsScreen.hidden = screen !== "results";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function stopAudioPlayback() {
  if (player && typeof player.pauseVideo === "function") {
    player.pauseVideo();
  }
  pendingPlay = false;
  playing = false;
  if (playbackTimer !== null) {
    window.clearInterval(playbackTimer);
    playbackTimer = null;
  }
  document.querySelector("#play-icon").textContent = "▶";
  document.querySelector("#play-button").setAttribute("aria-label", "Play audio");
  document.querySelector("#equalizer").classList.remove("playing");
}

function onYouTubeIframeAPIReady() {
  player = new YT.Player("youtube-player", {
    width: "320",
    height: "180",
    videoId: tracks[0].videoId,
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      playsinline: 1,
      rel: 0
    },
    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange,
      onError: onPlayerError
    }
  });
}

window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;

function onPlayerReady() {
  playerReady = true;
  player.setVolume(100);
  fitPlayerToStage();
  if (currentTrack) cueCurrentTrack();
  if (pendingPlay) {
    pendingPlay = false;
    player.playVideo();
  }
  if (!quizScreen.hidden) startPlaybackTimer();
}

function fitPlayerToStage() {
  if (!playerReady || !player || typeof player.getIframe !== "function") return;
  const scale = Math.min(1, videoStage.clientWidth / 320);
  player.getIframe().style.transform = `scale(${scale})`;
}

function onPlayerError() {
  playerHint.textContent = "This track could not be loaded. Please try another question.";
}

function onPlayerStateChange(event) {
  playing = event.data === YT.PlayerState.PLAYING;
  if (playing && currentTrack && player.getCurrentTime() < currentTrack.startTime) {
    player.seekTo(currentTrack.startTime, true);
  }
  document.querySelector("#play-icon").textContent = playing ? "Ⅱ" : "▶";
  document.querySelector("#play-button").setAttribute("aria-label", playing ? "Pause audio" : "Play audio");
  document.querySelector("#equalizer").classList.toggle("playing", playing);
  if (event.data === YT.PlayerState.ENDED) {
    playing = false;
    updatePlaybackUI(Math.max(0, player.getCurrentTime() - (currentTrack ? currentTrack.startTime : 0)));
  }
}

function startPlaybackTimer() {
  if (playbackTimer !== null) window.clearInterval(playbackTimer);
  playbackTimer = window.setInterval(() => {
    if (!playerReady || !player || typeof player.getCurrentTime !== "function") return;
    let seconds = Math.max(0, player.getCurrentTime() || 0);
    if (currentTrack && seconds < currentTrack.startTime && playing) {
      player.seekTo(currentTrack.startTime, true);
      seconds = currentTrack.startTime;
    }
    if (playing && currentTrack && seconds >= currentTrack.startTime + 180) {
      player.pauseVideo();
      player.seekTo(currentTrack.startTime + 180, true);
      seconds = currentTrack.startTime + 180;
      playing = false;
    }
    updatePlaybackUI(currentTrack ? seconds - currentTrack.startTime : 0);
  }, 250);
}

function updatePlaybackUI(seconds) {
  const time = Math.max(0, Math.min(180, Math.floor(seconds)));
  progressInput.value = String(time);
  const percent = (time / 180) * 100;
  progressInput.style.background = `linear-gradient(to right, #f59e0b 0%, #f59e0b ${percent}%, rgba(255,255,255,.12) ${percent}%, rgba(255,255,255,.12) 100%)`;
  document.querySelector("#current-time").textContent = formatTime(time);
}

function cueCurrentTrack() {
  if (!playerReady || !currentTrack) return;
  player.pauseVideo();
  player.cueVideoById({ videoId: currentTrack.videoId, startSeconds: currentTrack.startTime });
  playing = false;
  updatePlaybackUI(0);
}

function populateAnswerSelects() {
  composerSelect.replaceChildren(new Option("Select a composer…", ""));
  composerNames.forEach((composer) => composerSelect.add(new Option(composer, composer)));
  titleSelect.replaceChildren(new Option("Select a piece title…", ""));
  [...tracks]
    .sort((a, b) => a.title.localeCompare(b.title, "az"))
    .forEach((track) => titleSelect.add(new Option(track.title, track.title)));
}

function filterOptions(select, searchTerm) {
  const query = searchTerm.trim().toLocaleLowerCase();
  [...select.options].forEach((option, index) => {
    option.hidden = index !== 0 && !option.textContent.toLocaleLowerCase().includes(query);
  });
}

function startSession(mode, missedOnly) {
  stopAudioPlayback();
  reviewMode = missedOnly;
  sessionMode = mode;
  const source = missedOnly
    ? sessionResults.filter((result) => result.points < 2).map((result) => result.track)
    : shuffle(tracks).slice(0, mode === "exam" ? tracks.length : 10);
  activeSession = source;
  sessionResults = [];
  currentIndex = 0;
  document.querySelector("#session-label").textContent = missedOnly ? "MISTAKES REVIEW" : mode === "exam" ? "FULL EXAM" : "QUICK PRACTICE";
  setScreen("quiz");
  renderQuestion();
  if (playerReady) startPlaybackTimer();
}

function renderQuestion() {
  currentTrack = activeSession[currentIndex];
  if (!currentTrack) {
    renderResults();
    return;
  }
  selectedTitle = "";
  answered = false;
  document.querySelector("#composer-field").classList.remove("is-correct", "is-incorrect");
  document.querySelector("#title-field").classList.remove("is-correct", "is-incorrect");
  composerSearch.value = "";
  titleSearch.value = "";
  filterOptions(composerSelect, "");
  filterOptions(titleSelect, "");
  composerSelect.selectedIndex = 0;
  titleSelect.selectedIndex = 0;
  composerSelect.disabled = false;
  titleSelect.disabled = false;
  composerSearch.disabled = false;
  titleSearch.disabled = false;
  feedbackBox.hidden = true;
  feedbackBox.className = "feedback-box";
  renderStudyNotes("az");
  studyNotesCard.hidden = true;
  nextButton.hidden = true;
  submitButton.hidden = false;
  submitButton.disabled = true;
  document.querySelector("#question-number").textContent = String(currentIndex + 1).padStart(2, "0");
  document.querySelector("#question-total").textContent = String(activeSession.length).padStart(2, "0");
  document.querySelector("#score-value").textContent = String(sessionResults.reduce((total, result) => total + result.points, 0));
  document.querySelector("#quiz-progress").style.width = `${(currentIndex / activeSession.length) * 100}%`;
  document.querySelector("#mystery-overlay").classList.remove("revealed");
  document.querySelector("#listening-label").textContent = "MYSTERY TRACK";
  playerHint.textContent = "Audio is limited to the first three minutes.";
  document.querySelector("#duration-time").textContent = "03:00";
  document.querySelector("#restart-button").setAttribute("aria-label", `Restart from ${formatTime(currentTrack.startTime)}`);
  if (playerReady) cueCurrentTrack();
}

function formatTime(seconds) {
  const time = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(time / 60)).padStart(2, "0")}:${String(time % 60).padStart(2, "0")}`;
}

function renderStudyNotes(language) {
  const languages = language === "both" ? ["az", "ru"] : [language];
  const languageNames = { az: "Azerbaijani (AZ)", ru: "Russian (RU)" };
  const sections = [
    { title: "Genre", notes: currentTrack.studyNotes.genre },
    { title: "Composer biography", notes: currentTrack.studyNotes.composer },
    { title: "Piece description", notes: currentTrack.studyNotes.piece }
  ];

  studyNoteTitle.textContent = currentTrack.title;
  studyNoteContent.classList.toggle("is-both", language === "both");
  studyNoteContent.replaceChildren();
  sections.forEach((section) => {
    const sectionElement = document.createElement("section");
    sectionElement.className = "study-note-section";
    const heading = document.createElement("h4");
    heading.textContent = section.title;
    const values = document.createElement("div");
    values.className = "study-note-values";
    languages.forEach((languageCode) => {
      const value = document.createElement("div");
      value.className = "study-note-value";
      const label = document.createElement("span");
      label.className = "study-note-language";
      label.textContent = languageNames[languageCode];
      const text = document.createElement("p");
      text.lang = languageCode;
      text.textContent = section.notes[languageCode];
      value.append(label, text);
      values.append(value);
    });
    sectionElement.append(heading, values);
    studyNoteContent.append(sectionElement);
  });
  studyNoteTabs.querySelectorAll(".study-note-tab").forEach((tab) => {
    const active = tab.dataset.language === language;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

function submitAnswer() {
  if (answered || !composerSelect.value || !selectedTitle) return;
  answered = true;
  const composerCorrect = composerSelect.value === currentTrack.composer;
  const titleCorrect = selectedTitle === currentTrack.title;
  const points = Number(composerCorrect) + Number(titleCorrect);
  const result = {
    track: currentTrack,
    composerAnswer: composerSelect.value,
    titleAnswer: selectedTitle,
    composerCorrect,
    titleCorrect,
    points
  };
  sessionResults.push(result);
  document.querySelector("#composer-field").classList.add(composerCorrect ? "is-correct" : "is-incorrect");
  document.querySelector("#title-field").classList.add(titleCorrect ? "is-correct" : "is-incorrect");
  composerSelect.disabled = true;
  titleSelect.disabled = true;
  composerSearch.disabled = true;
  titleSearch.disabled = true;
  document.querySelector("#mystery-overlay").classList.add("revealed");
  document.querySelector("#listening-label").textContent = "ANSWER REVEALED";
  document.querySelector("#score-value").textContent = String(sessionResults.reduce((total, item) => total + item.points, 0));
  feedbackBox.classList.toggle("has-miss", points < 2);
  feedbackBox.innerHTML = `${points === 2 ? "Excellent — both answers are correct." : points === 1 ? "One part correct. Keep building your listening skills." : "Not quite. Use the correct answer to help you learn."}<br><strong>${escapeHTML(currentTrack.title)}</strong><br>${escapeHTML(currentTrack.composer)}`;
  feedbackBox.hidden = false;
  renderStudyNotes("az");
  studyNotesCard.hidden = false;
  submitButton.hidden = true;
  nextButton.hidden = false;
  document.querySelector("#quiz-progress").style.width = `${((currentIndex + 1) / activeSession.length) * 100}%`;
}

function escapeHTML(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function renderResults() {
  stopAudioPlayback();
  setScreen("results");
  const totalPoints = sessionResults.reduce((total, result) => total + result.points, 0);
  const maxPoints = sessionResults.length * 2;
  const percent = maxPoints ? Math.round((totalPoints / maxPoints) * 100) : 0;
  const missed = sessionResults.filter((result) => result.points < 2).length;
  const correct = sessionResults.length - missed;
  document.querySelector("#final-score").textContent = String(totalPoints);
  document.querySelector("#score-out-of").textContent = `out of ${maxPoints} points`;
  document.querySelector("#final-percent").textContent = `${percent}%`;
  document.querySelector("#correct-count").textContent = String(correct);
  document.querySelector("#missed-count").textContent = String(missed);
  document.querySelector("#results-title").textContent = percent === 100 ? "A flawless performance." : percent >= 70 ? "Beautifully done." : "Every listen brings you closer.";
  document.querySelector("#results-message").textContent = `${sessionResults.length} track${sessionResults.length === 1 ? "" : "s"} completed · ${reviewMode ? "mistakes review" : sessionMode === "exam" ? "full exam" : "quick practice"}`;
  document.querySelector("#breakdown-count").textContent = `${sessionResults.length} track${sessionResults.length === 1 ? "" : "s"}`;
  document.querySelector("#review-mistakes").hidden = missed === 0;
  const body = document.querySelector("#results-body");
  body.replaceChildren();
  sessionResults.forEach((result, index) => {
    const row = document.createElement("tr");
    const status = result.points === 2 ? ["✓", "Correct", ""] : result.points === 1 ? ["◐", "Partial", "partial"] : ["×", "Review", "missed-badge"];
    row.innerHTML = `<td>${String(index + 1).padStart(2, "0")}</td>
      <td><span class="answer-pair ${result.composerCorrect ? "" : "wrong"}">Composer: <b>${escapeHTML(result.composerAnswer)}</b></span><span class="answer-pair ${result.titleCorrect ? "" : "wrong"}">Piece: <b>${escapeHTML(result.titleAnswer)}</b></span></td>
      <td><span class="answer-pair">Composer: <b>${escapeHTML(result.track.composer)}</b></span><span class="answer-pair">Piece: <b>${escapeHTML(result.track.title)}</b></span></td>
      <td><span class="result-badge ${status[2]}">${status[0]} ${status[1]} · ${result.points}/2</span></td>`;
    body.append(row);
  });
}

function togglePlayback() {
  if (!currentTrack) return;
  if (!playerReady) {
    pendingPlay = !pendingPlay;
    playerHint.textContent = "Preparing audio…";
    return;
  }
  const state = player.getPlayerState();
  if (state === YT.PlayerState.PLAYING) {
    player.pauseVideo();
    return;
  }
  const time = player.getCurrentTime() || 0;
  if (time < currentTrack.startTime || time >= currentTrack.startTime + 180 || state === YT.PlayerState.ENDED) {
    player.seekTo(currentTrack.startTime, true);
  }
  player.playVideo();
}

function seekTo(elapsedSeconds) {
  const boundedTime = Math.max(0, Math.min(180, Math.floor(elapsedSeconds)));
  if (playerReady && currentTrack) {
    player.seekTo(currentTrack.startTime + boundedTime, true);
    updatePlaybackUI(boundedTime);
  }
}

populateAnswerSelects();
composerSearch.addEventListener("input", () => filterOptions(composerSelect, composerSearch.value));
titleSearch.addEventListener("input", () => filterOptions(titleSelect, titleSearch.value));
composerSelect.addEventListener("change", () => {
  if (!answered) submitButton.disabled = !composerSelect.value || !selectedTitle;
});
titleSelect.addEventListener("change", () => {
  if (!answered) {
    selectedTitle = titleSelect.value;
    submitButton.disabled = !composerSelect.value || !selectedTitle;
  }
});
studyNoteTabs.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const tab = event.target.closest(".study-note-tab");
  if (tab && currentTrack) renderStudyNotes(tab.dataset.language);
});
submitButton.addEventListener("click", submitAnswer);
nextButton.addEventListener("click", () => {
  currentIndex += 1;
  renderQuestion();
});
document.querySelector("#quick-start").addEventListener("click", () => startSession("quick", false));
document.querySelector("#exam-start").addEventListener("click", () => startSession("exam", false));
document.querySelector("#quit-quiz").addEventListener("click", () => {
  stopAudioPlayback();
  setScreen("home");
});
document.querySelector("#play-button").addEventListener("click", togglePlayback);
document.querySelector("#restart-button").addEventListener("click", () => {
  if (!playerReady || !currentTrack) {
    pendingPlay = true;
    playerHint.textContent = "Preparing audio…";
    return;
  }
  player.seekTo(currentTrack.startTime, true);
  player.playVideo();
});
document.querySelector("#skip-button").addEventListener("click", () => {
  if (playerReady && currentTrack) {
    const elapsed = (player.getCurrentTime() || currentTrack.startTime) - currentTrack.startTime;
    seekTo(elapsed + 15);
  }
});
progressInput.addEventListener("input", () => seekTo(Number(progressInput.value)));
if ("ResizeObserver" in window) {
  new ResizeObserver(fitPlayerToStage).observe(videoStage);
} else {
  window.addEventListener("resize", fitPlayerToStage);
}
document.querySelector("#review-mistakes").addEventListener("click", () => startSession(sessionMode, true));
document.querySelector("#restart-quiz").addEventListener("click", () => {
  stopAudioPlayback();
  setScreen("home");
});

async function updateVisitorCounter() {
  const badge = document.querySelector("#visitor-counter");
  try {
    const response = await fetch("https://countapi.mileshilliard.com/api/v1/hit/yasxw-music-quiz-visits");
    if (!response.ok) return;

    const result = await response.json();
    const count = Number(result.value);
    if (!Number.isSafeInteger(count) || count < 0) return;

    badge.textContent = `👁 Total Visits: ${count.toLocaleString()}`;
    badge.hidden = false;
  } catch {
    badge.hidden = true;
  }
}

updateVisitorCounter();

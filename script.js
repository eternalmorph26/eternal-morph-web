/* Eternal-Morph — site script v3
   1. Language (EN lives in the HTML, TR below)
   2. Header, menu, section reveal
   3. Morphorobot 3D stage (URDF + STL, three.js r128): auto demo, callouts, live joint telemetry
   4. Development pipeline explorer
   5. Project gallery thumbs
   6. GitHub: live repositories from the public API
   7. Contact form (FormSubmit) */

const EMAIL = "eternalmorph26@gmail.com";
const GH_ORG = "Eternal-Morph";
const EXTRA_REPOS = ["emirArn/VGC10-Vacuum-Gripper"];

const TR = {
    "meta.home": "Eternal-Morph — Multidisipliner mühendislik ve robotik",
    "meta.projects": "Projeler — Eternal-Morph",
    "meta.approach": "Nasıl çalışıyoruz — Eternal-Morph",
    "meta.contact": "Bize katıl — Eternal-Morph",

    "nav.skip": "İçeriğe geç",
    "nav.projects": "Projeler",
    "nav.approach": "Yaklaşım",
    "nav.oss": "Açık kaynak",
    "nav.join": "Bize katıl",

    "footer.about": "Multidisipliner bir Türk mühendislik ekibi. Makine, elektronik ve yazılım tek sistem olarak tasarlanır ve herkesle paylaşılır.",
    "footer.explore": "Keşfet",
    "footer.connect": "Dahil ol",
    "footer.apply": "Ekibe başvur",
    "footer.copy": "© 2026 Eternal-Morph. Kodumuz GitHub'da açık kaynak.",
    "footer.made": "Türk mühendisler tarafından, Türkiye'de geliştirildi.",

    "home.status": "1. aşama sürüyor: simülasyon ve sanal ikiz",
    "home.h1a": "Makine.",
    "home.h1b": "Elektronik.",
    "home.h1c": "Yazılım.",
    "home.h1d": "Tek bir sistem.",
    "home.h1sr": "Makine, elektronik ve yazılım; tek bir sistem.",
    "home.lead": "<strong>Eternal-Morph</strong>, multidisipliner bir Türk mühendislik ekibi. Robotik sistemleri uçtan uca tasarlıyoruz: CAD'den devre kartlarına, ROS 2 yazılımına kadar. Her tasarımı üretmeden önce sanal ikiz olarak doğruluyoruz.",
    "home.ctaProjects": "Projeleri keşfet",
    "home.ctaGh": "GitHub'da incele",
    "home.ctaJoin": "Ekibe katıl",

    "disc.mech.short": "Makine",
    "disc.elec.short": "Elektronik",
    "disc.soft.short": "Yazılım",

    "stage.flagship": "Amiral proje: <strong>Morphorobot</strong>",
    "stage.live": "Canlı URDF modeli",
    "stage.aria": "Morphorobot'un etkileşimli 3B modeli",
    "stage.loading": "3B model yükleniyor",
    "stage.drag": "Robotu döndürmek için sürükle",
    "stage.transform": "Robotu dönüştür",
    "stage.wire": "Tel kafes görünüm",
    "stage.modeGroup": "Robot modu",
    "stage.park": "Park",
    "stage.parkSub": "Katlanmış",
    "stage.drive": "Sürüş",
    "stage.driveSub": "4 tekerlek",
    "stage.fly": "Uçuş",
    "stage.flySub": "VTOL",
    "co.rotor": "Rotor ×4, VTOL itkisi",
    "co.wheel": "Tekerlek bacağı, ±90° servo eklem",
    "co.cam": "Kamera ve IMU, ROS 2'ye",
    "tel.leg": "Tekerlek bacağı",
    "tel.arm": "Rotor kolu",
    "tel.rotor": "Rotorlar",

    "marquee.label": "Kullandığımız araçlar",

    "about.kicker": "Biz kimiz",
    "about.title": "Disiplinler arasındaki duvarları kaldıran bir mühendislik kolektifi.",
    "about.p1": "Robotların çoğu disiplinlerin buluştuğu yerde başarısız olur: karta uymayan braket, modelle eşleşmeyen gömülü yazılım. Biz tersinden başlıyoruz.",
    "about.p2": "Eternal-Morph; makine, elektrik-elektronik ve yazılım mühendislerini tek bir ekipte buluşturur. Her robot ortak arayüzler üzerinden eş zamanlı tasarlanır, Gazebo ve Isaac Sim'de sanal ikiz olarak simüle edilir ve ancak ondan sonra üretilir.",
    "about.p3": "Türk mühendislerden oluşan bir ekibiz; Türkiye'nin dört bir yanından uzaktan ve yüz yüze çalışıyoruz. ROS 2 çalışma alanımızı, simülasyonlarımızı ve gömülü yazılımımızı herkes öğrenip üzerine inşa edebilsin diye açık olarak yayımlıyoruz.",
    "facts.disc": "mühendislik disiplini tek ekipte",
    "facts.proj": "proje; biri gerçek robot hücresinde çalışıyor",
    "facts.oss": "GitHub'da açık kaynak repo",
    "facts.phaseNum": "1. Aşama",
    "facts.phase": "sanal ikiz doğrulaması sürüyor",

    "disc.title": "Üç disiplin, tek sistem",
    "disc.desc": "Her proje ilk günden üçüne de ihtiyaç duyar. Her ekip kendi katmanının sahibidir ve diğerleriyle aynı arayüzlere göre geliştirir.",
    "disc.mech.tag": "Makine mühendisliği",
    "disc.mech.title": "Biçim, kütle ve hareket",
    "disc.mech.desc": "Gerçek kütle ve atalet verisiyle parametrik CAD; simülasyona aktarılmadan önce yapısal ve akış analizleriyle kontrol edilir.",
    "disc.mech.l1": "Dönüşen mekanizmalar ve eklemler",
    "disc.mech.l2": "FEA gerilme, CFD kaldırma ve sürüklenme",
    "disc.mech.l3": "URDF kütle ve atalet matrisleri",
    "disc.elec.tag": "Elektrik-elektronik mühendisliği",
    "disc.elec.title": "Güç, sinyal ve kontrol",
    "disc.elec.desc": "Özel STM32 kontrol kartları ve her motoru, servoyu ve sensörü gerçek zamanlı bağlayan bir CAN hattı.",
    "disc.elec.l1": "Kontrol kartı ve PCB tasarımı",
    "disc.elec.l2": "FreeRTOS üzerinde gerçek zamanlı gömülü yazılım",
    "disc.elec.l3": "Motor, servo ve sensör ağları",
    "disc.soft.tag": "Yazılım mühendisliği",
    "disc.soft.title": "Davranış ve otonomi",
    "disc.soft.desc": "Kontrol, durum kestirimi ve planlama için ROS 2 düğümleri; simülatöre karşı geliştirilir, donanımda değişmeden çalışır.",
    "disc.soft.l1": "Mod kontrolcüleri ve PID ayarı",
    "disc.soft.l2": "EKF ile sensör füzyonu",
    "disc.soft.l3": "Simülasyon dünyaları ve test otomasyonu",
    "iface.title": "Buluştuğumuz yer",
    "iface.urdf": "<b>URDF</b> geometri, kütle ve eklemler",
    "iface.can": "<b>CAN hattı</b> komut ve telemetri",
    "iface.iso": "<b>ISO flanşlar</b> ve bağlantı standartları",

    "pipe.kicker": "Nasıl çalışıyoruz",
    "pipe.title": "Fikirden robota yedi adım",
    "pipe.desc": "Simülasyonda çalışmayan hiçbir şey üretime girmez. Bir adıma tıklayarak orada ne olduğunu ve kimin yaptığını gör.",
    "pipe.p1": "1. aşama: sanal ikiz (sürüyor)",
    "pipe.p2": "2. aşama: HIL",
    "pipe.p3": "3. aşama: saha",
    "pipe.now": "Şu an",
    "pipe.lblTools": "Araçlar",
    "pipe.lblOut": "Çıktı",
    "pipe.lblWho": "Disiplinler",
    "pipe.s1.t": "Konsept ve gereksinimler",
    "pipe.s2.t": "CAD tasarımı",
    "pipe.s3.t": "Yapısal ve akış analizi",
    "pipe.s4.t": "Robot tanımı (URDF)",
    "pipe.s5.t": "Simülasyon ve kontrol",
    "pipe.s6.t": "Döngüde gömülü donanım",
    "pipe.s7.t": "Prototip ve saha testleri",

    "proj.kicker": "Projeler",
    "proj.title": "Neler geliştiriyoruz",
    "proj.desc": "Konsept çizim yok: Morphorobot URDF modelimizden render edildi, el kinematik şemasıyla gösteriliyor, konveyör ikizi ise gerçek bir Gazebo kaydı.",
    "proj.flagship": "Amiral proje",
    "proj.details": "Proje ayrıntıları",
    "proj.github": "GitHub'da incele",
    "proj.try3d": "3B modeli dene",

    "img.morphoFly": "Uçuş modundaki Morphorobot, URDF modelinden render",
    "img.morphoPark": "Park modundaki Morphorobot",
    "img.morphoDrive": "Sürüş modundaki Morphorobot",
    "img.empty": "",

    "morpho.kind": "Hibrit hava–kara robotu",
    "morpho.short": "Dört tekerlekle sürülen ve tekerlek bacaklarını ve kollarını döndürerek dört rotorlu bir hava aracı gibi kalkış yapan tek gövde. Normalde iki araç gerektiren arazileri tek başına karşılar.",
    "morpho.cMech": "Dönüşen şasi, ±90° tekerlek bacağı eklemleri, rotor kanalları",
    "morpho.cElec": "STM32H7 uçuş ve sürüş kontrolcüsü, CAN hattı, servo ve motor sürücüleri",
    "morpho.cSoft": "ROS 2 mod kontrolcüsü, kaskad PID, EKF, Gazebo dünyası",
    "morpho.status": "1. aşama: Gazebo'da simülasyon",
    "morpho.long": "Morphorobot, her biri ayrı motorla sürülen dört tekerleğiyle zeminde ilerler. Uçması gerektiğinde servo kontrollü eklemler tekerlek bacaklarını açar ve kolları kilitler; rotorlar robotu dikey olarak kaldırır. Normalde iki ayrı araç gerektiren arazileri tek platform karşılar.",
    "morpho.cad": "SolidWorks, Fusion 360, parametrik URDF",
    "morpho.stab": "Kaskad PID duruş ve itki kontrolü, 6 serbestlik dereceli EKF",
    "morpho.v1": "Gazebo fizik motorunda zemin sürtünmesi ve eğim tırmanma kararlılığı.",
    "morpho.v2": "ANSYS CFD akış analizinden alınan kaldırma ve sürüklenme katsayıları.",
    "morpho.v3": "Uçuş ve kara modları arasında geçerken servo konum geri beslemeli kol kilitleme.",

    "hand.kind": "Biyonik uç işlevci",
    "hand.repoSoon": "Repo yakında",
    "hand.name": "UR10 Biyonik El",
    "hand.short": "İnsan eli anatomisini örnek alan, tendonla tahrik edilen beş parmaklı el; Universal Robots UR10 koluna takılmak üzere tasarlandı.",
    "hand.cMech": "Anatomik parmak uzuvları, tendon güzergâhı, ISO flanş",
    "hand.cElec": "Tork ve akım geri beslemeli STM32F4 motor sürücüsü",
    "hand.cSoft": "MoveIt 2 kavrama planlama, URScript köprüsü",
    "hand.status": "1. aşama: kinematik simülasyon",
    "hand.long": "İnsan eli anatomisini izleyen, tendon tahrikli eklemleriyle hassas nesne kavrama için tasarlanmış beş parmaklı bir el. Standart takım flanşı ile Universal Robots UR10 ve UR10e kollarına takılır.",
    "hand.flange": "ISO 9409-1-50-4-M6 takım flanşı",
    "hand.act": "Tendon tahrikli eklemler, 15 serbestlik derecesi",
    "hand.comms": "RS-485 / CAN hattı, URScript entegrasyonu",
    "hand.v1": "MoveIt 2 ve RViz'de çarpışma kontrolü ve kol–el koordinasyonu.",
    "hand.v2": "Hassas çimdik kavrama ve tam güç kavrama için eklem limitleri.",
    "hand.v3": "STM32 motor sürücüsünden tork ve akım geri beslemesiyle sanal yük testleri.",
    "hand.svgTitle": "Biyonik elin kinematik şeması: her biri üç eklemli beş parmak, ISO 9409-1 flanş üzerindeki aktüatör paketine giden tendonlar",
    "hand.svgHead": "15 serbestlik derecesi",
    "hand.svgSub": "5 parmak × 3 eklem, tendon tahrikli",
    "hand.svgDip": "DIP eklemi",
    "hand.svgPip": "PIP eklemi",
    "hand.svgMcp": "MCP eklemi",
    "hand.svgTendon": "Tendon güzergâhı",
    "hand.svgPack": "Aktüatör paketi, STM32F4 sürücü",
    "hand.svgFlange": "UR10'a ISO 9409-1 flanş",

    "conv.badge": "AB MATISSE projesi",
    "conv.kind": "Endüstriyel sanal ikiz ve HIL test düzeneği",
    "conv.name": "Konveyör Takip Sanal İkizi",
    "conv.short": "Lineer ray üzerindeki UR10e, hareket eden konveyördeki parçaları fotoelektrik sensörlerle algılayıp VGC10 vakum tutucuyla alır. Tek bir launch parametresi aynı ROS 2 yazılımını Gazebo'daki sanal ikizden gerçek robot hücresine taşır.",
    "conv.long": "Bir robot hücresi ve onunla senkron çalışan Gazebo ikizi. Yedinci eksen lineer ray üzerindeki UR10e hareket eden konveyördeki parçaları takip eder; fotoelektrik sensör alma işlemini başlatır, VGC10 vakum tutucu parçayı alır. Yörüngeler, sensörler ve vakum komutları uygulama kodu değişmeden simülasyon ile gerçek donanım arasında geçiş yapar.",
    "conv.status": "2. aşama: Gazebo ikizi ve gerçek hücre (HIL)",
    "conv.credit": "<a href=\"https://github.com/emirArn\" target=\"_blank\" rel=\"noopener\">@emirArn</a> tarafından, AB destekli <a href=\"https://cordis.europa.eu/project/id/101140216\" target=\"_blank\" rel=\"noopener\">MATISSE</a> projesi (Horizon Europe, KDT JU) kapsamında <b>ESOGÜ IFARLAB</b>'da geliştirildi.",
    "conv.videoAria": "Gazebo kaydı: UR10e hareket eden konveyörden vakum tutucuyla parça alıyor",
    "conv.videoNote": "Gazebo Sim kaydı, gerçek hız",
    "conv.cordis": "CORDIS'te MATISSE",
    "conv.robots": "Yedinci eksen lineer ray üzerinde UR10e",
    "conv.effector": "VGC10 vakum tutucu",
    "conv.sensing": "Fotoelektrik başlangıç sensörü, hat sonu lazer tarama, temas sensörü",
    "conv.v1": "Konveyör takibi ve hareket eden parçaların yakalanması.",
    "conv.v2": "Vakum geri beslemeli, sensörle tetiklenen al-bırak yörüngeleri.",
    "conv.v3": "Tüm hücrenin tek bir launch argümanıyla simülasyon ve gerçek donanım arasında geçişi.",
    "spec.robot": "Robot",
    "conv.tech": "Kullanılan teknolojiler",
    "conv.tPlugin": "C++ vakum eklentisi",
    "conv.tGripper": "VGC10 vakum tutucu",
    "conv.tSensor": "Fotoelektrik sensörler",
    "spec.effector": "Uç işlevci",
    "spec.plan": "Hareket planlama",
    "spec.sensing": "Algılama",
    "idea.title": "Sıradaki proje seninki olabilir",
    "idea.desc": "Bir robot, sensör sistemi ya da araç fikrin mi var? Ekibe getir. Yeni projeler, sahiplenmeye hazır biri olduğunda başlar.",
    "idea.btn": "Proje öner",
    "idea.s1": "Fikrini ve neyi çözdüğünü yaz.",
    "idea.s2": "Üç disiplinden ekip arkadaşlarıyla kapsamı netleştir.",
    "idea.s3": "Repo açılır, 1. aşama simülasyonla başlar.",

    "oss.kicker": "Açık kaynak",
    "oss.title": "Geliştirdiğimiz her şey GitHub'da.",
    "oss.desc": "Klonla, kendi simülatöründe çalıştır, issue aç ya da pull request gönder. Ekibi tanımanın en iyi yolu kodumuzu okumak.",
    "oss.l1": "<b>morphobot-ros2</b>: ROS 2 çalışma alanı, kontrol düğümleri ve Gazebo simülasyonları",
    "oss.l2": "<b>morphorobot-firmware</b>: STM32 gömülü yazılımı ve bare-metal C/C++ sürücüleri",
    "oss.l3": "Projeler olgunlaştıkça CAD ve biyonik el dahil daha fazla repo",
    "oss.l4": "<b>VGC10-Vacuum-Gripper</b>: konveyör takip ikizi ve Gazebo vakum eklentisi (MATISSE)",
    "oss.copy": "Kopyala",
    "oss.btn": "Eternal-Morph'u GitHub'da takip et",

    "why.kicker": "Bize katıl",
    "why.title": "Mühendisler neden Eternal-Morph'a katılıyor",
    "why.desc": "Sadece bir ödevi bitirmeyeceksin. Her katmanda çalışan bir robotun ortaya çıkmasına katkı vereceksin.",
    "why.w1.t": "Robotun tamamında çalış",
    "why.w1.d": "Senin parçanın diğerlerini nasıl etkilediğini gör. Makineciler ROS 2 öğrenir, yazılımcılar donanım öğrenir.",
    "why.w2.t": "Endüstri araçlarını kullan",
    "why.w2.d": "SolidWorks, ANSYS, STM32, ROS 2, Gazebo ve Isaac Sim: profesyonel robotikte kullanılan aynı araç seti.",
    "why.w3.t": "Herkese açık bir portföy oluştur",
    "why.w3.d": "Commit'lerin, modellerin ve kartların GitHub'da senin adınla durur. Her başvuruna link olarak ekle.",
    "why.w4.t": "Birbirinden öğren",
    "why.w4.d": "Disiplinler arası tasarım incelemeleri, ortak dokümantasyon ve gerekçesini anlatan takım arkadaşları.",

    "roles.title": "Açık pozisyonlar",
    "roles.desc": "Robotik deneyimi şart değil. Merak ve üretmeye ayıracak zaman şart.",
    "roles.mech.t": "Mekanik tasarım mühendisi",
    "roles.mech.d": "Mekanizmaları CAD'de modelle, gerilme ve akış analizlerini yap, montajları simülasyon için URDF'ye dönüştür.",
    "roles.elec.t": "Gömülü elektronik mühendisi",
    "roles.elec.d": "Kontrol kartları tasarla, gerçek zamanlı gömülü yazılım yaz, motor ve sensörleri CAN hattıyla bağla.",
    "roles.soft.t": "Robotik yazılım mühendisi",
    "roles.soft.d": "Kontrol, kestirim ve planlama için ROS 2 düğümleri geliştir; Gazebo ve Isaac Sim'de test et.",
    "roles.apply": "Bu alana başvur",

    "cta.title": "Bir sonraki robotu birlikte yapalım.",
    "cta.desc": "Makine, elektrik-elektronik ve yazılım mühendisliği öğrencileri ve mezunları başvurabilir. Ne üzerinde çalışmak istediğini bize anlat.",
    "cta.apply": "Ekibe başvur",
    "cta.gh": "GitHub'da takip et",

    "projPage.title": "Üç disiplinin aynı anda inşa ettiği robotlar",
    "projPage.lead": "Erken simülasyondan gerçek robot hücresine üç proje. Konsept çizim yok: render'lar URDF modellerimizden, konveyör ikizi ise gerçek bir Gazebo kaydı.",
    "gal.park": "Bacaklar katlı, tüm eklemler 0 rad",
    "gal.drive": "Tekerlek bacakları ±90°, dört tekerlekten çekiş",
    "gal.fly": "Kollar kilitli, dikey kalkış için dört rotor",

    "spec.caption": "Teknik özellikler",
    "spec.cad": "CAD ve modelleme",
    "spec.sim": "Simülasyon",
    "spec.embedded": "Gömülü kontrol",
    "spec.stab": "Stabilizasyon",
    "spec.status": "Durum",
    "spec.mount": "Bağlantı",
    "spec.ik": "Ters kinematik",
    "spec.actuation": "Tahrik",
    "spec.comms": "Haberleşme",
    "spec.processor": "İşlemci",
    "spec.validating": "Şu an doğrulananlar",
    "cmp.title": "Yan yana",
    "cmp.desc": "Mantıklı olduğu yerde ortak araçlar, işin gerektirdiği yerde farklı donanım.",
    "cmp.mComms": "CAN 2.0B, UART telemetri",
    "cmp.hComms": "URScript, ISO 9409-1 flanş",
    "cmp.mCpu": "STM32H7, Arm Cortex-M7",
    "cmp.hCpu": "STM32F4 gerçek zamanlı motor sürücüsü",

    "appr.title": "Tek robot, üç disiplin, sıfır devir teslim",
    "appr.lead": "Bir robotu tek bir sistem olarak ele alıyoruz. Her tasarım kararı bize malzemeye mal olmadan önce simülasyonda kontrol edilir ve her sonuç açıkça paylaşılır.",
    "appr.p1.title": "Birlikte tasarlanır",
    "appr.p1.desc": "CAD, devre kartları ve ROS 2 yazılımı ilk günden ortak arayüzlere göre geliştirilir: geometri için URDF, sinyaller için CAN hattı, bağlantı için ISO flanşlar. Entegrasyon sorunları erken, yani ucuzken ortaya çıkar.",
    "appr.p2.title": "Üretmeden önce simüle edilir",
    "appr.p2.desc": "Atalet, aerodinamik sürüklenme ve eklem torkları Gazebo ve Isaac Sim'de, gerilme ve akış ise ANSYS'te kontrol edilir. Üretim ancak sanal ikiz doğru davrandığında başlar.",
    "appr.p3.title": "Varsayılan olarak açık",
    "appr.p3.desc": "ROS 2 çalışma alanımız, simülasyonlarımız ve gömülü yazılımımız GitHub'da yayımlanır; herkes inceleyebilir, kullanabilir ve geliştirebilir. Projeler olgunlaştıkça devamı gelir.",

    "contact.title": "Bizimle robot geliştir",
    "contact.lead": "Bir ekibe katılmak, yeni bir proje önermek ya da iş birliği ve sponsorluk konuşmak için yaz. Her mesaja yanıt veriyoruz.",
    "contact.infoTitle": "Bize ulaşın",
    "contact.infoDesc": "Üniversite öğrencileri, araştırmacılar ve sanayi ortaklarıyla çalışıyoruz. Genellikle birkaç gün içinde yanıt veririz.",
    "contact.email": "E-posta",
    "contact.loc": "Konum",
    "contact.locVal": "Türkiye, uzaktan ve yüz yüze",
    "contact.rolesTitle": "Aradığımız kişiler",
    "contact.r1": "Mekanik tasarım: CAD, FEA ve CFD",
    "contact.r2": "Gömülü elektronik: STM32, PCB tasarımı, CAN hattı",
    "contact.r3": "Robotik yazılım: ROS 2, simülasyon, kontrol",

    "form.title": "Mesaj gönder",
    "form.desc": "Başvuru yapıyorsan bölümünü, sınıfını ve ne üzerinde çalışmak istediğini yaz.",
    "form.area": "Konu nedir?",
    "form.areaIdea": "Proje fikri",
    "form.areaCollab": "İş birliği veya sponsorluk",
    "form.name": "Ad soyad veya kurum",
    "form.email": "E-posta",
    "form.dept": "Bölüm veya alan",
    "form.deptPh": "Makine Mühendisliği, 3. sınıf",
    "form.subject": "Konu başlığı",
    "form.subjectVal": "Eternal-Morph ekibine başvuru",
    "form.msg": "Mesaj",
    "form.msgPh": "Geçmişin, ilgilendiğin disiplin ve daha önce çalıştığın projeler. GitHub ya da portföy linki eklemen iyi olur.",
    "form.submit": "Mesajı gönder",
    "form.note": "Doğrudan eternalmorph26@gmail.com adresine gider"
};

const MSG = {
    en: {
        modes: {
            default_mode: ["Parked", "All joints at their 0 rad reference. Rotors off."],
            ground_mode: ["Driving", "Wheel legs swing out to ±90° for four-wheel ground drive."],
            air_mode: ["Flying", "Arms lock at ±90° for vertical take-off. All four rotors spin up."]
        },
        on: "on", off: "off",
        loading: pct => `Loading the 3D model (${pct}%)`,
        loadFail: "The 3D model could not be loaded here. Showing a render instead.",
        sending: "Sending…",
        sent: "Message sent. We will reply to the email address you gave.",
        failed: `Message not sent. Check your connection and try again, or email ${EMAIL} directly.`,
        invalid: "Fill in every field and use a valid email address.",
        copied: "Copied",
        repos: n => `${n} public repositories`,
        updated: "Updated",
        ghFail: "Live repository data could not be loaded. Browse everything on GitHub.",
        ghOpen: "Open on GitHub",
        noDesc: "No description yet.",
        subjects: { Mechanical: "Application: mechanical team", Electronics: "Application: electronics team", Software: "Application: software team", "Project idea": "Project proposal", Collaboration: "Collaboration / sponsorship" },
        steps: [
            ["Concept and requirements", "Every project starts with a mission: what the robot must do, in which environment, at what mass and power budget. All three disciplines sign off on the same requirement list.", "Shared requirement docs, GitHub issues", "Requirement list and system budget", "All disciplines"],
            ["CAD design", "The mechanical team models the robot parametrically, with mass, materials and joint limits, so every change flows straight into analysis and simulation.", "SolidWorks, Fusion 360", "Parametric assembly", "Mechanical, with electronics for board and cable space"],
            ["Structural and flow analysis", "Loads, stresses and airflow are checked in ANSYS. For Morphorobot this gives the lift and drag coefficients used later in simulation.", "ANSYS FEA and CFD", "Stress results, lift and drag coefficients", "Mechanical"],
            ["Robot description (URDF)", "The assembly is exported as URDF/Xacro with real mass, inertia and joint definitions. This file is the contract between mechanical and software.", "URDF, Xacro, ROS 2", "Robot description with meshes", "Mechanical and software"],
            ["Simulation and control", "The URDF model runs in Gazebo and Isaac Sim. ROS 2 controllers for each mode are written and tuned against the simulated physics, including the ground-to-flight transition.", "ROS 2 Humble, Gazebo, Isaac Sim, C++, Python", "Validated controllers and test logs", "Software, with mechanical feedback"],
            ["Embedded hardware in the loop", "Our STM32 boards connect to the running simulation over CAN bus, so real firmware drives the virtual robot before it ever drives a real one. Our conveyor tracking twin (MATISSE) already runs this way on a real UR10e cell.", "STM32H7 / F4, CAN 2.0B, FreeRTOS", "Firmware proven against the digital twin", "Electronics and software"],
            ["Prototype and field tests", "Designs that pass are built with CNC machining, 3D printing, carbon fibre and custom PCBs, then tested outdoors against the same scenarios used in simulation.", "CNC, 3D printing, carbon fibre, PCB fabrication", "Working prototype and field data", "All disciplines"]
        ]
    },
    tr: {
        modes: {
            default_mode: ["Park halinde", "Tüm eklemler 0 rad referansında, rotorlar kapalı."],
            ground_mode: ["Sürüş modunda", "Tekerlek bacakları dört tekerlekli sürüş için ±90° açılır."],
            air_mode: ["Uçuş modunda", "Kollar dikey kalkış için ±90°'de kilitlenir, dört rotor da devreye girer."]
        },
        on: "açık", off: "kapalı",
        loading: pct => `3B model yükleniyor (%${pct})`,
        loadFail: "3B model burada yüklenemedi, yerine render gösteriliyor.",
        sending: "Gönderiliyor…",
        sent: "Mesajın gönderildi. Verdiğin e-posta adresine yanıt vereceğiz.",
        failed: `Mesaj gönderilemedi. Bağlantını kontrol edip tekrar dene ya da doğrudan ${EMAIL} adresine yaz.`,
        invalid: "Tüm alanları doldur ve geçerli bir e-posta adresi gir.",
        copied: "Kopyalandı",
        repos: n => `${n} açık repo`,
        updated: "Güncellendi",
        ghFail: "Canlı repo verisi yüklenemedi. Hepsini GitHub'da inceleyebilirsin.",
        ghOpen: "GitHub'da aç",
        noDesc: "Henüz açıklama yok.",
        subjects: { Mechanical: "Başvuru: makine ekibi", Electronics: "Başvuru: elektronik ekibi", Software: "Başvuru: yazılım ekibi", "Project idea": "Proje önerisi", Collaboration: "İş birliği / sponsorluk" },
        steps: [
            ["Konsept ve gereksinimler", "Her proje bir görevle başlar: robot neyi, hangi ortamda, hangi kütle ve güç bütçesiyle yapmalı. Üç disiplin de aynı gereksinim listesini onaylar.", "Ortak gereksinim dokümanları, GitHub issue'ları", "Gereksinim listesi ve sistem bütçesi", "Tüm disiplinler"],
            ["CAD tasarımı", "Makine ekibi robotu kütle, malzeme ve eklem limitleriyle parametrik olarak modeller; her değişiklik doğrudan analize ve simülasyona akar.", "SolidWorks, Fusion 360", "Parametrik montaj", "Makine; kart ve kablo yerleşimi için elektronikle birlikte"],
            ["Yapısal ve akış analizi", "Yükler, gerilmeler ve hava akışı ANSYS'te kontrol edilir. Morphorobot için bu adım, simülasyonda kullanılan kaldırma ve sürüklenme katsayılarını verir.", "ANSYS FEA ve CFD", "Gerilme sonuçları, kaldırma ve sürüklenme katsayıları", "Makine"],
            ["Robot tanımı (URDF)", "Montaj; gerçek kütle, atalet ve eklem tanımlarıyla URDF/Xacro olarak dışa aktarılır. Bu dosya makine ve yazılım arasındaki sözleşmedir.", "URDF, Xacro, ROS 2", "Mesh'leriyle robot tanımı", "Makine ve yazılım"],
            ["Simülasyon ve kontrol", "URDF modeli Gazebo ve Isaac Sim'de çalışır. Her mod için ROS 2 kontrolcüleri, karadan uçuşa geçiş dahil, simüle edilen fiziğe karşı yazılır ve ayarlanır.", "ROS 2 Humble, Gazebo, Isaac Sim, C++, Python", "Doğrulanmış kontrolcüler ve test kayıtları", "Yazılım; makineden geri bildirimle"],
            ["Döngüde gömülü donanım", "STM32 kartlarımız CAN hattı üzerinden çalışan simülasyona bağlanır; gerçek gömülü yazılım, gerçek robotu sürmeden önce sanal robotu sürer. Konveyör takip ikizimiz (MATISSE) gerçek bir UR10e hücresinde bu şekilde çalışıyor.", "STM32H7 / F4, CAN 2.0B, FreeRTOS", "Sanal ikize karşı doğrulanmış gömülü yazılım", "Elektronik ve yazılım"],
            ["Prototip ve saha testleri", "Testleri geçen tasarımlar CNC işleme, 3B baskı, karbon fiber ve özel PCB'lerle üretilir, ardından simülasyondaki senaryoların aynısıyla sahada test edilir.", "CNC, 3B baskı, karbon fiber, PCB üretimi", "Çalışan prototip ve saha verisi", "Tüm disiplinler"]
        ]
    }
};

/* ---------- 1. Language ---------- */

const EN = {};
let lang = "en";
const langListeners = [];
const t = () => MSG[lang];

function applyLang(next) {
    lang = next === "tr" ? "tr" : "en";
    try { localStorage.setItem("em_lang", lang); } catch (e) {}
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    const swap = (attr, read, write) => {
        document.querySelectorAll(`[${attr}]`).forEach(el => {
            const key = el.getAttribute(attr);
            const store = attr + "|" + key;
            if (EN[store] === undefined) EN[store] = read(el);
            write(el, lang === "tr" && TR[key] !== undefined ? TR[key] : EN[store]);
        });
    };
    swap("data-i18n", el => el.textContent, (el, v) => { if (el.tagName === "TITLE") document.title = v; else el.textContent = v; });
    swap("data-i18n-html", el => el.innerHTML, (el, v) => { el.innerHTML = v; });
    swap("data-i18n-placeholder", el => el.getAttribute("placeholder") || "", (el, v) => el.setAttribute("placeholder", v));
    swap("data-i18n-value", el => el.value, (el, v) => { if (!el.dataset.touched) el.value = v; });
    swap("data-i18n-alt", el => el.getAttribute("alt") || "", (el, v) => el.setAttribute("alt", v));
    swap("data-i18n-aria", el => el.getAttribute("aria-label") || "", (el, v) => el.setAttribute("aria-label", v));

    stripStops();
    langListeners.forEach(fn => { try { fn(lang); } catch (e) {} });
}

// Headings get their full stop from CSS (a coloured dot), so drop any typed one.
const STOP_SEL = ".hero h1 > .h1-solid, .section-head h2, .about-grid h2, .oss-intro h2, .cta-band h2, .page-hero h1, .flag-text h3, .detail-intro h2";
function stripStops() {
    document.querySelectorAll(STOP_SEL).forEach(el => {
        if (el.children.length) return;
        const t = el.textContent.trim();
        if (t.endsWith(".")) el.textContent = t.slice(0, -1);
    });
}

function initLang() {
    let saved = "en";
    try {
        // English by default; only a language the visitor picked with the EN/TR switch is remembered.
        saved = localStorage.getItem("em_lang") || "en";
    } catch (e) {}
    document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => applyLang(b.dataset.lang)));
    document.querySelectorAll("[data-i18n-value]").forEach(el => el.addEventListener("input", () => { el.dataset.touched = "1"; }));
    applyLang(saved);
}

/* ---------- 2. Header, menu, reveal ---------- */

function initHeader() {
    const header = document.getElementById("header");
    if (header) {
        const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
    }
    const btn = document.getElementById("menu-btn");
    const nav = document.getElementById("nav");
    if (!btn || !nav) return;
    const setOpen = open => {
        document.body.classList.toggle("menu-open", open);
        btn.setAttribute("aria-expanded", String(open));
        document.body.style.overflow = open ? "hidden" : "";
    };
    btn.addEventListener("click", () => setOpen(btn.getAttribute("aria-expanded") !== "true"));
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
    window.addEventListener("resize", () => { if (window.innerWidth > 860) setOpen(false); }, { passive: true });
}

/* Home page: highlight the nav item for the section in view */
function initScrollSpy() {
    const links = [...document.querySelectorAll(".nav a[data-spy]")];
    if (!links.length || !document.getElementById("projects")) return;
    const owner = {};
    links.forEach(a => a.dataset.spy.split(" ").forEach(id => { owner[id] = a; }));
    const sections = Object.keys(owner).map(id => document.getElementById(id)).filter(Boolean)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    let ticking = false;
    const update = () => {
        ticking = false;
        const line = window.innerHeight * 0.35;
        let active = null;
        sections.forEach(sec => { if (sec.getBoundingClientRect().top <= line) active = owner[sec.id]; });
        // at the very bottom of the page, light the last item
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = owner[sections[sections.length - 1].id];
        links.forEach(a => a.classList.toggle("is-active", a === active));
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
}

/* Count numbers up when the facts row scrolls into view */
function initCountUp() {
    const nums = [...document.querySelectorAll(".fact b")].filter(b => /^\d+$/.test(b.textContent.trim()));
    if (!nums.length || !("IntersectionObserver" in window)) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = el => {
        const target = parseInt(el.textContent.trim(), 10);
        if (reduce || !target) return;
        const t0 = performance.now(), dur = 1100 + target * 60;
        const step = now => {
            const p = Math.min(1, (now - t0) / dur);
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(step);
        };
        el.textContent = "0";
        requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { io.unobserve(e.target); run(e.target); }
    }), { threshold: 0.6 });
    nums.forEach(n => io.observe(n));
}

/* Hero: morph the discipline word every couple of seconds */
function initRotator() {
    const track = document.getElementById("rot-track");
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = track.children.length;            // last one is a clone of the first
    let i = 0;
    setInterval(() => {
        if (document.hidden) return;
        i++;
        track.classList.remove("no-anim");
        track.style.transform = `translateY(${-i * 1.06}em)`;
        if (i === words - 1) {
            setTimeout(() => {                          // jump back to the real first word unseen
                track.classList.add("no-anim");
                track.style.transform = "translateY(0)";
                i = 0;
            }, 550);
        }
    }, 1500);
}

function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("in")); return; }
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(el => io.observe(el));
}

/* ---------- 3. Morphorobot 3D stage ---------- */

const MODE_TARGETS = {
    default_mode: { sol_on_ground_mode: 0, sol_on_air_mode: 0, sag_on_ground_mode: 0, sag_on_air_mode: 0,
                    sol_arka_ground_mode: 0, sol_arka_air_mode: 0, sag_arka_ground_mode: 0, sag_arka_air_mode: 0 },
    ground_mode:  { sol_on_ground_mode: 1.5708, sol_on_air_mode: 0, sag_on_ground_mode: -1.5708, sag_on_air_mode: 0,
                    sol_arka_ground_mode: -1.5708, sol_arka_air_mode: 0, sag_arka_ground_mode: 1.5708, sag_arka_air_mode: 0 },
    air_mode:     { sol_on_ground_mode: 1.5708, sol_on_air_mode: -1.5708, sag_on_ground_mode: -1.5708, sag_on_air_mode: 1.5708,
                    sol_arka_ground_mode: -1.5708, sol_arka_air_mode: 1.5708, sag_arka_ground_mode: 1.5708, sag_arka_air_mode: -1.5708 }
};
const DEMO = ["ground_mode", "air_mode", "ground_mode", "default_mode"];
const DEMO_HOLD = 3600;

function initModel() {
    const box = document.getElementById("stage-canvas");
    if (!box) return;

    const loading = document.getElementById("stage-loading");
    const bar = document.getElementById("stage-bar");
    const loadText = loading ? loading.querySelector("span") : null;
    const titleEl = document.getElementById("mode-title");
    const descEl = document.getElementById("mode-desc");
    const telLeg = document.getElementById("tel-leg");
    const telArm = document.getElementById("tel-arm");
    const telRotor = document.getElementById("tel-rotor");
    const modeBtns = document.querySelectorAll(".mode-btn");
    const wireBtn = document.getElementById("btn-wire");
    const hint = document.getElementById("drag-hint");
    const callouts = [...document.querySelectorAll(".callout")];

    let shownMode = "default_mode";
    const showMode = mode => {
        shownMode = mode;
        const [title, desc] = t().modes[mode];
        if (titleEl) titleEl.textContent = title;
        if (descEl) descEl.textContent = desc;
        callouts.forEach(c => c.classList.toggle("is-off", !c.dataset.modes.split(" ").includes(mode)));
    };
    langListeners.push(() => showMode(shownMode));
    showMode("default_mode");

    const fallback = () => {
        if (loading) loading.remove();
        if (hint) hint.remove();
        callouts.forEach(c => c.remove());
        if (box.querySelector(".stage-fallback")) return;
        const im = document.createElement("img");
        im.className = "stage-fallback";
        im.src = "/assets/render-fly-low.webp";
        im.alt = "Morphorobot";
        box.appendChild(im);
        box.style.cursor = "default";
        document.querySelectorAll(".modes, #btn-wire, .telemetry").forEach(el => el.setAttribute("hidden", ""));
        if (descEl) descEl.textContent = t().loadFail;
        if (titleEl) titleEl.textContent = "Morphorobot";
    };

    if (typeof THREE === "undefined" || typeof URDFLoader === "undefined" || !THREE.STLLoader || !THREE.OrbitControls) {
        fallback();
        return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lin = hex => new THREE.Color(hex).convertSRGBToLinear();
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, box.clientWidth / box.clientHeight, 0.02, 50);

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) { fallback(); return; }
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(box.clientWidth, box.clientHeight);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    box.insertBefore(renderer.domElement, box.firstChild);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = 0.3;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.autoRotate = !reduceMotion;
    controls.autoRotateSpeed = 0.9;
    renderer.domElement.style.touchAction = "pan-y";

    // Lighting tuned for the light stage
    scene.add(new THREE.HemisphereLight(0xffffff, 0xc9d3dc, 0.95));
    const key = new THREE.DirectionalLight(0xffffff, 1.2);
    key.position.set(3, 6, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x9fd3ff, 0.55);
    rim.position.set(-4, 2, -3);
    scene.add(rim);

    const grid = new THREE.GridHelper(1, 20, lin(0xb8c2cb), lin(0xd6dde3));
    grid.material.transparent = true;
    grid.material.opacity = 0.75;
    scene.add(grid);
    scene.fog = new THREE.Fog(lin(0xf3f6f8), 2.4, 4.2);

    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext("2d");
    const g = sctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(20,33,49,0.3)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 128, 128);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.002;
    scene.add(shadow);

    const mat = (hex, metalness, roughness) => new THREE.MeshStandardMaterial({ color: lin(hex), metalness, roughness });
    const M = {
        chassis: mat(0x22344a, 0.45, 0.42),
        motor: mat(0x141b24, 0.75, 0.28),
        prop: mat(0x1688d4, 0.25, 0.4),
        wheel: mat(0x16191d, 0.05, 0.85),
        camera: mat(0x12a37e, 0.4, 0.3),
        leg: mat(0x56677a, 0.7, 0.35)
    };
    const pickMat = name => {
        const n = name.toLowerCase();
        if (n.includes("pervane")) return M.prop;
        if (n.includes("teker") && !n.includes("eksen")) return M.wheel;
        if (n.includes("motor")) return M.motor;
        if (n.includes("camera")) return M.camera;
        if (n.includes("bacak") || n.includes("ayak") || n.includes("tutucu") || n.includes("eksen")) return M.leg;
        return M.chassis;
    };

    let robot = null, size = 0.5, baseY = 0, ready = false;
    const manager = new THREE.LoadingManager();
    manager.onProgress = (url, loaded, total) => {
        const pct = Math.min(100, Math.round(loaded / Math.max(total, 26) * 100));
        if (bar) bar.style.width = pct + "%";
        if (loadText) loadText.textContent = t().loading(pct);
    };
    manager.onLoad = () => {
        if (!robot) return;
        robot.updateMatrixWorld(true);
        const bbox = new THREE.Box3().setFromObject(robot);
        if (!bbox.isEmpty()) {
            const c = bbox.getCenter(new THREE.Vector3());
            const s = bbox.getSize(new THREE.Vector3());
            robot.position.x -= c.x;
            robot.position.z -= c.z;
            robot.position.y -= bbox.min.y;
            baseY = robot.position.y;
            size = Math.max(s.x, s.y, s.z, 0.3);
            camera.position.set(size * 1.2, size * 0.7, size * 1.25);
            controls.target.set(0, s.y * 0.5 + size * 0.06, 0);
            grid.scale.setScalar(size * 4);
            shadow.scale.set(size * 1.2, size * 1.2, 1);
            scene.fog.near = size * 2.2;
            scene.fog.far = size * 3.7;
            controls.update();
        }
        if (loading) { loading.style.opacity = "0"; setTimeout(() => loading.remove(), 300); }
        ready = true;
        startDemo();
    };
    manager.onError = url => console.warn("Model asset failed:", url);

    const loader = new URDFLoader(manager);
    loader.loadMeshCb = (path, mgr, a, b) => {
        // urdf-loader >= 0.12 passes (path, manager, material, done); older versions (path, manager, done)
        const done = typeof b === "function" ? b : a;
        const file = path.split(/[\\/]/).pop();
        new THREE.STLLoader(mgr).load("/assets/model/" + file, geom => {
            geom.computeVertexNormals();
            done(new THREE.Mesh(geom, pickMat(file)));
        }, undefined, err => done(null, err));
    };
    loader.load("/assets/model/eternalmorph.urdf", r => {
        robot = r;
        robot.rotation.x = -Math.PI / 2;
        scene.add(robot);
    }, undefined, err => { console.error("URDF load failed:", err); fallback(); });

    // ----- Mode transitions (park <-> drive <-> fly, always through drive)
    const joints = { ...MODE_TARGETS.default_mode };
    let current = "default_mode", stepTarget = "default_mode", queue = [];
    let from = { ...joints }, to = { ...joints }, t0 = 0, moving = false;
    let prop = 0, propFrom = 0, propTo = 0, propAngle = 0;
    let lift = 0, liftFrom = 0, liftTo = 0;
    let wheel = 0, wheelFrom = 0, wheelTo = 0, wheelAngle = 0;
    const STEP_MS = reduceMotion ? 1 : 1500;

    const nextStep = () => {
        if (!queue.length) { moving = false; return; }
        stepTarget = queue.shift();
        from = { ...joints };
        to = { ...MODE_TARGETS[stepTarget] };
        propFrom = prop; propTo = stepTarget === "air_mode" ? 0.4 : 0;
        liftFrom = lift; liftTo = stepTarget === "air_mode" ? 1 : 0;
        wheelFrom = wheel; wheelTo = stepTarget === "ground_mode" ? 0.05 : 0;
        t0 = performance.now();
        moving = true;
        showMode(stepTarget);
    };

    const pressButtons = mode => modeBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
    const setMode = mode => {
        if (!MODE_TARGETS[mode]) return;
        pressButtons(mode);
        const start = moving ? stepTarget : current;
        if (start === mode && !moving) return;
        if (start === "default_mode" && mode === "air_mode") queue = ["ground_mode", "air_mode"];
        else if (start === "air_mode" && mode === "default_mode") queue = ["ground_mode", "default_mode"];
        else queue = [mode];
        nextStep();
    };

    // ----- Auto demo: cycles through the modes until the visitor takes over
    let demoOn = false, demoIdx = 0, demoNext = 0;
    const progBars = new Map([...modeBtns].map(b => [b.dataset.mode, b.querySelector(".prog")]));
    const clearProg = () => progBars.forEach(p => { if (p) p.style.width = "0"; });
    function startDemo() {
        if (reduceMotion) return;
        demoOn = true;
        demoIdx = 0;
        demoNext = performance.now() + 1400;
    }
    function stopDemo() {
        demoOn = false;
        clearProg();
        controls.autoRotate = false;
    }
    const userTookOver = () => {
        if (hint) hint.classList.add("is-hidden");
        if (demoOn) stopDemo();
    };
    controls.addEventListener("start", userTookOver);

    modeBtns.forEach(b => b.addEventListener("click", () => {
        userTookOver();
        setMode(b.dataset.mode);
    }));

    if (wireBtn) {
        wireBtn.addEventListener("click", () => {
            const on = wireBtn.getAttribute("aria-pressed") !== "true";
            wireBtn.setAttribute("aria-pressed", String(on));
            Object.values(M).forEach(m => { m.wireframe = on; });
        });
    }

    let visible = true;
    if ("IntersectionObserver" in window) {
        new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { rootMargin: "80px" }).observe(box);
    }

    // ----- Callouts follow their URDF link on screen
    const tmp = new THREE.Vector3();
    const placeCallouts = () => {
        if (!robot || !robot.links) return;
        const w = box.clientWidth, h = box.clientHeight;
        callouts.forEach(c => {
            const link = robot.links[c.dataset.link];
            if (!link) return;
            link.getWorldPosition(tmp);
            tmp.project(camera);
            const x = (tmp.x * 0.5 + 0.5) * w;
            const y = (-tmp.y * 0.5 + 0.5) * h;
            c.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        });
    };

    const deg = r => (Math.abs(r) * 180 / Math.PI).toFixed(1) + "°";
    const ease = p => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
    let lastTel = 0;

    (function frame(now) {
        requestAnimationFrame(frame);
        if (!visible || document.hidden || !ready) return;

        if (demoOn) {
            const mode = DEMO[demoIdx % DEMO.length];
            const p = progBars.get(mode);
            const remaining = demoNext - now;
            if (remaining <= 0) {
                setMode(mode);
                demoIdx++;
                demoNext = now + DEMO_HOLD;
                clearProg();
            } else {
                const nextMode = DEMO[demoIdx % DEMO.length];
                const np = progBars.get(nextMode);
                if (np) np.style.width = (100 * (1 - remaining / DEMO_HOLD)).toFixed(1) + "%";
            }
        }

        if (moving) {
            const p = Math.min(1, (now - t0) / STEP_MS);
            const k = ease(p);
            for (const j in to) {
                joints[j] = from[j] + (to[j] - from[j]) * k;
                robot.setJointValue(j, joints[j]);
            }
            prop = propFrom + (propTo - propFrom) * k;
            lift = liftFrom + (liftTo - liftFrom) * k;
            wheel = wheelFrom + (wheelTo - wheelFrom) * k;
            if (p >= 1) {
                current = stepTarget;
                if (queue.length) nextStep(); else moving = false;
            }
        }
        if (prop > 0.0001) {
            propAngle += prop;
            robot.setJointValue("sol_on_pervane_joint", propAngle);
            robot.setJointValue("sol_arka_pervane_joint", -propAngle);
            robot.setJointValue("sag_on_pervane_joint", -propAngle);
            robot.setJointValue("sag_arka_pervane_joint", propAngle);
        }
        if (wheel > 0.0001) {
            wheelAngle += wheel;
            ["sol_on_teker", "sol_arka_teker"].forEach(j => robot.setJointValue(j, wheelAngle));
            ["sag_on_teker", "sag_arka_teker"].forEach(j => robot.setJointValue(j, -wheelAngle));
        }
        // hover: rise and bob gently in flight
        const hover = lift * size * (0.16 + 0.012 * Math.sin(now / 420));
        robot.position.y = baseY + hover;
        shadow.material.opacity = 1 - lift * 0.45;
        shadow.scale.setScalar(size * 1.2 * (1 + lift * 0.25));
        shadow.scale.z = 1;

        controls.update();
        renderer.render(scene, camera);
        placeCallouts();

        if (now - lastTel > 90) {
            lastTel = now;
            if (telLeg) telLeg.textContent = deg(joints.sol_on_ground_mode);
            if (telArm) telArm.textContent = deg(joints.sol_on_air_mode);
            if (telRotor) telRotor.textContent = prop > 0.02 ? t().on : t().off;
        }
    })(performance.now());

    let rt;
    window.addEventListener("resize", () => {
        clearTimeout(rt);
        rt = setTimeout(() => {
            camera.aspect = box.clientWidth / box.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(box.clientWidth, box.clientHeight);
        }, 100);
    }, { passive: true });
}

/* ---------- 4. Pipeline explorer ---------- */

function initPipeline() {
    const tabs = [...document.querySelectorAll(".step-btn")];
    if (!tabs.length) return;
    const el = id => document.getElementById(id);
    let sel = tabs.findIndex(b => b.getAttribute("aria-selected") === "true");
    if (sel < 0) sel = 4;

    const render = () => {
        const [title, desc, tools, out, who] = t().steps[sel];
        el("sp-title").textContent = title;
        el("sp-desc").textContent = desc;
        el("sp-tools").textContent = tools;
        el("sp-out").textContent = out;
        el("sp-who").textContent = who;
        el("step-panel").setAttribute("aria-labelledby", "step-" + sel);
        tabs.forEach((b, i) => {
            b.setAttribute("aria-selected", String(i === sel));
            b.tabIndex = i === sel ? 0 : -1;
        });
    };
    tabs.forEach((b, i) => {
        b.addEventListener("click", () => { sel = i; render(); });
        b.addEventListener("keydown", e => {
            const k = e.key;
            if (k !== "ArrowRight" && k !== "ArrowLeft") return;
            e.preventDefault();
            sel = (sel + (k === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
            render();
            tabs[sel].focus();
        });
    });
    langListeners.push(render);
    render();
}

/* ---------- 5. Flagship gallery thumbs ---------- */

const ALT_EN = {
    "img.morphoFly": "Morphorobot in flight mode, rendered from its URDF model",
    "img.morphoPark": "Morphorobot in park mode",
    "img.morphoDrive": "Morphorobot in drive mode"
};

function initThumbs() {
    const main = document.querySelector(".flag-media .main-img img");
    const thumbs = document.querySelectorAll(".thumb");
    if (!main || !thumbs.length) return;
    thumbs.forEach(th => th.addEventListener("click", () => {
        thumbs.forEach(x => x.setAttribute("aria-pressed", String(x === th)));
        main.style.opacity = "0";
        setTimeout(() => {
            const key = th.dataset.altKey;
            main.onload = () => { main.style.opacity = "1"; };
            main.src = th.dataset.src;
            main.removeAttribute("data-i18n-alt");
            main.alt = lang === "tr" ? TR[key] : ALT_EN[key];
        }, 180);
    }));
}

/* ---------- 6. GitHub ---------- */

const LANG_COLORS = { "C++": "#f34b7d", C: "#8e9bab", Python: "#3572A5", CMake: "#DA3434", Shell: "#89e051", JavaScript: "#f1e05a",
    TypeScript: "#3178c6", HTML: "#e34c26", CSS: "#663399", "Jupyter Notebook": "#DA5B0B", MATLAB: "#e16737", Dockerfile: "#384d54" };

function initGitHub() {
    const box = document.getElementById("repos");
    const copyBtn = document.getElementById("copy-clone");
    const cloneLine = document.getElementById("clone-line");

    if (copyBtn && cloneLine) {
        copyBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(cloneLine.textContent);
                copyBtn.textContent = t().copied;
                setTimeout(() => { copyBtn.textContent = lang === "tr" ? TR["oss.copy"] : "Copy"; }, 1600);
            } catch (e) {}
        });
    }
    if (!box) return;

    const orgMeta = document.getElementById("org-meta");
    const esc = s => String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const ago = iso => {
        const diff = (new Date(iso) - Date.now()) / 1000;
        const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
        const steps = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
        for (const [unit, s] of steps) if (Math.abs(diff) >= s) return rtf.format(Math.round(diff / s), unit);
        return rtf.format(0, "minute");
    };

    let data = null;
    const render = () => {
        box.querySelectorAll(".repo, .oss-note").forEach(n => n.remove());
        if (!data) {
            const p = document.createElement("p");
            p.className = "oss-note";
            p.innerHTML = `${esc(t().ghFail)} <a class="text-link" href="https://github.com/${GH_ORG}" target="_blank" rel="noopener">github.com/${GH_ORG}</a>`;
            box.appendChild(p);
            return;
        }
        const count = data.repos.length;
        if (orgMeta) orgMeta.textContent = t().repos(count);
        const fact = document.getElementById("fact-repos");
        if (fact) fact.textContent = count;
        data.repos.forEach(r => {
            const a = document.createElement("a");
            a.className = "repo";
            a.href = r.html_url;
            a.target = "_blank";
            a.rel = "noopener";
            const color = LANG_COLORS[r.language] || "#7f93a8";
            a.innerHTML = `
                <span class="repo-name"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 010-1.5h1.75v-2h-8a1 1 0 00-.71 1.71.75.75 0 01-1.06 1.06A2.49 2.49 0 012 11.5zm10.5-1h-8a1 1 0 00-1 1v6.71A2.5 2.5 0 014.5 9h8z"/></svg>${esc(r.name)}</span>
                <span class="repo-arrow">${esc(t().ghOpen)} ↗</span>
                <span class="repo-desc">${esc(r.description || t().noDesc)}</span>
                <span class="repo-meta">
                    ${r.language ? `<span><i style="background:${color}"></i>${esc(r.language)}</span>` : ""}
                    <span>★ ${r.stargazers_count}</span>
                    ${r.forks_count ? `<span>⑂ ${r.forks_count}</span>` : ""}
                    <span>${esc(t().updated)} ${esc(ago(r.pushed_at || r.updated_at))}</span>
                </span>`;
            box.appendChild(a);
        });
    };

    const CACHE_KEY = "em_gh_v2";
    const fromCache = () => {
        try {
            const c = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
            if (c && Date.now() - c.at < 30 * 60 * 1000) return c.data;
        } catch (e) {}
        return null;
    };

    const finish = d => {
        data = d;
        box.querySelectorAll(".skeleton").forEach(n => n.remove());
        if (d && d.repos.length && cloneLine) {
            const own = d.repos.find(r => (r.html_url || "").includes(`/${GH_ORG}/`)) || d.repos[0];
            cloneLine.textContent = `git clone ${own.clone_url}`;
        }
        render();
    };

    const cached = fromCache();
    if (cached) { finish(cached); }
    else {
        const ctrl = "AbortController" in window ? new AbortController() : null;
        const timer = setTimeout(() => ctrl && ctrl.abort(), 7000);
        const opts = ctrl ? { signal: ctrl.signal } : {};
        Promise.all([
            fetch(`https://api.github.com/orgs/${GH_ORG}`, opts).then(r => r.ok ? r.json() : null).catch(() => null),
            fetch(`https://api.github.com/orgs/${GH_ORG}/repos?sort=pushed&per_page=6`, opts).then(r => r.ok ? r.json() : []).catch(() => []),
            // team members' project repositories, shown alongside the organisation's
            Promise.all(EXTRA_REPOS.map(full => fetch(`https://api.github.com/repos/${full}`, opts).then(r => r.ok ? r.json() : null).catch(() => null)))
        ]).finally(() => clearTimeout(timer)).then(([org, repos, extra]) => {
            const all = [...(Array.isArray(repos) ? repos : []), ...extra.filter(Boolean)]
                .filter(r => !r.fork && r.name !== ".github")
                .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
            const d = { org, repos: all.slice(0, 6) };
            if (!d.repos.length) throw new Error("empty");
            try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data: d })); } catch (e) {}
            finish(d);
        }).catch(() => finish(null));
    }
    langListeners.push(() => { if (box.querySelector(".skeleton")) return; render(); });
}

/* ---------- 7. Contact form ---------- */

function initForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const btn = document.getElementById("contact-submit");
    const status = document.getElementById("form-status");
    const subject = document.getElementById("c-subject");

    const AREA = { mech: "Mechanical", elec: "Electronics", soft: "Software", idea: "Project idea", collab: "Collaboration" };
    const setSubjectFor = value => {
        if (!subject || subject.dataset.touched) return;
        const s = t().subjects[value];
        if (s) { subject.removeAttribute("data-i18n-value"); subject.value = s; }
    };
    form.querySelectorAll('input[name="area"]').forEach(r => r.addEventListener("change", () => setSubjectFor(r.value)));
    langListeners.push(() => {
        const checked = form.querySelector('input[name="area"]:checked');
        if (checked) setSubjectFor(checked.value);
    });
    const pre = AREA[new URLSearchParams(location.search).get("area")];
    if (pre) {
        const r = form.querySelector(`input[name="area"][value="${pre}"]`);
        if (r) { r.checked = true; setSubjectFor(pre); }
    }

    const show = (kind, text) => { status.className = "form-status " + kind; status.textContent = text; };

    form.addEventListener("submit", async e => {
        e.preventDefault();
        if (!form.checkValidity()) {
            show("error", t().invalid);
            const bad = form.querySelector(":invalid");
            if (bad) bad.focus();
            return;
        }
        const data = Object.fromEntries(new FormData(form));
        const label = btn.textContent;
        btn.disabled = true;
        btn.textContent = t().sending;
        status.className = "form-status";
        try {
            const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({
                    name: data.name.trim(),
                    area: data.area || "-",
                    department: data.department.trim(),
                    email: data.email.trim(),
                    _replyto: data.email.trim(),
                    _subject: data.subject.trim(),
                    _template: "table",
                    message: data.message.trim()
                })
            });
            const json = await res.json();
            if (!res.ok || !(json.success === true || json.success === "true")) throw new Error(json.message);
            show("success", t().sent);
            form.reset();
        } catch (err) {
            show("error", t().failed);
        } finally {
            btn.disabled = false;
            btn.textContent = label;
        }
    });
}

/* ---------- Boot ---------- */

document.addEventListener("DOMContentLoaded", () => {
    initLang();
    initHeader();
    initReveal();
    initScrollSpy();
    initCountUp();
    initRotator();
    initPipeline();
    initThumbs();
    initGitHub();
    initForm();
});
// The 3D libraries load with `defer`; build the scene once they are in.
window.addEventListener("load", initModel);

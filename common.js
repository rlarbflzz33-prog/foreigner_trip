// Shared by every page: text, product data, header, footer and behaviour
const UI = {
  en: {
    fromPrice:"From {price}",
    addCart:"Add to cart",
    menu:"Menu", strengthsTitle:"Why companies choose us",
    k1t:"Fast response", k1d:"We reply within 1 business day.",
    k2t:"Languages", k2d:"English, Vietnamese and Indonesian.",
    k3t:"Easy payment", k3d:"International bank transfer and invoicing available.",
    k4t:"Group size", k4d:"Programs start from 10 people.",
    program:"Program", used:"Services used",
    c1p:"Palace hanbok tour, gala dinner, Jeju sunrise hike", c1s:"Interpreter guide, private bus, hotel and restaurant booking",
    c2p:"Smart factory visits, seminar with Korean staff", c2s:"Company visit arrangement, interpreter guide, private vehicle",
    c3p:"Conference, cooking class team building, night cruise", c3s:"Venue support, group hotel booking, private bus",
    reqHint:"* Required", fName:"Contact person", fEmail:"Email", fWhatsapp:"WhatsApp (optional)",
    errRequired:"This field is required.", errEmail:"Enter a valid email address.", errPeople:"Enter 10 people or more.",
    navHome:"Home", navTours:"Tours", navK:"K-Culture", navExp:"Experiences", navBiz:"For Business", navFaq:"FAQ",
    featuredTitle:"Recommended tours", featuredSub:"Our best sellers", allTours:"See all 10 tours",
    kTitle:"K-Culture", kSub:"Step into the world of K-pop, K-drama and K-beauty",
    expTitle:"Traditions & Korean Food", expSub:"Make it, taste it, live it",
    pickDate:"Select a date", prevMonth:"Previous month", nextMonth:"Next month",
    siteName:"Hello Korea Tours", slogan:"Korea's top 10 sights, guided in your language.", welcome:"WELCOME TO KOREA", scroll:"Scroll",
    toursTitle:"Top 10 Korea Tours", toursSub:"Hand-picked experiences from Seoul to Jeju",
    sample:"* All tours and prices are sample data for demonstration only.",
    duration:"Duration", includes:"Includes", perPerson:"per person", book:"Book now",
    whyTitle:"Why tour with us?",
    why1t:"English-speaking guides", why1d:"Local guides explain the history and stories behind every stop.",
    why2t:"Small groups", why2d:"No more than 10 travelers per tour, so your questions get answered.",
    why3t:"Clear pricing", why3d:"Included items are listed up front, with no surprise fees.",
    faqTitle:"Frequently Asked Questions", faqSub:"Quick answers before you travel",
    q1:"Can I change my booking?", a1:"Yes. You can change the date once for free up to 48 hours before the tour, subject to availability.",
    q2:"What is the cancellation and refund policy?", a2:"Cancel 72 hours or more before the tour for a full refund, or 24 to 72 hours before for 50%. Within 24 hours, no refund is given.",
    q3:"Where do we meet?", a3:"Each tour meets near a major station or landmark. The exact spot and a map are sent after booking.",
    q4:"Do tours run when it rains?", a4:"Tours run in light rain. If severe weather forces a cancellation, you can choose a new date or a full refund.",
    contactTitle:"Still have questions?", contactSub:"We reply within one business day.", contactBtn:"Contact us",
    email:"Email", phone:"Phone", hours:"Daily 09:00–18:00 (KST)", address:"Jongno-gu, Seoul, Korea (sample address)",
    credits:"Photo credits (Wikimedia Commons, cropped to fit)",
    soon:"Booking is coming soon.", close:"Close",
    bizTitle:"For Business", bizSub:"Group programs in Korea for international companies",
    s1t:"Incentive Travel", s1d:"Reward trips for your top performers and partners.",
    s2t:"Training & Benchmarking", s2d:"Study visits to learn how Korean companies work.",
    s3t:"Team Building", s3d:"Cooking, hanbok and outdoor programs that bring teams together.",
    s4t:"Conference & Event Support", s4d:"Venue, transport and schedule support for your event.",
    supportTitle:"Tailored support", sup1:"Interpreter guides", sup2:"Private vehicles", sup3:"Group hotel & restaurant booking", sup4:"Arranging Korean company visits",
    processTitle:"How it works",
    p1t:"Inquiry", p1d:"Tell us your goals, group size and dates.",
    p2t:"Custom proposal", p2d:"We design a program around your purpose.",
    p3t:"Quotation", p3d:"You receive an itemized cost estimate.",
    p4t:"Operation", p4d:"Our coordinators run the program on site.",
    p5t:"Result report", p5d:"We summarize the visit and feedback.",
    casesTitle:"Case studies", example:"Example (fictional)",
    c1t:"IT company A · Vietnam", c1d:"40 people, 4-day incentive trip to Seoul and Jeju.",
    c2t:"Manufacturer B · Indonesia", c2d:"25 people, 3-day smart factory benchmarking visit.",
    c3t:"Trading company C · Germany", c3d:"60 people, 2-day conference and team building in Busan.",
    formTitle:"Request a quote", fCompany:"Company name", fCountry:"Country", fPeople:"Number of people", fDate:"Preferred date", fPurpose:"Purpose of visit",
    quoteSoon:"Quote requests are coming soon."
  },
  ko: {
    fromPrice:"{price}부터",
    addCart:"장바구니 담기",
    menu:"메뉴", strengthsTitle:"기업 고객이 선택하는 이유",
    k1t:"빠른 응답", k1d:"영업일 1일 이내에 답변드립니다.",
    k2t:"지원 언어", k2d:"영어, 베트남어, 인도네시아어를 지원합니다.",
    k3t:"간편한 결제", k3d:"해외 송금과 인보이스 발행이 가능합니다.",
    k4t:"진행 인원", k4d:"최소 10명부터 진행할 수 있습니다.",
    program:"진행 프로그램", used:"이용 서비스",
    c1p:"고궁 한복 투어, 갈라 디너, 제주 해돋이 트레킹", c1s:"통역 가이드, 전용 버스, 숙소·식당 예약",
    c2p:"스마트 공장 견학, 한국 실무자 세미나", c2s:"기업 방문 섭외, 통역 가이드, 전용 차량",
    c3p:"콘퍼런스, 쿠킹 클래스 팀 빌딩, 야간 크루즈", c3s:"행사장 지원, 단체 숙소 예약, 전용 버스",
    reqHint:"* 필수 입력", fName:"담당자 이름", fEmail:"이메일", fWhatsapp:"WhatsApp (선택)",
    errRequired:"필수 입력 항목입니다.", errEmail:"올바른 이메일 주소를 입력해 주세요.", errPeople:"10명 이상 입력해 주세요.",
    navHome:"홈", navTours:"투어", navK:"K-컬처", navExp:"체험", navBiz:"기업 고객", navFaq:"FAQ",
    featuredTitle:"추천 상품", featuredSub:"가장 많이 찾는 인기 투어", allTours:"투어 10개 모두 보기",
    kTitle:"K-컬처", kSub:"K팝, K드라마, K뷰티의 세계로",
    expTitle:"전통 문화·한국 음식 체험", expSub:"직접 만들고, 맛보고, 느껴 보세요",
    pickDate:"날짜 선택", prevMonth:"이전 달", nextMonth:"다음 달",
    siteName:"헬로 코리아 투어", slogan:"한국 명소 Top 10, 당신의 언어로 안내합니다.", welcome:"한국에 오신 것을 환영합니다", scroll:"스크롤",
    toursTitle:"한국 투어 Top 10", toursSub:"서울부터 제주까지 엄선한 여행 상품",
    sample:"* 모든 상품 정보와 가격은 예시용 가상 데이터입니다.",
    duration:"소요 시간", includes:"포함 사항", perPerson:"1인당", book:"예약하기",
    whyTitle:"왜 우리 투어인가요?",
    why1t:"영어 가이드", why1d:"현지 가이드가 장소마다 담긴 역사와 이야기를 들려드립니다.",
    why2t:"소규모 그룹", why2d:"한 팀은 최대 10명이라 궁금한 점을 편하게 물어볼 수 있습니다.",
    why3t:"투명한 가격", why3d:"포함 사항을 미리 안내하며 숨은 비용이 없습니다.",
    faqTitle:"자주 묻는 질문", faqSub:"여행 전에 궁금한 점을 확인하세요",
    q1:"예약을 변경할 수 있나요?", a1:"네. 투어 48시간 전까지 잔여석이 있으면 날짜를 1회 무료로 변경할 수 있습니다.",
    q2:"취소·환불 규정은 어떻게 되나요?", a2:"투어 72시간 전까지 취소하면 전액, 24~72시간 전에는 50%를 환불합니다. 24시간 이내에는 환불되지 않습니다.",
    q3:"집합 장소는 어디인가요?", a3:"투어별로 주요 역이나 랜드마크 근처에서 모입니다. 정확한 위치와 지도는 예약 후 보내드립니다.",
    q4:"비가 와도 진행하나요?", a4:"가벼운 비에는 정상 진행합니다. 악천후로 취소되면 날짜 변경이나 전액 환불을 선택할 수 있습니다.",
    contactTitle:"더 궁금한 점이 있으신가요?", contactSub:"영업일 기준 하루 안에 답변드립니다.", contactBtn:"문의하기",
    email:"이메일", phone:"전화", hours:"매일 09:00–18:00 (한국 시간)", address:"서울특별시 종로구 (예시 주소)",
    credits:"사진 출처 (Wikimedia Commons, 화면에 맞게 잘라 사용)",
    soon:"예약 기능은 준비 중입니다", close:"닫기",
    bizTitle:"기업 고객 (For Business)", bizSub:"해외 기업을 위한 한국 단체 프로그램",
    s1t:"인센티브 여행", s1d:"우수 임직원과 파트너를 위한 포상 여행입니다.",
    s2t:"기업 연수·벤치마킹 방문", s2d:"한국 기업의 일하는 방식을 배우는 방문 프로그램입니다.",
    s3t:"팀 빌딩", s3d:"요리, 한복, 야외 활동으로 팀의 결속을 다집니다.",
    s4t:"콘퍼런스·행사 지원", s4d:"행사 장소, 이동, 일정 운영을 지원합니다.",
    supportTitle:"맞춤 지원", sup1:"통역 가이드", sup2:"전용 차량", sup3:"단체 숙소·식당 예약", sup4:"한국 기업 방문 섭외",
    processTitle:"진행 절차",
    p1t:"문의", p1d:"목적, 인원, 일정을 알려 주세요.",
    p2t:"맞춤 제안서", p2d:"방문 목적에 맞춰 프로그램을 설계합니다.",
    p3t:"견적", p3d:"항목별 비용을 안내합니다.",
    p4t:"운영", p4d:"담당 코디네이터가 현장에서 운영합니다.",
    p5t:"결과 보고", p5d:"방문 내용과 참가자 의견을 정리해 드립니다.",
    casesTitle:"진행 사례", example:"예시 (가상 데이터)",
    c1t:"IT 기업 A사 · 베트남", c1d:"40명, 서울·제주 4일 인센티브 여행",
    c2t:"제조 기업 B사 · 인도네시아", c2d:"25명, 3일 스마트 공장 벤치마킹 방문",
    c3t:"무역 기업 C사 · 독일", c3d:"60명, 부산 2일 콘퍼런스 및 팀 빌딩",
    formTitle:"견적 문의", fCompany:"회사명", fCountry:"국가", fPeople:"인원", fDate:"희망 날짜", fPurpose:"방문 목적",
    quoteSoon:"견적 문의 기능은 준비 중입니다"
  }
};

// file: Wikimedia Commons file name, path: its thumbnail folder
const TOURS = [
  { file:"Front view of the Imperial Throne Hall Geunjeongjeon at Gyeongbokgung Palace with blue sky in Seoul.jpg", path:"a/a4", license:"CC BY-SA 4.0", author:"Basile Morin", badge:"best", price:45000,
    en:["Gyeongbokgung Palace & Hanbok","Seoul","Walk the royal palace dressed in traditional hanbok.","3 hours","Guide, hanbok rental, admission",["Couples","Families","Solo"]],
    ko:["경복궁 한복 투어","서울","한복을 입고 조선의 궁궐을 거닐어 보세요.","3시간","가이드, 한복 대여, 입장료",["커플","가족","혼자 여행"]] },
  { file:"Bukchon Hanok Village 01.jpg", path:"2/2e", license:"CC0", author:"Bgag", price:35000,
    en:["Bukchon Hanok Village Walk","Seoul","Stroll quiet alleys lined with traditional houses.","3 hours","Guide, tea tasting, photos",["Couples","Solo"]],
    ko:["북촌 한옥마을 산책","서울","전통 한옥이 늘어선 골목을 천천히 걸어요.","3시간","가이드, 전통차 시음, 사진 촬영",["커플","혼자 여행"]] },
  { file:"Namsan Tower sunset, Seoul.jpg", path:"0/0a", license:"CC BY-SA 4.0", author:"Rtflakfizer", price:39000,
    en:["N Seoul Tower Evening Tour","Seoul","Watch the sun set and the city light up from Namsan.","3 hours","Guide, cable car, observatory ticket",["Couples","Friends"]],
    ko:["N서울타워 야경 투어","서울","남산에서 노을과 서울의 야경을 감상하세요.","3시간","가이드, 케이블카, 전망대 입장권",["커플","친구"]] },
  { file:"Peace Altar at Imjingak, Demilitarized Zone (DMZ), South Korea.jpg", path:"3/39", license:"CC BY-SA 4.0", author:"Lance Vanlewen", badge:"best", price:79000,
    en:["DMZ & Imjingak Peace Tour","Paju","See the border and learn the story of divided Korea.","Full day","Guide, transport, admission",["Solo","History fans"]],
    ko:["DMZ 임진각 평화 투어","파주","분단의 현장에서 한국의 이야기를 만나보세요.","하루","가이드, 왕복 차량, 입장료",["혼자 여행","역사 애호가"]] },
  { file:"Seoraksan Cable Car 05.jpg", path:"9/91", license:"CC0", author:"Bernard Gagnon", price:89000,
    en:["Seoraksan Mountain Day Trip","Sokcho","Ride a cable car above valleys and rocky peaks.","Full day","Guide, transport, cable car",["Families","Nature lovers"]],
    ko:["설악산 당일 여행","속초","케이블카를 타고 계곡과 바위 봉우리를 만나요.","하루","가이드, 왕복 차량, 케이블카",["가족","자연 애호가"]] },
  { file:"Jeonju Hanok Village 20230408 014.jpg", path:"0/09", license:"CC BY-SA 4.0", author:"Mobius6", badge:"new", price:95000,
    en:["Jeonju Hanok & Food Tour","Jeonju","Taste bibimbap in the home town of Korean flavors.","Full day","Guide, transport, lunch",["Foodies","Families"]],
    ko:["전주 한옥마을 미식 투어","전주","맛의 고장에서 비빔밥을 맛보세요.","하루","가이드, 왕복 차량, 점심 식사",["미식가","가족"]] },
  { file:"Daeungjeon, Bulguksa 01.jpg", path:"8/8c", license:"CC0", author:"Bernard Gagnon", price:68000,
    en:["Bulguksa Temple Heritage Tour","Gyeongju","Explore a UNESCO-listed temple from the Silla era.","Half day","Guide, admission",["Families","History fans"]],
    ko:["불국사 문화유산 투어","경주","신라의 숨결이 담긴 유네스코 세계유산을 둘러봐요.","반나절","가이드, 입장료",["가족","역사 애호가"]] },
  { file:"Gamcheon Culture Village View blue sky.jpg", path:"b/b8", license:"CC0", author:"VaneTrz20", badge:"new", price:42000,
    en:["Gamcheon Culture Village","Busan","Find murals and photo spots among colorful hillside homes.","Half day","Guide, stamp map, photos",["Couples","Friends","Solo"]],
    ko:["감천문화마을 투어","부산","알록달록한 언덕 마을에서 벽화와 포토존을 찾아요.","반나절","가이드, 스탬프 지도, 사진 촬영",["커플","친구","혼자 여행"]] },
  { file:"Seongsan Ilchulbong from the air.jpg", path:"6/61", license:"CC BY-SA 2.0", author:"Korea.net / Korean Culture and Information Service", badge:"best", price:72000,
    en:["Seongsan Ilchulbong Sunrise","Jeju","Climb a volcanic crater to greet the morning sun.","Half day","Guide, hotel pickup, admission",["Couples","Nature lovers"]],
    ko:["성산일출봉 해돋이 투어","제주","화산 분화구에 올라 아침 해를 맞이하세요.","반나절","가이드, 숙소 픽업, 입장료",["커플","자연 애호가"]] },
  { file:"Haeundae Beach in Busan.jpg", path:"a/a2", license:"CC BY 2.0", author:"StephNurnberg", price:55000,
    en:["Haeundae Coast Experience","Busan","Enjoy Korea's best-known beach and ride the coastal capsule train.","Half day","Guide, capsule train ticket",["Couples","Families"]],
    ko:["해운대 해안 체험","부산","한국의 대표 해변을 즐기고 해안 캡슐열차를 타요.","반나절","가이드, 캡슐열차 탑승권",["커플","가족"]] }
];

const KCULTURE = [
  { img:"images/k-dance.jpg", badge:"best", price:55000,
    en:["K-Pop Dance Class","Seoul","Learn a choreography in a real practice studio.","3 hours","Instructor, studio, video",["Friends","Solo"]],
    ko:["K팝 댄스 클래스","서울","연습실에서 K팝 안무를 배워 보세요.","3시간","강사, 연습실, 영상 촬영",["친구","혼자 여행"]] },
  { img:"images/k-drama.jpg", price:85000,
    en:["K-Drama Location Tour","Seoul & Gyeonggi","Visit streets and cafés seen in popular dramas.","Full day","Guide, transport, photos",["Couples","Friends"]],
    ko:["K드라마 촬영지 투어","서울·경기","드라마에 나온 거리와 카페를 찾아가요.","하루","가이드, 왕복 차량, 사진 촬영",["커플","친구"]] },
  { img:"images/k-beauty.jpg", badge:"new", price:70000,
    en:["K-Beauty Makeover","Seoul","Find your colors and get a Korean-style makeup look.","Half day","Color analysis, makeup, photos",["Friends","Solo"]],
    ko:["K뷰티 메이크오버","서울","퍼스널 컬러를 찾고 한국식 메이크업을 받아요.","반나절","컬러 진단, 메이크업, 사진 촬영",["친구","혼자 여행"]] },
  { img:"images/k-esports.jpg", price:30000,
    en:["E-sports & PC Bang Night","Seoul","Play like a local in a Korean gaming lounge.","3 hours","Guide, PC time, snacks",["Friends","Solo"]],
    ko:["e스포츠·PC방 체험","서울","한국 PC방에서 현지인처럼 즐겨 보세요.","3시간","가이드, PC 이용, 간식",["친구","혼자 여행"]] }
];

const EXPERIENCES = [
  { img:"images/exp-kimchi.jpg", badge:"best", price:50000,
    en:["Kimchi Making Class","Seoul","Make your own kimchi and take it home.","3 hours","Chef, ingredients, apron",["Families","Couples"]],
    ko:["김치 만들기 체험","서울","직접 담근 김치를 가져갈 수 있어요.","3시간","강사, 재료, 앞치마",["가족","커플"]] },
  { img:"images/exp-cooking.jpg", price:65000,
    en:["Korean Home Cooking","Seoul","Cook bibimbap and stew after a market visit.","Half day","Chef, ingredients, meal",["Couples","Solo"]],
    ko:["한식 쿠킹 클래스","서울","시장을 둘러본 뒤 비빔밥과 찌개를 만들어요.","반나절","강사, 재료, 식사",["커플","혼자 여행"]] },
  { img:"images/exp-market.jpg", price:48000,
    en:["Night Market Food Walk","Seoul","Taste street food with a local guide.","3 hours","Guide, tastings",["Friends","Solo"]],
    ko:["야시장 먹거리 투어","서울","현지 가이드와 길거리 음식을 맛봐요.","3시간","가이드, 시식",["친구","혼자 여행"]] },
  { img:"images/exp-tea.jpg", price:33000,
    en:["Traditional Tea Ceremony","Jeonju","Learn tea manners in a quiet hanok.","3 hours","Instructor, tea, sweets",["Couples","Solo"]],
    ko:["전통 다도 체험","전주","고즈넉한 한옥에서 차 예절을 배워요.","3시간","강사, 차, 다과",["커플","혼자 여행"]] },
  { img:"images/exp-hanji.jpg", badge:"new", price:38000,
    en:["Hanji Craft Workshop","Jeonju","Create a lantern from Korean paper.","3 hours","Instructor, materials",["Families","Friends"]],
    ko:["한지 공예 체험","전주","한지로 나만의 등을 만들어요.","3시간","강사, 재료",["가족","친구"]] },
  { img:"images/exp-temple.jpg", price:90000,
    en:["Temple Stay","Gyeongju","Spend a day practicing calm at a mountain temple.","Full day","Program, temple meals, lodging",["Solo","Couples"]],
    ko:["템플스테이","경주","산사에서 하루 동안 마음을 쉬어 가요.","하루","프로그램, 사찰 음식, 숙박",["혼자 여행","커플"]] }
];

const imgUrl = (t, width = 960) => {
  const f = encodeURIComponent(t.file.replaceAll(" ", "_"));
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${t.path}/${f}/${width}px-${f}`;
};
const pageUrl = t => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(t.file.replaceAll(" ", "_"));
const licenseUrl = l => l === "CC0"
  ? "https://creativecommons.org/publicdomain/zero/1.0/"
  : `https://creativecommons.org/licenses/${l.split(" ")[1].toLowerCase()}/${l.split(" ")[2]}/`;
const BADGES = { best:"Best Seller", new:"New" };

const PAGES = [["index","navHome"],["tours","navTours"],["kculture","navK"],["experiences","navExp"],["business","navBiz"],["faq","navFaq"]];
const LISTS = { featured:TOURS.filter(t => t.badge === "best"), all:TOURS, kculture:KCULTURE, experiences:EXPERIENCES };
const page = document.body.dataset.page;
const $ = id => document.getElementById(id);

// The chosen language is remembered across pages
function savedLang() {
  try { return localStorage.getItem("lang") === "ko" ? "ko" : "en"; } catch { return "en"; }
}
function saveLang(lang) {
  try { localStorage.setItem("lang", lang); } catch { /* storage blocked: keep this page's choice only */ }
}
let lang = savedLang();

$("site-header").innerHTML = `<div class="bar">
  <a class="brand" href="index.html" data-i18n="siteName"></a>
  <nav class="menu" id="menu">${PAGES.map(([p, key]) =>
    `<a href="${p}.html" data-i18n="${key}"${p === page ? ' aria-current="page"' : ""}></a>`).join("")}</nav>
  <div class="lang" role="group" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="ko">KR</button>
  </div>
  <button type="button" class="burger" aria-controls="menu" aria-expanded="false"><span></span></button>
</div>`;

// Home hero slideshow: Gyeongbokgung, Seongsan Ilchulbong, Gamcheon
const HERO = ["Gyeongbokgung", "Seongsan", "Gamcheon"].map(name => TOURS.find(t => t.en[0].startsWith(name)));

// Photos shown on this page, so the footer can credit them
const lists = [...document.querySelectorAll("[data-grid]")].map(el => LISTS[el.dataset.grid]);
const photos = [...new Set([...($("hero") ? HERO : []), ...lists.flat()])].filter(t => t.file);

$("site-footer").innerHTML = `<p data-i18n="siteName"></p><p data-i18n="sample"></p>` +
  (photos.length ? `<div class="credits"><strong data-i18n="credits"></strong><ul id="credits"></ul></div>` : "");

document.body.insertAdjacentHTML("beforeend", `<dialog id="modal">
  <p id="modalText" data-i18n="soon"></p>
  <form method="dialog"><button class="btn" data-i18n="close"></button></form>
</dialog>`);

// Anchor id, so the home page can link to one tour on tours.html
const slug = t => t.en[0].toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Home page tile: photo with region, name and starting price; the whole tile is a link
function tile(t, ui, index) {
  const [name, region] = t[lang];
  return `<a class="tile" href="tours.html#${slug(t)}">
    <img src="${imgUrl(t)}" alt="">
    ${index === 0 && t.badge ? `<span class="badge ${t.badge}">${BADGES[t.badge]}</span>` : ""}
    <span class="tile-text">
      <span class="tile-region">${region}</span>
      <strong>${name}</strong>
      <span>${ui.fromPrice.replace("{price}", "₩" + t.price.toLocaleString("en-US"))}</span>
    </span>
  </a>`;
}

function card(t, ui) {
  const [name, region, desc, duration, includes, tags] = t[lang];
  return `<article class="card" id="${slug(t)}">
    <div class="photo">
      <img src="${t.img || imgUrl(t)}" alt="${name}" loading="lazy">
      ${t.badge ? `<span class="badge ${t.badge}">${BADGES[t.badge]}</span>` : ""}
    </div>
    <div class="body">
      <p class="region"><svg class="pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>${region}</p>
      <h3>${name}</h3>
      <p class="desc">${desc}</p>
      <dl><dt>${ui.duration}</dt><dd>${duration}</dd><dt>${ui.includes}</dt><dd>${includes}</dd></dl>
      <ul class="tags">${tags.map(x => `<li>#${x}</li>`).join("")}</ul>
      <div class="foot">
        <p class="price">₩${t.price.toLocaleString("en-US")} <small>${ui.perPerson}</small></p>
        <div class="actions">
          <button type="button" class="btn book">${ui.book}</button>
          <button type="button" class="icon-cart add-cart" data-id="${t.en[0]}" data-tip="${ui.addCart}" aria-label="${ui.addCart}: ${name}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2l2.2-8H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>
          </button>
        </div>
      </div>
    </div>
  </article>`;
}

// Hamburger menu on phones
const burger = document.querySelector(".burger");
const openMenu = state => {
  burger.setAttribute("aria-expanded", state);
  $("menu").classList.toggle("open", state);
};
burger.addEventListener("click", () => openMenu(burger.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("menu").classList.contains("open")) { openMenu(false); burger.focus(); }
});

function render() {
  const ui = UI[lang];
  document.documentElement.lang = lang;
  const current = PAGES.find(([p]) => p === page)[1];
  document.title = page === "index" ? ui.siteName : `${ui[current]} | ${ui.siteName}`;
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = ui[el.dataset.i18n]);
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  document.querySelectorAll("[data-grid]").forEach(el =>
    el.innerHTML = LISTS[el.dataset.grid].map((t, i) => el.dataset.grid === "featured" ? tile(t, ui, i) : card(t, ui)).join(""));
  if (photos.length) $("credits").innerHTML = photos.map(t =>
    `<li><a href="${pageUrl(t)}" target="_blank" rel="noopener">${t[lang][0]}</a> — ${t.author} (<a href="${licenseUrl(t.license)}" target="_blank" rel="noopener">${t.license}</a>)</li>`
  ).join("");
  if (picker) picker.draw();
  burger.setAttribute("aria-label", ui.menu);
}

function openModal(key) {
  const p = $("modalText");
  p.dataset.i18n = key; // keeps the message correct after a language switch
  p.textContent = UI[lang][key];
  $("modal").showModal();
}

// Date picker whose labels follow the EN/KR choice (business page only)
function createPicker(box) {
  const input = box.querySelector("input"), toggle = box.querySelector(".date-toggle"), panel = box.querySelector(".calendar");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let shown = new Date(today.getFullYear(), today.getMonth(), 1);
  const iso = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, "0")).join("-");

  function draw() {
    const ui = UI[lang], locale = lang === "ko" ? "ko-KR" : "en-US";
    const format = (d, options) => new Intl.DateTimeFormat(locale, options).format(d);
    const picked = input.value ? new Date(input.value + "T00:00") : null;
    toggle.innerHTML = '<svg class="cal-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>' + (picked ? format(picked, { dateStyle:"long" }) : ui.pickDate);
    const y = shown.getFullYear(), m = shown.getMonth();
    const weekdays = Array.from({ length:7 }, (_, i) => `<span>${format(new Date(2023, 0, 1 + i), { weekday:"short" })}</span>`); // 2023-01-01 is a Sunday
    const blanks = Array(new Date(y, m, 1).getDay()).fill("<span></span>");
    const days = Array.from({ length:new Date(y, m + 1, 0).getDate() }, (_, i) => {
      const d = new Date(y, m, i + 1);
      return `<button type="button" data-date="${iso(d)}" aria-pressed="${iso(d) === input.value}"${d < today ? " disabled" : ""}>${i + 1}</button>`;
    });
    panel.innerHTML = `<div class="cal-head">
        <button type="button" data-move="-1" aria-label="${ui.prevMonth}"${shown <= today ? " disabled" : ""}>◀</button>
        <strong>${format(shown, { year:"numeric", month:"long" })}</strong>
        <button type="button" data-move="1" aria-label="${ui.nextMonth}">▶</button>
      </div>
      <div class="cal-grid">${[...weekdays, ...blanks, ...days].join("")}</div>`;
  }
  const open = state => { panel.hidden = !state; toggle.setAttribute("aria-expanded", state); };

  toggle.addEventListener("click", () => open(panel.hidden));
  panel.addEventListener("click", e => {
    e.stopPropagation(); // the panel is redrawn, so the outside-click check must not see this click
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.move) shown = new Date(shown.getFullYear(), shown.getMonth() + Number(b.dataset.move), 1);
    else { input.value = b.dataset.date; showError(input, ""); open(false); toggle.focus(); }
    draw();
  });
  document.addEventListener("click", e => { if (!box.contains(e.target) && !e.target.closest(".lang")) open(false); });
  box.addEventListener("keydown", e => { if (e.key === "Escape") { open(false); toggle.focus(); } });
  return { draw };
}

const picker = $("datepicker") ? createPicker($("datepicker")) : null;

if ($("hero")) startSlides($("hero").querySelector(".slides"));

// One photo every 5 seconds: the next fades in over the last while each slowly zooms
function startSlides(box) {
  box.innerHTML = HERO.map(t => `<img src="${imgUrl(t, 1920)}" alt="">`).join("");
  const slides = [...box.children];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;
  function show(next) {
    slides.forEach((img, i) => {
      img.classList.toggle("prev", i === current && i !== next);
      img.classList.toggle("on", i === next);
    });
    current = next;
    if (!calm.matches) slides[next].animate([{ transform:"scale(1)" }, { transform:"scale(1.1)" }], { duration:6800, fill:"forwards" });
  }
  show(0);
  setInterval(() => {
    // skip a photo that has not loaded, so the screen never turns blank
    for (let step = 1; step < slides.length; step++) {
      const next = (current + step) % slides.length;
      if (slides[next].naturalWidth) return show(next);
    }
  }, 5000);
}
document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.lang;
  saveLang(lang);
  render();
}));
document.addEventListener("click", e => { if (e.target.closest(".book")) openModal("soon"); });
// Quote form: required fields show a red message in the chosen language
function errorKey(input) {
  const value = input.value.trim();
  if (input.name === "date") return value ? "" : "errRequired";
  if (input.name === "people" && (input.validity.badInput || (value && input.validity.rangeUnderflow) || input.validity.stepMismatch)) return "errPeople";
  if (input.required && !value) return "errRequired";
  if (input.type === "email" && value && input.validity.typeMismatch) return "errEmail";
  return "";
}
function showError(input, key) {
  const box = input.closest(".req");
  if (!box) return;
  const message = box.querySelector(".error");
  if (key) {
    message.dataset.i18n = key; // render() keeps it translated
    message.textContent = UI[lang][key];
  }
  message.hidden = !key;
  box.classList.toggle("invalid", Boolean(key));
  (box.querySelector(".date-toggle") || input).setAttribute("aria-invalid", Boolean(key));
}
if ($("quote")) {
  const form = $("quote"), required = [...form.querySelectorAll(".req input")];
  form.addEventListener("submit", e => {
    e.preventDefault();
    required.forEach(input => showError(input, errorKey(input)));
    const first = form.querySelector(".invalid");
    if (first) first.querySelector(".date-toggle, input").focus();
    else openModal("quoteSoon");
  });
  // Once a message is showing, update it as the visitor types
  form.addEventListener("input", e => {
    if (e.target.closest(".invalid")) showError(e.target, errorKey(e.target));
  });
}
// Pages restored by the Back button re-read the saved language
window.addEventListener("pageshow", e => { if (e.persisted) { lang = savedLang(); render(); } });
render();
// Cards are drawn by script, so jump to a linked card after they exist
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior:"instant" });

const DATA = {
    yotoqxona: [
      {
        nom: "Plank (tirsakda)",
        teglar: ["Yadro (core)", "Muvozanat"],
        asbob: "Gilam",
        bosqich: [
          "Tirsak va oyoq uchi tayanchida to'g'ri chiziqni saqlang",
          "Qorin va dumba muskullarini tarang tuting",
          "20–45 soniya ushlab turing, 3–4 marta"
        ],
        xavfsiz: "Belni bukmang, bo'yinni bo'sh tuting"
      },
      {
        nom: "Glute bridge",
        teglar: ["Oyoq", "Yadro (core)"],
        asbob: "Gilam, yostiq ixtiyoriy",
        bosqich: ["Yotgan holda tizzalar bukilgan, tovonlar yerda",
                "Dumbani yuqoriga ko'taring, yuqorida 1 soniya ushlang",
                "12–15 takror, 3 ta to'plam"],
        xavfsiz: "Belga yuk bermaslik uchun qorin tarang"
      },
      {
        nom: "Dead bug",
        teglar: ["Yadro (core)", "Muvozanat"],
        asbob: "Gilam",
        bosqich: ["Belni yerga bosib ushlang",
                "Qarshi qo'l va oyog'ni navbat bilan pastga tushiring",
                "Har tomonga 8–12 takror"],
        xavfsiz: "Agar bel og'risa, harakat amplitudasini kamaytiring"
      },
      {
        nom: "Yon plank",
        teglar: ["Yadro (core)", "Yon muskullar"],
        asbob: "Gilam",
        bosqich: ["Tirsakda yonlama tayanch oling",
                "Tana to'g'ri chiziqda, kestani tushirmang",
                "Har tomonga 20–40 soniya"],
        xavfsiz: "Elka ostida tirsakni to'g'ri joylashtiring"
      }
    ],
    zal: [
      { nom: "Squat (o'tirish)", teglar:["Oyoq"], asbob:"Hech narsa",
        bosqich:["Oyoqlar elkadan kengroq",
                "Tizza va kestani birga buking, tovonlar yerda qolsin",
                "12–15 takror, 3–4 to'plam"],
        xavfsiz:"Tizzani ichkariga kiritmang, belni qamab qo'ymang" },
      { nom: "Push-up (qad pushap)", teglar:["Qo'l","Elka–orqa"], asbob:"Gilam yoki pol",
        bosqich:["Kaftlar elkadan biroz kengroq",
                "Tana bir chiziqda, ko'krakni pastga tushiring",
                "8–12 takror (tizzada yengillashtirish mumkin)"],
        xavfsiz:"Bo'yinni siqmang, tirsaklar 45° atrofida" },
      { nom: "Stulga diplar", teglar:["Qo'l"], asbob:"Stul",
        bosqich:["Stul chetida qo'llar, oyoqlar oldinga",
                "Tirsakni bukib pastga tushiring, yuqoriga itaring",
                "8–12 takror"],
        xavfsiz:"Elkani pastga torting, yelkani oldinga chiqarib yubormang" },
      { nom: "Superman", teglar:["Orqa", "Yadro (core)"], asbob:"Gilam",
        bosqich:["Qorin bilan yoting, qo'l-oyoqlarni birdan ko'taring",
                "1–2 soniya ushlab turing va sekin tushiring",
                "10–12 takror"],
        xavfsiz:"Belni haddan oshirib kammay, nazorat bilan bajaring" }
    ],
    oshxona: [
      { nom:"Devor push-up", teglar:["Qo'l","Elka–orqa"], asbob:"Devor",
        bosqich:["Kaftlarni devorga qo'yib, tanani qiya tuting",
                "Tirsakni bukib ko'krakni devorga yaqinlashtiring",
                "12–15 takror"],
        xavfsiz:"Oyoqlar masofasini sozlab qiyinlikni boshqaring" },
      { nom:"Counter plank", teglar:["Yadro (core)"], asbob:"Stol cheti",
        bosqich:["Kaftlar stol chetida, tana to'g'ri",
                "Qorin tarang, 30–45 soniya ushlang",
                "3 marta takror"],
        xavfsiz:"Stol sirpanmasin, barqaror bo'lsin" },
      { nom:"Kalf ko'tarish", teglar:["Oyoq"], asbob:"Pol yoki zinacha",
        bosqich:["Tovonda turib panjani ko'taring",
                "Sekin tushiring, yuqorida 1 soniya ushlang",
                "15–20 takror"],
        xavfsiz:"Tayanchdan ushlash mumkin, muvozanatni saqlang" },
      { nom:"Knees to elbow (tiz-dirsak)", teglar:["Kardio","Yadro (core)"], asbob:"Hech narsa",
        bosqich:["Tik turing, navbat bilan tizzani yuqoriga ko'tarib dirsakga tekkizing",
                "40–60 soniya ritmda",
                "2–3 aylana"],
        xavfsiz:"Nafasni ushlab qolmang, ritmni saqlang" }
    ],
    hovli: [
      { nom:"Arqon sakrash", teglar:["Kardio"], asbob:"Arqon (ixtiyoriy)",
        bosqich:["Ritmni toping, 30–60 soniya sakrash",
                "2–4 aylana"],
        xavfsiz:"Yumshoq poyabzalda, qattiq zaminga ko'p sakramang" },
      { nom:"High knees (baland tizza)", teglar:["Kardio","Oyoq"], asbob:"Hech narsa",
        bosqich:["Tizzalarni baland ko'taring, qo'llarni ishlating",
                "30–45 soniya"],
        xavfsiz:"Tizzalarni nazorat qiling, belni bukmang" },
      { nom:"Bench step-up", teglar:["Oyoq","Muvozanat"], asbob:"Skameyka/zina",
        bosqich:["Bir oyog'ingiz bilan zinaga chiqing, ikkinchisini qo'shing",
                "Pastga tushing va almashtiring",
                "Har oyog'ga 10–12 takror"],
        xavfsiz:"Tayanch sirpanmasin, tizzani ichkariga kiritmang" },
      { nom:"Shadow boxing", teglar:["Kardio","Qo'l"], asbob:"Hech narsa",
        bosqich:["Yumshoq zarbalar bilan 30–60 soniya ishlang",
                "2–3 aylana"],
        xavfsiz:"Bilaklarni qattiq siqmang, bo'g'imlarni asrang" }
    ]
};

const el = (tag, cls, text) => { 
    const n = document.createElement(tag); 
    if(cls) n.className = cls; 
    if(text) n.textContent = text; 
    return n; 
};

function cardTemplate(item){
    const c = el('article', 'bg-gradient-to-b from-white/[.03] to-white/[.015] border border-white/[.06] rounded-2xl p-4 flex flex-col gap-3');
    const top = el('div', 'flex items-center justify-between');
    const badge = el('span', 'px-3 py-1 bg-blue-500/[.12] text-blue-200/[.9] border border-blue-400/[.35] rounded-full text-xs font-medium', 'Mashq');
    
    const roomBadge = item.room ? el('div', 'text-xs text-[#8ea2c7]', `Xona: ${item.room}`) : null;
    
    if (roomBadge) {
        c.appendChild(roomBadge);
    }

    const h3 = el('h3', 'text-lg font-semibold mt-1 mb-0', item.nom);
    c.appendChild(h3);

    const equip = el('div', 'text-xs text-[#8ea2c7]', 'Jihozlar: ' + item.asbob);
    c.appendChild(equip);

    const ul = el('ol', 'list-decimal pl-5 text-sm text-[#e6edff] mt-2 mb-0');
    item.bosqich.forEach(s=>{ const li = el('li'); li.textContent = s; ul.appendChild(li); });
    c.appendChild(ul);

    const tips = el('div', 'text-sm text-blue-100/[.9] mt-2', '⚠️ ' + item.xavfsiz);
    c.appendChild(tips);
    
    return c;
}

function renderSection(key){
    const grid = document.getElementById('cards-' + key);
    if (!grid) return;
    grid.innerHTML = '';
    DATA[key].forEach(item => grid.appendChild(cardTemplate(item)));
}

const sections = {
    yotoqxona: document.getElementById('sec-yotoqxona'),
    zal: document.getElementById('sec-zal'),
    oshxona: document.getElementById('sec-oshxona'),
    hovli: document.getElementById('sec-hovli'),
    search: document.getElementById('searchResults')
};

const tabs = [...document.querySelectorAll('.tab')];

function setActive(tabKey) {
    Object.values(sections).forEach(s => s.classList.remove('active'));
    tabs.forEach(t => t.classList.remove('!bg-blue-500/[.18]', '!text-white/[.9]', '!border-blue-400/[.45]'));
    
    const foundTab = tabs.find(t => t.textContent.toLowerCase().includes(tabKey));
    if (foundTab) {
        foundTab.classList.add('!bg-blue-500/[.18]', '!text-white/[.9]', '!border-blue-400/[.45]');
    }

    if (tabKey in sections) {
        sections[tabKey].classList.add('active');
    } else {
        sections.search.classList.add('active');
    }
}

function applyHash() {
    const hash = window.location.hash.slice(1);
    const key = ['yotoqxona', 'zal', 'oshxona', 'hovli'].includes(hash) ? hash : 'yotoqxona';
    setActive(key);
}

tabs.forEach(t => t.addEventListener('click', () => {
    const sectionName = t.textContent.toLowerCase().replace(/[^a-z]/g, '');
    window.location.hash = sectionName;
    setActive(sectionName);
}));

window.addEventListener('hashchange', applyHash);

const searchInput = document.getElementById('q');
const searchBtn = document.getElementById('searchBtn');

function search(){
    const q = searchInput.value.trim().toLowerCase();
    const searchResultsSection = document.getElementById('searchResults');

    if(!q){
        searchResultsSection.innerHTML = '<div class="text-center p-4 text-[#8ea2c7] border border-dashed border-white/[.15] rounded-xl mt-4">Qidiruv uchun kalit so\'z kiriting: masalan, "push" yoki "oyoq"</div>';
        setActive('search');
        return;
    }

    const results = [];
    Object.entries(DATA).forEach(([room, items]) => {
        items.forEach(it => {
            const haystack = (it.nom + ' ' + it.teglar.join(' ') + ' ' + it.asbob + ' ' + it.bosqich.join(' ')).toLowerCase();
            if (haystack.includes(q)) results.push({ room, ...it });
        });
    });

    searchResultsSection.innerHTML = '';
    
    const h2 = el('h2', 'text-2xl font-bold', `Qidiruv natijalari: "${q}"`);
    const p = el('p', 'text-sm text-[#8ea2c7] mt-1', results.length ? `Topildi: ${results.length} ta mashq` : 'Hech narsa topilmadi');
    searchResultsSection.append(h2, p);

    const grid = el('div', 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4');
    results.forEach(r => {
        const card = cardTemplate(r);
        grid.appendChild(card);
    });
    if (results.length) searchResultsSection.appendChild(grid);
    
    setActive('search');
}

searchBtn.addEventListener('click', search);
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') search();
});

document.getElementById('quickTags').addEventListener('click', (e) => {
    if (e.target.classList.contains('pill')) {
        const word = e.target.textContent;
        searchInput.value = word;
        search();
    }
});

document.getElementById('year').textContent = new Date().getFullYear();
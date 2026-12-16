"use strict";
/* ============ Данные ============ */
const PROJECTS=[
 {id:"lesnoy",type:"brus",t:{ru:"Лесной простор",en:"Forest Expanses"},
  tags:{ru:["Брус","Мансарда","Гараж"],en:["Timber","Mansard","Garage"]},
  d:{ru:"Двухэтажный дом из бруса с просторным встроенным гаражом, крытой террасой и резным балконом на втором этаже.",en:"A two-storey timber house with a spacious built-in garage, a covered terrace and a carved balcony on the upper floor."},
  area:145,time:{ru:"3 месяца",en:"3 months"},c1:"#2e6b52",c2:"#7fb69a",roof:"gable",
  facts:{ru:[["Этажей","2"],["Фундамент","Ленточный"],["Материал","Профилированный брус"]],en:[["Floors","2"],["Foundation","Strip"],["Material","Profiled timber"]]},
  feat:{ru:["Встроенный гараж с отдельным въездом","Крытая терраса вдоль фасада","Резной балкон на втором этаже"],en:["Built-in garage with separate driveway","Covered terrace along the facade","Carved balcony on the upper floor"]}},
 {id:"skandinavia",type:"gazobeton",t:{ru:"Скандинавия",en:"Scandinavia"},
  tags:{ru:["Газобетон","1 этаж"],en:["Aerated concrete","1 floor"]},
  d:{ru:"Современный одноэтажный коттедж из газобетонных блоков с панорамным остеклением и широкой деревянной террасой.",en:"A modern single-storey cottage made of aerated concrete blocks with panoramic glazing and a wide wooden terrace."},
  area:110,time:{ru:"2,5 месяца",en:"2.5 months"},c1:"#3a6ea5",c2:"#a9c8e2",roof:"flat",
  facts:{ru:[["Этажей","1"],["Фундамент","Утеплённая плита (УШП)"],["Материал","Газобетон D400"]],en:[["Floors","1"],["Foundation","Insulated slab"],["Material","Aerated concrete D400"]]},
  feat:{ru:["Панорамное остекление гостиной","Широкая деревянная терраса","Односкатная кровля"],en:["Panoramic living-room glazing","Wide wooden terrace","Shed roof"]}},
 {id:"uyutny",type:"brus",t:{ru:"Уютный берег",en:"Cozy Shore"},
  tags:{ru:["Брус","Ленточный фундамент"],en:["Timber","Strip foundation"]},
  d:{ru:"Дом из строганого бруса на участке с уклоном. Оборудован высокой крытой верандой на опорных столбах и котельной.",en:"A planed timber house on a sloped plot, with a tall covered veranda on support posts and a boiler room."},
  area:98,time:{ru:"2 месяца",en:"2 months"},c1:"#8a5a33",c2:"#d9b38c",roof:"gable",
  facts:{ru:[["Этажей","1"],["Фундамент","Ленточный, с перепадом высот"],["Материал","Строганый брус"]],en:[["Floors","1"],["Foundation","Strip, stepped"],["Material","Planed timber"]]},
  feat:{ru:["Высокая веранда на опорных столбах","Отдельная котельная","Участок с уклоном учтён в проекте"],en:["Tall veranda on support posts","Separate boiler room","Sloped plot accounted for in the design"]}},
 {id:"kedrovy",type:"brus",t:{ru:"Кедровый бор",en:"Cedar Grove"},
  tags:{ru:["Брус","Угловая терраса","Гараж"],en:["Timber","Corner terrace","Garage"]},
  d:{ru:"Просторный семейный дом с мансардой, гаражом и опоясывающей Г-образной террасой под общей двускатной кровлей.",en:"A spacious family house with a mansard, a garage and an L-shaped wraparound terrace under one gable roof."},
  area:168,time:{ru:"3,5 месяца",en:"3.5 months"},c1:"#5b7d4f",c2:"#b5cba2",roof:"gable",
  facts:{ru:[["Этажей","2 (мансарда)"],["Фундамент","Ленточный"],["Материал","Профилированный брус"]],en:[["Floors","2 (mansard)"],["Foundation","Strip"],["Material","Profiled timber"]]},
  feat:{ru:["Г-образная терраса под общей кровлей","Гараж на два автомобиля","Мансардный второй свет"],en:["L-shaped terrace under one roof","Two-car garage","Second-light mansard"]}},
 {id:"taegny",type:"brus",t:{ru:"Таёжный",en:"Taiga"},
  tags:{ru:["Брус","Балкон","Гараж"],en:["Timber","Balcony","Garage"]},
  d:{ru:"Дом из бруса с пристроенным тёплым гаражом, просторным балконом на втором этаже и крытой входной группой.",en:"A timber house with an attached warm garage, a spacious upper-floor balcony and a covered entrance group."},
  area:138,time:{ru:"3 месяца",en:"3 months"},c1:"#4f6b52",c2:"#9db8a3",roof:"gable",
  facts:{ru:[["Этажей","2"],["Фундамент","Свайно-винтовой"],["Материал","Профилированный брус"]],en:[["Floors","2"],["Foundation","Screw piles"],["Material","Profiled timber"]]},
  feat:{ru:["Тёплый пристроенный гараж","Просторный балкон второго этажа","Крытая входная группа"],en:["Attached warm garage","Spacious upper-floor balcony","Covered entrance group"]}},
 {id:"solnechny",type:"brus",t:{ru:"Солнечный",en:"Sunny"},
  tags:{ru:["Брус","Вальмовая кровля"],en:["Timber","Hip roof"]},
  d:{ru:"Одноэтажный дом из строганого бруса с четырёхскатной вальмовой крышей и уютной угловой верандой.",en:"A single-storey planed timber house with a four-slope hip roof and a cozy corner veranda."},
  area:92,time:{ru:"2 месяца",en:"2 months"},c1:"#b97a2a",c2:"#ecd3a5",roof:"hip",
  facts:{ru:[["Этажей","1"],["Фундамент","Ленточный"],["Материал","Строганый брус"]],en:[["Floors","1"],["Foundation","Strip"],["Material","Planed timber"]]},
  feat:{ru:["Вальмовая кровля четырёх скатов","Угловая веранда под общим свесом","Большие окна гостиной"],en:["Four-slope hip roof","Corner veranda under one eave","Large living-room windows"]}},
 {id:"baikalsky",type:"brus",t:{ru:"Байкальский",en:"Baikal"},
  tags:{ru:["Брус","Две террасы"],en:["Timber","Two terraces"]},
  d:{ru:"Коттедж из бруса на высоком ленточном фундаменте с двумя крытыми террасами и двускатной кровлей.",en:"A timber cottage on a high strip foundation with two covered terraces and a gable roof."},
  area:105,time:{ru:"2,5 месяца",en:"2.5 months"},c1:"#2b6a7c",c2:"#9fc6cf",roof:"gable",
  facts:{ru:[["Этажей","1"],["Фундамент","Высокий ленточный"],["Материал","Профилированный брус"]],en:[["Floors","1"],["Foundation","High strip"],["Material","Profiled timber"]]},
  feat:{ru:["Две крытые террасы с разных сторон","Высокий цоколь для снеговых нагрузок","Двускатная кровля"],en:["Two covered terraces on different sides","High plinth for snow loads","Gable roof"]}}
];
const I18N={
 skip:{ru:"Перейти к основному содержанию",en:"Skip to main content"},
 nav_about:{ru:"О компании",en:"About us"},
 nav_services:{ru:"Услуги",en:"Services"},
 nav_projects:{ru:"Наши объекты (7)",en:"Our projects (7)"},
 nav_form:{ru:"Расчёт сметы",en:"Get an estimate"},
 a11y_btn:{ru:"Доступность",en:"Accessibility"},
 a11y_title:{ru:"Настройки доступности",en:"Accessibility settings"},
 a11y_big:{ru:"Крупный шрифт",en:"Large font"},
 a11y_spacing:{ru:"Увеличенный интервал",en:"Larger spacing"},
 a11y_contrast:{ru:"Повышенный контраст",en:"High contrast"},
 a11y_mono:{ru:"Монохромный режим",en:"Monochrome mode"},
 a11y_underline:{ru:"Подчёркивать ссылки",en:"Underline links"},
 a11y_cursor:{ru:"Крупный курсор",en:"Large cursor"},
 a11y_noanim:{ru:"Отключить анимации",en:"Disable animations"},
 a11y_deaf:{ru:"Режим для слабослышащих",en:"Hearing-impaired mode"},
 a11y_note:{ru:"Настройки сохраняются на этом устройстве. Для скринридера сайт озвучивается автоматически: ссылки, кнопки и статусы уже размечены.",en:"Settings are saved on this device. The site is already annotated for screen readers: links, buttons and live statuses."},
 hero_sub:{ru:"Строительство надёжных домов из бруса и газобетона под ключ",en:"Reliable turn-key houses made of timber and aerated concrete"},
 hero_cta:{ru:"Рассчитать стоимость дома",en:"Estimate your house cost"},
 about_title:{ru:"О компании",en:"About us"},
 about_text:{ru:"Мы проектируем и строим загородные дома для круглогодичного проживания с учётом сибирского климата. Работаем с проверенным профилированным и строганым брусом, а также с автоклавным газобетоном.",en:"We design and build country houses for year-round living, adapted to the Siberian climate. We work with proven profiled and planed timber as well as autoclaved aerated concrete."},
 stat_1:{ru:"лет опыта в строительстве",en:"years in construction"},
 stat_2:{ru:"домов сдано точно в срок",en:"houses delivered on time"},
 stat_3:{ru:"гарантии по договору",en:"contract warranty"},
 svc_title:{ru:"Наши услуги",en:"Our services"},
 svc_1:{ru:"Дома из бруса с террасами и мансардой",en:"Timber houses with terraces and mansards"},
 svc_2:{ru:"Коттеджи из газобетона",en:"Aerated concrete cottages"},
 svc_3:{ru:"Пристроенные гаражи и хозблоки",en:"Attached garages and sheds"},
 svc_4:{ru:"Устройство ленточных и свайных фундаментов",en:"Strip and pile foundations"},
 svc_5:{ru:"Кровельные работы и отделка фасадов",en:"Roofing and facade finishing"},
 prj_title:{ru:"Построенные объекты",en:"Completed projects"},
 f_all:{ru:"Все проекты (7)",en:"All projects (7)"},
 f_brus:{ru:"Из бруса (6)",en:"Timber (6)"},
 f_gaz:{ru:"Из газобетона (1)",en:"Aerated concrete (1)"},
 search_label:{ru:"Поиск по проектам",en:"Search projects"},
 search_ph:{ru:"Поиск по проектам",en:"Search projects"},
 area_lbl:{ru:"Площадь",en:"Area"},time_lbl:{ru:"Срок",en:"Term"},
 more:{ru:"Подробнее",en:"Details"},
 empty:{ru:"Ничего не найдено. Попробуйте изменить фильтр или запрос.",en:"Nothing found. Try changing the filter or the query."},
 found:{ru:"Найдено проектов: ",en:"Projects found: "},
 slider_title:{ru:"Наши проекты в лицах",en:"Project highlights"},
 slide_of:{ru:"Слайд ",en:"Slide "},of:{ru:" из ",en:" of "},
 form_title:{ru:"Заказать расчёт сметы",en:"Request an estimate"},
 f_name:{ru:"Ваше имя",en:"Your name"},f_phone:{ru:"Телефон",en:"Phone"},
 f_phone_hint:{ru:"Например: +7 999 123-45-67",en:"For example: +7 999 123-45-67"},
 f_material:{ru:"Интересующий материал",en:"Preferred material"},
 m_none:{ru:"— выберите —",en:"— select —"},m_brus:{ru:"Брус",en:"Timber"},m_gaz:{ru:"Газобетон",en:"Aerated concrete"},m_unknown:{ru:"Ещё не определился",en:"Not decided yet"},
 f_wishes:{ru:"Пожелания по проекту",en:"Project wishes"},
 f_submit:{ru:"Получить расчёт",en:"Request estimate"},
 f_draft:{ru:"Черновик формы сохраняется на вашем устройстве.",en:"The form draft is saved on your device."},
 f_err:{ru:"Заполните имя, телефон (не короче 6 цифр) и выберите материал.",en:"Please fill in your name, a phone with at least 6 digits, and choose a material."},
 f_sent:{ru:"Заявка отправлена! Мы перезвоним в течение рабочего дня.",en:"Request sent! We will call you back within one working day."},
 f_net:{ru:"Заявка сохранена локально. При публикации на хостинге с Netlify форма уйдёт автоматически.",en:"The request is saved locally. Once hosted on Netlify, the form will be submitted automatically."},
 e404_title:{ru:"Такой страницы нет",en:"Page not found"},
 e404_text:{ru:"Похоже, вы перешли по адресу, которого на сайте нет. Вернитесь на главную — мы уже строим что-то новое там.",en:"Looks like you followed an address that does not exist here. Head back home — something new is being built there."},
 e404_home:{ru:"На главную",en:"Back home"},
 modal_features:{ru:"Особенности проекта",en:"Project features"},
 modal_close_note:{ru:"Окно можно закрыть клавишей Escape",en:"The window can be closed with Escape"},
 deaf_on:{ru:"Режим для слабослышащих включён: все уведомления теперь дублируются крупными визуальными баннерами.",en:"Hearing-impaired mode is on: all notifications are now duplicated as large visual banners."},
 lang_switched:{ru:"Язык интерфейса: русский",en:"Interface language: English"},
 draft_restored:{ru:"Черновик формы восстановлен.",en:"Form draft restored."},
 toast_ok:{ru:"Готово",en:"Done"},toast_info:{ru:"Внимание",en:"Note"}
};
let lang=(localStorage.getItem("bs_lang")==="en")?"en":"ru";
const D=k=>I18N[k][lang];
function applyStaticI18n(){
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.getAttribute("data-i18n");if(I18N[k])el.textContent=D(k);});
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{const k=el.getAttribute("data-i18n-ph");if(I18N[k])el.placeholder=D(k);});
  document.getElementById("langRu").setAttribute("aria-pressed",lang==="ru");
  document.getElementById("langEn").setAttribute("aria-pressed",lang==="en");
  renderCards();renderSlider();
}

/* ============ SVG-иллюстрация дома ============ */
function houseSVG(c1,c2,roofType,w,h){
  const roof=roofType==="flat"?'<path d="M30 44 L110 44 L104 34 L36 34 Z" fill="'+c1+'"/>':
    roofType==="hip"?'<path d="M70 16 L118 44 L104 44 L70 28 L36 44 L22 44 Z" fill="'+c1+'"/>':
    '<path d="M70 14 L120 44 L20 44 Z" fill="'+c1+'"/>';
  return '<svg viewBox="0 0 140 110" width="'+w+'" height="'+h+'" role="img" aria-label="Иллюстрация дома из проекта">'+
   '<rect width="140" height="110" fill="'+c2+'" opacity=".35"/>'+
   '<rect x="34" y="44" width="72" height="46" fill="'+c1+'"/>'+roof+
   '<rect x="46" y="56" width="16" height="16" rx="2" fill="#fff" opacity=".9"/>'+
   '<rect x="78" y="56" width="16" height="16" rx="2" fill="#fff" opacity=".9"/>'+
   '<rect x="64" y="70" width="14" height="20" fill="#3d2f22"/>'+
   '<rect x="104" y="62" width="14" height="28" fill="'+c1+'" opacity=".7"/>'+
   '<path d="M20 90 H124" stroke="#3d2f22" stroke-width="2"/></svg>';
}

/* ============ Задание 3: появление карточек при скролле ============ */
const io=("IntersectionObserver"in window)?new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target);}});
},{threshold:.12}):null;

/* ============ Задания 8+2: фильтр + поиск ============ */
let fType="all";
try{const s=localStorage.getItem("bs_filter");if(["all","brus","gazobeton"].includes(s))fType=s;}catch(e){}
let query="";
function matches(p){
  if(fType!=="all"&&p.type!==fType)return false;
  if(!query)return true;
  const q=query.toLowerCase();
  const hay=[p.t.ru,p.t.en,p.tags.ru.join(" "),p.tags.en.join(" ")].join(" ").toLowerCase();
  return hay.includes(q);
}
function renderCards(){
  const box=document.getElementById("cards");
  const list=PROJECTS.filter(matches);
  box.innerHTML="";
  if(!list.length){
    const d=document.createElement("div");d.className="empty";d.textContent=D("empty");box.appendChild(d);
  }
  list.forEach(p=>{
    const card=document.createElement("article");
    card.className="card";card.setAttribute("data-id",p.id);
    const vis=document.createElement("div");vis.className="card-visual";
    vis.style.background="linear-gradient(135deg,"+p.c1+"33,"+p.c2+"55)";
    vis.innerHTML='<img src="img/'+p.id+'.jpg" alt="Фото проекта «'+p.t[lang]+'»">';
    const tags=document.createElement("p");tags.className="card-tags";tags.textContent=p.tags[lang].join(" • ");
    const h=document.createElement("h3");h.textContent=p.t[lang];
    const desc=document.createElement("p");desc.textContent=p.d[lang];
    const meta=document.createElement("p");meta.className="card-meta";
    const a1=document.createElement("span");a1.textContent=D("area_lbl")+": "+p.area+" м²";
    const a2=document.createElement("span");a2.textContent=D("time_lbl")+": "+p.time[lang];
    meta.append(a1,a2);
    const btn=document.createElement("button");btn.type="button";btn.className="btn";btn.textContent=D("more");
    btn.setAttribute("aria-haspopup","dialog");
    btn.addEventListener("click",()=>openModal(p));
    card.append(vis,tags,h,desc,meta,btn);
    box.appendChild(card);
    if(io)io.observe(card);else card.classList.add("visible");
  });
  const msg=D("found")+list.length;
  document.getElementById("searchResult").textContent=msg;
  announce(msg);
}
document.querySelectorAll(".filter-btn").forEach(b=>b.addEventListener("click",()=>{
  fType=b.dataset.filter;
  document.querySelectorAll(".filter-btn").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
  try{localStorage.setItem("bs_filter",fType);}catch(e){}
  renderCards();
}));
document.getElementById("searchInput").addEventListener("input",e=>{
  query=e.target.value.trim();renderCards();
  try{localStorage.setItem("bs_search",query);}catch(e){}
});

/* ============ Задание 9: слайдер без библиотек ============ */
let slide=0,timer=null;
function renderSlider(){
  const sl=document.getElementById("slides"),dots=document.getElementById("dots");
  sl.innerHTML="";dots.innerHTML="";
  PROJECTS.forEach((p,i)=>{
    const s=document.createElement("div");s.className="slide";s.id="slide"+i;s.setAttribute("role","tabpanel");
    s.setAttribute("aria-label",p.t[lang]);
    const v=document.createElement("div");v.className="slide-visual";
    v.style.background="linear-gradient(135deg,"+p.c1+"33,"+p.c2+"66)";
    v.innerHTML='<img src="img/'+p.id+'.jpg" alt="Фото проекта «'+p.t[lang]+'»">';
    const info=document.createElement("div");
    const tg=document.createElement("p");tg.className="card-tags";tg.textContent=p.tags[lang].join(" • ");
    const h=document.createElement("h3");h.textContent=p.t[lang];
    const d=document.createElement("p");d.textContent=p.d[lang];
    const m=document.createElement("p");m.className="card-meta";
    m.textContent=D("area_lbl")+": "+p.area+" м² • "+D("time_lbl")+": "+p.time[lang];
    info.append(tg,h,d,m);s.append(v,info);sl.appendChild(s);
    const dot=document.createElement("button");
    dot.type="button";dot.className="dot";dot.setAttribute("aria-label",p.t[lang]);
    dot.addEventListener("click",()=>goSlide(i,true));
    dots.appendChild(dot);
  });
  showSlide();
}
function showSlide(){
  const slides=document.querySelectorAll(".slide"),dots=document.querySelectorAll(".dot");
  slides.forEach((s,i)=>s.classList.toggle("active",i===slide));
  dots.forEach((d,i)=>d.setAttribute("aria-current",String(i===slide)));
}
function goSlide(i,manual){
  slide=(i+PROJECTS.length)%PROJECTS.length;showSlide();
  const p=PROJECTS[slide];
  announce(D("slide_of")+(slide+1)+D("of")+PROJECTS.length+": "+p.t[lang]);
  if(manual)restartAuto();
}
document.getElementById("slidePrev").addEventListener("click",()=>goSlide(slide-1,true));
document.getElementById("slideNext").addEventListener("click",()=>goSlide(slide+1,true));
document.getElementById("sliderBox").addEventListener("keydown",e=>{
  if(e.key==="ArrowLeft"){goSlide(slide-1,true);}
  if(e.key==="ArrowRight"){goSlide(slide+1,true);}
});
document.getElementById("sliderBox").setAttribute("tabindex","0");
function restartAuto(){clearInterval(timer);timer=setInterval(()=>goSlide(slide+1,false),6000);}
const sliderBox=document.getElementById("sliderBox");
sliderBox.addEventListener("mouseenter",()=>clearInterval(timer));
sliderBox.addEventListener("mouseleave",restartAuto);
sliderBox.addEventListener("focusin",()=>clearInterval(timer));
sliderBox.addEventListener("focusout",restartAuto);
restartAuto();

/* ============ Задание 10: модальное окно ============ */
let lastFocus=null;
function openModal(p){
  lastFocus=document.activeElement;
  document.getElementById("modalTags").textContent=p.tags[lang].join(" • ");
  document.getElementById("modalTitle").textContent=p.t[lang];
  document.getElementById("modalDesc").textContent=p.d[lang];
  const mv=document.getElementById("modalVisual");
  mv.style.background="linear-gradient(135deg,"+p.c1+"33,"+p.c2+"66)";
  mv.innerHTML='<img src="img/'+p.id+'.jpg" alt="Фото проекта «'+p.t[lang]+'»">';
  const dl=document.getElementById("modalFacts");dl.innerHTML="";
  p.facts[lang].forEach(pair=>{
    const dt=document.createElement("dt");dt.textContent=pair[0];
    const dd=document.createElement("dd");dd.textContent=pair[1];
    dl.append(dt,dd);
  });
  const meta=document.createElement("dt");meta.textContent=D("area_lbl")+" / "+D("time_lbl");
  const dd=document.createElement("dd");dd.textContent=p.area+" м² / "+p.time[lang];dl.append(meta,dd);
  const ul=document.getElementById("modalFeatures");ul.innerHTML="";
  p.feat[lang].forEach(f=>{const li=document.createElement("li");li.textContent=f;ul.appendChild(li);});
  const ov=document.getElementById("overlay");ov.classList.add("open");
  document.body.style.overflow="hidden";
  announce(p.t[lang]+": "+D("more"));
  document.getElementById("modalClose").focus();
}
function closeModal(){
  document.getElementById("overlay").classList.remove("open");
  document.body.style.overflow="";
  if(lastFocus)lastFocus.focus();
}
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("overlay").addEventListener("click",e=>{if(e.target===e.currentTarget)closeModal();});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    if(document.getElementById("overlay").classList.contains("open"))closeModal();
    else if(document.getElementById("a11yPanel").classList.contains("open"))toggleA11y(false);
  }
});

/* ============ Задания 1+2: наверх и плавная прокрутка ============ */
const toTop=document.getElementById("toTop");
window.addEventListener("scroll",()=>{
  toTop.classList.toggle("show",window.scrollY>400);
},{passive:true});
toTop.addEventListener("click",()=>{window.scrollTo({top:0,behavior:document.documentElement.classList.contains("no-anim")?"auto":"smooth"});});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{
  const id=a.getAttribute("href").slice(1);
  const t=document.getElementById(id);
  if(t){e.preventDefault();
    t.scrollIntoView({behavior:document.documentElement.classList.contains("no-anim")?"auto":"smooth",block:"start"});
    history.replaceState(null,"","#"+id);
  }
}));

/* ============ Задание 5: страница 404 ============ */
const KNOWN=["home","about","services","projects","slider","form"];
function route(){
  const h=decodeURIComponent(location.hash.slice(1));
  const bad=h!==""&&!KNOWN.includes(h);
  document.body.classList.toggle("in-404",bad);
  if(bad)announce(D("e404_title"));
}
window.addEventListener("hashchange",route);
route();

/* ============ Задание 6: Netlify Forms ============ */
const form=document.getElementById("smetaForm");
const FIELDS=["name","phone","material","wishes"];
try{
  const draft=JSON.parse(localStorage.getItem("bs_form")||"null");
  if(draft){
    FIELDS.forEach(k=>{if(draft[k])form.elements[k].value=draft[k];});
    if(FIELDS.some(k=>draft[k])){document.getElementById("formResult").textContent=D("draft_restored");announce(D("draft_restored"));}
  }
}catch(e){}
form.addEventListener("input",()=>{
  const data={};FIELDS.forEach(k=>data[k]=form.elements[k].value);
  try{localStorage.setItem("bs_form",JSON.stringify(data));}catch(e){}
});
form.addEventListener("submit",async e=>{
  e.preventDefault();
  const name=form.elements.name.value.trim();
  const phone=form.elements.phone.value.replace(/\D/g,"");
  if(!name||phone.length<6||!form.elements.material.value){
    showFormResult(D("f_err"),false);return;
  }
  const res=document.getElementById("formResult");
  try{
    const r=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(new FormData(form)).toString()});
    if(r.ok){showFormResult(D("f_sent"),true);form.reset();try{localStorage.removeItem("bs_form");}catch(e2){}}
    else{showFormResult(D("f_net"),true);}
  }catch(err){showFormResult(D("f_net"),true);}
});
function showFormResult(text,ok){
  const res=document.getElementById("formResult");
  res.textContent=text;res.style.color=ok?"var(--primary-d)":"#b3391f";
  announce(text);
  toast(ok?D("toast_ok"):D("toast_info"),text,ok?"ok":"");
}

/* ============ Задание 7: переключение языка ============ */
function setLang(l){
  lang=l;try{localStorage.setItem("bs_lang",l);}catch(e){}
  applyStaticI18n();
  announce(D("lang_switched"));
  toast(D("toast_ok"),D("lang_switched"),"ok");
}
document.getElementById("langRu").addEventListener("click",()=>setLang("ru"));
document.getElementById("langEn").addEventListener("click",()=>setLang("en"));

/* ============ Доступность: панель, режимы слабовидящих и слабослышащих ============ */
const SW=[
 ["swBig","a11y-big"],["swSpacing","a11y-spacing"],["swContrast","a11y-contrast"],
 ["swMono","a11y-mono"],["swUnder","a11y-underline"],["swCursor","a11y-cursor"],
 ["swNoanim","no-anim"],["swDeaf","a11y-deaf"]
];
function applyA11y(state){
  SW.forEach(([id,cls])=>{
    const key=id.slice(2).toLowerCase();
    document.documentElement.classList.toggle(cls,!!state[key]);
    document.getElementById(id).setAttribute("aria-checked",String(!!state[key]));
  });
  if(io){if(state.noanim){io.disconnect();document.querySelectorAll(".card").forEach(c=>c.classList.add("visible"));}else{io.disconnect();document.querySelectorAll(".card:not(.visible)").forEach(c=>io.observe(c));}}
  if(state.deaf)toast(D("toast_info"),D("deaf_on"),"");
}
function toggleA11y(force){
  const p=document.getElementById("a11yPanel");
  const open=(force!==undefined)?force:!p.classList.contains("open");
  p.classList.toggle("open",open);p.hidden=!open;
  document.getElementById("a11yToggle").setAttribute("aria-expanded",String(open));
}
document.getElementById("a11yToggle").addEventListener("click",()=>toggleA11y());
const PANEL_LABELS={swBig:"a11y_big",swSpacing:"a11y_spacing",swContrast:"a11y_contrast",swMono:"a11y_mono",swUnder:"a11y_underline",swCursor:"a11y_cursor",swNoanim:"a11y_noanim",swDeaf:"a11y_deaf"};
let a11yState={big:false,spacing:false,contrast:false,mono:false,underline:false,cursor:false,noanim:false,deaf:false};
try{
  const saved=JSON.parse(localStorage.getItem("bs_a11y")||"null");
  if(saved)for(const k in a11yState)if(k in saved)a11yState[k]=!!saved[k];
}catch(e){}
Object.keys(PANEL_LABELS).forEach(id=>{
  document.getElementById(id).addEventListener("click",()=>{
    const key=id.slice(2).toLowerCase();
    a11yState[key]=!a11yState[key];
    try{localStorage.setItem("bs_a11y",JSON.stringify(a11yState));}catch(e){}
    applyA11y(a11yState);
  });
});
applyA11y(a11yState);
{const sw=localStorage.getItem("bs_search");if(sw){query=sw;document.getElementById("searchInput").value=sw;}renderCards();}

/* ============ Вспомогательное ============ */
function announce(text){const el=document.getElementById("srLive");el.textContent="";setTimeout(()=>{el.textContent=text;},30);}
function toast(title,text,cls){
  const box=document.getElementById("toasts");
  const t=document.createElement("div");t.className="toast"+(cls?" "+cls:"");t.setAttribute("role","status");
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("width","26");svg.setAttribute("height","26");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("fill","none");
  svg.innerHTML='<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M8 12.5l2.5 2.5L16 9.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
  const b=document.createElement("b");b.textContent=title+" — ";
  const s=document.createElement("span");s.textContent=text;
  t.append(svg,b,s);box.appendChild(t);
  setTimeout(()=>t.remove(),6500);
}
applyStaticI18n();

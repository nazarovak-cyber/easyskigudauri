const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const texts={
ru:{
lesson:'Обучение',prices:'Цены',photos:'Галерея',faq:'Вопросы',guide:'Гид по Гудаури',contact:'Связаться',location:'Гудаури, Грузия',title:'Научим катать',accent:'за 2 часа',intro:'Горные лыжи и сноуборд для взрослых и детей от 3 лет. С нуля до первого спуска в своём темпе.',choose:'Подобрать занятие',watch:'Как проходит урок',
experience:'11+ лет',years:'преподаём в горах',age:'От 3 лет',kids:'занятия для детей',group:'До 3 человек',per:'на инструктора',media:'Фото и видео',gift:'в подарок после урока',
cost:'Сколько стоит занятие?',duration:'Все цены указаны за два часа с инструктором для всей вашей компании.',rates:['Индивидуально','Вдвоём','Втроём','Больше трёх'],ask:'По запросу',extra:'Прокат снаряжения и ски-пасс оплачиваются отдельно. Если вас больше трёх, подберём формат и рассчитаем стоимость в переписке.',
your:'Ваше занятие',skis:'Горные лыжи',board:'Сноуборд',count:'Участников',date:'Дата урока',total:'За 2 часа',each:'с человека',confirm:'Выберите мессенджер и отправьте готовое сообщение. Дату и время подтвердит инструктор.',
msg:(sport,n,d)=>'Здравствуйте, Easy Ski Gudauri! Хочу записаться на занятие на 2 часа. '+sport+'. Участников — '+n+'. '+(d?'Желаемая дата — '+d+'. ':'Дата пока открыта. ')+(n>3?'Подскажите стоимость и удобное время?':'Какое время свободно?'),
lessonTitle:'Ваш первый спуск',how:'Вместе пройдём путь от первых шагов на снегу до короткого спуска. Если вы уже катаетесь, начнём с того, что пока не получается.',
steps:[['Знакомимся на склоне','Узнаём, что хочется освоить, проверяем экипировку и выбираем подходящий склон.'],['Учимся тормозить','На пологом участке пробуем скользить и останавливаться там, где вы сами решили. Повторяем, пока не станет комфортно.'],['Связываем повороты','Сначала делаем один поворот, потом несколько подряд. Инструктор едет рядом и подсказывает, как контролировать скорость. Темп и результат у каждого свои.']],
video:'Видео с уроков',album:'В кадре наши ученики',giftInfo:'Снимаем прямо во время занятия. После урока пришлём фотографии и видео в мессенджер. Это наш подарок.',
questions:'Перед выходом на склон',trip:'Собрали в гиде всё для первой поездки, от дороги из Тбилиси до погоды и цен на ски-пассы.',
answers:[['Я никогда не катался. Справлюсь?','Да, можно прийти совсем без опыта. Начнём на ровном месте и перейдём к спуску, когда вы будете готовы.'],['Можно записать ребёнка?','Да, учим детей с трёх лет. Напишите возраст ребёнка и расскажите, катался ли он раньше.'],['Где взять экипировку?','Лыжи или доску, ботинки и шлем можно взять в прокате. Подскажем, куда удобнее зайти до урока.'],['Можно заниматься всей семьёй?','У одного инструктора до трёх учеников. Если уровни сильно отличаются или вас больше трёх, предложим, как разделиться.'],['Что делать, если испортится погода?','Напишите нам в WhatsApp или Telegram. Вместе выберем другое удобное время.'],['Поможете организовать другие активности?','Да, подскажем, как найти гида для фрирайда, покататься на снегоходах или полетать на параплане.']],
meet:'До встречи в Гудаури!',channel:'Telegram-канал',privacy:'Конфиденциальность',policy:'Выбор занятия и даты остаётся на устройстве до перехода в мессенджер. При переходе WhatsApp или Telegram получает текст заявки. Школа увидит его после отправки и использует для организации занятия. Шрифты загружаются с Google Fonts, материалы уроков — с сайта школы. По вопросам данных обращайтесь к ИП Ксении Назаровой, Грузия.',
talk:'Написать в школу',talkInfo:'Расскажите, когда будете в Гудаури и кто хочет кататься. Поможем выбрать инструктора и договоримся о встрече.',clips:['Урок для взрослых','Урок для детей','Трассы Гудаури','Свободный спуск'],pics:['Урок в горах','Юная лыжница','Гудаури','Сноуборд','Инструктор Easy Ski'],prev:'Назад',next:'Далее',close:'Закрыть',menu:'Меню'},
en:{
lesson:'Lessons',prices:'Prices',photos:'Gallery',faq:'FAQ',guide:'Gudauri guide',contact:'Contact us',location:'Gudauri, Georgia',title:'Your first run',accent:'in 2 hours',intro:'Ski and snowboard lessons for adults and children aged 3 and up. Learn at your own pace, even on your first day.',choose:'Choose a lesson',watch:'Watch a lesson',
experience:'11+ years',years:'of teaching experience',age:'Ages 3+',kids:'lessons for children',group:'Up to 3',per:'students per instructor',media:'Photos & video',gift:'included with your lesson',
cost:'How much is a lesson?',duration:'Prices cover a two-hour session with an instructor for your entire group.',rates:['One person','Two people','Three people','Larger groups'],ask:'On request',extra:'Equipment rental and lift passes are separate. For groups of four or more, we’ll suggest a format and quote a price in chat.',
your:'Your lesson',skis:'Skiing',board:'Snowboarding',count:'Participants',date:'Lesson date',total:'For 2 hours',each:'per person',confirm:'Choose a messenger and send the draft. Your instructor will confirm the date and time.',
msg:(sport,n,d)=>'Hi Easy Ski Gudauri! I’d like to book a two-hour lesson. '+sport+'. Group size: '+n+'. '+(d?'Preferred date: '+d+'. ':'Dates flexible. ')+(n>3?'What are the rates and available times?':'What times are available?'),
lessonTitle:'Your first run',how:'We’ll take you from your first steps on snow to a short descent. Already riding? We’ll work on what you find tricky.',
steps:[['Meet your instructor','Tell us your goals. We’ll check your gear and find a slope that suits you.'],['Learn to stop','On gentle terrain, practise gliding and stopping where you want. Take as many tries as you need.'],['Link your turns','Start with one turn, then link a few. Your instructor rides alongside to help you control speed. Everyone progresses at a different pace.']],
video:'Watch lessons',album:'Our students on the slopes',giftInfo:'We capture moments as you ride and send the photos and videos to your messenger after the lesson, at no extra charge.',
questions:'Before you hit the slopes',trip:'Our Gudauri guide covers the journey from Tbilisi, the weather and lift pass prices.',
answers:[['I’ve never skied. Can I join?','Of course. We start on flat ground and move to a gentle slope when you’re ready.'],['Can I book for my child?','Yes, from age three. Let us know your child’s age and any experience on snow.'],['Where can I rent equipment?','Local rentals offer skis, boards, boots and helmets. We’ll suggest a convenient shop before class.'],['Can we learn as a family?','Each instructor teaches up to three students. For different levels or larger groups, we’ll help you split into suitable groups.'],['What if the weather turns bad?','Message us on WhatsApp or Telegram and we’ll agree on a new time.'],['Can you help with other activities?','Ask us about freeride guides, snowmobile rides and paragliding in Gudauri.']],
meet:'See you in Gudauri!',channel:'Telegram channel',privacy:'Privacy',policy:'Your lesson choices stay on this device until you open a messenger. WhatsApp or Telegram then receives a draft. The school sees your message once you send it and uses it to arrange the lesson. Fonts load from Google Fonts and lesson media from the school website. For data inquiries contact individual entrepreneur Ksenia Nazarova, Georgia.',
talk:'Contact the school',talkInfo:'Let us know when you’ll be in Gudauri and who wants to ride. We’ll help you find an instructor and arrange a meeting.',clips:['Adult lesson','Children’s lesson','Gudauri slopes','Free skiing'],pics:['Mountain lesson','Young skier','Gudauri','Snowboarding','Easy Ski instructor'],prev:'Previous',next:'Next',close:'Close',menu:'Menu'},
ka:{
lesson:'გაკვეთილები',prices:'ფასები',photos:'გალერეა',faq:'კითხვები',guide:'გუდაურის გზამკვლევი',contact:'კონტაქტი',location:'გუდაური, საქართველო',title:'პირველი დაშვება',accent:'2 საათში',intro:'თხილამურებისა და სნოუბორდის გაკვეთილები უფროსებისა და ბავშვებისთვის 3 წლიდან. ისწავლეთ თქვენთვის სასურველი ტემპით.',choose:'აირჩიეთ გაკვეთილი',watch:'ნახეთ გაკვეთილი',
experience:'11+ წელი',years:'სწავლების გამოცდილება',age:'3 წლიდან',kids:'გაკვეთილები ბავშვებისთვის',group:'3 მოსწავლემდე',per:'ერთ ინსტრუქტორთან',media:'ფოტო და ვიდეო',gift:'საჩუქრად გაკვეთილის შემდეგ',
cost:'რა ღირს გაკვეთილი?',duration:'ფასი მოიცავს ორსაათიან გაკვეთილს ინსტრუქტორთან მთელი ჯგუფისთვის.',rates:['ერთი ადამიანი','ორი ადამიანი','სამი ადამიანი','დიდი ჯგუფი'],ask:'შეთანხმებით',extra:'აღჭურვილობის ქირა და აბონემენტი ცალკე ხარჯია. თუ სამზე მეტი ხართ, ფორმატსა და ფასს მიმოწერაში შევათანხმებთ.',
your:'თქვენი გაკვეთილი',skis:'თხილამურები',board:'სნოუბორდი',count:'მონაწილეები',date:'თარიღი',total:'2 საათი',each:'ერთ ადამიანზე',confirm:'აირჩიეთ მესენჯერი და გაგზავნეთ შეტყობინება. ინსტრუქტორი დაგიდასტურებთ თარიღსა და დროს.',
msg:(sport,n,d)=>'გამარჯობა, Easy Ski Gudauri! მსურს ორსაათიანი გაკვეთილის დაჯავშნა. '+sport+'. მონაწილეთა რაოდენობა — '+n+'. '+(d?'სასურველი თარიღი — '+d+'. ':'თარიღი ჯერ არ ვიცი. ')+(n>3?'რა ღირს და როდის გაქვთ თავისუფალი დრო?':'როდის გაქვთ თავისუფალი დრო?'),
lessonTitle:'პირველი დაშვება',how:'თოვლზე პირველი ნაბიჯებიდან მოკლე დაშვებამდე ერთად ვივლით. თუ უკვე სრიალებთ, იმაზე ვიმუშავებთ, რაც გიჭირთ.',
steps:[['შეხვედრა ინსტრუქტორთან','გავიგებთ თქვენს მიზნებს, შევამოწმებთ აღჭურვილობას და შევარჩევთ შესაფერის ფერდობს.'],['გაჩერების სწავლა','დამრეც ფერდობზე ვისწავლით სრიალსა და სასურველ ადგილას გაჩერებას.'],['მოსახვევების დაკავშირება','ჯერ ერთ მოსახვევს გავაკეთებთ, შემდეგ რამდენიმეს გადავაბამთ. ინსტრუქტორი გვერდით იქნება და სიჩქარის მართვაში დაგეხმარებათ. ყველა თავისი ტემპით სწავლობს.']],
video:'გაკვეთილების ვიდეოები',album:'ჩვენი მოსწავლეები',giftInfo:'გადაღება გაკვეთილის დროს ხდება. ფოტოებსა და ვიდეოებს გაკვეთილის შემდეგ მესენჯერით უფასოდ გამოგიგზავნით.',
questions:'გაკვეთილამდე',trip:'გზამკვლევში ნახავთ ინფორმაციას თბილისიდან მგზავრობის, ამინდისა და აბონემენტის ფასების შესახებ.',
answers:[['გამოცდილება არ მაქვს. შემიძლია სწავლა?','რა თქმა უნდა. დავიწყებთ სწორ ზედაპირზე და ფერდობზე მაშინ გადავალთ, როცა მზად იქნებით.'],['შეიძლება ბავშვის ჩაწერა?','დიახ, სამი წლიდან. მოგვწერეთ ბავშვის ასაკი და სრიალის გამოცდილება.'],['სად ვიქირაო აღჭურვილობა?','თხილამურების, დაფის, ჩექმებისა და ჩაფხუტის ქირაობა ადგილზე შეგიძლიათ. გირჩევთ ახლომდებარე პუნქტს.'],['ოჯახთან ერთად სწავლა შეიძლება?','ერთ ინსტრუქტორთან სამამდე მოსწავლე სწავლობს. თუ მეტნი ხართ ან სხვადასხვა დონე გაქვთ, ჯგუფებად განაწილებაში დაგეხმარებით.'],['თუ ამინდი გაუარესდა?','მოგვწერეთ WhatsApp-ში ან Telegram-ში და ერთად შევარჩევთ სხვა დროს.'],['სხვა აქტივობებშიც დაგვეხმარებით?','დაგეხმარებით ფრირაიდის გიდის მოძებნაში, თოვლმავლით გასეირნებასა და პარაპლანით ფრენის დაგეგმვაში.']],
meet:'შევხვდებით გუდაურში!',channel:'Telegram არხი',privacy:'კონფიდენციალურობა',policy:'მესენჯერის გახსნამდე გაკვეთილის პარამეტრები მხოლოდ თქვენს მოწყობილობაზე რჩება. შემდეგ WhatsApp ან Telegram იღებს შეტყობინების ტექსტს. სკოლა მას გაგზავნის შემდეგ ნახავს და გაკვეთილის დასაგეგმად გამოიყენებს. შრიფტები იტვირთება Google Fonts-იდან, ვიდეოები სკოლის საიტიდან. მონაცემების შესახებ დაუკავშირდით ინდივიდუალურ მეწარმეს, ქსენია ნაზაროვას, საქართველო.',
talk:'მოგვწერეთ',talkInfo:'გვითხარით, როდის იქნებით გუდაურში და ვის სურს სრიალი. შევარჩევთ ინსტრუქტორს და შევათანხმებთ დროს.',clips:['გაკვეთილი უფროსებისთვის','გაკვეთილი ბავშვებისთვის','გუდაურის ტრასები','თავისუფალი სრიალი'],pics:['გაკვეთილი მთაში','პატარა მოთხილამურე','გუდაური','სნოუბორდი','Easy Ski ინსტრუქტორი'],prev:'წინა',next:'შემდეგი',close:'დახურვა',menu:'მენიუ'}
};
const domain='https://easyskigudauri.ge/',wa='https://wa.me/995591225289',tg='https://t.me/xenia420';
const hero=['ski.webp','9.jpg','25.jpg'], gallery=[15,17,19,24,9], dialog=$('#modal'), box=$('#content'),date=$('#date');
let lang='ru', t=texts.ru, n=1, sport=0, slide=0, mode='', active=0;
date.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tbilisi',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function update(){
 $('#people').textContent=n;$('#minus').disabled=n===1;$('#plus').disabled=n>=99;
 all('#sport button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===sport)));
 const amount=200+100*n;
 $('#sum').textContent=n<=3?amount+' GEL':t.ask;
 $('#each').textContent=n===2||n===3?(n===3?'≈ ':'')+new Intl.NumberFormat(lang,{maximumFractionDigits:2}).format(amount/n)+' GEL '+t.each:'';
 const dateText=date.value&&date.validity.valid?new Date(date.value+'T12:00:00').toLocaleDateString(lang,{day:'numeric',month:'long',year:'numeric'}):'';
 const msg='?text='+encodeURIComponent(t.msg(sport?t.board:t.skis,n,dateText));
 $('.wa').href=wa+msg;$('.tg').href=tg+msg;
}
$('#minus').onclick=()=>{n=Math.max(1,n-1);update()};$('#plus').onclick=()=>{n=Math.min(99,n+1);update()};
all('#sport button').forEach((el,i)=>el.onclick=()=>{sport=i;update()});
date.oninput=update;all('.booking a').forEach(a=>a.onclick=e=>{if(!date.reportValidity())e.preventDefault();else update()});
function showCover(i){
 slide=(i+hero.length)%hero.length;
 $('#cover').src=hero[slide];
 all('.markers button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===slide)));
}
$('.carousel .prev').onclick=()=>showCover(slide-1);$('.carousel .next').onclick=()=>showCover(slide+1);
function menu(on){
 $('#menu').setAttribute('aria-expanded',String(on));$('#links').classList.toggle('open',on);$('#menu use').setAttribute('href',on?'#close':'#burger');
}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
function accordion(items){return items.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')}
function translate(l){
 lang=l;t=texts[l];document.documentElement.lang=l;$('#lang').textContent=l.toUpperCase();$('#language').value=l;
 document.title='Easy Ski Gudauri — '+t.skis+' / '+t.board;
 all('[data-t]').forEach(el=>el.textContent=t[el.dataset.t]);
 all('.guide').forEach(el=>el.href=domain+(l==='ru'?'':l+'/')+'blog/');
 for(const key of ['menu','prev','next','exit'])$(key==='prev'||key==='next'?'.carousel .'+key:'#'+key).setAttribute('aria-label',key==='exit'?t.close:t[key]);
 $('.rates').innerHTML=t.rates.map((item,i)=>'<div class="line"><span>'+item+'</span><strong>'+(i<3?300+i*100+' GEL':t.ask)+'</strong></div>').join('');
 $('#steps').innerHTML=accordion(t.steps);$('#answers').innerHTML=accordion(t.answers);
 $('.gallery').innerHTML=gallery.slice(0,4).map((id,i)=>'<button><img loading="lazy" src="'+id+'.jpg" alt="'+t.pics[i]+'"></button>').join('');
 all('.gallery button').forEach((el,i)=>el.onclick=()=>player('gallery',i));
 $('.markers').innerHTML=hero.map((src,i)=>'<button aria-label="'+[t.skis,t.pics[4],t.pics[2]][i]+'"></button>').join('');
 all('.markers button').forEach((b,i)=>b.onclick=()=>showCover(i));
 showCover(slide);update();
}
$('#language').onchange=e=>translate(e.target.value);
function openDialog(label){
 dialog.setAttribute('aria-label',label);
 if(!dialog.open)dialog.showModal();
}
function player(type,i){
 mode=type;
 const movie=type==='video',len=movie?4:gallery.length;
 active=(i+len)%len;
 const name=movie?t.clips[active]:t.pics[active];
 const src=movie?domain+'vid/v'+(active+1)+'.mp4':gallery[active]+'.jpg';
 const frame=movie?'<video playsinline controls autoplay poster="'+domain+'img/v'+(active+1)+'-poster.webp" src="'+src+'" aria-label="'+name+'"></video>':'<img src="'+src+'" alt="'+name+'">';
 box.innerHTML='<div class="player"><button class="prev round" aria-label="'+t.prev+'"><svg><use href="#next"/></svg></button>'+frame+'<button class="next round" aria-label="'+t.next+'"><svg><use href="#next"/></svg></button></div><div class="caption">'+name+' · '+(active+1)+' / '+len+'</div>';
 $('.player .prev').onclick=()=>player(mode,active-1);$('.player .next').onclick=()=>player(mode,active+1);
 if(movie)$('.player video').onerror=()=>{if(mode==='video'&&$('.player'))$('.player video').outerHTML='<a class="pill white" href="'+domain+'" target="_blank" rel="noopener">'+t.video+' · Easy Ski</a>'};
 openDialog(name);
}
$('#watch').onclick=$('#see').onclick=()=>player('video',0);
$('#contact').onclick=()=>{mode='';box.innerHTML='<div class="copy"><h3>'+t.talk+'</h3><p>'+t.talkInfo+'</p><div class="messengers"><a class="pill yellow" href="'+wa+'" target="_blank" rel="noopener">WhatsApp</a><a class="pill navy" href="'+tg+'" target="_blank" rel="noopener">Telegram</a></div></div>';openDialog(t.talk)};
$('#policy').onclick=()=>{mode='';box.innerHTML='<div class="copy"><h3>'+t.privacy+'</h3><p>'+t.policy+'</p><a href="mailto:nazarova.k@gmail.com">nazarova.k@gmail.com</a></div>';openDialog(t.privacy)};
$('#exit').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{mode='';box.replaceChildren()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);if(dialog.open&&mode&&e.target.tagName!=='VIDEO'){if(e.key==='ArrowRight')player(mode,active+1);if(e.key==='ArrowLeft')player(mode,active-1)}});
translate('ru');

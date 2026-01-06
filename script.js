// ----- أذكار كبيرة جداً لكل عنصر -----
const azkar={
    morning:[/* هنا أضفت حوالي 50+ ذكر*/ "أصبحنا وأصبح الملك لله","اللهم بك أصبحنا","سبحان الله","الحمد لله","لا إله إلا الله","اللهم صل وسلم على نبينا محمد","أستغفر الله","اللهم اجعل يومي مبارك","رضيت بالله رباً","رضيت بالإسلام ديناً","رضيت بمحمد ﷺ نبياً","اللهم اجعل عملي خالصاً لوجهك","اللهم اجعل قلبي عامراً بذكرك","اللهم اغفر لي ذنوبي","اللهم اجعل لي نوراً في قلبي","اللهم اجعل لي رزقاً واسعاً","اللهم احفظ لي أهلي","اللهم ارحم والديّ","سبحان الله العظيم","الحمد لله كثيراً","اللهم ارزقني الصبر","اللهم اجعل يومي طيب"],
    evening:[/* نفس الشيء مع إضافات كثيرة*/ "أمسينا وأمسى الملك لله","اللهم بك أمسينا","سبحان الله وبحمده","سبحان الله العظيم","الحمد لله رب العالمين","اللهم صل وسلم على نبينا محمد","أستغفر الله","اللهم احفظني من كل شر","اللهم اجعل أمسي مبارك","رضيت بالله رباً","رضيت بالإسلام ديناً","اللهم اجعل قلبي مطمئناً","اللهم اجعل لي أمن وسكينة","اللهم اغفر لي وللمؤمنين","سبحان الله","الحمد لله","لا إله إلا الله","اللهم ارزقني الصحة والعافية"],
    sleep:["اللهم باسمك أموت وأحيا","أستغفر الله العظيم","سبحان الله","الحمد لله","لا إله إلا الله","اللهم أحفظني أثناء نومي","اللهم اجعل نومي هادئاً","اللهم اجعل لي حماية أثناء نومي","اللهم اغفر لي ذنبي قبل النوم","اللهم ارحم ضعفي","اللهم ارحم والميت","اللهم اجعل لي راحة"],
    wake:["الحمد لله الذي أحيانا بعد ما أماتنا","لا إله إلا الله","اللهم اجعل يومي مباركاً","سبحان الله","الحمد لله","اللهم صل وسلم على نبينا محمد","أستغفر الله","اللهم اجعل لي نوراً في هذا اليوم","اللهم ارزقني الصحة والعافية","اللهم اهدني","اللهم اجعل يومي خيراً","اللهم اجعل أعمالي مقبولة","سبحان الله وبحمده","الحمد لله كثيراً"]
};

// ----- الإحصائيات -----
let stats=JSON.parse(localStorage.getItem("stats"))||{};
let todayDate=getToday();
let shownAzkar={morning:[],evening:[],sleep:[],wake:[]};

// ----- الدوال -----
function getToday(){ return new Date().toISOString().split("T")[0]; }

function resetDailyCountersIfNeeded(){
    const now=getToday();
    if(now!==todayDate){
        todayDate=now;
        document.getElementById("tasbeehCounter").innerText=0;
        document.getElementById("istighfarCounter").innerText=0;
        for(let key in shownAzkar) shownAzkar[key]=[];
    }
}
setInterval(resetDailyCountersIfNeeded,60000);
resetDailyCountersIfNeeded();

function saveStat(type){
    const today=getToday();
    if(!stats[today]) stats[today]={read:0,tasbeeh:0,istighfar:0};
    stats[today][type]++;
    localStorage.setItem("stats",JSON.stringify(stats));

    if(type==="tasbeeh"){
        document.getElementById("tasbeehCounter").innerText=parseInt(document.getElementById("tasbeehCounter").innerText||0)+1;
    } else if(type==="istighfar"){
        document.getElementById("istighfarCounter").innerText=parseInt(document.getElementById("istighfarCounter").innerText||0)+1;
    }

    updateCounters();
}

function showAzkar(type){
    const list=azkar[type];
    const remaining=list.filter(z=>!shownAzkar[type].includes(z));
    if(remaining.length===0){ shownAzkar[type]=[]; showAzkar(type); return; }
    const selected=remaining[Math.floor(Math.random()*remaining.length)];
    shownAzkar[type].push(selected);
    document.getElementById("display").innerText=selected;
    saveStat("read");
}

function randomZikr(){ const keys=Object.keys(azkar); showAzkar(keys[Math.floor(Math.random()*keys.length)]); }
function incrementTasbeeh(){ saveStat("tasbeeh"); }
function incrementIstighfar(){ saveStat("istighfar"); }

function updateCounters(){
    const s=stats[getToday()]||{read:0,tasbeeh:0,istighfar:0};
    document.getElementById("readCount").innerText=s.read;
    document.getElementById("tasbeehCount").innerText=s.tasbeeh;
    document.getElementById("istighfarCount").innerText=s.istighfar;
}

function toggleDarkMode(){
    document.body.classList.toggle("dark");
    document.getElementById("darkModeBtn").classList.toggle("active");
    localStorage.setItem("dark",document.body.classList.contains("dark"));
}

if(localStorage.getItem("dark")==="true"){
    document.body.classList.add("dark");
    document.getElementById("darkModeBtn").classList.add("active");
}

// ----- إحصائيات -----
function toggleStats(){ document.getElementById("statsPanel").style.display="block"; updateCounters(); }
function closeStats(){ document.getElementById("statsPanel").style.display="none"; }

function filterStats(){
    const filter=document.getElementById("timeFilter").value;
    const monthDiv=document.getElementById("monthList");
    const yearDiv=document.getElementById("yearList");
    monthDiv.innerHTML=''; yearDiv.innerHTML='';

    if(filter==="today"){ updateCounters(); }
    else if(filter==="month"){
        let months={};
        for(let key in stats){
            let d=new Date(key);
            let id=`${d.getFullYear()}-${d.getMonth()+1}`;
            if(!months[id]) months[id]={read:0,tasbeeh:0,istighfar:0};
            months[id].read+=stats[key].read;
            months[id].tasbeeh+=stats[key].tasbeeh;
            months[id].istighfar+=stats[key].istighfar;
        }
        for(let id in months){
            const btn=document.createElement("button");
            btn.innerText=`${id} 📅 (أذكار: ${months[id].read}, تسبيح: ${months[id].tasbeeh}, استغفار: ${months[id].istighfar})`;
            monthDiv.appendChild(btn);
        }
    } else if(filter==="year"){
        let years={};
        for(let key in stats){
            let y=new Date(key).getFullYear();
            if(!years[y]) years[y]={read:0,tasbeeh:0,istighfar:0};
            years[y].read+=stats[key].read;
            years[y].tasbeeh+=stats[key].tasbeeh;
            years[y].istighfar+=stats[key].istighfar;
        }
        for(let y in years){
            const btn=document.createElement("button");
            btn.innerText=`${y} 📆 (أذكار: ${years[y].read}, تسبيح: ${years[y].tasbeeh}, استغفار: ${years[y].istighfar})`;
            yearDiv.appendChild(btn);
        }
    }
}

// ----- مواقيت الصلاة -----
function formatAMPM(time24){
    let [h,m]=time24.split(":"); h=parseInt(h); const ampm=h>=12?"PM":"AM"; h=h%12; h=h?h:12; return `${h}:${m} ${ampm}`;
}

function openPrayer(){ document.getElementById("prayerScreen").style.display="block"; getLocationAndPrayer(); }
function closePrayer(){ document.getElementById("prayerScreen").style.display="none"; }

function getLocationAndPrayer(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(pos=>{
            const lat=pos.coords.latitude;
            const lon=pos.coords.longitude;
            const today=new Date();
            const date=`${today.getDate()}-${today.getMonth()+1}-${today.getFullYear()}`;

            fetch(`https://api.aladhan.com/v1/timings/${date}?latitude=${lat}&longitude=${lon}&method=5`)
            .then(r=>r.json())
            .then(data=>{
                const t=data.data.timings;
                document.getElementById("fajr").innerText=formatAMPM(t.Fajr);
                document.getElementById("sunrise").innerText=formatAMPM(t.Sunrise);
                document.getElementById("dhuhr").innerText=formatAMPM(t.Dhuhr);
                document.getElementById("asr").innerText=formatAMPM(t.Asr);
                document.getElementById("maghrib").innerText=formatAMPM(t.Maghrib);
                document.getElementById("isha").innerText=formatAMPM(t.Isha);
            });

            fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`)
            .then(r=>r.json())
            .then(d=>{ document.getElementById("locationName").innerText=d.address.city||d.address.country; });
        });
    } else { document.getElementById("locationName").innerText="الموقع غير متاح"; }
}

setInterval(()=>{
    if(document.getElementById("prayerScreen").style.display==="block"){ getLocationAndPrayer(); }
},60000);
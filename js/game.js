const MISSIONS = {
  "karoly": {
    "name": "A királyság újjáépítése",
    "brief": "1301: az Árpád-ház kihalt. A tartományurak birtokolják a várakat, a kincstár bevétele bizonytalan. Állítsd helyre a királyi hatalmat és a gazdaságot!",
    "metrics": [
      "Királyi hatalom",
      "Kincstár",
      "Kereskedelem"
    ],
    "actions": [
      [
        "Hűséges bárók támogatása",
        "Új főúri réteget építesz ki honorbirtokokkal.",
        1,
        1,
        [
          2,
          0,
          0
        ],
        [],
        "A honor tisztséghez kötött, nem örökölhető birtok."
      ],
      [
        "Rozgonyi hadjárat",
        "A király serege szembeszáll az Abákkal.",
        2,
        2,
        [
          3,
          0,
          0
        ],
        [
          0
        ],
        "1312: a rozgonyi győzelem megtöri az Abák hatalmát."
      ],
      [
        "Várak visszavétele",
        "Csák Máté halála után visszaveszed a királyi birtokokat.",
        1,
        0,
        [
          2,
          1,
          0
        ],
        [
          1
        ],
        "1321: Csák Máté halála után birtokai visszakerülnek a királyhoz."
      ],
      [
        "Bányareform",
        "Az urbura harmadát átengeded a földesuraknak.",
        1,
        1,
        [
          0,
          3,
          1
        ],
        [],
        "A földesurak érdekeltté válnak a lelőhelyek feltárásában."
      ],
      [
        "Aranyforint verése",
        "Értékálló pénzt vezetsz be.",
        1,
        1,
        [
          0,
          1,
          2
        ],
        [
          3
        ],
        "1325 körül: a firenzei mintájú aranyforint stabilizálja a kereskedelmet."
      ],
      [
        "Kapuadó",
        "Állandó adóbevételt teremtesz a jobbágykapuk után.",
        1,
        0,
        [
          0,
          2,
          0
        ],
        [],
        "1336: a kapuadó segített pótolni a korábbi pénzcsere bevételét."
      ],
      [
        "Visegrádi találkozó",
        "A cseh és lengyel királlyal új kereskedelmi utat támogatsz.",
        1,
        1,
        [
          0,
          0,
          3
        ],
        [
          2
        ],
        "1335: a szövetség a Bécset elkerülő útvonalakat is támogatta."
      ],
      [
        "Rendkívüli vámok",
        "Azonnali bevételt szerzel, de akadályozod a kereskedelmet.",
        1,
        -2,
        [
          0,
          1,
          -1
        ],
        [],
        "A vámbevétel és a kereskedelmi forgalom között érdekellentét lehet."
      ]
    ]
  },
  "varos": {
    "name": "A város felvirágoztatása",
    "brief": "Egy középkori településből virágzó várost szeretnél létrehozni. Szerezz kiváltságokat, szervezd meg a kézműveseket és a kereskedelmet!",
    "metrics": [
      "Önkormányzat",
      "Kézműipar",
      "Kereskedelem"
    ],
    "actions": [
      [
        "Kiváltságlevél megszerzése",
        "A város saját bírót és tanácsot választhat.",
        1,
        2,
        [
          3,
          0,
          0
        ],
        [],
        "A városi önkormányzat a földesúrtól való függetlenedést segítette."
      ],
      [
        "Vásár engedélyezése",
        "Rendszeres piacot és vásárokat szervezel.",
        1,
        1,
        [
          0,
          0,
          2
        ],
        [],
        "A vásártartási jog élénkítette a kereskedelmet."
      ],
      [
        "Céh alapítása",
        "A mesterek minőségi és képzési szabályokat dolgoznak ki.",
        1,
        1,
        [
          0,
          3,
          0
        ],
        [
          0
        ],
        "A céh védte a mesterek érdekeit és szabályozta a versenyt."
      ],
      [
        "Inasok képzése",
        "Mesterekhez küldöd a tanulókat.",
        1,
        1,
        [
          0,
          2,
          0
        ],
        [
          2
        ],
        "Inasból legény, majd remekmű elkészítésével mester válhatott."
      ],
      [
        "Árumegállító jog",
        "A távolsági kereskedők itt kínálják fel áruikat.",
        1,
        1,
        [
          0,
          0,
          3
        ],
        [
          1
        ],
        "Az árumegállító jog előnyt biztosított a város piacának."
      ],
      [
        "Hospesek befogadása",
        "Vendégtelepeseknek biztosítasz kedvezményeket.",
        1,
        1,
        [
          1,
          1,
          1
        ],
        [],
        "A hospesek szaktudásukkal és kapcsolataikkal segítették a fejlődést."
      ],
      [
        "Városi tanács működtetése",
        "Saját bíráskodást és közös adózást szervezel.",
        1,
        0,
        [
          2,
          0,
          0
        ],
        [
          0
        ],
        "A városi tanács gyakran a vagyonos polgárok irányítása alatt állt."
      ],
      [
        "Piaci illeték",
        "Bevételt szerzel a kereskedőktől, de a piac veszít vonzerejéből.",
        1,
        -2,
        [
          0,
          0,
          -1
        ],
        [
          1
        ],
        "A városi bevételeket gyakran piaci illetékek is biztosították."
      ]
    ]
  },
  "ujranepesules": {
    "name": "Az elnéptelenedett ország",
    "brief": "1711 után a háborúktól sújtott birtokokon alig van munkaerő. Népesítsd be a falvakat, tedd termővé a földeket, és teremts tartós megélhetést!",
    "metrics": [
      "Lakosság",
      "Mezőgazdaság",
      "Megélhetés"
    ],
    "actions": [
      [
        "Belső vándorlás támogatása",
        "A sűrűbben lakott vidékről érkező családok földhöz jutnak.",
        1,
        1,
        [
          3,
          0,
          0
        ],
        [],
        "A belső vándorlás a népesség területi eloszlását módosította."
      ],
      [
        "Német telepesek meghívása",
        "Többéves adómentességet és költözési segítséget kínálsz.",
        2,
        2,
        [
          3,
          1,
          0
        ],
        [],
        "A szervezett betelepítésben fontos szerepük volt a német telepeseknek."
      ],
      [
        "Lakóházak építése",
        "Építőanyagot biztosítasz az új családoknak.",
        1,
        1,
        [
          1,
          0,
          2
        ],
        [
          0
        ],
        "A földesurak kedvezményekkel ösztönözték a letelepedést."
      ],
      [
        "Földek művelésbe vonása",
        "A telepesekkel újra megműveled a parlagon heverő földeket.",
        1,
        1,
        [
          0,
          3,
          1
        ],
        [
          0
        ],
        "A munkaerő növekedése segítette a mezőgazdaság fellendülését."
      ],
      [
        "Szerszámok és szaktudás",
        "A betelepülők mezőgazdasági tapasztalatait hasznosítod.",
        1,
        1,
        [
          0,
          2,
          1
        ],
        [
          1
        ],
        "A telepesek új termelési módszereket is hoztak."
      ],
      [
        "Helyi vásár szervezése",
        "A felesleges terményt értékesíthetik a családok.",
        1,
        1,
        [
          0,
          1,
          3
        ],
        [
          3
        ],
        "A termelés és az árucsere újjáélesztette a gazdaságot."
      ],
      [
        "Adókedvezmény fenntartása",
        "A családoknak időt biztosítasz a gazdaság beindítására.",
        1,
        0,
        [
          1,
          0,
          2
        ],
        [],
        "A többéves adómentesség vonzóvá tette a letelepedést."
      ],
      [
        "Azonnali magas adó",
        "Többletbevételt szerzel, de néhány család elköltözik.",
        1,
        -2,
        [
          -1,
          0,
          -1
        ],
        [],
        "A túlzott terhek visszafoghatták a települések fejlődését."
      ]
    ]
  },
  "ipari2": {
    "name": "A jövő gyára",
    "brief": "A 19. század végén egy gőzgépes gyárat kell korszerűsítened. Vezess be új technológiákat, növeld a termelést, és teremts piacot a termékeidnek!",
    "metrics": [
      "Technológia",
      "Termelés",
      "Piac"
    ],
    "actions": [
      [
        "Kutatólabor alapítása",
        "Mérnökök és vegyészek fejlesztenek új eljárásokat.",
        1,
        2,
        [
          3,
          0,
          0
        ],
        [],
        "A második ipari forradalom a tudomány és az ipar összekapcsolódására épült."
      ],
      [
        "Transzformátor és villanymotor",
        "A gyár elektromos energiára tér át.",
        1,
        2,
        [
          2,
          2,
          0
        ],
        [
          0
        ],
        "1885: a Ganz mérnökeinek transzformátora segítette az energia továbbítását."
      ],
      [
        "Acélgyártás fejlesztése",
        "Olcsóbban szerzel be acélt a gépekhez.",
        1,
        1,
        [
          0,
          2,
          1
        ],
        [],
        "A Bessemer-eljárás elősegítette az acél tömeges gyártását."
      ],
      [
        "Benzinmotor és porlasztó",
        "Új motoros termékcsaládot fejlesztesz.",
        1,
        1,
        [
          1,
          0,
          3
        ],
        [
          0
        ],
        "Benz automobilja és Bánki–Csonka porlasztója a motoros közlekedést fejlesztette."
      ],
      [
        "Futószalag bevezetése",
        "Egységes részfeladatokra bontod az összeszerelést.",
        1,
        1,
        [
          0,
          3,
          1
        ],
        [
          2
        ],
        "1913: Ford mozgó futószalagja csökkentette a gyártási időt."
      ],
      [
        "Telefonos kapcsolatok",
        "Gyorsabbá teszed a beszállítók és vevők elérését.",
        1,
        1,
        [
          0,
          0,
          2
        ],
        [],
        "A telefon és a telefonközpont gyorsította az információáramlást."
      ],
      [
        "Vegyipari együttműködés",
        "Új anyagok és gyártási eljárások jelennek meg.",
        1,
        1,
        [
          2,
          1,
          0
        ],
        [
          0
        ],
        "A műtrágya, színezékek és gyógyszerek a vegyipar fejlődését mutatták."
      ],
      [
        "Régi gépek továbbértékesítése",
        "Pénzt szerzel, de átmenetileg visszaesik a termelés.",
        1,
        -2,
        [
          0,
          -1,
          0
        ],
        [],
        "A korszerűsítés beruházást és a régi berendezések kiváltását igényelte."
      ]
    ]
  },
  "rakosi": {
    "name": "Az elhallgatott krónika",
    "brief": "1953: az időrepedés elnyelte a diktatúra dokumentumait. Időőrként állíts össze bizonyítékokon alapuló történelmi jelentést a hatalomról, az elnyomásról és a gazdaságról.",
    "metrics": [
      "Pártállam bizonyítékai",
      "Terror bizonyítékai",
      "Gazdasági bizonyítékok"
    ],
    "actions": [
      [
        "Pártiratok feltárása",
        "Az MDP létrejöttét és az alkotmányt vizsgálod.",
        1,
        1,
        [
          3,
          0,
          0
        ],
        [],
        "1948: MDP; 1949: szovjet mintájú alkotmány."
      ],
      [
        "Propaganda összehasonlítása",
        "A személyi kultuszt összeveted a pártiratokkal.",
        1,
        1,
        [
          2,
          0,
          0
        ],
        [
          0
        ],
        "A személyi kultusz a pártvezető feltétlen tekintélyét építette."
      ],
      [
        "ÁVH-iratok elemzése",
        "Az önkényes letartóztatásokat és internálásokat dokumentálod.",
        1,
        2,
        [
          0,
          3,
          0
        ],
        [],
        "Az ÁVH a politikai terror eszköze volt."
      ],
      [
        "Koncepciós perek iratai",
        "Rajk és Mindszenty ügyét a pártállam működésével kapcsolod össze.",
        1,
        1,
        [
          1,
          2,
          0
        ],
        [
          0
        ],
        "A koncepciós perek koholt vádakra és politikailag meghatározott ítéletekre épültek."
      ],
      [
        "Nehézipari terv vizsgálata",
        "A sztálinvárosi beruházást és az áruhiányt elemzed.",
        1,
        1,
        [
          0,
          0,
          3
        ],
        [],
        "Az első ötéves terv az erőltetett nehézipart részesítette előnyben."
      ],
      [
        "Paraszti beszámolók",
        "A beszolgáltatást, kuláküldözést és téeszesítést dokumentálod.",
        1,
        1,
        [
          0,
          1,
          2
        ],
        [],
        "A kényszerű téeszesítés és beszolgáltatás súlyos terheket rótt a parasztságra."
      ],
      [
        "Recski és kitelepítési iratok",
        "A fogva tartás és a kitelepítések következményeit rögzíted.",
        1,
        1,
        [
          0,
          2,
          0
        ],
        [
          2
        ],
        "Recsk 1950–1953 között működött; 1951-ben tömeges kitelepítések történtek."
      ],
      [
        "Anyagok rendszerezése",
        "Kevesebb irattári kapacitást használsz, de időt veszítesz.",
        1,
        -2,
        [
          0,
          0,
          0
        ],
        [],
        "A történelmi források rendszerezése segíti a bizonyítékok ellenőrzését."
      ]
    ]
  }
};
const ROLES = [
  {
    "name": "Krónikás",
    "icon": "⌁",
    "power": "Elemzés",
    "desc": "Egyszer kiválaszthatsz egy elérhető műveletet, amely nem kerül időbe. Akkor hasznos, ha szűkös az idő.",
    "kind": "time"
  },
  {
    "name": "Futár",
    "icon": "➶",
    "power": "Időugrás",
    "desc": "Egyszer 2 időegységet visszatölthetsz. Akkor hasznos, ha több műveletre van szükséged.",
    "kind": "extra"
  },
  {
    "name": "Őrszem",
    "icon": "◈",
    "power": "Tartalék",
    "desc": "Egyszer 3 erőforrást visszatölthetsz. Akkor hasznos, ha elfogy a készleted.",
    "kind": "stock"
  }
];

const SAVE_KEY="idoorok_save_v1", order=["varos","karoly","ujranepesules","ipari2","rakosi"], GOAL=4, INITIAL_TIME=7, INITIAL_STOCK=6;
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function readSave(){try{const s=JSON.parse(localStorage.getItem(SAVE_KEY))||{};return {xp:Number.isFinite(s.xp)?s.xp:0,relics:[...new Set((Array.isArray(s.relics)?s.relics:[]).filter(x=>order.includes(x)))],cleared:Array.isArray(s.cleared)?s.cleared:[]}}catch{return{xp:0,relics:[],cleared:[]}}}
let save=readSave(), run=null;
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch{}}
function show(id){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===id));window.scrollTo(0,0)}
function home(){run=null;const n=save.relics.length;$("hud-xp").textContent=save.xp;$("hud-relics").textContent=n+"/5";$("campaign-count").textContent=n+" / 5";$("campaign-message").textContent=n===5?"A krónika helyreállt! Újrajátszhatod a küldetéseket.":"Minden megoldott küldetés egy emléket állít helyre.";$("campaign-progress").style.width=n*20+"%";$("relic-track").innerHTML=order.map(id=>'<span class="'+(save.relics.includes(id)?"collected":"")+'">'+(save.relics.includes(id)?"◆":"◇")+'</span>').join("");$("topics-grid").innerHTML=order.map((id,i)=>{const t=TOPICS.find(x=>x.id===id);return '<button class="topic-card" data-index="'+String(i+1).padStart(2,"0")+'" data-id="'+id+'"><div class="symbol">'+t.emoji+'</div><div class="era">'+esc(t.era)+'</div><h3>'+esc(t.title)+'</h3><p>'+esc(MISSIONS[id].name)+'</p><div class="card-foot"><span>'+(save.relics.includes(id)?"✓ HELYREÁLLÍTVA":"KÜLDETÉS INDÍTÁSA")+'</span>↗</div></button>'}).join("");document.querySelectorAll(".topic-card").forEach(b=>b.onclick=()=>begin(b.dataset.id));show("view-home")}
function begin(id){const m=MISSIONS[id];run={id,m,role:0,time:INITIAL_TIME,stock:INITIAL_STOCK,values:[0,0,0],done:[],log:[],power:false,armed:false,finished:false,started:false};$("topic-title").textContent=TOPICS.find(t=>t.id===id).title;$("topic-subtitle").textContent=m.brief;$("run-title").textContent=m.name;$("health").textContent="";show("view-game");renderBrief()}
function route(active){$("route").innerHTML=["Eligazítás és szerep","Küldetés végrehajtása","Krónika helyreállítása"].map((x,i)=>'<div class="route-step '+(i===active?"active":i<active?"done":"")+'"><span class="node">'+(i<active?"✓":i+1)+'</span>'+x+'</div>').join("")}
function renderBrief(){route(0);$("role-status").hidden=true;$("journal-text").textContent="A küldetés során itt jelennek meg a történelmi következmények.";$("play-area").innerHTML='<div class="scene-kicker">KÜLDETÉS ELIGAZÍTÁS</div><h2 class="scene-title">'+esc(run.m.name)+'</h2><p class="scene-copy">'+esc(run.m.brief)+'</p><div class="goal-box"><b>Győzelmi feltétel:</b> mindhárom mutatót emeld legalább '+GOAL+' pontra. '+INITIAL_TIME+' időegységgel és '+INITIAL_STOCK+' erőforrással indulsz. A műveletek sorrendjét te választod.</div><h3>Válassz szerepet</h3><div class="role-grid">'+ROLES.map((r,i)=>'<button class="role-card '+(run.role===i?"selected":"")+'" aria-pressed="'+(run.role===i)+'" data-role="'+i+'"><b>'+r.icon+' '+esc(r.name)+'</b><strong>'+esc(r.power)+' · 1 használat</strong><span>'+esc(r.desc)+'</span></button>').join("")+'</div><button class="btn-primary" id="enter">KÜLDETÉS KEZDÉSE →</button>';document.querySelectorAll(".role-card").forEach(b=>b.onclick=()=>{run.role=Number(b.dataset.role);renderBrief();document.querySelector('[data-role="'+run.role+'"]').focus()});$("enter").onclick=()=>{run.started=true;render()}}
function cost(a){return run.armed?0:a[2]}
function available(a,i){return !run.done.includes(i)&&a[5].every(n=>run.done.includes(n))&&run.time>=cost(a)&&run.stock>=a[3]}
function won(){return run.values.every(v=>v>=GOAL)}
function canPower(){return !run.power&&!run.finished}
function usePower(){if(!canPower())return;const kind=ROLES[run.role].kind;if(kind==="time"){run.armed=!run.armed;render();return}run.power=true;if(kind==="extra")run.time+=2;else run.stock+=3;render()}
function perform(i){const a=run.m.actions[i];if(run.finished||!available(a,i))return;run.time-=cost(a);run.stock-=a[3];run.values=run.values.map((v,k)=>Math.max(0,v+a[4][k]));run.done.push(i);run.log.unshift({title:a[0],lesson:a[6]});if(run.armed){run.power=true;run.armed=false}if(won())finish(true);else render()}
function reason(a,i){if(run.done.includes(i))return "Végrehajtva";const missing=a[5].filter(n=>!run.done.includes(n));if(missing.length)return "Előfeltétel: "+missing.map(n=>run.m.actions[n][0]).join(", ");if(run.time<cost(a))return "Nincs elég idő";if(run.stock<a[3])return "Nincs elég erőforrás";return "Végrehajtás →"}
function signed(n){return n>0?"+"+n:String(n)}
function side(){route(run.finished?2:1);$("health").textContent="IDŐ "+run.time+"  ·  KÉSZLET "+run.stock;const r=ROLES[run.role];$("role-status").hidden=false;$("role-status").innerHTML='<span>'+r.icon+' '+esc(r.name.toUpperCase())+'</span><p>'+esc(r.power)+' — '+(run.power?"felhasználva":run.armed?"aktiválva a következő műveletre":"elérhető")+'</p>';$("journal-text").innerHTML=run.log.length?'<ul class="evidence-list">'+run.log.map(x=>'<li><b>'+esc(x.title)+'</b><br>'+esc(x.lesson)+'</li>').join("")+'</ul>':"<p>Még nincs összegyűjtött nyom.</p>"}
function render(){side();const r=ROLES[run.role];const actions=run.m.actions;const exhausted=!actions.some((a,i)=>available(a,i));const noRecovery=exhausted&&(run.power|| (r.kind==="time"&&run.armed));if(noRecovery){finish(false);return}
$("play-area").innerHTML='<div class="scene-kicker">SZABAD DÖNTÉSEK / '+run.done.length+' MŰVELET</div><h2 class="scene-title">'+esc(run.m.name)+'</h2><p class="scene-copy">Érd el mindhárom célt a rendelkezésedre álló idő és erőforrás felhasználásával. A műveletek következményeit előre láthatod.</p><div class="resource-grid"><div><span>⧖ Hátralévő idő</span><b>'+run.time+'</b></div><div><span>◈ Erőforrás</span><b>'+run.stock+'</b></div></div><div class="metric-grid">'+run.m.metrics.map((m,i)=>'<div class="metric"><span>'+esc(m)+'</span><b>'+run.values[i]+' / '+GOAL+'</b><div class="map-progress"><span style="width:'+Math.min(100,run.values[i]/GOAL*100)+'%"></span></div></div>').join("")+'</div><div class="power-row"><div><b>'+esc(r.name)+' – '+esc(r.power)+'</b><small>'+esc(run.power?"Már felhasználva":run.armed?"A következő művelet időigénye 0.":r.desc)+'</small></div><button class="btn-secondary" id="power" '+(!canPower()?"disabled":"")+'>'+(run.armed?"MÉGSE":"KÉPESSÉG HASZNÁLATA")+'</button></div>'+(run.log.length?'<div class="feedback" aria-live="polite"><b>'+esc(run.log[0].title)+'</b> · '+esc(run.log[0].lesson)+'</div>':'')+'<h3>Választható műveletek</h3><div class="action-grid">'+actions.map((a,i)=>'<button class="action-card '+(run.done.includes(i)?"completed":"")+'" data-action="'+i+'" '+(available(a,i)?"":"disabled")+'><b>'+esc(a[0])+'</b><p>'+esc(a[1])+'</p><div class="action-cost">⧖ '+cost(a)+' idő · ◈ '+(a[3]<0?"+"+(-a[3])+" készlet":a[3]+" készlet")+'</div><div class="effects">'+a[4].map((v,k)=>v?'<span class="'+(v<0?"negative":"")+'">'+signed(v)+' '+esc(run.m.metrics[k])+'</span>':'').join("")+'</div><small>'+esc(reason(a,i))+'</small></button>').join("")+'</div><div class="scene-actions"><button class="btn-secondary" id="restart">KÜLDETÉS ÚJRAKEZDÉSE</button></div>';document.querySelectorAll("[data-action]").forEach(b=>b.onclick=()=>perform(Number(b.dataset.action)));$("power").onclick=usePower;$("restart").onclick=()=>{if(confirm("Újrakezded a küldetést?"))begin(run.id)}}
function finish(success){if(run.finished)return;run.finished=true;run.armed=false;let reward=0;if(success){if(!save.relics.includes(run.id)){reward=150;save.xp+=reward;save.relics.push(run.id)}if(!save.cleared.includes(run.id))save.cleared.push(run.id);persist();$("hud-xp").textContent=save.xp;$("hud-relics").textContent=save.relics.length+"/5"}side();$("play-area").innerHTML='<div class="ending-card"><div class="end-mark">'+(success?"✦":"◇")+'</div><div class="scene-kicker">'+(success?"EMLÉK HELYREÁLLÍTVA":"A KÜLDETÉS MEGSZAKADT")+'</div><h2 class="scene-title">'+(success?(save.relics.length===5?"A krónika helyreállt!":"A repedés bezárult."):"Elfogytak a lehetőségek.")+'</h2><p class="scene-copy">'+(success?"Elérted mindhárom történelmi célt. Az összegyűjtött bizonyítékok megőrzik a korszak történetét.":"Nem sikerült minden célt elérni. Próbálj más műveleti sorrendet vagy szerepet!")+'</p><div class="reward-line">'+run.m.metrics.map((m,i)=>'<span class="reward">'+esc(m)+' '+run.values[i]+'/'+GOAL+'</span>').join("")+(reward?'<span class="reward">+'+reward+' XP</span>':'')+'</div><h3>A döntéseid történelmi összefüggései</h3><ol class="evidence-list">'+[...run.log].reverse().map(x=>'<li><b>'+esc(x.title)+'</b> – '+esc(x.lesson)+'</li>').join("")+'</ol><div class="scene-actions"><button class="btn-primary" id="finish">'+(success?"VISSZA A KRÓNIKÁHOZ":"ÚJRAPRÓBÁLOM")+' →</button><button class="btn-secondary" id="other">'+(success?"ÚJRAJÁTSZÁS":"VISSZA A KRÓNIKÁHOZ")+'</button></div></div>';$("finish").onclick=()=>success?home():begin(run.id);$("other").onclick=()=>success?begin(run.id):home()}
function leave(){if(run?.started&&!run.finished&&!confirm("Elhagyod a küldetést? A jelenlegi próbálkozás nem lesz mentve."))return;home()}
$("btn-start").onclick=()=>begin(order.find(id=>!save.relics.includes(id))||order[0]);$("btn-home").onclick=leave;$("btn-back").onclick=leave;$("btn-reset").onclick=()=>{if(confirm("Törlöd az összes mentett emléket és XP-t?")){save={xp:0,relics:[],cleared:[]};persist();home()}};home();

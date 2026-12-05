/* =====================================================================
   Cinebox demo. The titles below are fictional and the photos are free
   Unsplash images used as posters. To use real films, replace the MOVIES
   list (poster/backdrop images, synopsis, trailer link `yt` = YouTube id).
   Only use trailers and artwork you have the right to use.
   ===================================================================== */
var P=function(id,w,h){return "https://images.unsplash.com/photo-"+id+"?auto=format&fit=crop&w="+w+"&h="+h+"&q=70"};
var MOVIES=[
 {id:1,t:"Midnight Harvest",y:2025,r:"16+",d:118,g:["Thriller","Drama"],m:97,pop:98,img:"1448375240586-882707db888b",c:["Ada Okoye","Lewis Hart","Zainab Musa"],s:"A farmer’s quiet life unravels when strange lights appear over the fields at midnight. The harvest may cost far more than anyone expects.",f:1},
 {id:2,t:"Neon Horizon",y:2025,r:"13+",d:126,g:["Sci-Fi","Action"],m:95,pop:96,img:"1514565131-fce0801e5785",c:["Kai Rivers","Mina Okafor","Dev Patel-Ross"],s:"In a city that never sleeps, a courier discovers a package that could rewrite the future, and everyone wants it.",f:1},
 {id:3,t:"The Last Lantern",y:2024,r:"PG",d:112,g:["Adventure","Family"],m:94,pop:92,img:"1533154683836-84ea7a0bc310",c:["Tomi Adeyemi","Grace Lin","Oscar Bell"],s:"Three friends set out to relight the last lantern of an ancient castle before the long night begins.",f:1},
 {id:4,t:"Rain City",y:2024,r:"16+",d:109,g:["Crime","Drama"],m:91,pop:88,img:"1519501025264-65ba15a82390",c:["Marcus Hale","Ngozi Eze","Tariq Bell"],s:"A weary detective has one rainy week to solve a case the whole city would rather forget."},
 {id:5,t:"Desert Wolves",y:2023,r:"13+",d:121,g:["Action","Adventure"],m:90,pop:90,img:"1509316785289-025f5b846b35",c:["Sam Cruz","Amara Njoku","Jon Vale"],s:"A team of rescue drivers races across the dunes to reach a stranded convoy before a storm closes in.",f:1},
 {id:6,t:"Summit",y:2025,r:"PG",d:104,g:["Adventure","Drama"],m:93,pop:84,img:"1506905925346-21bda4d32df4",c:["Elena Frost","Ibrahim Sule","Noah Reid"],s:"Two estranged brothers climb the mountain their father never finished, and finally learn to listen."},
 {id:7,t:"Deep Blue",y:2023,r:"PG",d:96,g:["Adventure","Family"],m:89,pop:70,img:"1505118380757-91f5f5632de0",c:["Maya Torres","Chidi Obi","Luca Ferri"],s:"A young marine biologist follows a mysterious song to the deepest edge of the ocean."},
 {id:8,t:"Starfall",y:2025,r:"13+",d:131,g:["Sci-Fi","Drama"],m:96,pop:94,img:"1419242902214-272b3f66ee7a",c:["Ife Bankole","Robert Lang","Yuki Sato"],s:"When a silent signal arrives from deep space, a small observatory team becomes humanity’s last hope.",f:1},
 {id:9,t:"Laugh Track",y:2024,r:"13+",d:98,g:["Comedy"],m:92,pop:86,img:"1529156069898-49953e39b3ac",c:["Bisi Alade","Tony Marsh","Kemi Yusuf"],s:"Five friends, one wedding weekend and a series of very bad ideas. What could possibly go wrong?"},
 {id:10,t:"Road Trip Rescue",y:2023,r:"PG",d:101,g:["Comedy","Adventure"],m:88,pop:78,img:"1494976388531-d1058494cdd8",c:["Femi Cole","Rosa Diaz","Max Brandt"],s:"A broken-down van, a lost puppy and a deadline. This family road trip is anything but boring."},
 {id:11,t:"Sunset Promise",y:2024,r:"PG-13",d:108,g:["Romance","Drama"],m:90,pop:82,img:"1494783367193-149034c05e8f",c:["Lara Mensah","Daniel Kwame","Ines Vega"],s:"Two strangers keep meeting at the same beach every evening, each hiding a reason they can’t stay."},
 {id:12,t:"The Fox & The Moon",y:2025,r:"G",d:92,g:["Family","Animation"],m:95,pop:80,img:"1474511320723-9a56873867b5",c:["Voices of Ola Ray","Mia Chen","Ben Ito"],s:"A curious young fox sets out to bring the moon back to the forest when it vanishes one night."},
 {id:13,t:"Playground Kings",y:2022,r:"G",d:95,g:["Family","Comedy"],m:87,pop:66,img:"1503454537195-1dcabb73ffb9",c:["Chuka Obi","Emma Lowe","Sade Bello"],s:"When the school playground is about to close, a band of kids runs the most fun campaign ever."},
 {id:14,t:"Iron Circuit",y:2024,r:"13+",d:123,g:["Sci-Fi","Action"],m:92,pop:89,img:"1485827404703-89b55fcc595e",c:["Zane Cole","Uche Ajayi","Priya Nair"],s:"A retired engineer reactivates her old robot to stop a rogue machine tearing through the city."},
 {id:15,t:"The Quiet House",y:2025,r:"18+",d:99,g:["Thriller","Horror"],m:86,pop:75,img:"1505635552518-3448ff116af3",c:["Nora Quinn","Jide Alabi","Cole Grant"],s:"A family moves into a perfect home with one rule: never open the door at the end of the hall."},
 {id:16,t:"Final Whistle",y:2023,r:"PG",d:110,g:["Drama","Sports"],m:91,pop:72,img:"1461896836934-ffe607ba8211",c:["Emeka Nwosu","Tara Singh","Joel Pryce"],s:"An underdog youth team gets one last match to save their pitch, their coach and their town."},
 {id:17,t:"Lagos After Dark",y:2025,r:"16+",d:114,g:["Crime","Thriller"],m:94,pop:91,img:"1477959858617-67f85cf4f1df",c:["Tunde Bakare","Amaka Obi","Femi Lawal"],s:"One long night, three strangers and a city alive with secrets. Everyone has something to hide."},
 {id:18,t:"Golden Hour",y:2024,r:"PG-13",d:105,g:["Romance","Comedy"],m:89,pop:74,img:"1516589178581-6cd7833ae3b2",c:["Sola Peters","Ravi Menon","Chloe Hart"],s:"A photographer and a food critic keep running into each other, always at exactly the wrong moment."}
];
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function say(m){var t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(say.t);say.t=setTimeout(function(){t.hidden=true},2200)}
function mv(id){return MOVIES.filter(function(m){return m.id===id})[0]}
function dur(m){return Math.floor(m.d/60)+"h "+(m.d%60)+"m"}
function jget(k,d){try{var v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var list=jget("cb_list",[]),likes=jget("cb_likes",[]);
var byPop=MOVIES.slice().sort(function(a,b){return b.pop-a.pop});

/* ---------- cards + rows ---------- */
function card(m,extra){
  var on=list.indexOf(m.id)>-1;
  return '<button class="card" data-id="'+m.id+'" aria-label="'+esc(m.t)+'"><img src="'+P(m.img,400,600)+'" alt="'+esc(m.t)+' poster" loading="lazy" data-e="🎬"><span class="ct">'+esc(m.t)+'<small>'+m.y+' · '+esc(m.g[0])+'</small></span><span class="ad'+(on?' on':'')+'" data-add="'+m.id+'" role="button" aria-label="'+(on?'Remove from':'Add to')+' My List" tabindex="0">'+(on?'✓':'+')+'</span></button>';
}
function rowHTML(title,items,cls){
  var inner=items.map(function(m,i){return cls==="top10"?'<div class="it"><b class="rk">'+(i+1)+'</b>'+card(m)+'</div>':card(m)}).join("");
  return '<section class="row '+(cls||"")+'"><h2>'+esc(title)+'</h2><div class="rw"><button class="rb l" data-sc="-1" aria-label="Scroll left">‹</button><div class="rs">'+inner+'</div><button class="rb r" data-sc="1" aria-label="Scroll right">›</button></div></section>';
}
function by(genre){return byPop.filter(function(m){return m.g.indexOf(genre)>-1})}
function drawRows(){
  var mine=list.map(mv).filter(Boolean);
  var h=rowHTML("Trending Now",byPop.slice(0,10))+rowHTML("Top 10 Today",byPop.slice(0,10),"top10")+(mine.length?rowHTML("My List",mine):"")+
    rowHTML("Action & Adventure",byPop.filter(function(m){return m.g.indexOf("Action")>-1||m.g.indexOf("Adventure")>-1}))+
    rowHTML("Comedy",by("Comedy"))+rowHTML("Drama & Romance",byPop.filter(function(m){return m.g.indexOf("Drama")>-1||m.g.indexOf("Romance")>-1}))+
    rowHTML("Sci-Fi",by("Sci-Fi"))+rowHTML("Family & Animation",byPop.filter(function(m){return m.g.indexOf("Family")>-1||m.g.indexOf("Animation")>-1}))+
    rowHTML("Thrillers & Mystery",byPop.filter(function(m){return m.g.indexOf("Thriller")>-1||m.g.indexOf("Crime")>-1||m.g.indexOf("Horror")>-1}));
  $("rows").innerHTML=h;
}

/* ---------- hero ---------- */
var feat=MOVIES.filter(function(m){return m.f}),hi=0,ht=null;
function metaHTML(m){return '<span class="m">'+m.m+'% Match</span><span>'+m.y+'</span><span class="rt">'+esc(m.r)+'</span><span>'+dur(m)+'</span>'}
function setHero(i){
  hi=(i+feat.length)%feat.length;var m=feat[hi],img=$("hImg");img.classList.add("fade");
  setTimeout(function(){img.src=P(m.img,1600,900);img.alt=m.t+" backdrop";img.classList.remove("fade")},220);
  $("hTitle").textContent=m.t;$("hMeta").innerHTML=metaHTML(m);$("hSyn").textContent=m.s;$("hTag").textContent="★ FEATURED · "+m.g.join(" · ").toUpperCase();
  $("hDots").innerHTML=feat.map(function(x,k){return '<i data-h="'+k+'" class="'+(k===hi?'on':'')+'" role="button" aria-label="Show '+esc(x.t)+'"></i>'}).join("");
}
function heroTimer(){clearInterval(ht);ht=setInterval(function(){setHero(hi+1)},7000)}
$("hDots").addEventListener("click",function(e){var d=e.target.closest("[data-h]");if(d){setHero(+d.dataset.h);heroTimer()}});
$("hPlay").onclick=function(){play(feat[hi].id)};$("hInfo").onclick=function(){openDetails(feat[hi].id)};

/* ---------- browse ---------- */
var GENRES=["All"].concat(MOVIES.reduce(function(a,m){m.g.forEach(function(g){if(a.indexOf(g)<0)a.push(g)});return a},[]).sort());
var gen="All";
function drawBrowse(){
  $("chips").innerHTML=GENRES.map(function(g){return '<button class="chip'+(g===gen?' on':'')+'" data-g="'+g+'">'+g+'</button>'}).join("");
  var q=$("q").value.trim().toLowerCase(),s=$("sort").value;
  var l=MOVIES.filter(function(m){return (gen==="All"||m.g.indexOf(gen)>-1)&&(!q||(m.t+" "+m.g.join(" ")+" "+m.c.join(" ")+" "+m.s).toLowerCase().indexOf(q)>-1)});
  if(s==="pop")l.sort(function(a,b){return b.pop-a.pop});if(s==="new")l.sort(function(a,b){return b.y-a.y||b.pop-a.pop});
  if(s==="rate")l.sort(function(a,b){return b.m-a.m});if(s==="az")l.sort(function(a,b){return a.t.localeCompare(b.t)});
  $("grid").innerHTML=l.length?l.map(card).join(""):'<div class="empty">No movies match your search. Try another title, genre or actor.</div>';
}
$("chips").addEventListener("click",function(e){var c=e.target.closest("[data-g]");if(c){gen=c.dataset.g;drawBrowse()}});
$("q").addEventListener("input",drawBrowse);$("sort").addEventListener("change",drawBrowse);
function drawList(){var l=list.map(mv).filter(Boolean);
  $("listGrid").innerHTML=l.length?l.map(card).join(""):'<div class="empty">Your list is empty. Tap the + on any movie to save it here.<br><br><a class="btn" href="#browse">Browse movies</a></div>'}
function refresh(){drawRows();drawBrowse();drawList()}

/* ---------- list + likes ---------- */
function toggleList(id){var i=list.indexOf(id);if(i>-1){list.splice(i,1);say("Removed from My List")}else{list.push(id);say("Added to My List")}jset("cb_list",list);refresh();if(cur)paintDetailBtns()}

/* ---------- details modal ---------- */
var cur=null;
function paintDetailBtns(){var on=list.indexOf(cur)>-1;$("dList").textContent=on?"✓ In My List":"+ My List";$("dLike").classList.toggle("on",likes.indexOf(cur)>-1)}
function openDetails(id){
  var m=mv(id);cur=id;$("dImg").src=P(m.img,1200,675);$("dImg").alt=m.t+" backdrop";$("dTitle").textContent=m.t;$("dMeta").innerHTML=metaHTML(m);$("dSyn").textContent=m.s;
  $("dCast").textContent=m.c.join(", ");$("dGen").textContent=m.g.join(", ");paintDetailBtns();$("dm").hidden=false;document.body.style.overflow="hidden";
}
function closeDetails(){$("dm").hidden=true;cur=null;document.body.style.overflow=""}
$("dx").onclick=closeDetails;$("dm").addEventListener("click",function(e){if(e.target===$("dm"))closeDetails()});
$("dList").onclick=function(){toggleList(cur)};
$("dLike").onclick=function(){var i=likes.indexOf(cur);if(i>-1)likes.splice(i,1);else likes.push(cur);jset("cb_likes",likes);paintDetailBtns();say(i>-1?"Like removed":"Thanks! We’ll suggest more like this")};
$("dPlay").onclick=function(){var id=cur;closeDetails();play(id)};

/* ---------- player (simulated; opens a trailer link if the movie has `yt`) ---------- */
var pm=null,pos=0,pt=null,playing=false;
function fmt(s){s=Math.floor(s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+":"+String(m).padStart(2,"0"):m)+":"+String(x).padStart(2,"0")}
function paintPlayer(){var tot=pm.d*60;$("seek").value=Math.round(pos/tot*1000);$("pt").textContent=fmt(pos)+" / "+fmt(tot);$("pp").textContent=playing?"❚❚":"▶"}
function play(id){
  var m=mv(id);if(m.yt){window.open("https://www.youtube.com/watch?v="+encodeURIComponent(m.yt),"_blank","noopener");return}
  pm=m;pos=0;playing=true;$("pImg").src=P(m.img,1600,900);$("pTitle").textContent=m.t;
  $("pNote").textContent="Demo player. Add a trailer link (yt) to a movie in script.js to open a real trailer.";
  $("pl").hidden=false;document.body.style.overflow="hidden";paintPlayer();clearInterval(pt);
  pt=setInterval(function(){if(playing){pos+=30;if(pos>=pm.d*60){pos=pm.d*60;playing=false}paintPlayer()}},1000);
}
function closePlayer(){clearInterval(pt);$("pl").hidden=true;playing=false;document.body.style.overflow=$("dm").hidden?"":"hidden"}
$("px").onclick=closePlayer;$("pp").onclick=function(){playing=!playing;if(pm&&pos>=pm.d*60)pos=0;paintPlayer()};
$("seek").addEventListener("input",function(){pos=$("seek").value/1000*pm.d*60;paintPlayer()});

/* ---------- global clicks + keys ---------- */
document.addEventListener("click",function(e){
  var t=e.target,b;
  if(b=t.closest("[data-add]")){e.stopPropagation();e.preventDefault();toggleList(+b.dataset.add);return}
  if(b=t.closest(".card")){openDetails(+b.dataset.id);return}
  if(b=t.closest("[data-sc]")){var rs=b.parentNode.querySelector(".rs");rs.scrollBy({left:+b.dataset.sc*rs.clientWidth*.85,behavior:"smooth"});return}
  if(nav.classList.contains("open")&&!t.closest("#nav"))closeNav();
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){if(!$("pl").hidden)closePlayer();else if(!$("dm").hidden)closeDetails();else closeNav()}
  if((e.key==="Enter"||e.key===" ")&&e.target.dataset&&e.target.dataset.add){e.preventDefault();toggleList(+e.target.dataset.add)}
});

/* ---------- contact, images, header, menu, routing ---------- */
$("cs").onclick=function(){location.href="mailto:hello@cinebox.example?subject="+encodeURIComponent("Message from "+($("cn").value||"website"))+"&body="+encodeURIComponent($("ct").value)};
document.addEventListener("error",function(e){
  var im=e.target;if(im.tagName!=="IMG"||im.dataset.failed)return;im.dataset.failed=1;
  im.src="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#272b40"/><stop offset="1" stop-color="#12141f"/></linearGradient></defs><rect width="400" height="600" fill="url(#g)"/><text x="200" y="330" font-size="110" text-anchor="middle">'+(im.dataset.e||"🎬")+'</text></svg>');
},true);
window.addEventListener("scroll",function(){$("hd").classList.toggle("solid",window.scrollY>40)},{passive:true});
var bg=$("bg"),nav=$("nav");
function closeNav(){nav.classList.remove("open");bg.classList.remove("open");bg.setAttribute("aria-expanded","false");document.body.classList.remove("menu-open")}
bg.onclick=function(e){e.stopPropagation();var o=nav.classList.toggle("open");bg.classList.toggle("open",o);document.body.classList.toggle("menu-open",o);bg.setAttribute("aria-expanded",o)};
window.addEventListener("resize",function(){if(window.innerWidth>820)closeNav()});
function route(){
  var p=(location.hash||"#home").slice(1);if(["home","browse","mylist","about","contact"].indexOf(p)<0)p="home";
  document.body.dataset.page=p;document.querySelectorAll("nav.links a").forEach(function(a){a.classList.toggle("on",a.dataset.p===p)});
  closeNav();window.scrollTo(0,0);$("hd").classList.toggle("solid",p!=="home");if(p==="browse"&&window.innerWidth>820)setTimeout(function(){$("q").focus({preventScroll:true})},50);
}
window.addEventListener("hashchange",route);
$("yr").textContent=new Date().getFullYear();
refresh();setHero(0);heroTimer();route();
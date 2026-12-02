const events = [
 {id:1,title:"Campus Fest 2026",category:"Cultural",date:"2026-11-24",time:"10:00 AM",place:"Main Auditorium",desc:"A full-day celebration of music, arts, food and student talent.",icon:"🎤",color:"rose"},
 {id:2,title:"CodeSprint Hackathon",category:"Technology",date:"2026-12-05",time:"9:00 AM",place:"Innovation Lab",desc:"Build, pitch and prototype solutions with a team in 24 hours.",icon:"💻",color:"blue"},
 {id:3,title:"Future Careers Summit",category:"Career",date:"2026-12-10",time:"11:00 AM",place:"Seminar Hall",desc:"Meet recruiters, alumni and industry mentors for career guidance.",icon:"🚀",color:"gold"},
 {id:4,title:"Inter-College Football",category:"Sports",date:"2026-12-13",time:"4:00 PM",place:"College Ground",desc:"Cheer for our team in the annual inter-college championship.",icon:"⚽",color:"green"},
 {id:5,title:"UI/UX Design Workshop",category:"Workshop",date:"2026-12-17",time:"2:00 PM",place:"Design Studio",desc:"A practical workshop on user research, wireframes and prototypes.",icon:"🎨",color:"purple"},
 {id:6,title:"Open Mic Night",category:"Cultural",date:"2026-12-20",time:"6:00 PM",place:"Amphitheatre",desc:"Poetry, comedy, music and stories by students for students.",icon:"🎙️",color:"orange"}
];

const $ = s => document.querySelector(s);
function moneyDate(date){ return new Date(date+"T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short"}); }
function eventCard(e){
 return `<article class="event-tile"><div class="tile-art ${e.color}"><span>${e.icon}</span><b>${e.category}</b></div><div class="tile-body"><div class="date-pill"><strong>${moneyDate(e.date).split(" ")[0]}</strong><span>${moneyDate(e.date).split(" ")[1]}</span></div><div class="tile-info"><h3>${e.title}</h3><p>${e.desc}</p><small>🕐 ${e.time} &nbsp; • &nbsp; 📍 ${e.place}</small><a class="text-link" href="register.html?event=${e.id}">Register →</a></div></div></article>`;
}
function renderHome(){ const el=$("#homeEvents"); if(el) el.innerHTML=events.slice(0,3).map(eventCard).join(""); }
function renderEvents(){
 const el=$("#eventList"); if(!el)return;
 const q=($("#eventSearch")?.value||"").toLowerCase(), cat=$("#categoryFilter")?.value||"all";
 let list=events.filter(e=>(cat==="all"||e.category===cat)&&(e.title+" "+e.desc).toLowerCase().includes(q));
 $("#resultCount").textContent=`${list.length} event${list.length!==1?"s":""} found`;
 el.innerHTML=list.length?list.map(eventCard).join(""):`<div class="empty"><div>🔎</div><h3>No events found</h3><p>Try a different search or category.</p></div>`;
}
function fillRegistration(){
 const select=$("#eventSelect"); if(!select)return;
 const params=new URLSearchParams(location.search), chosen=params.get("event");
 select.innerHTML='<option value="">Select an event</option>'+events.map(e=>`<option value="${e.id}" ${String(e.id)===chosen?"selected":""}>${e.title} — ${moneyDate(e.date)}</option>`).join("");
 if(chosen){ const e=events.find(x=>x.id==chosen); if(e){$("#registerTitle").textContent=`Register for ${e.title}`;$("#registerMeta").textContent=`${moneyDate(e.date)} • ${e.time} • ${e.place}`;}}
}
function registerEvent(ev){
 ev.preventDefault();
 const data={name:$("#studentName").value,email:$("#studentEmail").value,id:$("#studentId").value,department:$("#department").value,year:$("#year").value,eventId:$("#eventSelect").value,message:$("#message").value,createdAt:new Date().toISOString()};
 const list=JSON.parse(localStorage.getItem("registrations")||"[]"); list.push(data); localStorage.setItem("registrations",JSON.stringify(list));
 $("#toast").textContent="✓ Registration confirmed! Your seat is reserved."; $("#toast").classList.add("show");
 ev.target.reset(); setTimeout(()=>location.href="events.html",1800);
}
function login(ev){ev.preventDefault();localStorage.setItem("loggedIn","true");$("#toast").textContent="✓ Login successful. Welcome back!";$("#toast").classList.add("show");setTimeout(()=>location.href="index.html",1200);}
function demoLogin(){localStorage.setItem("loggedIn","true");location.href="index.html";}
function subscribe(ev){ev.preventDefault();$("#toast").textContent="✓ Thanks! You're subscribed to campus updates.";$("#toast").classList.add("show");ev.target.reset();}
function contactSubmit(ev){ev.preventDefault();$("#toast").textContent="✓ Message sent successfully. We'll get back to you soon.";$("#toast").classList.add("show");ev.target.reset();}
function toggleMenu(){document.getElementById("mainNav").classList.toggle("open");}
document.addEventListener("DOMContentLoaded",()=>{renderHome();renderEvents();fillRegistration();});

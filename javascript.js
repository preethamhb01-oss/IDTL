// EcoPerks local browser demo. Not a production authentication system.
function initEcoPerks() {
  const get = (key, fallback) => { try { return JSON.parse(localStorage.getItem("eco_"+key)) ?? fallback; } catch { return fallback; } };
  const save = (key, value) => localStorage.setItem("eco_"+key, JSON.stringify(value));
  const page = location.pathname.split("/").pop();
  const reports = get("reports", []);
  const points = () => get("points", 0);
  const logout = () => { ["loggedIn","userRole","userID","studentID","studentName"].forEach(k=>localStorage.removeItem(k)); location.href="index.html"; };
  document.querySelectorAll("a").forEach(a=>{ if(a.textContent.trim().toLowerCase()==="logout") a.addEventListener("click", e=>{e.preventDefault();logout();}); });
  const role = localStorage.getItem("userRole");
  const protectedPages = {"dashboard.html":"student","submit.html":"student","admin.html":"admin","staff.html":"staff"};
  if(protectedPages[page] && (localStorage.getItem("loggedIn")!=="true" || role!==protectedPages[page])) { location.href="login.html"; return; }
  if(page==="submit.html") {
    const form=document.querySelector(".waste-form");
    form.querySelectorAll("input,select").forEach(el=>el.required=true);
    form.addEventListener("submit",e=>{
      e.preventDefault();
      const type=form.querySelector("select").value, bin=form.querySelector('input[type="text"]').value.trim();
      if(type==="Select waste type" || !bin) return alert("Select waste type and enter a dustbin ID.");
      const list=get("reports",[]);
      list.push({id:Date.now(),type,bin,status:"Pending",date:new Date().toISOString()});
      save("reports",list);
      alert("Submitted for staff verification. Photos are not stored in this local demo.");
      location.href="dashboard.html";
    });
  }
  if(page==="staff.html") {
    const panel=document.querySelector(".panel");
    panel.querySelectorAll(".report").forEach(el=>el.remove());
    if(!reports.length) { const p=document.createElement("p");p.textContent="No submitted reports yet.";panel.append(p); }
    reports.forEach(r=>{
      const row=document.createElement("div");row.className="report";
      const label=document.createElement("strong");label.textContent=r.bin+" — "+r.type+" ("+r.status+")";row.append(label);
      if(r.status==="Pending") {
        const btn=document.createElement("button");btn.className="btn primary";btn.textContent="Mark Cleaned";
        btn.onclick=()=>{const list=get("reports",[]);const item=list.find(x=>x.id===r.id);if(item && item.status==="Pending"){item.status="Cleaned";save("reports",list);save("points",points()+15);}location.reload();};row.append(btn);
      }
      panel.append(row);
    });
  }
  if(page==="dashboard.html") {
    const name=document.querySelector(".welcome h1 strong");if(name) name.textContent=localStorage.getItem("studentName")||"Student";
    const cards=document.querySelectorAll(".stat-card h2");
    if(cards[0]) cards[0].textContent=points();
    if(cards[1]) cards[1].textContent=reports.length;
    if(cards[2]) cards[2].textContent="—";
    if(cards[3]) cards[3].textContent="—";
    const panel=document.querySelector(".dashboard-grid .panel");
    panel.querySelectorAll(".activity").forEach(el=>el.remove());
    reports.slice().reverse().forEach(r=>{const p=document.createElement("p");p.textContent=r.type+" · "+r.bin+" · "+r.status;panel.append(p);});
  }
  if(page==="rewards.html") {
    const balance=document.querySelector(".reward-balance h1");
    const refresh=()=>{balance.textContent=points()+" 🌱";};refresh();
    const costs=[1000,2000,3000,5000];
    document.querySelectorAll(".reward-card button").forEach((btn,i)=>btn.addEventListener("click",()=>{
      if(role!=="student" || localStorage.getItem("loggedIn")!=="true") return alert("Please log in as a student.");
      if(points()<costs[i]) return alert("Not enough EcoPoints.");
      if(confirm("Redeem this reward for "+costs[i]+" points?")){save("points",points()-costs[i]);refresh();alert("Demo reward redeemed.");}
    }));
  }
  if(page==="admin.html") {
    const cards=document.querySelectorAll(".stat-card h2");
    if(cards[0]) cards[0].textContent="1";
    if(cards[1]) cards[1].textContent=reports.length;
    if(cards[2]) cards[2].textContent=points();
  }
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initEcoPerks); else initEcoPerks();

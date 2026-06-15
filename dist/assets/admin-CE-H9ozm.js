import"./style-LsdK3oXS.js";import{a as _,b as C,c as b,d as N,i as q,l as H,e as O}from"./api-Bak6rELS.js";let s=[],o=[],r=[],E=null,L=null;const R=[{_id:"1",title:"Urban Rhythm Reel",category:"reels",createdAt:"2024-06-01"},{_id:"2",title:"Product Launch",category:"reels",createdAt:"2024-05-15"},{_id:"3",title:"Travel Vlog Kerala",category:"video",createdAt:"2024-04-20"}],j=[{_id:"1",title:"Adobe Premiere Pro",issuer:"Adobe",date:"2024-06-15"},{_id:"2",title:"DaVinci Resolve",issuer:"Blackmagic",date:"2024-03-10"}],F=[{_id:"1",degree:"B.Sc. Media",institution:"Christ University",year:"2021-2024"},{_id:"2",degree:"Diploma Film Editing",institution:"L.V. Prasad Academy",year:"2023"}];async function V(){Z(),await A()}function Z(){var e,a,n,i,d,m,g;const t=document.querySelectorAll("#dashboard-tabs .admin-tab");t.forEach(f=>{f.addEventListener("click",()=>{t.forEach(c=>c.classList.remove("active")),f.classList.add("active");const w=f.dataset.tab;document.querySelectorAll("#section-dashboard .tab-content").forEach(c=>{c.style.display=c.id===`tab-${w}`?"":"none",c.classList.toggle("active",c.id===`tab-${w}`)})})}),(e=document.getElementById("add-work-btn"))==null||e.addEventListener("click",()=>v("work")),(a=document.getElementById("add-cert-btn"))==null||a.addEventListener("click",()=>v("certificate")),(n=document.getElementById("add-edu-btn"))==null||n.addEventListener("click",()=>v("education")),(i=document.getElementById("modal-close"))==null||i.addEventListener("click",y),(d=document.getElementById("modal-cancel-btn"))==null||d.addEventListener("click",y),(m=document.getElementById("admin-modal"))==null||m.addEventListener("click",f=>{f.target.id==="admin-modal"&&y()}),(g=document.getElementById("modal-form"))==null||g.addEventListener("submit",X)}async function A(){await Promise.all([U(),z(),W()]),K()}async function U(){try{const t=await b("/works");s=Array.isArray(t)?t:t.works||[]}catch{s=R}Y()}async function z(){try{const t=await b("/certificates");o=Array.isArray(t)?t:t.certificates||[]}catch{o=j}G()}async function W(){try{const t=await b("/education");r=Array.isArray(t)?t:t.education||[]}catch{r=F}J()}function K(){const t=document.getElementById("stat-works"),e=document.getElementById("stat-certs");t&&(t.textContent=s.length),e&&(e.textContent=o.length)}function Y(){const t=document.getElementById("works-table-body");if(t){if(s.length===0){t.innerHTML='<tr><td colspan="4" style="text-align:center;padding:2rem;color:var(--text-muted);">No works found</td></tr>';return}t.innerHTML=s.map(e=>{const a=e.createdAt?new Date(e.createdAt).toLocaleDateString():"—";return`
      <tr>
        <td>${e.title}</td>
        <td><span class="badge badge-completed">${e.category||"—"}</span></td>
        <td>${a}</td>
        <td>
          <div class="table-actions">
            <button class="table-btn table-btn-edit" data-type="work" data-id="${e._id}">Edit</button>
            <button class="table-btn table-btn-delete" data-type="work" data-id="${e._id}">Delete</button>
          </div>
        </td>
      </tr>
    `}).join(""),I(t)}}function G(){const t=document.getElementById("certs-table-body");if(t){if(o.length===0){t.innerHTML='<tr><td colspan="4" style="text-align:center;padding:2rem;color:var(--text-muted);">No certificates found</td></tr>';return}t.innerHTML=o.map(e=>{const a=e.date?new Date(e.date).toLocaleDateString():"—";return`
      <tr>
        <td>${e.title}</td>
        <td>${e.issuer||"—"}</td>
        <td>${a}</td>
        <td>
          <div class="table-actions">
            <button class="table-btn table-btn-edit" data-type="certificate" data-id="${e._id}">Edit</button>
            <button class="table-btn table-btn-delete" data-type="certificate" data-id="${e._id}">Delete</button>
          </div>
        </td>
      </tr>
    `}).join(""),I(t)}}function J(){const t=document.getElementById("edu-table-body");if(t){if(r.length===0){t.innerHTML='<tr><td colspan="4" style="text-align:center;padding:2rem;color:var(--text-muted);">No education entries found</td></tr>';return}t.innerHTML=r.map(e=>`
    <tr>
      <td>${e.degree}</td>
      <td>${e.institution||"—"}</td>
      <td>${e.year||"—"}</td>
      <td>
        <div class="table-actions">
          <button class="table-btn table-btn-edit" data-type="education" data-id="${e._id}">Edit</button>
          <button class="table-btn table-btn-delete" data-type="education" data-id="${e._id}">Delete</button>
        </div>
      </td>
    </tr>
  `).join(""),I(t)}}function I(t){t.querySelectorAll(".table-btn-edit").forEach(e=>{e.addEventListener("click",()=>{const{type:a,id:n}=e.dataset,i=tt(a,n);i&&v(a,i)})}),t.querySelectorAll(".table-btn-delete").forEach(e=>{e.addEventListener("click",async()=>{const{type:a,id:n}=e.dataset;if(!confirm("Are you sure you want to delete this item?"))return;const i=T(a);try{await N(`${i}/${n}`)}catch{console.warn("Delete failed (API might be offline)")}et(a,n),A()})})}function v(t,e=null){L=t,E=e;const a=document.getElementById("admin-modal"),n=document.getElementById("modal-title"),i=document.getElementById("modal-fields");n.textContent=e?`Edit ${B(t)}`:`Add ${B(t)}`,i.innerHTML=Q(t,e),a.classList.add("active")}function y(){document.getElementById("admin-modal").classList.remove("active"),E=null,L=null}function Q(t,e={}){switch(t){case"work":return`
        <div class="form-group">
          <label class="form-label">Title</label>
          <input type="text" class="form-input" name="title" value="${e.title||""}" required />
        </div>
        <div class="form-group">
          <label class="form-label">Category</label>
          <select class="form-select" name="category" required>
            <option value="reels" ${e.category==="reels"?"selected":""}>Reels</option>
            <option value="video" ${e.category==="video"?"selected":""}>Video</option>
            <option value="audio" ${e.category==="audio"?"selected":""}>Audio</option>
            <option value="motion" ${e.category==="motion"?"selected":""}>Motion</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea class="form-textarea" name="description" rows="3">${e.description||""}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Thumbnail URL</label>
          <input type="url" class="form-input" name="thumbnail" value="${e.thumbnail||""}" />
        </div>
      `;case"certificate":return`
        <div class="form-group">
          <label class="form-label">Title</label>
          <input type="text" class="form-input" name="title" value="${e.title||""}" required />
        </div>
        <div class="form-group">
          <label class="form-label">Issuer</label>
          <input type="text" class="form-input" name="issuer" value="${e.issuer||""}" />
        </div>
        <div class="form-group">
          <label class="form-label">Date</label>
          <input type="date" class="form-input" name="date" value="${e.date?e.date.split("T")[0]:""}" />
        </div>
        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea class="form-textarea" name="description" rows="3">${e.description||""}</textarea>
        </div>
      `;case"education":return`
        <div class="form-group">
          <label class="form-label">Degree / Program</label>
          <input type="text" class="form-input" name="degree" value="${e.degree||""}" required />
        </div>
        <div class="form-group">
          <label class="form-label">Institution</label>
          <input type="text" class="form-input" name="institution" value="${e.institution||""}" />
        </div>
        <div class="form-group">
          <label class="form-label">Year</label>
          <input type="text" class="form-input" name="year" value="${e.year||""}" placeholder="e.g. 2021 – 2024" />
        </div>
        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea class="form-textarea" name="description" rows="3">${e.description||""}</textarea>
        </div>
      `;default:return""}}async function X(t){t.preventDefault();const e=t.target,a=new FormData(e),n=Object.fromEntries(a),i=T(L);try{E?await _(`${i}/${E._id}`,n):await C(i,n)}catch(d){console.warn("Save failed (API might be offline):",d.message)}y(),await A()}function T(t){return{work:"/works",certificate:"/certificates",education:"/education"}[t]||"/"}function tt(t,e){return({work:s,certificate:o,education:r}[t]||[]).find(n=>n._id===e)}function et(t,e){t==="work"&&(s=s.filter(a=>a._id!==e)),t==="certificate"&&(o=o.filter(a=>a._id!==e)),t==="education"&&(r=r.filter(a=>a._id!==e))}function B(t){return t.charAt(0).toUpperCase()+t.slice(1)}let l=[],p=[],h="all";const at=[{_id:"b1",customerName:"Arjun Patel",customerEmail:"arjun@example.com",service:"Impressive Reels Editing",date:"2024-07-15",time:"10:00 AM",amount:500,status:"confirmed",description:"Instagram reel for new clothing brand launch.",customerPhone:"+91 98765 43210",createdAt:"2024-07-01T10:00:00Z"},{_id:"b2",customerName:"Priya Sharma",customerEmail:"priya@example.com",service:"Audio Mixing - Advanced",date:"2024-07-18",time:"2:30 PM",amount:500,status:"pending",description:"Mix and master for upcoming EP release, 5 tracks.",customerPhone:"+91 87654 32109",createdAt:"2024-07-05T14:00:00Z"},{_id:"b3",customerName:"Vikram Rao",customerEmail:"vikram@example.com",service:"Premium Impressive Reels",date:"2024-07-10",time:"4:00 PM",amount:600,status:"completed",description:"YouTube shorts series for tech channel.",customerPhone:"+91 76543 21098",createdAt:"2024-06-28T09:00:00Z"},{_id:"b4",customerName:"Meera Nair",customerEmail:"meera@example.com",service:"Normal Reels Editing",date:"2024-07-20",time:"11:30 AM",amount:400,status:"pending",description:"Cooking reel for Instagram.",customerPhone:"+91 65432 10987",createdAt:"2024-07-08T11:00:00Z"}],nt=[{_id:"p1",customerName:"Arjun Patel",amount:500,status:"paid",razorpayOrderId:"order_test_a1b2c3d4e5f6",createdAt:"2024-07-01T10:05:00Z"},{_id:"p2",customerName:"Vikram Rao",amount:600,status:"paid",razorpayOrderId:"order_test_g7h8i9j0k1l2",createdAt:"2024-06-28T09:10:00Z"}];async function it(){st(),ot(),rt(),await D(),setInterval(D,5e3)}function st(){const t=document.querySelectorAll("#bookings-tabs .admin-tab");t.forEach(e=>{e.addEventListener("click",()=>{t.forEach(n=>n.classList.remove("active")),e.classList.add("active");const a=e.dataset.tab;document.querySelectorAll("#section-bookings .tab-content").forEach(n=>{n.style.display=n.id===`tab-${a}`?"":"none",n.classList.toggle("active",n.id===`tab-${a}`)})})})}function ot(){const t=document.getElementById("booking-filters");t&&t.addEventListener("click",e=>{const a=e.target.closest(".filter-btn");a&&(t.querySelectorAll(".filter-btn").forEach(n=>n.classList.remove("active")),a.classList.add("active"),h=a.dataset.status,k())})}async function D(){try{const t=await b("/bookings");l=Array.isArray(t)?t:t.bookings||[]}catch{l=at}try{const t=await b("/payments");p=Array.isArray(t)?t:t.payments||[]}catch{p=nt}k(),lt(),dt()}function dt(){const t=document.getElementById("stat-bookings"),e=document.getElementById("stat-revenue");if(t&&(t.textContent=l.length),e){const a=p.filter(n=>n.status==="paid").reduce((n,i)=>n+(i.amount||0),0);e.textContent=`₹${a.toLocaleString()}`}}function k(){const t=document.getElementById("bookings-table-body");if(!t)return;const e=h==="all"?l:l.filter(a=>a.status===h);if(e.length===0){t.innerHTML='<tr><td colspan="7" style="text-align:center;padding:2rem;color:var(--text-muted);">No bookings found</td></tr>';return}t.innerHTML=e.map(a=>{const n=a.date?new Date(a.date).toLocaleDateString():"—",i=`badge-${a.status||"pending"}`;return`
      <tr data-booking-id="${a._id}">
        <td>${a.customerName||"—"}</td>
        <td>${a.customerEmail||"—"}</td>
        <td>${a.service||"—"}</td>
        <td>${n}</td>
        <td>₹${a.amount||0}</td>
        <td><span class="badge ${i}">${a.status||"pending"}</span></td>
        <td>
          <div class="table-actions">
            <select class="status-select" data-id="${a._id}">
              <option value="pending" ${a.status==="pending"?"selected":""}>Pending</option>
              <option value="confirmed" ${a.status==="confirmed"?"selected":""}>Confirmed</option>
              <option value="completed" ${a.status==="completed"?"selected":""}>Completed</option>
              <option value="cancelled" ${a.status==="cancelled"?"selected":""}>Cancelled</option>
            </select>
            <button class="table-btn table-btn-edit view-detail-btn" data-id="${a._id}">View</button>
          </div>
        </td>
      </tr>
    `}).join(""),t.querySelectorAll(".status-select").forEach(a=>{a.addEventListener("change",async n=>{const i=n.target.dataset.id,d=n.target.value;try{await _(`/bookings/${i}`,{status:d})}catch{console.warn("Status update failed (API might be offline)")}const m=l.find(g=>g._id===i);m&&(m.status=d),k()})}),t.querySelectorAll(".view-detail-btn").forEach(a=>{a.addEventListener("click",()=>{const n=l.find(i=>i._id===a.dataset.id);n&&ct(n)})})}function lt(){const t=document.getElementById("payments-table-body");if(t){if(p.length===0){t.innerHTML='<tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--text-muted);">No payments found</td></tr>';return}t.innerHTML=p.map(e=>{const a=e.createdAt?new Date(e.createdAt).toLocaleDateString():"—",n=e.status==="paid"?"badge-paid":"badge-pending",i=e.stripeSessionId?`${e.stripeSessionId.slice(0,20)}...`:"—";return`
      <tr>
        <td>${a}</td>
        <td>${e.customerName||"—"}</td>
        <td>₹${e.amount||0}</td>
        <td><span class="badge ${n}">${e.status||"—"}</span></td>
        <td style="font-size:var(--fs-xs);color:var(--text-muted);font-family:monospace;">${i}</td>
      </tr>
    `}).join("")}}function rt(){const t=document.getElementById("detail-modal-close"),e=document.getElementById("booking-detail-modal");t==null||t.addEventListener("click",()=>e==null?void 0:e.classList.remove("active")),e==null||e.addEventListener("click",a=>{a.target===e&&e.classList.remove("active")})}function ct(t){const e=document.getElementById("booking-detail-modal"),a=document.getElementById("booking-detail-content");if(!e||!a)return;const n=t.date?new Date(t.date).toLocaleDateString():"—",i=t.createdAt?new Date(t.createdAt).toLocaleString():"—";a.innerHTML=`
    <div class="detail-item">
      <label>Customer</label>
      <span>${t.customerName||"—"}</span>
    </div>
    <div class="detail-item">
      <label>Email</label>
      <span>${t.customerEmail||"—"}</span>
    </div>
    <div class="detail-item">
      <label>Phone</label>
      <span>${t.customerPhone||"—"}</span>
    </div>
    <div class="detail-item">
      <label>Service</label>
      <span>${t.service||"—"}</span>
    </div>
    <div class="detail-item">
      <label>Date</label>
      <span>${n}</span>
    </div>
    <div class="detail-item">
      <label>Time</label>
      <span>${t.time||"—"}</span>
    </div>
    <div class="detail-item">
      <label>Amount</label>
      <span>₹${t.amount||0}</span>
    </div>
    <div class="detail-item">
      <label>Status</label>
      <span class="badge badge-${t.status||"pending"}">${t.status||"pending"}</span>
    </div>
    <div class="detail-item" style="grid-column:1/-1;">
      <label>Description</label>
      <span>${t.description||"No description provided"}</span>
    </div>
    <div class="detail-item" style="grid-column:1/-1;">
      <label>Booked On</label>
      <span>${i}</span>
    </div>
  `,e.classList.add("active")}const S=document.getElementById("login-page"),$=document.getElementById("login-form"),u=document.getElementById("login-error"),M=document.getElementById("admin-container"),x=document.getElementById("logout-btn");document.addEventListener("DOMContentLoaded",()=>{q()&&P(),$&&$.addEventListener("submit",ut),x&&x.addEventListener("click",mt),bt()});async function ut(t){t.preventDefault(),u.classList.remove("visible");const e=document.getElementById("login-username").value.trim(),a=document.getElementById("login-password").value;if(!e||!a){u.textContent="Please fill in all fields",u.classList.add("visible");return}try{await H({username:e,password:a}),P()}catch(n){console.error("Login error:",n),u.textContent=n.message||"Invalid credentials",u.classList.add("visible")}}function mt(){O(),ft()}function P(){S.style.display="none",M.classList.add("visible"),V(),it()}function ft(){S.style.display="",M.classList.remove("visible"),$&&$.reset(),u.classList.remove("visible")}function bt(){const t=document.querySelectorAll(".sidebar-link"),e=document.querySelectorAll(".admin-section");t.forEach(a=>{a.addEventListener("click",()=>{const n=a.dataset.section;t.forEach(i=>i.classList.remove("active")),a.classList.add("active"),e.forEach(i=>{i.classList.toggle("active",i.id===`section-${n}`)})})})}

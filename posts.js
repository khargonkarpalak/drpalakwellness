/* ============ BLOG LIST ============
   To add an article:
   1. Copy _article-template.html, rename it (example: better-sleep.html), write the article inside it.
   2. Copy one { ... }, block below, paste it at the top of the list, and change the details.
   3. Upload both files to GitHub, and add the new address to sitemap.xml.
   The Blog page and the homepage update by themselves. Newest date shows first.
   category: "Wellness Articles", "Healthy Living Guides", "Wellness Tips" or "Health Awareness"
*/
var POSTS = [
  {
    "file": "thyroid-diet-chart-indian-food.html",
    "category": "Healthy Living Guides",
    "title": "Thyroid Diet Chart: 7-Day Indian Food Plan",
    "date": "2026-12-31",
    "cover": "https://images.unsplash.com/photo-1741376509047-66dae5df90f9?auto=format&fit=crop&w=800&q=70",
    "summary": "A week of home food planned around your thyroid tablet, with straight answers on gobhi, soya, chai and salt."
  },
  {
    "file": "sujok-therapy.html",
    "category": "Wellness Articles",
    "title": "Sujok Therapy: Points Chart, Uses, Side Effects and Evidence",
    "date": "2026-12-28",
    "cover": "https://images.unsplash.com/photo-1611073615830-9f76902c10fe?auto=format&fit=crop&w=800&q=70",
    "summary": "A simple Sujok points chart for the hand, how seeds and rings are used, and an honest look at the trials."
  },
  {
    "file": "pcod-diet-chart-indian-food.html",
    "category": "Healthy Living Guides",
    "title": "PMOS (PCOD) Diet Chart: 7-Day Indian Food Plan",
    "date": "2026-12-30",
    "cover": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=70",
    "summary": "A full week of normal home food, a simple food list, and honest answers on weight loss, rice, milk and seeds."
  },
  {
    "file": "yoga-for-cervical-spondylosis-neck-pain.html",
    "category": "Healthy Living Guides",
    "title": "Yoga for Cervical Pain and Spondylosis: Safe Exercises to Start",
    "date": "2026-12-24",
    "cover": "https://images.unsplash.com/photo-1701826510629-051bb954fb8f?auto=format&fit=crop&w=800&q=70",
    "summary": "A gentle five-minute routine, how to sleep with cervical pain, poses to skip, and when to see a doctor."
  },
  {
    "file": "bhramari-pranayama-benefits.html",
    "category": "Wellness Tips",
    "title": "Bhramari Pranayama: Benefits, Steps and Side Effects",
    "date": "2026-12-26",
    "cover": "https://images.unsplash.com/photo-1775133262728-df7a4db3f248?auto=format&fit=crop&w=800&q=70",
    "summary": "How to do bee breath step by step, what it does to the heart and brain, and who should be careful."
  },
  {
    "file": "mud-therapy-benefits.html",
    "category": "Wellness Articles",
    "title": "Mud Therapy in Naturopathy: Benefits, Types and Procedure",
    "date": "2026-12-18",
    "cover": "https://images.unsplash.com/photo-1664549761426-6a1cb1032854?auto=format&fit=crop&w=800&q=70",
    "summary": "Mud packs and mud baths step by step, where the evidence is good, and where the claims go too far."
  },
  {
    "file": "hip-bath-benefits.html",
    "category": "Wellness Articles",
    "title": "Hip Bath in Naturopathy: Benefits, Procedure and Precautions",
    "date": "2026-12-16",
    "cover": "https://images.unsplash.com/photo-1604478578618-57d582bfb230?auto=format&fit=crop&w=800&q=70",
    "summary": "Cold, warm or alternate? How to take a hip bath or sitz bath, what it helps with and who should not try it."
  },
  {
    "file": "what-is-naturopathy.html",
    "category": "Wellness Articles",
    "title": "What Is Naturopathy? Meaning, Treatments and BNYS Doctors",
    "date": "2026-12-14",
    "cover": "https://images.unsplash.com/photo-1577117633143-a2437fb9bdda?auto=format&fit=crop&w=800&q=70",
    "summary": "What naturopathy means, what treatment looks like, how it differs from Ayurveda and homeopathy, and its limits."
  },
  {
    "file": "pcos-is-now-pmos.html",
    "category": "Health Awareness",
    "title": "PMOS Full Form and Meaning: Why PCOS Got a New Name",
    "date": "2026-12-20",
    "cover": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=70",
    "summary": "What PMOS stands for, how it relates to PCOD and PCOS, how it is diagnosed, and whether it can be cured."
  },
  {
    "file": "yoga-for-lower-back-pain.html",
    "category": "Healthy Living Guides",
    "title": "Yoga for Lower Back Pain: 7 Gentle Poses and What Research Says",
    "date": "2026-12-22",
    "cover": "https://images.unsplash.com/photo-1588286840104-8957b019727f?auto=format&fit=crop&w=800&q=70",
    "summary": "Seven beginner poses with clear steps, how to sleep with back pain, and what 21 trials really found."
  }
];

(function(){
 function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
 function day(d){return new Date(d+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}
 var all=POSTS.slice().sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0});
 function card(p){return '<a class="pc" href="'+esc(p.file)+'"><div class="ph-wrap"><div class="ph" style="background-image:url(\''+esc(p.cover)+'\')"></div></div><div class="b"><h3>'+esc(p.title)+'</h3><p class="meta">'+day(p.date)+'</p><p>'+esc(p.summary)+'</p></div></a>'}
 document.querySelectorAll("[data-posts]").forEach(function(el){
  var n=parseInt(el.getAttribute("data-posts"),10);el.innerHTML=(n?all.slice(0,n):all).map(card).join("")});
 var chips=document.querySelector("[data-chips]");
 if(chips){var cats=["All"];all.forEach(function(p){if(cats.indexOf(p.category)<0)cats.push(p.category)});
  chips.innerHTML=cats.map(function(c,i){return '<button type="button" aria-pressed="'+(i===0)+'">'+esc(c)+'</button>'}).join("");
  chips.onclick=function(e){var b=e.target.closest("button");if(!b)return;
   chips.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
   document.querySelector("[data-posts]").innerHTML=all.filter(function(p){return b.textContent==="All"||p.category===b.textContent}).map(card).join("")}}
})();

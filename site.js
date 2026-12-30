/* The enquiry form opens WhatsApp or the visitor's email app with the message filled in.
   To receive enquiries straight in the inbox, paste a free Web3Forms key below. "Send by email" then sends from the page. */
var SITE={email:"khargonkarpalak@gmail.com",whatsapp:"919669481859",web3formsKey:""};

(function(){
 var burger=document.querySelector(".burger"),menu=document.querySelector(".menu");
 burger.onclick=function(){var open=menu.classList.toggle("open");burger.setAttribute("aria-expanded",open);burger.textContent=open?"Close":"Menu"};

 document.querySelectorAll(".connect form").forEach(function(f){
  var how="wa",st=f.querySelector(".status");
  f.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){how=b.value})});
  function say(ok,t){st.className="status "+(ok?"ok":"err");st.textContent=t}
  f.addEventListener("submit",function(e){
   e.preventDefault();
   st.className="status";
   if(!f.checkValidity()){f.reportValidity();return}
   var d={};new FormData(f).forEach(function(v,k){d[k]=v});
   if(d._honey)return;
   var subject="Website enquiry: "+d.interest;
   var text=["Hello Dr. Palak, I have an enquiry from your website.","","Name: "+d.name,"Phone: "+d.phone,"Email: "+d.email,"Interested in: "+d.interest,"Preferred mode: "+d.mode,"Message: "+(d.message||"-")].join("\n");
   if(how==="wa"){
    window.open("https://wa.me/"+SITE.whatsapp+"?text="+encodeURIComponent(text),"_blank","noopener");
    say(true,"WhatsApp has opened with your message. Press send there to finish.");return}
   if(!SITE.web3formsKey){
    location.href="mailto:"+SITE.email+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(text);
    say(true,"Your email app has opened with your message. Press send there to finish. If nothing opened, write to "+SITE.email+".");return}
   var btns=f.querySelectorAll("button");delete d._honey;d.access_key=SITE.web3formsKey;d.subject=subject;
   btns.forEach(function(b){b.disabled=true});
   fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d)})
   .then(function(r){return r.json()})
   .then(function(r){if(!r.success)throw 0;say(true,"Your message has been sent. We'll be in touch soon.");f.reset()})
   .catch(function(){say(false,"Your message was not sent. Please use WhatsApp, or email "+SITE.email+".")})
   .finally(function(){btns.forEach(function(b){b.disabled=false})});
  });
 });

 // addresses from the first one-page version of the site
 var OLD={about:"about.html",founder:"dr-palak-khargonkar.html",care:"consultation.html",workshops:"workshops.html",organisations:"corporate-wellness.html",contact:"contact.html",disclaimer:"health-disclaimer.html",privacy:"privacy.html",insights:"blog.html",article:"blog.html"};
 var h=location.hash.slice(1).split("/")[0];
 if(document.body.hasAttribute("data-home")&&OLD[h])location.replace(OLD[h]);
})();

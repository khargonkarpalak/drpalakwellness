/* Enquiry form goes to this address. Paste a Web3Forms key below to use that service instead. */
var SITE={email:"khargonkarpalak@gmail.com",web3formsKey:""};

(function(){
 var burger=document.querySelector(".burger"),menu=document.querySelector(".menu");
 burger.onclick=function(){var open=menu.classList.toggle("open");burger.setAttribute("aria-expanded",open);burger.textContent=open?"Close":"Menu"};

 document.querySelectorAll(".connect form").forEach(function(f){
  f.addEventListener("submit",function(e){
   e.preventDefault();
   var st=f.querySelector(".status"),btn=f.querySelector("button"),data={},url;
   st.className="status";
   if(!f.checkValidity()){f.reportValidity();return}
   new FormData(f).forEach(function(v,k){data[k]=v});
   if(data._honey)return;
   if(SITE.web3formsKey){delete data._honey;data.access_key=SITE.web3formsKey;data.subject="New enquiry: "+data.interest;url="https://api.web3forms.com/submit"}
   else{data._subject="New enquiry: "+data.interest;data._template="table";url="https://formsubmit.co/ajax/"+SITE.email}
   btn.disabled=true;btn.textContent="Sending";
   fetch(url,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)})
   .then(function(r){return r.json()})
   .then(function(r){if(!(r&&(r.success===true||r.success==="true")))throw new Error(r&&r.message||"");
    st.className="status ok";st.textContent="Your message has been sent. We'll be in touch soon.";f.reset()})
   .catch(function(){st.className="status err";st.textContent="Your message was not sent. Please use WhatsApp, or email "+SITE.email+"."})
   .finally(function(){btn.disabled=false;btn.textContent="Send message"});
  });
 });

 // addresses from the first one-page version of the site
 var OLD={about:"about.html",founder:"dr-palak-khargonkar.html",care:"consultation.html",workshops:"workshops.html",organisations:"corporate-wellness.html",contact:"contact.html",disclaimer:"health-disclaimer.html",privacy:"privacy.html",insights:"blog.html",article:"blog.html"};
 var h=location.hash.slice(1).split("/")[0];
 if(document.body.hasAttribute("data-home")&&OLD[h])location.replace(OLD[h]);
})();

/* Portofolio Yoga Dwi Pamungkas
   Fungsi halaman: penanda JavaScript, alur proyek interaktif, dan efek muncul saat digulir. */

/* Dijalankan segera agar efek muncul perlahan di CSS (.js .reveal) hanya aktif bila JavaScript jalan */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  /* Alur proyek: contoh ilustrasi, bukan data proyek */
  var stages=[
    {title:"Data teks",
     desc:"Teks mentah yang akan dianalisis sentimennya, misalnya ulasan atau komentar. Kualitas hasil sangat bergantung pada data awal ini.",
     tech:"Sumber data: teks yang dikumpulkan untuk penelitian",
     demo:{kind:"text",label:"Contoh teks mentah",value:"Pelayanannya cepat dan ramah!! Aplikasinya juga mudah dipakai :)"}},
    {title:"Preprocessing",
     desc:"Teks dibersihkan dan diseragamkan supaya siap diolah. Tahap ini mengurangi gangguan dari tulisan yang tidak konsisten sehingga model fokus pada kata yang bermakna.",
     tech:"Teknologi: Python",
     demo:{kind:"text",label:"Contoh hasil pembersihan",value:"pelayanannya cepat dan ramah aplikasinya juga mudah dipakai"}},
    {title:"Pembobotan TF-IDF",
     desc:"Setiap kata diberi bobot. Kata yang sering muncul dalam sebuah teks tetapi jarang di seluruh data dianggap lebih informatif untuk membedakan sentimen.",
     tech:"Teknologi: Python",
     demo:{kind:"tokens",label:"Contoh pembobotan (semakin pekat, semakin tinggi bobot ilustrasinya)",
           tokens:[["pelayanannya",2],["cepat",3],["dan",1],["ramah",3],["aplikasinya",2],["juga",1],["mudah",3],["dipakai",2]]}},
    {title:"Klasifikasi sentimen",
     desc:"Tiga algoritma, yaitu Naive Bayes, SVM, dan Logistic Regression, dipakai untuk menentukan sentimen dari teks yang sudah dibobot.",
     tech:"Teknologi: Python",
     demo:{kind:"flow",label:"Gambaran alur klasifikasi",items:["Fitur berbobot","Naive Bayes / SVM / Logistic Regression","Kelas sentimen (misalnya positif atau negatif)"]}},
    {title:"Aplikasi web",
     desc:"Hasil analisis disajikan lewat aplikasi web agar bisa dilihat dan dipakai tanpa menjalankan kode secara manual.",
     tech:"Teknologi: PHP, MySQL, Tailwind CSS",
     demo:{kind:"chips",label:"Teknologi aplikasi",items:["PHP","MySQL","Tailwind CSS"]}}
  ];
  var tabs=[].slice.call(document.querySelectorAll('[role="tab"]'));
  var panel=document.getElementById('panel');
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
  function show(i){
    tabs.forEach(function(b,j){b.setAttribute('aria-selected',j===i?'true':'false');b.tabIndex=j===i?0:-1;});
    panel.setAttribute('aria-labelledby',tabs[i].id);
    var s=stages[i];
    panel.innerHTML='';
    var left=el('div','panel-text');
    left.appendChild(el('h3','',s.title));
    left.appendChild(el('p','',s.desc));
    left.appendChild(el('p','tech',s.tech));
    var right=el('div','panel-demo');
    right.appendChild(el('p','demo-label',s.demo.label));
    var d=s.demo;
    if(d.kind==='text'){right.appendChild(el('p','demo-text',d.value));}
    if(d.kind==='tokens'){var w=el('p','demo-tokens');d.tokens.forEach(function(t){w.appendChild(el('span','tok w'+t[1],t[0]));});right.appendChild(w);}
    if(d.kind==='flow'){var f=el('div','demo-flow');d.items.forEach(function(t,k){f.appendChild(el('span','flow-item',t));if(k<d.items.length-1)f.appendChild(el('span','flow-arrow','\u2193'));});right.appendChild(f);}
    if(d.kind==='chips'){var c=el('p','demo-tokens');d.items.forEach(function(t){c.appendChild(el('span','tok w3',t));});right.appendChild(c);}
    panel.appendChild(left);panel.appendChild(right);
  }
  tabs.forEach(function(b,i){
    b.addEventListener('click',function(){show(i)});
    b.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowRight')n=(i+1)%tabs.length;
      if(e.key==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;
      if(n!==null){e.preventDefault();show(n);tabs[n].focus();}
    });
  });
  show(0);

  /* Muncul perlahan saat digulir, hanya jika pengguna tidak mengurangi gerakan */
  var items=[].slice.call(document.querySelectorAll('.reveal'));
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!('IntersectionObserver' in window)||reduce){items.forEach(function(x){x.classList.add('in')});return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:0.08});
  items.forEach(function(x){io.observe(x)});
});

const signs = [
 {name:"Koç",dates:"21 Mar – 19 Nis",symbol:"♈",element:"Ateş",desc:"Cesaret, başlangıçlar ve hareket senin astrolojik temaların. Yeni fikirlere hızlıca atılabilir, öncü olmayı sevebilirsin. Küçük hatırlatma: Bazen durup düşünmek de güçlü bir hamledir."},
 {name:"Boğa",dates:"20 Nis – 20 May",symbol:"♉",element:"Toprak",desc:"Güven, istikrar ve duyuların keyfi Boğa temasında öne çıkar. Sabırlı ve kararlı ilerlemek sana iyi gelebilir. Küçük hatırlatma: Değişime ufak bir alan aç."},
 {name:"İkizler",dates:"21 May – 20 Haz",symbol:"♊",element:"Hava",desc:"Merak, iletişim ve çeşitlilik İkizler'in sembolik alanıdır. Yeni şeyler öğrenmek ve fikir alışverişi seni besleyebilir. Küçük hatırlatma: Her merakın peşinden aynı anda koşmak zorunda değilsin."},
 {name:"Yengeç",dates:"21 Haz – 22 Tem",symbol:"♋",element:"Su",desc:"Aidiyet, sezgi ve duygusal bağlar Yengeç temalarıdır. Sevdiklerine alan açmak ve güvenli ortamlar kurmak önemli olabilir. Küçük hatırlatma: Kendi ihtiyaçlarını da önemse."},
 {name:"Aslan",dates:"23 Tem – 22 Ağu",symbol:"♌",element:"Ateş",desc:"Yaratıcılık, sıcaklık ve kendini ifade etmek Aslan'ın temalarıdır. Ürettiklerini paylaşmak ve takdir görmek hoşuna gidebilir. Küçük hatırlatma: Değerin alkışa bağlı değil."},
 {name:"Başak",dates:"23 Ağu – 22 Eyl",symbol:"♍",element:"Toprak",desc:"Düzen, detaylar ve faydalı olma arzusu Başak ile ilişkilendirilir. Plan yapmak ve işleri iyileştirmek sana keyif verebilir. Küçük hatırlatma: Kusursuz olmak zorunda değilsin."},
 {name:"Terazi",dates:"23 Eyl – 22 Eki",symbol:"♎",element:"Hava",desc:"Uyum, estetik ve ilişkiler Terazi'nin sembolik temalarıdır. Farklı bakış açılarını tartmakta iyi olabilirsin. Küçük hatırlatma: Kendi fikrini söylemek de dengeyi korur."},
 {name:"Akrep",dates:"23 Eki – 21 Kas",symbol:"♏",element:"Su",desc:"Derinlik, dönüşüm ve mahremiyet Akrep temaları arasında sayılır. Bir konuyu yüzeyde bırakmadan anlamak isteyebilirsin. Küçük hatırlatma: Her şeyi tek başına çözmen gerekmez."},
 {name:"Yay",dates:"22 Kas – 21 Ara",symbol:"♐",element:"Ateş",desc:"Keşif, öğrenme ve özgürlük Yay'ın sembolik alanıdır. Yeni yerler ve düşünceler sana ilham verebilir. Küçük hatırlatma: Büyük hedefleri küçük adımlara böl."},
 {name:"Oğlak",dates:"22 Ara – 19 Oca",symbol:"♑",element:"Toprak",desc:"Sorumluluk, emek ve uzun vadeli hedefler Oğlak ile ilişkilendirilir. Sabırla inşa etmek güçlü yanın olabilir. Küçük hatırlatma: Dinlenmek de planın bir parçası."},
 {name:"Kova",dates:"20 Oca – 18 Şub",symbol:"♒",element:"Hava",desc:"Özgünlük, topluluk ve yeni fikirler Kova temalarıdır. Alışılmışın dışında düşünmek sana doğal gelebilir. Küçük hatırlatma: Fikirlerini paylaşırken duygulara da yer aç."},
 {name:"Balık",dates:"19 Şub – 20 Mar",symbol:"♓",element:"Su",desc:"Hayal gücü, empati ve sezgi Balık'ın sembolik alanıdır. Sanat ve düşler dünyası sana ilham verebilir. Küçük hatırlatma: Sınır koymak duyarlılığınla çelişmez."}
];
const grid=document.getElementById('zodiacGrid');
signs.forEach((s,i)=>{const b=document.createElement('button');b.className='zodiac';b.innerHTML=`<span class="symbol">${s.symbol}</span><strong>${s.name}</strong><small>${s.dates}</small>`;b.addEventListener('click',()=>{document.querySelectorAll('.zodiac').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.getElementById('signReading').innerHTML=`<div class="reading-symbol">${s.symbol}</div><div><small>${s.element.toUpperCase()} ELEMENTİ · ${s.dates}</small><h3>${s.name}</h3><p>${s.desc}</p></div>`});grid.appendChild(b)});
function sunSign(dateStr){
 const [y,m,d]=dateStr.split('-').map(Number), key=m*100+d;
 const ranges=[ [321,419,0],[420,520,1],[521,620,2],[621,722,3],[723,822,4],[823,922,5],[923,1022,6],[1023,1121,7],[1122,1221,8],[1222,1231,9],[101,119,9],[120,218,10],[219,320,11] ];
 for(const [a,b,i] of ranges) if(key>=a&&key<=b)return signs[i];
 return signs[11];
}
document.getElementById('birthForm').addEventListener('submit',e=>{
 e.preventDefault();const date=document.getElementById('birthDate').value;if(!date)return;
 const s=sunSign(date), time=document.getElementById('birthTime').value, place=document.getElementById('birthPlace').value.trim();
 const when=new Date(date+'T12:00:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
 document.getElementById('chartResult').innerHTML=`<div class="wheel">${s.symbol}<span>✧</span><b>✦</b></div><small>${when.toUpperCase()} · ${place?place.toUpperCase()+' · ':''}GÜNEŞ BURCUN</small><h3>${s.name}</h3><p>${s.desc}</p><div class="big-three"><div><b>${s.symbol}</b><span>Güneş</span><small>${s.name}</small></div><div><b>☾</b><span>Ay</span><small>Hesaplanmadı</small></div><div><b>↗</b><span>Yükselen</span><small>Hesaplanmadı</small></div></div><p style="margin-top:18px">Doğum saati ${time?'girildi':'girilmedi'}. Bu sayfa Ay ve yükselen burcunu hesaplamaz; tam harita için astronomik hesaplama gerekir.</p>`;
});

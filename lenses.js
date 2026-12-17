// BLUE FRAME | LENS LIBRARY V6.0-C
(()=>{
"use strict";

const DATA=`TEA|تي|956044|69412F|SURRREEDQSNBI1GlWYVZhFmFUWRZhVmlWYVZpVFlUYVZpVFlWYVJRFGmWYVJRFGFSUQ=
LA BELLA|لا بيلا|92945E|69633D|YcVhxVmEUYRZhVnlYeVh5WHFWcVaBVnlWgZiRlnlUgZR5VIGWidaJlIGUeZJ5koGSeY=
MARBLE|ماربل|98918B|655B55|aqtqimIHWcdBJGrLcstqSWooWgdqq3LsaopqaWqJaux7LGqramlqqpySi89y7GJJaqo=
MALAKITE|مالاكيت|8BABB9|667F8B|c217bGKpYmhaB3Nte4xzK3MLYqlzbnuNcwtrCmsLe497bWLrautzTIPxe69zDGrLaww=
DOLL|دول|80533C|493329|SWRh5lmlWYRRRFnGYgZh5WHlWaVZ5lnmWeZiBlnFUcZRpkmFWcZRpVHnWedJhVGmSYU=
MOOD|مود|B1A18C|82796C|QYZRREDiQOJJI0mmWaVRZFFEWaVR52IHWaVZ5lnmUedaB1nmYkhaB0GnWihRxmJoUec=
OPAL|أوبال|A58A6B|77553D|WedBI0kjUURRZGpIagZp5momYeZiB2pHckdqJmIGSaVRxmHmaidRxlHmSaVBZFnGQWU=
STONE|ستون|969384|716957|UgpZ6FnHSWVBJFIqWglaCVnoQYdSCloqUchR6EFnUipSCkmnSchBZ4RTa09aCUGGOYc=
PETROLEUM|بتروليوم|718D7C|475D52|aypaiUnGQSM5I2ttawlq6mJoYohjTmsrawprCWLqY05i62MLYslaymuOYwtbDFrKUqo=
DRAMA|دراما|74513F|3E302B|UgdiJ2InWcVRxWqJYidiJ1nmUcViSFoHUcZRxloHUghSB1IHSYVR5mrse4+j7lHnQYU=
ARABIA EYE|عربية آي|82764C|514932|WihqSGInYgdR5lpIYkhiJ2InWgdaSFooUedaB1IHUihKCEHHUedRx1KKUqpiy0oIQcc=
DATE|ديت|775039|493123|agdqB2oGYcZRhWoHagZhxmHFWcZh5lHGUaZZxlmlYklSSVooUcZZpZS0nPWkDnLKUcY=
CORTADO|كورتادو|B19A70|78613F|gwp6yXrJgulqR4MKcslyqHrJgyl7C3MLcspyqIMqlC+ccYNtaol6ycY5xhmkDnrqaqg=
CAFFE|كافيه|967A63|65503F|YmliSFnnUcZJRGrLamliKFoHUcZqqmKJWihiKFoHUklSCEnnWkhqimLLYuxSCFIIaqo=
GRAY|جراي|9A9FA5|666D76|cuty62ppYidBQ3LrastqimpoYmhiq2rMWmpqqWqJWmpai1JKYmpq63uOe69q61IpWos=
HONEY|هاني|AD8750|795B35|g0mDCXrockcwonrJiyl6qIMIWcV6yYsqcmeDKYLocql6yWpoesiLSXMtcutqimpIesg=
SMOKEY|سموكي|8394AA|58677D|Yqtqy3LrUecwwlqLautqiWqKWihSamKrWkpiaVpqUmtai1IqUilaanOPc25aalIpWmk=
LATTE|لاتيه|A68A60|6F5539|amdiJmHlYcVJZGqHamdiJlnFWcVyp3KHYiZZ5WpHcqdyh2pHWcVqR4MJk6yLK2omYgU=
MIST|ميست|A19A93|6B6662|YmlyqnrrcqlqSHsLewtyynLKcutzDHLLcutyy3MLYqtiimKLYmpzDFJKWklqy1IJWmo=
CARAMEL|كراميل|B38B5D|815D3D|akhqaGpIYidiB3KJcqlqaHJoamhyynKpamlqSGpoewuDTWqqYkhiSJQwrRSbznLqaqo=
BROWN|براون|806F65|51423C|c25zLWrsa09aKnMLeyxq7GsuYw966HsJaqlrDWsNYmdyp2ImYqtiq4Mqi2tzC1HmYok=
SKY BLUE|سكاي بلو|79B0CA|487C99|W3Ba7DjjKKIggVtxa45R5jjiMMJjcWtvaypJI0lDY1BrT3NLYiVSJnPzYy9rbHvLWww=
SUGAR GRAY|شوقر جراي|A0B1A5|697D72|c62ED2sMhC+ED2Msa01rDHOtjFBaq3MtnA9zbXuuUmqsT6wuYstzLGLMrA6sDZNMYss=
OLIVINE|أوليفين|858B58|535D3B|UidSBmJoUaU5A0onWkdaZ1pHQWRSSFJoUidSBlImQghKB1JIWohaZ0IISihKCEoHUmc=
CLOUD|كلاود|92A79A|60766A|a6x7zlIoSUNBI4RPhC5zS2rKYspzroxPhC17rGMra02EEHvuc2xrTHNue697rnNtYww=
LIME|لايم|A2AD77|737D50|MGIwgkFlcwpzbDBhOKJaBoOLe61A4kFEaqiDzXutUidiiHspg6xzLGrJaql7a3tsg88=
CONTOUR|كونتور|8B7D73|54483F|UedRx2IoUYVBA1IHSaZiKFnGQONaKEnHWghqJ0EDg21qiUFlamlRI7WYnJNR6FoHWaU=
SNOWY|سنوي|B5C0C7|788994|IIEoolIIc25rbkFESWViqnNuay1aaWKJc22DrmstYstqy3Nte4570WKqcyxzLYPPnTc=
MUSE|ميوز|98735A|654735|SSNZxlmlWaZJA1GEYgZZxWHmSWRRhGImWcZZxUlkWaViBloGWcVZxVnmYgakL2HmYeY=
LUNA|لونا|B28A62|73503B|QSRZplGFWaZJhUFkWcZZpVnGUaZRpVnmWaVZxlGmUcVZxUmFSaVJhVGlUaVBZUmGSaY=
ELEGANT|إليجانت|85634F|51382D|QWRRplGGWYZRxkmFWcZZxmHmWcZRxmIHWeZqJ1oHWcVZ5lnGYeZiB1GlWaVqB2HGWcY=
NOVA|نوفا|AC8955|755638|SSRhplFlUWVJhUlEYcZZhVmFWYVRhGGlUaVhxVmlSYRRpUmkWaRZpUlkSaVRpFGEUaU=
FLICK|فليك|B58C5E|795739|SQNRhklFUYZJZVFEWaZZhWHGUWVhplnnYcZqB1mlaediJ2nmagZZpmoHYedZxmHlUcY=
SHINE|شاين|AAA38B|777565|WaZqSHpHckdqJmoncmh6Z3JnckZyR2omYeZqBmomYgZRpXJoUWRRpUmFWabEsWHHUcc=
SYLVA|سيلفا|866A52|503A2B|WeViR2InYidZxloGWgZZpVnmWeZiJkmFSYVJhVGlUeVRx3ssaopJZEmlnFG086zzamk=
RIVA|ريفا|A38B76|755C49|cqlyiGpHakdiKHKpcohqaGpoYkhqaGpoYkhqaGInaoiDTJPOcupiBpQPtNK00rUTaig=
VELUNE|فيلون|886B75|51434D|YcZqKGHoWcdRp2IHYglh6FnoYghiKVnIUYdZyFnoWchJZkmHSWZJZklGaoqTz3ssQWU=
VIBE|فايب|938B80|615A52|WcVqBmHmWcVZxVnGYeZZ5lnmWaRiB0mlUedJhVGlUaZ7C5vOcutJhWqqrHG0LqyRYok=
YUNNA|يونا|AE8B54|76572F|QSRRpkmFSadBhlGlUYVJpVnGSYZh51GlWaVZ5lHGYgdZxmHmYeZZ5mInYgaTjWHmYgY=
GLOW|جلو|A2A6AA|676C74|QSVJhjlmQYY5ZkGGUcdBhkmnOWZBp0nnSaZR5zmGSehJx0nHWehBp1IIScdSKVoIQYY=
NUDE|نود|A39488|665F59|WaZZx1nGYghRxmoIYcdh52ppYghqSWHoaihyimpIakliCGpIcmpqSVoIWce0kGHIWgg=
CELINE|سيلين|A79B75|6D6959|QURaBlnGWedBZUmFYidh5mIHQYZJpmInWeZaB0GmQaZR50GlUcY5hjlmQYU5ZUGFMWY=
PEARL|بيرل|A69D95|746B64|ScZaKHLqYmhaKGKJcwty6mKJaqlqqnMraspqynLqcut7K2qqaqpy63MLcwtiiWrKaso=
AZURE|أزور|4E91AE|345D79|UgdSJ1JIUmhJxkIoQklCSFKpUqo6KTpJQmlCaUrrMko6SVrsOkk6qzJrQqxyqkKLOss=
BISCOTTI|بيسكوتي|82613D|513C29|MQJJZEFkQWRBQ0GESaVR5VHlWeVJxUnFWgZaJmImUcVJxFoFWgViRkmkUaRRxVoFYkY=
CHESTNUT|تشستنت|98765C|654B39|OSNBJFonQUQ5JFHmUaVRpUmEUaViJ1GlUcVRpVnlYiZiBlHFUcVZ5lomWiZR5lHmSaU=
CRYSTAL X|كريستال إكس|819B90|4C655F|UolKSFKqUolSiWMKWupa6lrqYwpaymMLYwpSqVKJWqpaylKqUolCKEoHUkg5pUIHQec=
HONEY|هاني|947B69|655044|QWVJhUFlUcdSCFoIWedaB1oHWihiaVoHYihiKGJJamliKGJIYihiSGJIYkhiSWJpYmk=
MOCHA|موكا|8D8074|5C5048|SgdSKFpJUihSSFJIWkhSSFIHUihSSFIoUihKB1InSgdSKFInUihSB1IoWmiT7lpIQcY=
OCRE X|أوكر إكس|B2B9B5|77817E|aytzC3tMaqlq6ntscwp7a3tMcytza3NLg62DrXtLg617bIPug617jHNse21zTIwOe4w=
OLIVIE|أوليفي|858C61|565F40|SeZJ5kGFSaVJplpHWmdaR1onScViaGKIWkdaZ1pnaqlqyWKIWkdiiGKpYslaaGLJYqk=
ORO X|أورو إكس|89817B|514B46|KOM5hUGmQcYxZTFEOWVBpkGmOYY5ZTllOYZBxjmmOYU5ZTllMYUxpjmGOWVSKDnnUqo=
SAND|ساند|7D6C42|4C402C|QYRJ5FpGSeQ5Q0GEUiVSBVHlOUNJxFIFUiVSJUGkSeVSBVImWkZJxEnlUiZiqlpnUiY=
SIENNA|سيينا|A18C59|6D5A37|WiZiRlpnYohq6WqIYodaZ2qoaulqqGJHYmdqqGqoaohiR2Jnaqhih1pnWidiaGJoWmg=
TAN X|تان إكس|805E50|4D3731|QWVJhkEkQUVJpkFFQWVBZUllScZBRUFlOSVBZUmmQURBRWJJSaZRpzklSYZiKFopUko=
TERRACOTTA|تيراكوتا|9C896E|685B48|cqhqZ3LIcshqqXLocqh66XLIcslyqHKocqhyqHLIcqhqiHKoaohyyGqpaqly62rJcsk=
BETON|بيتون|AD8054|735039|KMI5JEllSURJhUnGYeZqiGIGWcVZ5XJncmhyiGpHamdqZ2IHYgZqJmonYmhh5lGmUaU=|كراميل غني ممزوج بالبني الدافئ
GALA|جالا|9BA99C|68786D|MWUxRTEEQWY5hkoHUghJx0mmQYZBx1IHUghaiknHQedJ50oIUilJx0HHSedSSUoIOaY=|رمادي بلمسات خضراء ناعمة
EITAN|إيتان|ADA79A|797362|KMIggiCjOSQ5JEGFSYZJpkmmQYVSB2JpYmhaSGJoUihaKGrKYmhaJ2IoYolSKFpIYmk=|مزيج الرمادي اللؤلؤي والعسلي
LILI|ليلي|94665D|573B35|GKIYojDjOQM5ZSjjUYVRREEDOSRBRFGFWaZRZEFlSYVqBlmlYidJZFmlWYRZpWHlUaU=|قرمزي ناعم ممزوج بالبني العميق
LAMIR|لامير|89965E|59643D|KKIwwkEEMOIxJDkjQQNhxklDQUNJhFGjgwlRY0FDUcVRw3LHWaRBQ0nESeRiJVnFQUM=|أخضر بلمسات ذهبية
STEEL|ستيل|92999A|60696B|SWRZxaQOUWQxJFGlYgasL1nFQURZ5mIngytiBklESaVaB2KJUaVJhUooUkhSi1HmUeY=|رمادي مع لمسات عسلية
CEDAR|سيدار|88654C|50392D|SWRJI3qoSUMxBEmFUWR7CklDQSNJpElkYmlJREkjQaRJhUmmSURJIzmEQWUw5EEkSWQ=|بني خشبي دافئ
CREAM|كريم|B8A47B|88724D|KMI4wzjDMMMxAzECSSRZhUkDSURBQ1FkeslRI1FkSYRRZHspYaVZpUmFUcVyyGHEYcU=|عسلي فاتح وناعم
AMBER|أمبر|9C9084|6D6056|IKIwojjCOQQxJDEkQSRRhVmmUaZJplnGYeZiCFFlUedZ5momYihZploIUedKJ2JIWaY=|مزيج الرمادي والبني
LAVA|لافا|A28A5D|6C5237|KIIgYiiCIIIow0llOOM440FEQWRZxkEkUaVZpVHFWgZRpVnFYcZZxVomWeZJxlmlWaU=|بني عسلي
SAND|ساند|A8A49B|77736B|IGIgYiBhOSNBZUEkMMNJZFnmWeZRxlFlWgZqR1oGWkdhx2pnamhZ5lpHYidaqmpoaig=|رمادي عميق بلمسة بيج
NAVY|نافي|667F99|3D526C|IMMxBDEEQWUpRUHnSYZJplHmOcdSSFIIUgdaJ0ooSkhaKFInYkhSaUqIWklKi2JpWoo=|أزرق داكن ممزوج بالرمادي
TRUFFLE|ترافل|74513D|493126|ScZBZjjkOWVBplHnWihZxkoHWgdJxlnGYgZSBlnmUgZZxmHlWcVZ5mKqYklh5mIGWeY=|بني داكن غني
AMANDE|أماند|936B5F|5C4037|ECAYQTCiSONJhCiiMMNRZVFEUYRBRFFEWcZhpVGEUYRZpWHFWcZRhGHFYaZZpWoHSaU=|بني طبيعي بلمسة قرمزية
WOODY|وودي|9B8055|62452E|IGEwgihiEGEQIDjjSONAwyijIIFBA1EjUSRA5DjjOONhY1mDUWVJRDkkWUNhxGnmSWQ=|عسلي فاتح مع بني داكن
NUT|نت|AE905D|795D3E|EEEYQSiCIGEggijDMOJJJEllUYVBZVHlagZiJ2onSWRaJWonaidh5VGkUeViJ2oHYeY=|عسلي غني مع بني فاتح
TOFFEE|توفي|9C7959|694A36|KKI5BFFkSYRRRElEWaVyJmnlaeZZpWGlckZ6R3JGYeVqBnJnemd6qGoGageLa3pnemg=|مزيج ناعم من درجات البني
LATTE|لاتيه|B09562|7D623F|OUNJhWImWedJx2Imakd6h2poYkdqR3rJeqp7C3rJcmiDCnKrgwt6qWppi0tzDIsMcqk=|عسلي دافئ
CLAY|كلاي|B1A17B|827455|KONBRFGmWcZBxlpHYed6iXJoWkhy6WoIgupyiGqIcwlqSYMKgupyqYNrgyuTjJNLi0w=|درجات رملية ذهبية
MOON|مون|A1A6AD|606872|GEExJFHoScdB50FFUihaSVIoWolZ51JIWkliaFpIYmlSKFIIUgdSKFInUcdKJ1onUkk=|رمادي حريري مع رمادي داكن
GRIS|جريس|A1A5A6|697173|ECEggjlFSedSKCjDQWViSWrKYolJx1HncstzC2rKWkliSXLLcwtqy2JqYmlq63Mqauw=|رمادي طبيعي
MIDNIGHT|ميدنايت|788D80|465950|GGIgwkFlSaY5ZUFmQaZiiFpISeZiSVqIasliiWKpWqpaqWKJYslaqVqqasprC2sLYso=|رمادي داكن مع أخضر فاتح
OLIVIAN|أوليفيان|8C9560|59613C|IMI440llOWU5ZTmFSUVaB0nGUedSB1HnYmhiaGIoWkhaSWLKaqlqiWKqYqprjGrKaok=|زيتوني طبيعي
IVORY|آيفوري|B3AC98|817E72|MQQxJEmFSaZBpmIIWgdqaWIJYklqSWIoeqpyinKqcmlqaXrreut7C4MMesuDTXsMeyw=|رملي دافئ مع رمادي ناعم`.trim().split("\n");

const defs=[
 ["lensme","LENS ME",28],
 ["korean","KOREAN STYLE",14],
 ["xlens","X LENS",14],
 ["diva","DIVA",24],
 ["osize","O SIZE",0]
];

const brands=defs.map(([id,name,count])=>({
 id,name,count,enabled:count>0,
 logo:`./assets/lenses/${id}/logo.webp`,
 image:`./assets/lenses/${id}/cover.webp`
}));

const profiles=new Map(),rows=[];

const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,v)=>{
 const t=clamp((v-a)/(b-a));
 return t*t*(3-2*t);
};
const lum=(r,g,b)=>.2126*r+.7152*g+.0722*b;
const median=a=>a.length?
 a.sort((x,y)=>x-y)[Math.floor(a.length/2)]:0;

let offset=0;

for(const [brand,name,count] of defs){
 for(let n=0;n<count;n++){

  const [
   name,arabicName,color,edge,
   packed,description=""
  ]=DATA[offset++].split("|");

  const slug=name.toLowerCase().replace(/\s+/g,"-");
  const id=brand+"-"+slug;
  const p=`./assets/lenses/${brand}/${slug}`;

  const collection=brand==="diva"?
   (n<4?"HER DIVA":
    n<8?"CHIC DIVA":
    n<12?"MISS DIVA":"DIVA"):"";

  rows.push({
   id,brand,name,arabicName,
   color:"#"+color,
   edge:"#"+edge,
   collection,description,
   enabled:true,
   stockVerified:false,
   price:null,
   image:p+"-model.webp",
   marketingImage:p+"-model.webp",
   eyeImage:p+"-eye.webp"
  });

  const bytes=atob(packed),rgb=[];

  for(let k=0;k<bytes.length;k+=2){
   const q=(bytes.charCodeAt(k)<<8)|
    bytes.charCodeAt(k+1);

   rgb.push([
    (q>>11)*255/31,
    ((q>>5)&63)*255/63,
    (q&31)*255/31
   ]);
  }

  if(rgb.length===25){
   profiles.set(id,{
    rgb,
    L:Math.max(25,median(
     rgb.map(c=>lum(...c))
    ))
   });
  }
 }
}

function getBrands(){
 return brands.map(b=>({...b}));
}

function getProducts(id){
 return rows.filter(p=>p.brand===id)
 .map(p=>({...p}));
}

function getAllProducts(){
 return rows.map(p=>({...p}));
}

function getProduct(id){
 const p=rows.find(p=>p.id===id);
 return p?{...p}:null;
}

function getCollections(id){
 const p=getProducts(id);

 return [...new Set(
  p.map(x=>x.collection).filter(Boolean)
 )].map(name=>({
  name,
  count:p.filter(x=>x.collection===name).length,
  products:p.filter(x=>x.collection===name)
 }));
}

function getEffectLevels(){
 return [
  {id:"natural",name:"طبيعي",strength:.48},
  {id:"medium",name:"متوسط",strength:.72},
  {id:"vivid",name:"بارز",strength:.90}
 ];
}

function sample(t,u,v){

 const a=clamp(
  (Math.atan2(Math.abs(v),u)-Math.PI*.1)/
  (Math.PI*.8)
 )*4;

 const r=clamp(
  (Math.hypot(u,v)-.40)/.54
 )*4;

 const x=Math.floor(a),y=Math.floor(r);
 const xx=Math.min(x+1,4);
 const yy=Math.min(y+1,4);

 const get=(j,i,c)=>t.rgb[j*5+i][c];

 return [0,1,2].map(c=>
  mix(
   mix(get(y,x,c),get(y,xx,c),a-x),
   mix(get(yy,x,c),get(yy,xx,c),a-x),
   r-y
  )
 );
}

// IRIS LANDMARKS

const eyeDefs=[
 [
  468,
  [469,470,471,472],
  [33,246,161,160,159,158,157,173,
   133,155,154,153,145,144,163,7]
 ],
 [
  473,
  [474,475,476,477],
  [362,398,384,385,386,387,388,466,
   263,249,390,373,374,380,381,382]
 ]
];

function getEyes(l,w,h){

 if(!l||l.length<478||!w||!h)return [];

 const pt=i=>({
  x:Number(l[i]?.x)*w,
  y:Number(l[i]?.y)*h
 });

 return eyeDefs.map(([i,ri,li])=>{

  const {x,y}=pt(i);
  const ring=ri.map(pt);
  const lid=li.map(pt);

  const radius=ring.reduce(
   (s,p)=>s+Math.hypot(p.x-x,p.y-y),0
  )/4;

  return {x,y,ring,lid,radius};

 }).filter(e=>[
  e.x,e.y,e.radius,
  ...e.ring.flatMap(p=>[p.x,p.y]),
  ...e.lid.flatMap(p=>[p.x,p.y])
 ].every(Number.isFinite)&&
 e.radius>2&&
 e.radius<Math.min(w,h)*.32&&
 e.x>0&&e.y>0&&e.x<w&&e.y<h);
}

function geometry(e){

 const [a,b,c,d]=e.ring;

 let ux=(a.x-c.x)/2;
 let uy=(a.y-c.y)/2;
 let vx=(b.x-d.x)/2;
 let vy=(b.y-d.y)/2;

 if(ux<0){ux=-ux;uy=-uy}
 if(vy<0){vx=-vx;vy=-vy}

 if(
  Math.abs(ux*vy-uy*vx)<e.radius*e.radius*.3||
  Math.abs(ux)<e.radius*.3
 ){
  ux=e.radius;uy=0;
  vx=0;vy=e.radius;
 }

 return {
  x:e.x*.8+e.ring.reduce((s,p)=>s+p.x,0)*.05,
  y:e.y*.8+e.ring.reduce((s,p)=>s+p.y,0)*.05,
  ux,uy,vx,vy,
  det:ux*vy-uy*vx
 };
}

function inside(x,y,pts){

 let hit=false;

 for(let i=0,j=pts.length-1;i<pts.length;j=i++){

  const a=pts[i],b=pts[j];

  if(
   (a.y>y)!==(b.y>y)&&
   x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x
  )hit=!hit;

 }

 return hit;
}

function edgeDistance(x,y,pts){

 let best=Infinity;

 for(let i=0;i<pts.length;i++){

  const a=pts[i];
  const b=pts[(i+1)%pts.length];
  const dx=b.x-a.x,dy=b.y-a.y;

  const k=clamp(
   ((x-a.x)*dx+(y-a.y)*dy)/
   (dx*dx+dy*dy||1)
  );

  best=Math.min(
   best,
   Math.hypot(x-a.x-k*dx,y-a.y-k*dy)
  );

 }

 return best;
}

// NATURAL IRIS RENDERING

function renderEye(ctx,e,t,strength,flip){

 const g=geometry(e);
 const w=ctx.canvas.width;
 const h=ctx.canvas.height;

 const rx=Math.abs(g.ux)+Math.abs(g.vx);
 const ry=Math.abs(g.uy)+Math.abs(g.vy);

 const x0=Math.max(0,Math.floor(g.x-rx-2));
 const y0=Math.max(0,Math.floor(g.y-ry-2));

 const W=Math.min(w,Math.ceil(g.x+rx+2))-x0;
 const H=Math.min(h,Math.ceil(g.y+ry+2))-y0;

 if(W<=0||H<=0)return false;

 const im=ctx.getImageData(x0,y0,W,H);
 const out=im.data;
 const src=new Uint8ClampedArray(out);

 const mask=[],iris=[],pupil=[];

 for(let y=0;y<H;y++){
  for(let x=0;x<W;x++){

   const px=x+x0+.5;
   const py=y+y0+.5;
   const dx=px-g.x;
   const dy=py-g.y;

   const u=(dx*g.vy-dy*g.vx)/g.det;
   const v=(dy*g.ux-dx*g.uy)/g.det;
   const r=Math.hypot(u,v);

   if(r>=1||!inside(px,py,e.lid))continue;

   const i=(y*W+x)*4;
   const l=lum(src[i],src[i+1],src[i+2]);

   mask.push({i,x,y,px,py,u,v,r,l});

   if(r>.53&&r<.84&&v>=-.1)iris.push(l);
   if(r<.20)pupil.push(l);

  }
 }

 if(mask.length<10)return true;

 const irisL=Math.max(17,median(iris)||t.L);
 const pupilL=median(pupil);

 let pR=.29;

 if(irisL>pupilL+7){

  for(let rr=.24;rr<=.56;rr+=.04){

   const rad=mask.filter(p=>
    Math.abs(p.r-rr)<.035&&
    Math.abs(p.v)<.65
   ).map(p=>p.l);

   if(
    rad.length>=3&&
    median(rad)<pupilL+(irisL-pupilL)*.43
   )pR=rr;

   else if(rr>.30)break;

  }

 }else pR=.43;

 pR=clamp(pR,.27,.51);

 const illumination=clamp(
  1.12+(irisL-t.L)/320,.99,1.27
 );

 const opacity=clamp(strength*1.4,0,.98);

 for(const {i,x,y,px,py,u,v,r,l} of mask){

  const inner=smooth(pR+.005,pR+.10,r);
  const outer=1-smooth(.92,1,r);

  const lid=smooth(
   .05,
   Math.max(.8,e.radius*.10),
   edgeDistance(px,py,e.lid)
  );

  const highlight=1-smooth(
   Math.max(130,irisL*1.90),
   Math.max(190,irisL*2.55),
   l
  );

  const lash=.70+.30*smooth(
   Math.max(7,pupilL*.75),
   Math.max(24,irisL*.58),
   l
  );

  const a=clamp(
   opacity*inner*outer*lid*highlight*lash
  );

  if(a<.002)continue;

  const c=sample(t,flip?-u:u,v);

  let local=0,n=0;

  for(let oy=-2;oy<=2;oy++){
   for(let ox=-2;ox<=2;ox++){

    const xx=x+ox,yy=y+oy;

    if(xx<0||xx>=W||yy<0||yy>=H)continue;

    const k=(yy*W+xx)*4;

    local+=lum(src[k],src[k+1],src[k+2]);
    n++;

   }
  }

  const detail=clamp(
   (l-local/Math.max(1,n))*.42,-20,20
  );

  const shade=clamp(
   1+(l-irisL)/Math.max(110,irisL*2)*.18,
   .88,1.10
  );

  for(let j=0;j<3;j++){

   out[i+j]=Math.round(
    mix(
     src[i+j],
     clamp(c[j]*illumination*shade+detail,0,255),
     a
    )
   );

  }

 }

 ctx.putImageData(im,x0,y0);

 return true;
}

// APPLY LENS

function apply(canvas,original,landmarks,p,strength=.72){

 if(
  !canvas||!original||!p||
  !canvas.width||!canvas.height
 )return false;

 const ctx=canvas.getContext(
  "2d",{willReadFrequently:true}
 );

 const eyes=getEyes(
  landmarks,canvas.width,canvas.height
 );

 const t=profiles.get(p.id);

 if(!ctx||!t||eyes.length!==2)return false;

 try{

  ctx.clearRect(0,0,canvas.width,canvas.height);

  ctx.drawImage(
   original,0,0,canvas.width,canvas.height
  );

  const s=Number.isFinite(+strength)?
   clamp(+strength):.72;

  if(!s)return true;

  return eyes.map(
   (e,i)=>renderEye(ctx,e,t,s,i===1)
  ).every(Boolean);

 }catch(e){

  console.warn("Lens rendering:",e);
  return false;

 }
}

// EYE PREVIEW

function createEyePreview(source,target,landmarks,padding=1.65){

 if(!source||!target)return false;

 const e=getEyes(
  landmarks,source.width,source.height
 );

 if(e.length!==2)return false;

 const pad=Math.max(...e.map(p=>p.radius))*
  clamp(+padding||1.65,1.3,3);

 const x=Math.max(
  0,
  Math.min(...e.flatMap(p=>p.lid.map(q=>q.x)))-
  pad*.55
 );

 const y=Math.max(
  0,Math.min(...e.map(p=>p.y))-pad
 );

 const ex=Math.min(
  source.width,
  Math.max(...e.flatMap(p=>p.lid.map(q=>q.x)))+
  pad*.55
 );

 const ey=Math.min(
  source.height,Math.max(...e.map(p=>p.y))+pad
 );

 if(ex<=x||ey<=y)return false;

 target.width=Math.min(
  1000,Math.max(320,Math.round((ex-x)*2))
 );

 target.height=Math.max(
  1,Math.round(target.width*(ey-y)/(ex-x))
 );

 const ctx=target.getContext("2d");

 if(!ctx)return false;

 ctx.imageSmoothingEnabled=true;
 ctx.imageSmoothingQuality="high";

 ctx.drawImage(
  source,x,y,ex-x,ey-y,
  0,0,target.width,target.height
 );

 return true;
}

// CATALOG FALLBACK PREVIEW

function createPreview(p,size=160){

 const t=profiles.get(p?.id);

 if(!t)return "";

 const c=document.createElement("canvas");

 size=clamp(Math.round(+size||160),64,300);
 c.width=c.height=size;

 const ctx=c.getContext("2d");
 const im=ctx.createImageData(size,size);

 for(let y=0;y<size;y++){
  for(let x=0;x<size;x++){

   const u=(x+.5-size/2)/(size/2*.94);
   const v=(y+.5-size/2)/(size/2*.94);
   const r=Math.hypot(u,v);

   if(r>=1||r<.25)continue;

   const k=(y*size+x)*4;

   im.data.set([
    ...sample(t,u,v),
    255*smooth(.25,.40,r)*
    (1-smooth(.94,1,r))
   ],k);

  }
 }

 ctx.putImageData(im,0,0);

 return c.toDataURL("image/png");
}

// TEXTURE ENGINE

async function prepareTexture(p){

 const t=profiles.get(p?.id);

 if(!t)return null;

 const size=128;

 const pixels=new Float32Array(size*size*4);

 for(let y=0;y<size;y++){
  for(let x=0;x<size;x++){

   const u=(x+.5-size/2)/(size/2);
   const v=(y+.5-size/2)/(size/2);
   const r=Math.hypot(u,v);

   if(r>=1||r<=.32)continue;

   pixels.set([
    ...sample(t,u,v),
    smooth(.32,.49,r)*
    (1-smooth(.88,1,r))
   ],(y*size+x)*4);

  }
 }

 return {
  size,pixels,
  source:"CATALOG_ARC_COMPACT",
  reconstructed:true
 };
}

// QUALITY AUDIT

async function auditAll(){

 const report=rows.map(p=>({
  brand:p.brand,
  product:p.name,
  id:p.id,
  status:profiles.has(p.id)?
   "CATALOG_ARC_READY":"MISSING",
  source:"Original catalog, compact visible arc"
 }));

 window.LensAuditReport=report;

 console.table(report);

 return report;
}

function textureStatus(){

 return {
  total:rows.length,
  ready:profiles.size,
  unavailable:rows.length-profiles.size,
  source:"CATALOG_ARC_COMPACT",
  reconstructed:true
 };

}

// CUSTOMER PRIVACY

const privacy={

 title:"خصوصيتك تهمنا",

 camera:"صورتك الشخصية التي يتم التقاطها الآن تُستخدم لأغراض التجربة الافتراضية فقط، ولن يتم حفظها على الجهاز أو في أي خوادم أخرى، ويتم حذفها مباشرة عند انتهاء التجربة.",

 reassurance:"استمتعي بتجربتك بكل ثقة وخصوصية.",

 selectionTitle:"اختيارك بأمان وخصوصية",

 selection:"البائع سيطلع على تفاصيل اختيارك فقط، ولن يشاهد صورتك أو تفاصيل وجهك."

};

// PUBLIC LIBRARY

window.LensLibrary={

 version:"6.0-C",

 getBrands,
 getProducts,
 getAllProducts,
 getProduct,
 getCollections,
 getEffectLevels,
 getEyes,

 apply,
 createEyePreview,
 createPreview,

 prepareTexture,
 auditAll,
 textureStatus,

 privacy

};

console.info(
 "BLUE FRAME V6.0-C:",
 profiles.size,
 "catalog profiles"
);

})();

// BLUE FRAME V6.1-C | Safe Eyelid Protection
(()=>{
  "use strict";

  const L=window.LensLibrary;
  if(!L || L.version!=="6.0-C") return;

  const previousApply=L.apply;

  const lids=[
    [33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7],
    [362,398,384,385,386,387,388,466,263,249,390,373,374,380,381,382]
  ];

  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

  function safeLids(landmarks,w,h){

    const eyes=L.getEyes(landmarks,w,h);
    if(eyes.length!==2) return null;

    const adjusted=landmarks.slice();

    for(let k=0;k<2;k++){

      const eye=eyes[k],ids=lids[k],p=eye.lid;

      const dx=p[8].x-p[0].x;
      const dy=p[8].y-p[0].y;
      const len=Math.hypot(dx,dy);

      if(len<2) return null;

      const tx=dx/len,ty=dy/len;
      const nx=-ty,ny=tx;

      const dot=q=>({
        x:(q.x-p[0].x)*tx+(q.y-p[0].y)*ty,
        y:(q.x-p[0].x)*nx+(q.y-p[0].y)*ny
      });

      const upper=p.slice(0,9).map(dot);

      const lower=[
        p[0],...p.slice(8).reverse()
      ].map(dot);

      const average=a=>a.slice(1,-1)
        .reduce((s,q)=>s+q.y,0)/7;

      const sign=average(lower)>=average(upper)?1:-1;

      const interpolate=(curve,x)=>{

        const a=curve.slice().sort((q,r)=>q.x-r.x);

        for(let i=1;i<a.length;i++){

          if(x<=a[i].x){

            const t=clamp(
              (x-a[i-1].x)/
              (a[i].x-a[i-1].x||1),0,1
            );

            return a[i-1].y+
              (a[i].y-a[i-1].y)*t;
          }
        }

        return a[a.length-1].y;
      };

      for(let i=1;i<p.length;i++){

        if(i===8) continue;

        const top=i<8;
        const q=dot(p[i]);

        const opposite=interpolate(
          top?lower:upper,q.x
        );

        const gap=Math.max(
          0,(top?1:-1)*sign*(opposite-q.y)
        );

        const safety=Math.min(
          eye.radius*(top ? .23 : .105),
          gap*(top ? .26 : .16)
        );

        const shift=(top?1:-1)*sign*safety;
        const id=ids[i];

        adjusted[id]={
          ...landmarks[id],
          x:(p[i].x+nx*shift)/w,
          y:(p[i].y+ny*shift)/h
        };
      }
    }

    return adjusted;
  }

  L.apply=function(
    canvas,original,landmarks,product,strength
  ){

    if(!canvas || !original || !landmarks)
      return false;

    const safe=safeLids(
      landmarks,canvas.width,canvas.height
    );

    if(!safe) return false;

    return previousApply.call(
      L,canvas,original,safe,product,strength
    );
  };

  L.version="6.1-C";
  L.eyelidProtection=true;

  console.info(
    "BLUE FRAME V6.1-C | Safe Eyelid Protection Active"
  );

})();

// BLUE FRAME V6.2-C | Seamless iris and eyelid transition
(()=>{
"use strict";
const L=window.LensLibrary;
if(!L||L.version!=="6.1-C")return;

const apply61=L.apply;

const lids=[
 [33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7],
 [362,398,384,385,386,387,388,466,263,249,390,373,374,380,381,382]
];

const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

const smooth=(a,b,v)=>{
 const t=clamp((v-a)/(b-a));
 return t*t*(3-2*t);
};

const light=(d,i)=>
 .2126*d[i]+.7152*d[i+1]+.0722*d[i+2];

function curveAt(curve,x){

 for(let j=1;j<curve.length;j++){

  if(x<=curve[j].x){

   const a=curve[j-1],b=curve[j];

   return a.y+(b.y-a.y)*
    clamp((x-a.x)/(b.x-a.x||1));

  }

 }

 return curve[curve.length-1].y;
}

function shape(e){

 const p=e.lid,a=p[0],b=p[8];
 const w=Math.hypot(b.x-a.x,b.y-a.y);

 if(w<2)return null;

 const tx=(b.x-a.x)/w;
 const ty=(b.y-a.y)/w;

 let nx=-ty,ny=tx;

 const project=q=>({
  x:(q.x-a.x)*tx+(q.y-a.y)*ty,
  y:(q.x-a.x)*nx+(q.y-a.y)*ny
 });

 if(project(p[4]).y>project(p[12]).y){
  nx=-nx;
  ny=-ny;
 }

 const sort=v=>v.map(project)
  .sort((x,y)=>x.x-y.x);

 return {
  w,nx,ny,project,
  top:sort(p.slice(0,9)),
  bottom:sort([p[0],...p.slice(8)])
 };
}

function distances(s,x,y){

 const q=s.project({x,y});

 if(q.x<=0||q.x>=s.w)return [-1,-1];

 return [
  q.y-curveAt(s.top,q.x),
  curveAt(s.bottom,q.x)-q.y
 ];
}

function render(
 canvas,original,landmarks,product,strength
){

 if(!canvas||!original||!landmarks)return false;

 const w=canvas.width,h=canvas.height;
 const eyes=L.getEyes(landmarks,w,h);

 if(eyes.length!==2)return false;

 const expanded=landmarks.slice();
 const regions=[];

 try{

  const scratch=document.createElement("canvas");

  for(let k=0;k<2;k++){

   const e=eyes[k],s=shape(e),r=e.radius;

   if(!s)return false;

   for(let i=1;i<16;i++){

    if(i===8)continue;

    const top=i<8;
    const id=lids[k][i];
    const p=e.lid[i];

    const shift=(top?-.37:.23)*r;

    expanded[id]={
     ...landmarks[id],
     x:(p.x+s.nx*shift)/w,
     y:(p.y+s.ny*shift)/h
    };

   }

   const x=Math.max(0,Math.floor(e.x-2*r-3));
   const y=Math.max(0,Math.floor(e.y-2*r-3));

   const W=Math.min(w,Math.ceil(e.x+2*r+3))-x;
   const H=Math.min(h,Math.ceil(e.y+2*r+3))-y;

   if(W<1||H<1)return false;

   scratch.width=W;
   scratch.height=H;

   const sc=scratch.getContext(
    "2d",{willReadFrequently:true}
   );

   sc.drawImage(original,-x,-y,w,h);

   const data=sc.getImageData(0,0,W,H);
   const values=[];

   for(let j=0;j<H;j++){

    for(let i=0;i<W;i++){

     const X=x+i+.5,Y=y+j+.5;

     const rr=Math.hypot(
      X-e.x,Y-e.y
     )/r;

     const [u,v]=distances(s,X,Y);

     if(rr>.47&&rr<.84&&u>.12*r&&v>.08*r)
      values.push(light(data.data,(j*W+i)*4));

    }

   }

   values.sort((a,b)=>a-b);

   regions.push({
    x,y,W,H,e,s,data,
    irisL:Math.max(
     15,values[Math.floor(values.length/2)]||45
    )
   });

  }

  if(!apply61.call(
   L,canvas,original,expanded,product,strength
  ))throw new Error("Lens rendering failed");

  const ctx=canvas.getContext(
   "2d",{willReadFrequently:true}
  );

  for(const {x,y,W,H,e,s,data,irisL} of regions){

   const im=ctx.getImageData(x,y,W,H);

   const src=data.data;
   const dst=im.data;
   const r=e.radius;

   for(let j=0;j<H;j++){

    for(let i=0;i<W;i++){

     const m=(j*W+i)*4;

     const [u,v]=distances(
      s,x+i+.5,y+j+.5
     );

     const upper=smooth(
      Math.max(.35,r*.035),
      Math.max(.85,r*.145),u
     );

     const lower=smooth(
      Math.max(.15,r*.015),
      Math.max(.60,r*.095),v
     );

     const d=light(src,m)/irisL;

     const lash=1-
      (1-smooth(.28,.78,d))*
      (1-smooth(r*.08,r*.27,u))*.75;

     const keep=upper*lower*lash;

     for(let c=0;c<3;c++){

      dst[m+c]=Math.round(
       src[m+c]+(dst[m+c]-src[m+c])*keep
      );

     }

    }

   }

   ctx.putImageData(im,x,y);

  }

  return true;

 }catch(error){

  try{

   const ctx=canvas.getContext("2d");

   ctx.clearRect(0,0,w,h);
   ctx.drawImage(original,0,0,w,h);

  }catch(_){}

  console.warn(
   "Blue Frame eyelid transition:",error
  );

  return false;
 }
}

L.apply=render;
L.version="6.2-C";
L.eyelidProtection=true;

console.info(
 "BLUE FRAME V6.2-C | Seamless eyelid transition active"
);

})();
// BLUE FRAME V6.3-C
(()=>{
"use strict";
const L=window.LensLibrary;
if(!L||L.version!=="6.2-C")return;
const previous=L.apply;

const data=`tea|402018582f2565392c66392d60372d5d352c
la-bella|5c33266c3e2c6f45306648345f48375d4738
marble|69423b784e467e5a5480615e7f6465826869
malakite|70585078635783776e7c797374757773767a
doll|5c33266b3f2e7148366844365b3b325d3d35
mood|431f16552a1e6840366e4b436c4f47694d46
opal|41231b5b35297a4c3c764c3b644034603d32
stone|4725225c3b3d62464d5e454c553f49543f49
petroleum|4227205e4b45776e5972715f676d62646e63
drama|66453a674a3f6b4d4460463c5947465f4f4d
arabia-eye|724d43724f456f4f466049435648495a5151
date|764a3b7548396e43375f3c366d5a587a635f
cortado|906550906852896657896b60a0837ea78780
caffe|61423d6b4c4571534e7056525d4b49614f4e
gray|73554d77574f6e5955675a5d60595f696267
honey|88644792684e91674d906752805d50805f56
smokey|6f5855765f5f705f616459605e5a615d5c65
latte|6c4331714a35754f3b724e3980574089614b
mist|7c5b528a6a63896c657c66676b595e69585c
caramel|744e447b554a7c5a4f78595083696591736e
brown|77717e796d797d70757b654d7358437c614f
sky-blue|4e2a1e603d2c716a5a717e7d6d858d698691
sugar-gray|7e786e8b8a8190908683837d7a7975767673
olivine|3f251b4c3026604c3b655642645c45625b45
cloud|4e322c695c57817f6d888d76868d7e81897d
lime|604c47674b417e6a5483745d887e62878063
contour|50312d583a345c3e3a65433d644340664540
snowy|6661696d65627e7476837f817f7c807c7b7f`;

const palette=new Map(
 data.trim().split("\n").map(line=>{
  const [name,hex]=line.split("|");
  return [
   "lensme-"+name,
   hex.match(/.{2}/g).map(x=>parseInt(x,16))
  ];
 })
);

const ids=[[469,470,471,472],[474,475,476,477]];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

const sm=(a,b,x)=>{
 const t=clamp((x-a)/(b-a));
 return t*t*(3-2*t);
};

const lum=(d,i)=>
 .2126*d[i]+.7152*d[i+1]+.0722*d[i+2];

const med=a=>a.length?
 a.sort((x,y)=>x-y)[Math.floor(a.length/2)]:0;

function inside(x,y,p){
 let yes=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  let a=p[i],b=p[j];
  if(
   (a.y>y)!==(b.y>y)&&
   x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x
  )yes=!yes;
 }
 return yes;
}

function dist(x,y,p){
 let d=Infinity;
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length];
  const u=b.x-a.x,v=b.y-a.y;
  const t=clamp(
   ((x-a.x)*u+(y-a.y)*v)/(u*u+v*v||1)
  );
  d=Math.min(
   d,Math.hypot(x-a.x-u*t,y-a.y-v*t)
  );
 }
 return d;
}

function geo(e){
 const [a,b,c,d]=e.ring;

 let ux=(a.x-c.x)/2,uy=(a.y-c.y)/2;
 let vx=(b.x-d.x)/2,vy=(b.y-d.y)/2;

 if(ux<0){ux=-ux;uy=-uy}
 if(vy<0){vx=-vx;vy=-vy}

 if(Math.abs(ux*vy-uy*vx)<e.radius*e.radius*.3){
  ux=e.radius;uy=0;vx=0;vy=e.radius;
 }

 return {
  x:e.x*.8+e.ring.reduce((s,p)=>s+p.x,0)*.05,
  y:e.y*.8+e.ring.reduce((s,p)=>s+p.y,0)*.05,
  ux,uy,vx,vy,
  det:ux*vy-uy*vx
 };
}

function scaleFit(e,g,src,w,h){

 const hits=[[],[]];

 const Y=(x,y)=>lum(
  src,
  (
   clamp(Math.floor(y),0,h-1)*w+
   clamp(Math.floor(x),0,w-1)
  )*4
 );

 for(let k=0;k<18;k++){

  const t=k*Math.PI/9;
  const cos=Math.cos(t),sin=Math.sin(t);

  if(Math.abs(cos)<.50)continue;

  const dx=g.ux*cos+g.vx*sin;
  const dy=g.uy*cos+g.vy*sin;

  let best=0,at=1;

  for(let r=.82;r<=1.15;r+=.035){

   const x=g.x+dx*(r+.075);
   const y=g.y+dy*(r+.075);

   if(!inside(x,y,e.lid)||dist(x,y,e.lid)<.5)
    continue;

   const a=Y(g.x+dx*(r-.075),g.y+dy*(r-.075));
   const b=Y(x,y),score=b-a;

   if(score>best){
    best=score;
    at=r;
   }
  }

  if(best>Math.max(
   12,Y(g.x+dx*.7,g.y+dy*.7)*.19
  ))hits[cos>0?1:0].push(at);

 }

 if(hits[0].length<2||hits[1].length<2)return 1;

 const a=med(hits[0]),b=med(hits[1]);

 if(Math.abs(a-b)>.13)return 1;

 return clamp((a+b)/2+.02,.95,1.09);
}

function radial(colors,r){
 const t=clamp((r-.44)/.47)*5;
 const i=Math.floor(t);
 const j=Math.min(5,i+1),f=t-i;

 return [0,1,2].map(c=>
  colors[i*3+c]*(1-f)+colors[j*3+c]*f
 );
}

function paint(ctx,e,col,strength){

 const g=geo(e),R=e.radius;
 const w=ctx.canvas.width,h=ctx.canvas.height;

 const x0=Math.max(
  0,Math.floor(g.x-Math.abs(g.ux)-Math.abs(g.vx)-2)
 );

 const y0=Math.max(
  0,Math.floor(g.y-Math.abs(g.uy)-Math.abs(g.vy)-2)
 );

 const W=Math.min(
  w,Math.ceil(g.x+Math.abs(g.ux)+Math.abs(g.vx)+2)
 )-x0;

 const H=Math.min(
  h,Math.ceil(g.y+Math.abs(g.uy)+Math.abs(g.vy)+2)
 )-y0;

 if(W<1||H<1)return false;

 const im=ctx.getImageData(x0,y0,W,H);
 const out=im.data;
 const src=new Uint8ClampedArray(out);

 const p=[],iris=[],pupil=[];

 for(let y=0;y<H;y++)for(let x=0;x<W;x++){

  const X=x0+x+.5,Y=y0+y+.5;
  const dx=X-g.x,dy=Y-g.y;

  const u=(dx*g.vy-dy*g.vx)/g.det;
  const v=(dy*g.ux-dx*g.uy)/g.det;
  const r=Math.hypot(u,v);

  if(r>=1||!inside(X,Y,e.lid))continue;

  const i=(y*W+x)*4,l=lum(src,i);

  p.push({x,y,X,Y,i,u,v,r,l});

  if(r<.22)pupil.push(l);
  if(r>.53&&r<.84&&v>=-.12)iris.push(l);

 }

 if(p.length<10)return true;

 const base=Math.max(17,med(iris)||45);
 const pL=med(pupil);

 let pr=.28;

 if(base>pL+7){

  for(let r=.24;r<=.54;r+=.04){

   const a=p.filter(q=>
    Math.abs(q.r-r)<.045&&Math.abs(q.v)<.6
   ).map(q=>q.l);

   if(a.length>=3&&med(a)<pL+(base-pL)*.45)
    pr=r;
   else if(r>.30)break;

  }

 }else pr=.40;

 pr=clamp(pr,.26,.51);

 const power=clamp(strength*1.22,0,.92);

 for(const q of p){

  const {x,y,X,Y,i,u,v,r,l}=q;
  const d=dist(X,Y,e.lid);

  const lid=sm(
   Math.max(.25,R*(v<0?.04:.013)),
   Math.max(.8,R*(v<0?.15:.095)),d
  );

  const dark=1-.65*
   (1-sm(.28,.80,l/base))*
   (1-sm(R*.08,R*.27,d));

  const highlight=1-sm(
   Math.max(115,base*1.7),
   Math.max(185,base*2.5),l
  );

  const alpha=power*
   sm(pr+.005,pr+.11,r)*
   (1-sm(.94,1,r))*lid*dark*highlight;

  let sum=0,n=0;

  for(let yy=Math.max(0,y-1);yy<=Math.min(H-1,y+1);yy++)
   for(let xx=Math.max(0,x-1);xx<=Math.min(W-1,x+1);xx++){
    sum+=lum(src,(yy*W+xx)*4);
    n++;
   }

  const detail=clamp(
   (l-sum/Math.max(n,1))*.76,-23,23
  );

  const angle=Math.atan2(v,u);

  const fibers=(
   Math.sin(37*angle+5*r)+
   .5*Math.sin(63*angle-4*r)
  )*2.8;

  const shade=clamp(.82+.24*l/base,.80,1.15);

  const rgb=radial(
   col,.44+.47*clamp((r-pr)/(1-pr))
  );

  for(let c=0;c<3;c++){

   const target=clamp(
    rgb[c]*shade+detail+fibers,0,255
   );

   out[i+c]=Math.round(
    src[i+c]+(target-src[i+c])*alpha
   );

  }

 }

 ctx.putImageData(im,x0,y0);
 return true;
}

L.apply=function(
 canvas,original,landmarks,product,strength=.72
){

 if(!canvas||!original||!product||!landmarks)
  return false;

 const w=canvas.width,h=canvas.height;
 const eyes=L.getEyes(landmarks,w,h);

 if(eyes.length!==2)return false;

 try{

  const tmp=document.createElement("canvas");
  tmp.width=w;tmp.height=h;

  const sc=tmp.getContext(
   "2d",{willReadFrequently:true}
  );

  sc.drawImage(original,0,0,w,h);

  const src=sc.getImageData(0,0,w,h).data;
  const fit=landmarks.slice();

  const fitted=eyes.map((e,k)=>{

   const g=geo(e);
   const s=scaleFit(e,g,src,w,h);

   const ring=e.ring.map((p,j)=>{

    const q={
     x:e.x+(p.x-e.x)*s,
     y:e.y+(p.y-e.y)*s
    };

    fit[ids[k][j]]={
     ...landmarks[ids[k][j]],
     x:q.x/w,y:q.y/h
    };

    return q;
   });

   return {...e,ring,radius:e.radius*s};

  });

  const col=palette.get(product.id);

  if(!col)return previous.call(
   L,canvas,original,fit,product,strength
  );

  const ctx=canvas.getContext(
   "2d",{willReadFrequently:true}
  );

  ctx.clearRect(0,0,w,h);
  ctx.drawImage(original,0,0,w,h);

  return fitted.map(e=>paint(
   ctx,e,col,clamp(Number(strength)||0)
  )).every(Boolean);

 }catch(err){

  console.warn("V6.3 adaptive iris:",err);

  return previous.call(
   L,canvas,original,landmarks,product,strength
  );

 }

};

L.version="6.3-C";
L.lensMeRadialProfiles=palette.size;

console.info(
 "BLUE FRAME V6.3-C | Iris fit + "+
 palette.size+" Lens Me profiles"
);

})();

// BLUE FRAME V6.4-C
(()=>{
"use strict";
const L=window.LensLibrary;
if(!L||L.version!=="6.3-C"){
 console.warn("V6.4 requires V6.3-C");return;
}
const previous=L.apply,preview=L.createEyePreview;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const sm=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
const lum=(d,i)=>.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];
const samples=Uint8Array.from(atob("f4CBgIF/gH+CgIB/gICAgH6Efn9/h3x/fIOFgH+AfYF/f4V9f4GCgoF8f4F+gYR9gIGAgYB/f36CgIN9fYCDfod8f39+g4F/foJ/gYF/gH2EgIB/gH+Ef4B/gH6CgIJ8g39/foCAgoF9gICAf4SCfn5/g39+gIJ/gIB+goGBfX6BgYF/goCCfYN9gn98g4N9gYGAf4R/gH99foCDgn9+goF9fYJ/goJ+gX2EgXmEgniIfYCBfYN8iX1+e4CFgIR9foKAgoCAgHyAgIZ8foKFgX19g4CAeYOCf4N+gXyGfX+AgYCAgn1/goN+gHyBf4KAf4R/hHd/hneGgH+Cgn58hYiGgXd6foKAfnx7ioGAhYF4gH2Ee4l5gYN+gIB/goV7fn+Dh3qFfYF4hoB+f3uDeIKAfoOEgoN+f4WCfX1+f4SEhnx6gXqFd4CEgYGDfYOAeIaDgn59gYGBgYJ8foCDgn+AfoGAgYF+fYSBgX+AfoGAgoB/fYKCgICAfn+AgIV9e4OFfn+Afn6EgoR6f4KCfX58iYB7f4KAgoN8fYCAgIOBgIB9foCAgYB/hH6Bf4B+hH6Af35/gYGAf4J/gXx+gIOBhIGCf3yAgYN8f4GAgH2BgIR+gX5/hIB/fn+AhYN7goF/gH1+goGCgoJ9e4GEgn9/fn+Cg4J7fIR9goV8gX59g36CfIV+f4F+iXiCgHyEfYODfH6ChHqCfoKBgX+Cf31/g4CAfoGAfYOBf4GCfoB+f4N/gYCCe4OBgYB+f4R+foKBf4GDfn+Af4KAf4R7f4KAgICDf4F/gX+AhHuAgn+Af4N/fYCFfoF+foCCgIF/fIKCgnyDgn2CgoF8gYCBfoB+gn9/goGAf4KBfoB+hIN+fIGCfYSBfoB/hH99gX+Bf39+hX98inaGgX5+fn+Ge4aBe3yIf32AgYJ6hX9/gXmGf4CAe4h5hICJdn+GfYF+gIN4dIeMfXZ8hIB9gIB0e4uMiHt4fYh4gX1/e3qMhnl5hIF+fYR7dX+Mf3R5iHuBgH6CfH+FgXuCiHp/g4N+e4CAf4KAg36AhIB9e3+BhIB+hIN8gYF9f4J/fYR+gYZ7f4R8gX+BgoF8goCAf4F+f4CFgH2AhH6AfIOBf3+BhH9+gn2AeoSCfIJ/f4V7hX6AfoJ/e4KDhHp+hIR9eYWCf4KAgX59fox6hIB8eIOEg397hX1/eoZ8goGCf358hYCBgHx9f4ODg3iFg4F9foCAfn+EgoB7hYF9f4F+fYGDgoB6g4Z7foN/fX+Eg398gn+C"),c=>c.charCodeAt(0));
const indices=new Map(L.getAllProducts().map((p,i)=>[p.id,i]));

function refine(canvas,original,e,p){
 const R=e.radius,[a,b,c,d]=e.ring;
 let ux=(a.x-c.x)/2,uy=(a.y-c.y)/2;
 let vx=(b.x-d.x)/2,vy=(b.y-d.y)/2;

 if(ux<0){ux=-ux;uy=-uy}
 if(vy<0){vx=-vx;vy=-vy}
 if(Math.abs(ux*vy-uy*vx)<R*R*.3){
  ux=R;uy=0;vx=0;vy=R;
 }

 const det=ux*vy-uy*vx;
 const x0=Math.max(0,Math.floor(e.x-R*1.6));
 const y0=Math.max(0,Math.floor(e.y-R*1.6));

 const W=Math.min(canvas.width-x0,Math.ceil(R*3.2)+2);
 const H=Math.min(canvas.height-y0,Math.ceil(R*3.2)+2);
 if(W<3||H<3)return;

 const buf=document.createElement("canvas");
 buf.width=W;buf.height=H;

 const sc=buf.getContext("2d",{willReadFrequently:true});
 const ctx=canvas.getContext("2d",{willReadFrequently:true});

 sc.drawImage(original,-x0,-y0,canvas.width,canvas.height);

 const src=sc.getImageData(0,0,W,H).data;
 const img=ctx.getImageData(x0,y0,W,H);
 const out=img.data;
 const idx=indices.get(p.id),span=idx*12;

 for(let y=1;y<H-1;y++){
  for(let x=1;x<W-1;x++){
   const i=(y*W+x)*4;
   const dx=x0+x+.5-e.x,dy=y0+y+.5-e.y;
   const u=(dx*vy-dy*vx)/det;
   const v=(dy*ux-dx*uy)/det;
   const r=Math.hypot(u,v);

   if(r>.1+1.12||r<.26)continue;

   const change=
    Math.abs(out[i]-src[i])+
    Math.abs(out[i+1]-src[i+1])+
    Math.abs(out[i+2]-src[i+2]);

   if(!change)continue;

   const l=lum(src,i);
   const local=(
    lum(src,i-4)+lum(src,i+4)+
    lum(src,i-W*4)+lum(src,i+W*4)
   )/4;

   const angle=clamp(
    (Math.atan2(Math.abs(v),u)-Math.PI*.1)/(Math.PI*.8)
   )*11;

   const n=Math.floor(angle),f=angle-n;
   const pattern=idx===undefined?0:(
    samples[span+n]*(1-f)+
    samples[span+Math.min(n+1,11)]*f-128
   );

   const mask=
    sm(3,23,change)*
    sm(.32,.50,r)*
    (1-sm(.82,1.08,r))*
    sm(12,38,l)*
    (1-sm(160,225,l));

   const detail=mask*clamp(
    (l-local)*.6+pattern*.8,-15,15
   );

   const fade=1-.16*sm(.83,1.08,r);

   for(let k=0;k<3;k++){
    out[i+k]=Math.round(clamp(
     src[i+k]+(out[i+k]-src[i+k])*fade+detail,
     0,255
    ));
   }
  }
 }

 ctx.putImageData(img,x0,y0);
 buf.width=buf.height=1;
}

L.apply=function(canvas,original,landmarks,product,strength=.72){
 const s=clamp(Number(strength)||0);

 const factor={
  lensme:.21,
  diva:.28,
  xlens:.24,
  korean:.24
 }[product?.brand]??.24;

 const gain=s*(1-factor*s)*(
  ['lensme-sky-blue','lensme-cloud'].includes(product?.id)
  ?.94:1
 );

 const ok=previous.call(
  L,canvas,original,landmarks,product,gain
 );

 if(!ok||!s||canvas===original)return ok;

 try{
  for(const eye of L.getEyes(
   landmarks,canvas.width,canvas.height
  )){
   refine(canvas,original,eye,product);
  }
 }catch(error){
  console.warn("V6.4 texture:",error);
 }

 return ok;
};

let lastEyes=[],redraw=()=>{};

L.createEyePreview=function(source,target,landmarks,padding){
 const result=preview.call(L,source,target,landmarks,padding);

 if(source?.id==="contactCanvas"){
  lastEyes=result?
   L.getEyes(landmarks,source.width,source.height)
    .sort((a,b)=>a.x-b.x):[];

  redraw();
 }

 return result;
};

function init(){
 const $=id=>document.getElementById(id);
 const root=$("contactExperience");
 const tryon=$("contactTryon");
 const zoom=$("contactZoom");
 const face=$("contactCanvas");
 const selected=$("contactSelected");

 if(!root||!tryon||!zoom||!face||$("bf64-inspect"))return;

 const style=document.createElement("style");

 style.textContent=`
 #bf64-inspect{
  display:block;width:100%;padding:7px;
  border:1px solid #bea283;
  background:#fffaf5;color:#681332;
  border-radius:10px;
  font:600 12px Tahoma,sans-serif;
  cursor:pointer
 }

 #bf64-dialog{
  box-sizing:border-box;
  max-width:min(96vw,850px);
  width:850px;
  max-height:92dvh;
  overflow:auto;
  border:1px solid #c6ab92;
  border-radius:22px;
  padding:16px;
  background:#fffaf5;
  color:#381b29;
  font:14px Tahoma,sans-serif;
  text-align:center
 }

 #bf64-dialog::backdrop{
  background:#20141cbd
 }

 #bf64-dialog header,#bf64-dialog nav{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:7px;
  flex-wrap:wrap;
  margin:8px 0
 }

 #bf64-dialog header{
  justify-content:space-between
 }

 #bf64-dialog button{
  border:1px solid #c6ab92;
  border-radius:30px;
  background:white;
  color:#681332;
  font:600 13px Tahoma,sans-serif;
  padding:10px 14px;
  cursor:pointer
 }

 #bf64-dialog button[aria-pressed="true"]{
  background:#681332;
  color:white;
  border-color:#681332
 }

 #bf64-dialog canvas{
  display:block;
  width:100%;height:auto;
  max-height:56dvh;
  object-fit:contain;
  background:#e8ddd7;
  border-radius:12px
 }
 `;

 document.head.append(style);

 const btn=document.createElement("button");
 btn.id="bf64-inspect";
 btn.type="button";
 btn.textContent="تكبير تفاصيل العين";

 const dialog=document.createElement("dialog");
 dialog.id="bf64-dialog";
 dialog.dir="rtl";

 dialog.innerHTML=`
 <header>
  <strong>تفاصيل العدسة</strong>
  <button type="button" data-close>إغلاق ×</button>
 </header>
 <div data-name></div>
 <canvas width="1" height="1"></canvas>
 <nav>
  <button type="button" data-eye="both">العينان</button>
  <button type="button" data-eye="0">العين يسار الصورة</button>
  <button type="button" data-eye="1">العين يمين الصورة</button>
 </nav>
 <nav>
  <button type="button" data-step="-1">اللون السابق</button>
  <button type="button" data-step="1">اللون التالي</button>
 </nav>
 `;

 document.body.append(dialog);

 const inspect=dialog.querySelector("canvas");
 const name=dialog.querySelector("[data-name]");
 let mode="both",finger=0;

 const visible=()=>!root.hidden&&!tryon.hidden&&
  !zoom.hidden&&zoom.width>1;

 const cards=()=>Array.from(
  tryon.querySelectorAll(".p52-color")
 );

 const active=()=>tryon.querySelector(".p52-color.active");

 const remembered=new Map();

 function remember(){
  const b=active();
  if(b)remembered.set(b.dataset.brand,b.dataset.product);
 }

 function clean(){
  inspect.width=inspect.height=1;
  name.textContent="";
  mode="both";
 }

 function close(){
  if(dialog.open)dialog.close();
  clean();
 }

 redraw=()=>{
  if(!dialog.open||!visible())return;

  name.textContent=selected?.textContent||"";

  const eye=mode==="both"?null:lastEyes[Number(mode)];

  if(eye){
   const pad=eye.radius*1.65;

   const x=Math.max(
    0,Math.min(...eye.lid.map(q=>q.x))-eye.radius*.35
   );

   const y=Math.max(0,eye.y-pad);

   const w=Math.min(
    face.width,
    Math.max(...eye.lid.map(q=>q.x))+eye.radius*.35
   )-x;

   const h=Math.min(face.height,eye.y+pad)-y;

   if(w>0&&h>0){
    inspect.width=Math.min(1000,Math.max(320,Math.round(w*3)));
    inspect.height=Math.max(1,Math.round(inspect.width*h/w));

    const ctx=inspect.getContext("2d");
    ctx.imageSmoothingQuality="high";

    ctx.drawImage(
     face,x,y,w,h,0,0,inspect.width,inspect.height
    );
   }
  }else{
   inspect.width=zoom.width;
   inspect.height=zoom.height;
   inspect.getContext("2d").drawImage(zoom,0,0);
  }

  dialog.querySelectorAll("[data-eye]").forEach(b=>
   b.setAttribute("aria-pressed",String(b.dataset.eye===mode))
  );

  dialog.querySelectorAll("[data-step]").forEach(b=>
   b.disabled=cards().length<2
  );
 };

 btn.addEventListener("click",()=>{
  if(!visible())return;
  mode="both";
  dialog.showModal();
  redraw();
 });

 dialog.addEventListener("close",clean);

 dialog.addEventListener("click",ev=>{
  const b=ev.target.closest("button");
  if(!b)return;

  if(b.hasAttribute("data-close")){
   close();
  }else if(b.dataset.eye!==undefined){
   mode=b.dataset.eye;
   redraw();
  }else if(b.dataset.step!==undefined){
   const all=cards();
   if(!all.length)return;

   const i=all.indexOf(active());

   const n=(
    Math.max(i,0)+Number(b.dataset.step)+all.length
   )%all.length;

   all[n].click();
   requestAnimationFrame(redraw);
  }
 });

 root.addEventListener("click",ev=>{
  const tab=ev.target.closest(".p52-tab");
  if(!tab)return;

  remember();
  const brand=tab.dataset.brand,token=++finger;

  queueMicrotask(()=>{
   if(token!==finger||!visible())return;

   const list=cards().filter(b=>b.dataset.brand===brand);

   if(!list.length||list.some(b=>
    b.classList.contains("active")
   ))return;

   (
    list.find(b=>b.dataset.product===remembered.get(brand))
    ||list[0]
   ).click();
  });
 },true);

 function sync(){
  if(zoom.parentNode&&zoom.nextElementSibling!==btn){
   zoom.after(btn);
  }

  if(btn.hidden===visible())btn.hidden=!visible();

  if(!visible()){
   if(dialog.open)close();
   remembered.clear();
   lastEyes=[];
  }else if(dialog.open){
   redraw();
  }
 }

 const watch=new MutationObserver(sync);

 watch.observe(root,{
  subtree:true,
  childList:true,
  attributes:true,
  attributeFilter:["hidden"]
 });

 document.addEventListener("visibilitychange",()=>{
  if(document.hidden)close();
 });

 window.addEventListener("pagehide",()=>{
  close();
  lastEyes=[];
  remembered.clear();
 });

 sync();
}

if(typeof document.getElementById==="function"){
 if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",init,{once:true});
 }else{
  init();
 }
}

L.version="6.4-C";

console.info("BLUE FRAME V6.4-C | 80 catalog textures + eye inspection");
})();

// BLUE FRAME V6.5-C
(()=>{
"use strict";
const L=window.LensLibrary;
if(!L||L.version!=="6.4-C"){
 console.warn("V6.5 needs V6.4-C");return;
}

const fallback=L.apply;
const data=Uint8Array.from(atob("Nx0WTywjWDMoVDIpUjAogIGAgIF/UC4jXjkpXT8uVUAxUj8ygICBf4J+UjcyX0M+ZE1KZVJSZlRUf4KAf3+BVUQ/XVBJYlxXW1tbWVtdgIJ/gH+AUC4jXjosXj4xUjcuUTYvgIB/f4GAOhwUTiohXT42X0U/XUU/f4CBf4GAOB8ZVjQqaEQ2WzwxVjgugICAf4J/PSEfUTc6VD5ETDlBSjhBf4GAf4F/OSMdWEpCZ2NSXmFXW2FYgX+AgX+AWT00W0I6WUE5Tz88UkRCgYB/gX+AY0U8Y0Y+WkQ9TkA/T0VFgICBfoGAZ0I1ZD8zWTkxXElHZlNQgX+AgICAakw+aU5AZU9Gc15aeWNfgYCBgH6BVTs3X0VAYktHVkVDVUZEgYB/gIGAZExFZk5IXk9PVk9TWlRYf4N/fYKAd1lBf1xHflxIc1VIcVVLgIJ+foKAYU5MZlRVXVJVVFBVU1FYgIGAfoCBXjwtY0MyZUY1bEs5dFJAgIN9gn2CbFFJeV9Zcl1bYlJVXk9TgYCBfoCAZUU9a01Ea1BHcFpVemJegIGBfoCBaWRva2FqbV5XZlE/alREgYJ8f4KAQyYcV0AyZGdgYnR5YHV9gICGfXyAZGBYcG9obW1nY2JfYGBdfYKBg3yBNyEZRzEnVkg4WFA+V1A+gn2BgICAPCgjV09JaGlbam9jZ21jfoSAf39/VEM/X0k/cWJQd21Xd3BYfX6BgIOBRSwoTTUwVDk1Vzw5WD05goB+gYR7UU1TWlRSZmFiZmNmZGJlfn6CgYCBWjUrXDovWToxWTowXj41f4J+gYF/VDQtVzYuWDgvUzctTDMsf4J/gICAVDQxWDgzXT43XD81WzszgIF/f4GAUDMsVDQsVjctUjYsTjUrf4GAf4CBSy4sUjMwXTs2Y0E5YD83f4GAfoJ/cEo8c0w7b0g4XT0xWTo0gYB+hH2BYUQ1XUAzUjUrUTctfWllgn2AgYF/a01Ca01CaUxCbE9Fk3tzf4CAgYB/Uzs9Uzw/Tjk9Qi8xSzo7gYB+gYCAXz4wWzsvUDUrVz86i3Bqf3+CgoB+TDIwUTQwVzcxXDwxYEAzgn6Af4CBRC8yRTIzRzY2STo6TD0+f4F/f4J/XT06YkI+a0dGaUdGYkNBgX9+gYF/XDw1XD82Wj41UDsxQzQufoN/f4J/X01HaFZQa1lTbFpUbFtUgICAgICATUc/R0tEQUtLO0tPPk5UgH+AgIGAQSwfSjUmUj0sVT4sVT0rgH+Af4CBRi0kTjInVDkqVTstVDwwgIF+gX+AVVVNX19VYGBXWFdQTkxGgICBf3+BUDc0WUA9YEVBYUdDYUhFgH6BgX+BVEdCVEhCUkY/UUQ9VEdBgICCf3+Bc2RaeGpefG5kgHRrfHFogX2BgIGATDwwVkY5XU0/YFBBYVJEgIJ+gICBPTIuPjEwOzEvOTAuOjMwf4GAf4GASTokTDwmTT0oUEAqU0Yxf4GAgIJ+YE09Y1A+ZFE/Yk8/YE5AgIB/gIGARSwqRi4rRS4rRjAvTzs8gIB/g32Bc1hFdFlFcldEb1ZCblZGgX9/gX+ARSslVzsuZkY1aEc3YUI0f4F+gIN+Pi4uRjg2Sj46ST07ST49f4CDfIN/NiQgRzMuWUY+XkxFXExFgX9/foKAOSEdRSgiTzAoVzcsWTctgX+EfIGANx4XRScaUC4cVjchVjkjgXeJeoB/UzQlWTgrXkAyW0AzVkI6gHmJgXuASSkgTCwiSi4jRywiQCsjf36Gf36ANhsZQCIdSyohUzImWDcqgHmJeoF+MxsYRSomVDYwWzw3XD85f3+CfoR9KBQSPSQfTzEpWDgsWToug32AgIF/JhURRCskWDwyYUg7Y0s/gnyAgYGANykoSTc1U0E9V0dCVklFgX+AgICBRzc0UT03Vj42Wj0zXD81gX+AgX+AOBoYRyMfUi4nVzMqXDYtgH6Cf4J/JxAQNxcXQyAcUSkgVi4igICAgYB/JxESQCUhWz0xYUQ3XkE0f3+BgoB/TSwlXDUrbUM0c0g3cko7gH2Cf4GAWkA2a0s+d1RHeVpPemFXf4CBf36CUTYzZUY/dFFKeFlRgmNbgnuDgYB/Sjk4V0ZDW0pGVkZBU0U+gH+Bf4CAPCwqV0ZCaVRRblhVa1hVfn6DfoR/QjEuU0I8XVBIX1RLYlpQf3+BgYB/PisoTDcyXEc/YU5HZVROgH6CgX+AQTAvUjw7XkVEaVBObVdWgX6BgX+A"),c=>c.charCodeAt(0));

const profiles=new Map(
 L.getAllProducts().map((p,i)=>[p.id,data.subarray(i*21,i*21+21)])
);

const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

const smooth=(a,b,v)=>{
 const t=cl((v-a)/(b-a));
 return t*t*(3-2*t);
};

const lum=(d,i)=>.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];

const median=a=>a.length?
 a.sort((x,y)=>x-y)[Math.floor(a.length/2)]:0;

function geom(e){
 const [a,b,c,d]=e.ring;
 let ux=(a.x-c.x)/2,uy=(a.y-c.y)/2;
 let vx=(b.x-d.x)/2,vy=(b.y-d.y)/2;

 if(ux<0){ux=-ux;uy=-uy}
 if(vy<0){vx=-vx;vy=-vy}
 if(Math.abs(ux*vy-uy*vx)<e.radius*e.radius*.3){
  ux=e.radius;uy=0;vx=0;vy=e.radius;
 }

 return {
  x:e.x*.8+.05*e.ring.reduce((s,p)=>s+p.x,0),
  y:e.y*.8+.05*e.ring.reduce((s,p)=>s+p.y,0),
  ux,uy,vx,vy
 };
}

function inside(x,y,p){
 let yes=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const a=p[i],b=p[j];
  if((a.y>y)!==(b.y>y)&&
   x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x){
   yes=!yes;
  }
 }
 return yes;
}

function distance(x,y,p){
 let d=Infinity;
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length];
  const u=b.x-a.x,v=b.y-a.y;
  const t=cl(
   ((x-a.x)*u+(y-a.y)*v)/(u*u+v*v||1)
  );
  d=Math.min(d,Math.hypot(x-a.x-u*t,y-a.y-v*t));
 }
 return d;
}

function fit(g,e,src,W,H,x0,y0){
 const read=(x,y)=>lum(
  src,
  (
   cl(Math.floor(y-y0),0,H-1)*W+
   cl(Math.floor(x-x0),0,W-1)
  )*4
 );

 const hits=[[],[]];

 for(let k=0;k<18;k++){
  const t=k*Math.PI/9,c=Math.cos(t),s=Math.sin(t);
  if(Math.abs(c)<.65)continue;

  const dx=g.ux*c+g.vx*s,dy=g.uy*c+g.vy*s;
  let best=0,at=1;

  for(let r=.86;r<=1.12;r+=.035){
   const x=g.x+dx*(r+.065);
   const y=g.y+dy*(r+.065);

   if(!inside(x,y,e.lid)||distance(x,y,e.lid)<.5)continue;

   const v=read(x,y)-read(
    g.x+dx*(r-.065),g.y+dy*(r-.065)
   );

   if(v>best){best=v;at=r}
  }

  if(best>Math.max(12,read(g.x+dx*.7,g.y+dy*.7)*.2)){
   hits[c>0?1:0].push(at);
  }
 }

 let s=1;

 if(hits[0].length>=2&&hits[1].length>=2){
  const a=median(hits[0]),b=median(hits[1]);
  if(Math.abs(a-b)<.12)s=cl((a+b)/2,.95,1.04);
 }

 g.ux*=s;g.uy*=s;g.vx*=s;g.vy*=s;
 g.det=g.ux*g.vy-g.uy*g.vx;
}

function paint(ctx,e,p,strength){
 const R=e.radius,g=geom(e);
 const w=ctx.canvas.width,h=ctx.canvas.height;

 const x0=Math.max(0,Math.floor(
  g.x-Math.abs(g.ux)*1.15-Math.abs(g.vx)*1.15-2
 ));

 const y0=Math.max(0,Math.floor(
  g.y-Math.abs(g.uy)*1.15-Math.abs(g.vy)*1.15-2
 ));

 const W=Math.min(w,Math.ceil(
  g.x+Math.abs(g.ux)*1.15+Math.abs(g.vx)*1.15+2
 ))-x0;

 const H=Math.min(h,Math.ceil(
  g.y+Math.abs(g.uy)*1.15+Math.abs(g.vy)*1.15+2
 ))-y0;

 if(W<1||H<1)return false;

 const im=ctx.getImageData(x0,y0,W,H);
 const out=im.data,src=new Uint8ClampedArray(out);

 fit(g,e,src,W,H,x0,y0);

 const pixels=[],iris=[],core=[];

 for(let y=0;y<H;y++){
  for(let x=0;x<W;x++){
   const X=x0+x+.5,Y=y0+y+.5;
   const dx=X-g.x,dy=Y-g.y;

   const u=(dx*g.vy-dy*g.vx)/g.det;
   const v=(dy*g.ux-dx*g.uy)/g.det;
   const r=Math.hypot(u,v);

   if(r>=1||!inside(X,Y,e.lid))continue;

   const i=(y*W+x)*4,l=lum(src,i);
   const d=distance(X,Y,e.lid);

   pixels.push({x,y,i,u,v,r,l,d});

   if(r<.20)core.push(l);
   if(r>.52&&r<.84&&d>R*.10)iris.push(l);
  }
 }

 if(pixels.length<10)return true;

 const base=Math.max(18,median(iris)||45);
 const dark=median(core);

 let pr=.31;

 if(base>dark+7){
  for(let r=.25;r<=.52;r+=.04){
   const a=pixels.filter(q=>
    Math.abs(q.r-r)<.04&&Math.abs(q.v)<.6
   ).map(q=>q.l);

   if(a.length>=3&&median(a)<dark+(base-dark)*.45){
    pr=r;
   }else if(r>.32)break;
  }
 }else{
  pr=.41;
 }

 pr=cl(pr,.28,.52);

 const opacity=cl(strength*1.06,0,.91);
 const catalogL=Math.max(25,lum(p,6));
 const adapt=cl(.87+.13*Math.sqrt(base/catalogL),.84,1.06);

 for(const q of pixels){
  const {x,y,i,u,v,r,l,d}=q;

  const inner=smooth(pr+.025,pr+.14,r);
  const outer=1-smooth(.91,1,r);

  const lid=smooth(
   Math.max(.18,R*(v<0?.035:.018)),
   Math.max(.80,R*(v<0?.15:.10)),d
  );

  const highlight=1-smooth(
   Math.max(125,base*1.8),
   Math.max(195,base*2.5),l
  );

  const shadow=1-.70*
   (1-smooth(.22,.85,l/base))*
   (1-smooth(R*.07,R*.25,d));

  const alpha=opacity*inner*outer*lid*highlight*shadow;

  if(alpha<.003)continue;

  const rr=cl((r-pr)/(1-pr))*4;
  const a=Math.floor(rr),b=Math.min(4,a+1),f=rr-a;

  const angle=cl(
   (Math.atan2(Math.abs(v),u)-Math.PI*.1)/(Math.PI*.8)
  )*5;

  const k=Math.floor(angle),t=angle-k;

  const texture=
   p[15+k]*(1-t)+p[15+Math.min(5,k+1)]*t-128;

  let sum=0,n=0;

  for(let yy=Math.max(0,y-1);yy<=Math.min(H-1,y+1);yy++){
   for(let xx=Math.max(0,x-1);xx<=Math.min(W-1,x+1);xx++){
    sum+=lum(src,(yy*W+xx)*4);
    n++;
   }
  }

  const grain=cl((l-sum/Math.max(1,n))*.78,-22,22);
  const shade=cl(Math.pow(l/base,.40),.55,1.22);

  const radialDetail=
   smooth(.37,.54,r)*(1-smooth(.82,.97,r));

  const fiber=(
   Math.sin(41*Math.atan2(v,u)+7*r)+
   .45*Math.sin(73*Math.atan2(v,u)-4*r)
  )*1.7;

  for(let c=0;c<3;c++){
   let target=(
    p[a*3+c]*(1-f)+p[b*3+c]*f
   )*shade*adapt;

   target+=grain+(texture*.75+fiber)*radialDetail;

   out[i+c]=Math.round(
    src[i+c]+(cl(target,0,255)-src[i+c])*alpha
   );
  }
 }

 ctx.putImageData(im,x0,y0);
 return true;
}

L.apply=function(canvas,original,landmarks,product,strength=.72){

 if(!canvas||!original||!product||!landmarks)return false;

 const p=profiles.get(product.id);
 const eyes=L.getEyes(landmarks,canvas.width,canvas.height);

 if(!p||eyes.length!==2||canvas===original){
  return fallback.call(L,canvas,original,landmarks,product,strength);
 }

 const ctx=canvas.getContext("2d",{willReadFrequently:true});

 try{
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(original,0,0,canvas.width,canvas.height);

  const s=Number.isFinite(+strength)?cl(+strength):.72;

  return !s||eyes.map(e=>paint(ctx,e,p,s)).every(Boolean);

 }catch(error){
  console.warn("V6.5 natural render:",error);
  return fallback.call(L,canvas,original,landmarks,product,strength);
 }
};

function init(){

 const $=id=>document.getElementById(id);

 const root=$("contactExperience");
 const panel=$("contactTryon");
 const selected=$("contactSelected");

 if(!root||!panel||$("bf65-style"))return;

 const style=document.createElement("style");
 style.id="bf65-style";

 style.textContent=`
 #bf64-inspect,#bf64-dialog{
  display:none!important
 }

 #contactExperience #contactTryon .bf42-gallery{
  overflow-anchor:none!important
 }

 #contactExperience #contactTryon .p52-strip{
  scroll-behavior:auto!important
 }
 `;

 document.head.append(style);

 const dialog=$("bf64-dialog");
 if(dialog?.open)dialog.close();

 const extra=dialog?.querySelector("canvas");
 if(extra)extra.width=extra.height=1;

 const remembered=new Map();

 let serial=0,changing=false;

 const visible=()=>!root.hidden&&!panel.hidden;

 const cards=()=>Array.from(
  panel.querySelectorAll(".p52-color")
 );

 function matches(card){
  const brand=L.getBrands().find(
   b=>b.id===card.dataset.brand
  );

  const product=L.getProduct(card.dataset.product);

  if(!brand||!product)return false;

  const prefix=(brand.name+" - "+product.name).toUpperCase();
  const text=(selected?.textContent||"").trim().toUpperCase();

  return text===prefix||text.startsWith(prefix+" |");
 }

 function remember(){
  const b=cards().find(matches);
  if(b)remembered.set(b.dataset.brand,b.dataset.product);
 }

 function settle(y,token,brandChange){

  requestAnimationFrame(()=>requestAnimationFrame(()=>{

   if(token!==serial||!visible()||
    (window.visualViewport?.scale||1)>1.05)return;

   const g=panel.querySelector(".bf42-gallery");
   if(!g)return;

   const top=g.getBoundingClientRect().top+window.scrollY;

   window.scrollTo({
    top:Math.max(0,brandChange?top-6:y),
    behavior:"instant"
   });

  }));
 }

 document.addEventListener("click",event=>{

  if(changing||!visible())return;

  const tab=event.target.closest?.(".p52-tab");
  const color=event.target.closest?.(".p52-color");

  if(!tab&&!color)return;

  const y=window.scrollY,token=++serial;

  remember();

  if(tab){
   const id=tab.dataset.brand;

   setTimeout(()=>{

    if(token!==serial||!visible())return;

    const list=cards().filter(b=>b.dataset.brand===id);
    if(!list.length)return;

    if(!list.some(matches)){

     const chosen=list.find(
      b=>b.dataset.product===remembered.get(id)
     )||list[0];

     changing=true;

     try{
      chosen.click();
     }finally{
      changing=false;
     }
    }

    remember();
    settle(y,token,true);

   },0);

  }else{

   setTimeout(()=>{
    if(token===serial){
     remember();
     settle(y,token,false);
    }
   },0);
  }

 },true);

 const observer=new MutationObserver(()=>{
  if(!visible()){
   remembered.clear();
   serial++;
  }
 });

 observer.observe(root,{
  attributes:true,
  attributeFilter:["hidden"]
 });

 observer.observe(panel,{
  attributes:true,
  attributeFilter:["hidden"]
 });

 window.addEventListener("pagehide",()=>{
  remembered.clear();
  serial++;
 });
}

if(typeof document.getElementById==="function"){
 if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",init,{once:true});
 }else{
  init();
 }
}

L.version="6.5-C";
L.catalogProfiles65=profiles.size;

console.info(
 "BLUE FRAME V6.5-C | "+profiles.size+" calibrated profiles"
);

})();
// BLUE FRAME V6.6-C | Catalog color fidelity and natural iris
(()=>{
"use strict";
const L=window.LensLibrary;
if(!L||L.version!=="6.5-C"){console.warn("V6.6 needs V6.5-C");return}
const fallback=L.apply;
const data=Uint8Array.from(atob("QCQbVzMoYDosXTksWjUpgIGAgIF/WD4sZEsyY1E1XFI1Vk8vgICBf4J+XUZBaVNOb15bcWRib2Ngf4KAf3+BYlRQaGFda25uYm5zWWt0gIJ/gH+AWjcraEQ1aUg5XkA1Wz0zgIB/f4GAQykfVzkuZ05Da1ZLZlNIf4CBf4GAQyoiYUE0c1JBZkk6XkM0gICAf4J/RS8rWkdGXk9OVklJUUZFf4GAf4F/QzAqY1tScnZmaHRoYHFlgX+AgX+AY0c9ZUxCZEtBW0hCXUtFgYB/gX+AbVJFbVNHZFFEWk1DWU9FgICBfoGAbEg6aUU4Xz80ZE5IbFVNgX+AgICAdlpJdVxKcl1OgWxhg25igYCBgH6BY0pDblVMcltSaFRLZVJJgYB/gIGAb11ZbmBdZ2FjYWBlYmNnf4N/fYKAhWdMjWpRjGpRgWNOfWBMgIJ+foKAa19ibmZtZGRuW2FuV2BugIGAfoCBaUk3b1A8cVM/d1lDfF1HgIN9gn2CeWJbhnJsf29sb2NjaF1dgYCBfoCAclJGeVpMel1OgGhah21fgIGBfoCBYko1eFtBcGJUZWd8Vl1ugYJ8f4KATC0fZlI6aXJwW4KZT3WPgICGfXyAcnJqfoJ6eoF5bnVuZ3BofYKBg3yBQC8gT0EtYFo/ZGJEX18/gn2BgICARzUwZGBZdnxveIJ3b31yfoSAf39/X1RIaFtHfHZagoJhf4FdfX6BgIOBTzgzV0E8XkZBYElFX0hDgoB+gYR7Xl1jZmVmcnN3cnZ6bHF2fn6CgYCBYz80ZkQ4Y0Q5Y0Q4ZkY6f4J+gYF/Xz40YkE0Y0M1X0EyVzstf4J/gICAXD04YEE6ZUc+ZUg8YUI4gIF/f4GAWz4yXj8xYEIxXUEvWD4qf4GAf4CBVjgxXT40aEY6bkw9aUg3f4GAfoJ/eFlKeVxKdFhHYkw9W0c7gYB+hH2Bak4+Zko7Wj8yWkE0hG9ngn2AgYF/dVhMdFhMcldMdVpOmYN4f4CAgYB/X0dKX0hMWkRKTjo+V0NHgYB+gYCAZ0w/Ykk+V0M5Xk1Hj312f3+CgoB+Vz01XD8zYUI0Zkc0aEkzgn6Af4CBSTk8SDw+SUFCSUVHSUZJf4F/f4J/Z0tGa1BLclZScFZSZlBKgX9+gYF/ZUo+ZU0+Yk08Wkk3TD8ufoN/f4J/bV1XdmdheWtkemxmdmljgICAgICAUUg4TFRNQVdcPl1sOVNigH+AgIGATDYmVT8uXkc0YUk0XkUwgH+Af4CBUjkuWj4xYEU1Ykc3X0Y3gIF+gX+AYWZeanFoaXNqXmpiTlxUgICBf3+BXkZAZ09JblVNb1dPbVZNgH6BgX+BY1ZQY1dQYVVNX1NLYFRMgICCf3+BgXZuhX10h4J7i4mDgYJ9gX2BgIGAV0w7YVdDZl9JaGNKZWNIgIJ+gICBRz04Rzw6RTw5Qzs3Qjw4f4GAf4GAVkcvWUkwWkswXU4yX1I1f4GAgIJ+bVpHcF1HcV9Hb11Ga1lDgIB/gIGATzYyUDgzUDgzUTo2WUNAgIB/g32Bf2ZSgGdTfmVRe2RPd2FPgX9/gX+AUjcsZUc2dFM+dlQ/bUw4f4F+gIN+Rz06TkhDUE9ITU9ISk5Gf4CDfIN/QDEsUkI7ZVZNal1UZVpRgX9/foKARSsmUTIsWzozY0I4Y0A2gX+EfIGAPiwdSTcgUEAjVUopUEsngXeJeoB/WkM4XUlAYFJLW1JNVFJQgHmJgXuAUzMpVjcrVTgrUjYqSjMof36Gf36AQCYgSi4kVDcoXD8uX0IvgHmJeoF+PSgjTzgzXUY+Y01GYk1Gf3+CfoR9Mx8YSDAlWj4wYkUzYUUyg32AgIF/LyEcTTkyYExDallOaFpQgnyAgYGAQTMwU0hEU1ljUF5xTFlrgX+AgICBUkA7XEY+YEc+ZEc7Y0Y7gX+AgX+AQiQhUS4pXDkyYj41ZEA2gH6Cf4J/MBkVPyEaSiofVzMjWTYkgICAgYB/MhwXSzEmZ0o4bVE9aEw3f3+BgoB/WDguZ0I1eFE/fVZDelVDgH2Cf4GAZk0+d1lHg2JPhWlWhGxZf4CBf36CXEM8cFRIfmBUg2haiW9ggnuDgYB/VEhJYFdWY1tcXFdYVVNVgH+Bf4CARjo5YVdUcWdlc2xrbGhofn6DfoR/SkA8WVNMYmNaY2heYmthf3+BgYB/SDovVEg3Y1pEaGJJaGZKgH6CgX+ATzo1ZlNKdWlfenRnb21igX6BgX+A"),c=>c.charCodeAt(0));
if(data.length!==L.getAllProducts().length*21)return;
const profiles=new Map(L.getAllProducts().map((p,i)=>[p.id,data.subarray(i*21,i*21+21)]));
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=(a,b,v)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)};
const lum=(d,i)=>.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];
const median=a=>a.length?a.sort((x,y)=>x-y)[Math.floor(a.length/2)]:0;
function geom(e){
 const [a,b,c,d]=e.ring;
 let ux=(a.x-c.x)/2,uy=(a.y-c.y)/2,vx=(b.x-d.x)/2,vy=(b.y-d.y)/2;
 if(ux<0){ux=-ux;uy=-uy}if(vy<0){vx=-vx;vy=-vy}
 if(Math.abs(ux*vy-uy*vx)<e.radius*e.radius*.3){ux=e.radius;uy=0;vx=0;vy=e.radius}
 return {x:e.x*.8+.05*e.ring.reduce((s,p)=>s+p.x,0),y:e.y*.8+.05*e.ring.reduce((s,p)=>s+p.y,0),ux,uy,vx,vy};
}
function inside(x,y,p){
 let yes=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const a=p[i],b=p[j];
  if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)yes=!yes;
 }
 return yes;
}
function distance(x,y,p){
 let d=Infinity;
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length],u=b.x-a.x,v=b.y-a.y;
  const t=cl(((x-a.x)*u+(y-a.y)*v)/(u*u+v*v||1));
  d=Math.min(d,Math.hypot(x-a.x-u*t,y-a.y-v*t));
 }
 return d;
}
function fit(g,e,src,W,H,x0,y0){
 const read=(x,y)=>lum(src,(cl(Math.floor(y-y0),0,H-1)*W+cl(Math.floor(x-x0),0,W-1))*4);
 const hits=[[],[]];
 for(let k=0;k<18;k++){
  const t=k*Math.PI/9,c=Math.cos(t),s=Math.sin(t);
  if(Math.abs(c)<.65)continue;
  const dx=g.ux*c+g.vx*s,dy=g.uy*c+g.vy*s;
  let best=0,at=1;
  for(let r=.86;r<=1.12;r+=.035){
   const x=g.x+dx*(r+.065),y=g.y+dy*(r+.065);
   if(!inside(x,y,e.lid)||distance(x,y,e.lid)<.5)continue;
   const v=read(x,y)-read(g.x+dx*(r-.065),g.y+dy*(r-.065));
   if(v>best){best=v;at=r}
  }
  if(best>Math.max(12,read(g.x+dx*.7,g.y+dy*.7)*.2))hits[c>0?1:0].push(at);
 }
 let s=1;
 if(hits[0].length>=2&&hits[1].length>=2){
  const a=median(hits[0]),b=median(hits[1]);
  if(Math.abs(a-b)<.12)s=cl((a+b)/2,.95,1.02);
 }
 g.ux*=s;g.uy*=s;g.vx*=s;g.vy*=s;
 g.det=g.ux*g.vy-g.uy*g.vx;
}
function paint(ctx,e,p,strength){
 const R=e.radius,g=geom(e),w=ctx.canvas.width,h=ctx.canvas.height;
 const x0=Math.max(0,Math.floor(g.x-Math.abs(g.ux)*1.15-Math.abs(g.vx)*1.15-2));
 const y0=Math.max(0,Math.floor(g.y-Math.abs(g.uy)*1.15-Math.abs(g.vy)*1.15-2));
 const W=Math.min(w,Math.ceil(g.x+Math.abs(g.ux)*1.15+Math.abs(g.vx)*1.15+2))-x0;
 const H=Math.min(h,Math.ceil(g.y+Math.abs(g.uy)*1.15+Math.abs(g.vy)*1.15+2))-y0;
 if(W<1||H<1)return false;
 const im=ctx.getImageData(x0,y0,W,H),out=im.data,src=new Uint8ClampedArray(out);
 fit(g,e,src,W,H,x0,y0);
 const pixels=[],iris=[],core=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const X=x0+x+.5,Y=y0+y+.5,dx=X-g.x,dy=Y-g.y;
  const u=(dx*g.vy-dy*g.vx)/g.det,v=(dy*g.ux-dx*g.uy)/g.det,r=Math.hypot(u,v);
  if(r>=1||!inside(X,Y,e.lid))continue;
  const i=(y*W+x)*4,l=lum(src,i),d=distance(X,Y,e.lid);
  pixels.push({x,y,i,u,v,r,l,d});
  if(r<.20)core.push(l);
  if(r>.52&&r<.84&&d>R*.10)iris.push(l);
 }
 if(pixels.length<10)return true;
 const base=Math.max(18,median(iris)||45),dark=median(core);
 let pr=.31;
 if(base>dark+7){
  for(let r=.25;r<=.52;r+=.04){
   const a=pixels.filter(q=>Math.abs(q.r-r)<.04&&Math.abs(q.v)<.6).map(q=>q.l);
   if(a.length>=3&&median(a)<dark+(base-dark)*.45)pr=r;
   else if(r>.32)break;
  }
 }else pr=.41;
 pr=cl(pr,.28,.52);
 const opacity=cl(strength*1.12,0,.96);
 const catalogL=Math.max(25,lum(p,6));
 const adapt=cl(.93+.10*Math.sqrt(base/catalogL),.91,1.08);
 for(const q of pixels){
  const {x,y,i,u,v,r,l,d}=q;
  const inner=smooth(pr+.015,pr+.125,r);
  const outer=1-smooth(.88,1,r);
  const lid=smooth(.22,Math.max(.75,R*(v<0?.085:.07)),d);
  const highlight=1-smooth(Math.max(125,base*1.8),Math.max(195,base*2.5),l);
  const shadow=1-.84*(1-smooth(.20,.78,l/base))*(1-smooth(R*.06,R*.22,d));
  const alpha=opacity*inner*outer*lid*highlight*shadow;
  if(alpha<.003)continue;
  const rr=cl((r-pr)/(1-pr))*4,a=Math.floor(rr),b=Math.min(4,a+1),f=rr-a;
  const angle=cl((Math.atan2(Math.abs(v),u)-Math.PI*.1)/(Math.PI*.8))*5;
  const k=Math.floor(angle),t=angle-k;
  const texture=p[15+k]*(1-t)+p[15+Math.min(5,k+1)]*t-128;
  let sum=0,n=0;
  for(let yy=Math.max(0,y-1);yy<=Math.min(H-1,y+1);yy++)
   for(let xx=Math.max(0,x-1);xx<=Math.min(W-1,x+1);xx++){
    sum+=lum(src,(yy*W+xx)*4);n++;
   }
  const grain=cl((l-sum/Math.max(1,n))*.92,-24,24);
  const shade=cl(Math.pow(l/base,.38),.49,1.25);
  const radialDetail=smooth(.37,.54,r)*(1-smooth(.82,.97,r));
  const theta=Math.atan2(v,u);
  const fiber=(Math.sin(41*theta+7*r)+.45*Math.sin(73*theta-4*r))*2.8;
  for(let c=0;c<3;c++){
   let target=(p[a*3+c]*(1-f)+p[b*3+c]*f)*shade*adapt;
   target+=grain+(texture*.90+fiber)*radialDetail;
   out[i+c]=Math.round(src[i+c]+(cl(target,0,255)-src[i+c])*alpha);
  }
 }
 ctx.putImageData(im,x0,y0);return true;
}
L.apply=function(canvas,original,landmarks,product,strength=.72){
 if(!canvas||!original||!product||!landmarks)return false;
 const p=profiles.get(product.id),eyes=L.getEyes(landmarks,canvas.width,canvas.height);
 if(!p||eyes.length!==2||canvas===original)return fallback.call(L,canvas,original,landmarks,product,strength);
 const ctx=canvas.getContext("2d",{willReadFrequently:true});
 try{
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(original,0,0,canvas.width,canvas.height);
  const s=Number.isFinite(+strength)?cl(+strength):.72;
  return !s||eyes.map(e=>paint(ctx,e,p,s)).every(Boolean);
 }catch(error){
  console.warn("V6.6 natural render:",error);
  return fallback.call(L,canvas,original,landmarks,product,strength);
 }
};
L.version="6.6-C";
L.catalogProfiles66=profiles.size;
console.info("BLUE FRAME V6.6-C | "+profiles.size+" calibrated profiles");
})();
// V67.1 - BLUE FRAME BRAND IDENTITY
(()=>{
 function update(){
  const panel=document.getElementById("bf67-branches");
  if(!panel||document.getElementById("bf671-style"))return;

  panel.querySelector(".bf67-branch-card p").textContent=
   "اختر الفرع الذي تتواجد فيه";

  const style=document.createElement("style");
  style.id="bf671-style";
  style.textContent=`
  #bf67-branches .bf67-branch-card{
   background:linear-gradient(145deg,#FFFFFF,#EEF4FF);
   border-color:#CAD9F2;
  }
  #bf67-branches h1{
   color:#123B83;
  }
  #bf67-branches .bf67-choice{
   background:linear-gradient(120deg,#123B83,#164BC5);
   border-color:#164BC5;
   box-shadow:0 5px 15px #123B8325;
  }
  #bf67-branches .bf67-choice:focus-visible{
   outline-color:#7B9CE5;
  }
  #bf67-branches .bf67-back{
   color:#123B83;
   border-color:#123B83;
  }
  `;
  document.head.append(style);
 }
 if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",update);
 }else update();
})();
// BLUE FRAME V6.8-C
(()=>{
"use strict";
const L=window.LensLibrary;
if(!L)return;
const calibrate=L.version==="6.6-C";
const oldApply=L.apply;
const tune={
 "lensme-sky-blue":[.90,0,0,0,.19],
 "lensme-snowy":[.96,0,0,0,0],
 "korean-celine":[.95,-12,-5,2,.10],
 "xlens-honey":[1,7,3,-3,0],
 "diva-gala":[.95,1,1,-3,.04]
};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

if(calibrate)L.apply=function(canvas,original,landmarks,p,strength=.72){
 const s=Number.isFinite(+strength)?clamp(+strength):.72,t=tune[p?.id];
 if(!t)return oldApply.call(L,canvas,original,landmarks,p,strength);
 const ok=oldApply.call(L,canvas,original,landmarks,p,s*t[0]);
 if(!ok||!s||canvas===original||!t.slice(1).some(Boolean))return ok;
 try{
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  for(const e of L.getEyes(landmarks,canvas.width,canvas.height)){
   const pad=e.radius*1.35+2;
   const x=Math.max(0,Math.floor(e.x-pad)),y=Math.max(0,Math.floor(e.y-pad));
   const w=Math.min(canvas.width-x,Math.ceil(e.x+pad)-x);
   const h=Math.min(canvas.height-y,Math.ceil(e.y+pad)-y);
   if(w<1||h<1)continue;
   const originalCtx=original.getContext?.("2d");
   let src;
   if(originalCtx&&original.width===canvas.width&&original.height===canvas.height){
    src=originalCtx.getImageData(x,y,w,h).data;
   }else{
    const tmp=document.createElement("canvas");
    tmp.width=w;tmp.height=h;
    const c=tmp.getContext("2d",{willReadFrequently:true});
    c.drawImage(original,-x,-y,canvas.width,canvas.height);
    src=c.getImageData(0,0,w,h).data;
    tmp.width=tmp.height=1;
   }
   const im=ctx.getImageData(x,y,w,h),d=im.data;
   for(let j=0;j<d.length;j+=4){
    const delta=Math.abs(d[j]-src[j])+Math.abs(d[j+1]-src[j+1])+Math.abs(d[j+2]-src[j+2]);
    if(!delta)continue;
    const px=(j/4)%w+x+.5,py=Math.floor(j/4/w)+y+.5;
    const r=Math.hypot(px-e.x,py-e.y)/e.radius;
    const weight=clamp(delta/28)*clamp(s/.72)*clamp((r-.29)/.17);
    const edge=p.id==="lensme-sky-blue"?clamp((r-.55)/.27):1;
    const Y=.2126*d[j]+.7152*d[j+1]+.0722*d[j+2];
    for(let k=0;k<3;k++)d[j+k]=Math.round(clamp(d[j+k]+weight*(t[k+1]+(Y-d[j+k])*t[4]*edge),0,255));
   }
   ctx.putImageData(im,x,y);
  }
 }catch(e){console.warn("Lens finishing:",e)}
 return ok;
};

function init(){
 const $=id=>document.getElementById(id);
 const A=window.Advisor||(typeof Advisor!=="undefined"?Advisor:null),C=window.ContactAdvisor;
 const welcome=$("screen-welcome"),root=$("contactExperience"),finish=$("contactFinish");
 if(!A||!C||!welcome||!root||!finish)return false;

 const existing=$("bf67-branches");
 if(existing){
  const p=existing.querySelector(".bf67-branch-card p");
  if(p)p.textContent="اختر الفرع الذي تتواجد فيه";
  if(!$("bf68-style")){
   const st=document.createElement("style");
   st.id="bf68-style";
   st.textContent="#bf67-branches .bf67-branch-card{background:linear-gradient(145deg,#fff,#eef4ff);border-color:#cad9f2}#bf67-branches h1{color:#123b83}#bf67-branches .bf67-choice{background:linear-gradient(120deg,#123b83,#164bc5);border-color:#164bc5;box-shadow:0 5px 15px #123b8325}#bf67-branches .bf67-back{color:#123b83;border-color:#123b83}";
   document.head.append(st);
  }
  return true;
 }

 const branches=["غرناطة","الخبر العزيزية","الندى"];
 let branch="",pending=null,origin=[],selectedProduct=null;
 const section=document.createElement("section");
 section.id="bf67-branches";
 section.className="bf67-screen";
 section.dir="rtl";
 section.hidden=true;
 section.innerHTML='<div class="bf67-branch-card"><div class="bf67-brand">THE BLUE FRAME</div><h1>أهلًا بك في الإطار الأزرق</h1><p>اختر الفرع الذي تتواجد فيه</p><div class="bf67-branch-list"></div><button type="button" class="outline-button bf67-back">رجوع</button></div>';
 welcome.after(section);

 const style=document.createElement("style");
 style.id="bf68-style";
 style.textContent=`
 #bf67-branches:not([hidden]){
 display:block!important;
 min-height:60vh;
 padding:20px 12px;
 }
 #bf67-branches .bf67-branch-card{
 max-width:520px;
 margin:0 auto;
 text-align:center;
 padding:30px 18px;
 background:linear-gradient(145deg,#fff,#eef4ff);
 border:1px solid #cad9f2;
 border-radius:26px;
 box-shadow:0 12px 36px #123b8312;
 font-family:Tahoma,Arial,sans-serif;
 color:#172b4d;
 }
 #bf67-branches .bf67-brand{
 font:600 20px Georgia,serif;
 letter-spacing:2px;
 color:#163d79;
 margin-bottom:22px;
 }
 #bf67-branches h1{
 font-size:25px;
 line-height:1.6;
 margin:0 0 6px;
 color:#123b83;
 }
 #bf67-branches p{
 font-size:15px;
 color:#52627d;
 margin:0 0 24px;
 }
 #bf67-branches .bf67-branch-list{
 display:grid;
 gap:13px;
 }
 #bf67-branches .bf67-choice{
 font:700 18px Tahoma,Arial,sans-serif;
 line-height:1.5;
 width:100%;
 min-height:64px;
 border:1px solid #164bc5;
 border-radius:16px;
 background:linear-gradient(115deg,#123b83,#164bc5);
 color:#fff;
 padding:16px;
 cursor:pointer;
 box-shadow:0 4px 12px #123b8320;
 }
 #bf67-branches .bf67-choice:focus-visible{
 outline:3px solid #7b9ce5;
 outline-offset:3px;
 }
 #bf67-branches .bf67-back{
 width:100%;
 margin-top:22px;
 border-radius:14px;
 }
 `;
 document.head.append(style);

 const list=section.querySelector(".bf67-branch-list");
 const footer=document.querySelector("footer > p:nth-of-type(2)");
 const footerOld=footer?.textContent||"";

 function footerSync(){
  if(!footer)return;
  const value=!root.hidden&&branch?"مستشارك الذكي - فرع "+branch:
   (!section.hidden||!$("screen-group")?.hidden||!$("screen-category")?.hidden)?"مستشارك الذكي":footerOld;
  if(footer.textContent!==value)footer.textContent=value;
 }

 function restore(){
  section.hidden=true;
  section.classList.remove("active");
  for(const o of origin){
   o.node.hidden=o.hidden;
   o.node.classList.toggle("active",o.active);
  }
  origin=[];
 }

 function show(next){
  if(!section.hidden)return;
  pending=next;
  origin=Array.from(document.querySelectorAll(".screen")).filter(n=>n!==section).map(node=>({
   node,
   hidden:node.hidden,
   active:node.classList.contains("active")
  }));
  for(const o of origin){
   o.node.hidden=true;
   o.node.classList.remove("active");
  }
  section.hidden=false;
  section.classList.add("active");
  footerSync();
  window.scrollTo(0,0);
 }

 for(const name of branches){
  const b=document.createElement("button");
  b.type="button";
  b.className="bf67-choice";
  b.textContent="فرع "+name;
  b.addEventListener("click",()=>{
   const next=pending;
   if(!next)return;
   branch=name;
   selectedProduct=null;
   pending=null;
   restore();
   next();
   footerSync();
  });
  list.append(b);
 }

 section.querySelector(".bf67-back").addEventListener("click",()=>{
  pending=null;
  branch="";
  selectedProduct=null;
  restore();
  footerSync();
  window.scrollTo(0,0);
 });

 const bound=new WeakSet();

 function bindStart(){
  const start=welcome.querySelector(".welcome-start")||welcome.querySelector('button[onclick*="Advisor.begin"]');
  if(!start||bound.has(start))return;
  bound.add(start);
  start.addEventListener("click",e=>{
   e.preventDefault();
   e.stopImmediatePropagation();
   branch="";
   selectedProduct=null;
   show(()=>A.begin());
  },true);
 }

 bindStart();

 new MutationObserver(bindStart).observe(welcome,{
 childList:true,
 subtree:true
 });

 const open=C.open,approve=C.approve,home=C.home;

 C.open=function(...args){
  if(branch)return open.apply(this,args);
  const self=this;
  show(()=>open.apply(self,args));
 };

 function getProduct(){
  const label=($("contactSelected")?.textContent||"").trim().toUpperCase();
  for(const b of L.getBrands())for(const p of L.getProducts(b.id)){
   const key=(b.name+" - "+p.name).toUpperCase();
   if(label===key||label.startsWith(key+" |"))return {
    brand:b.name,
    product:p
   };
  }
  return null;
 }

 function syncReceipt(){
  if(!branch||finish.hidden)return;
  for(const row of $("contactSummary")?.querySelectorAll("p")||[]){
   const label=row.querySelector("strong");
   if(label?.textContent.trim().replace(/:$/,"")==="الفرع"&&row.textContent.trim()!=="الفرع: "+branch){
    row.replaceChildren(label,document.createTextNode(branch));
   }
  }
  for(const row of finish.querySelectorAll(".b53-detail")){
   if(row.querySelector("span")?.textContent.trim()==="الفرع"){
    const value=row.querySelector("strong");
    if(value&&value.textContent!==branch)value.textContent=branch;
   }
  }
 }

 C.approve=function(...args){
  if(!branch)return;
  selectedProduct=getProduct();
  const result=approve.apply(this,args);
  syncReceipt();
  return result;
 };

 C.copySelection=async function(){
  if(!branch||finish.hidden||!selectedProduct)return;
  const {brand,product:p}=selectedProduct;
  const text=[
  "الإطار الأزرق - فرع "+branch,
  "اختيار العدسات اللاصقة",
  "الماركة: "+brand,
  "اللون: "+p.name,
  "الاسم العربي: "+p.arabicName,
  "الرمز: "+p.id,
  "التوفر: يؤكده البائع",
  "الملاءمة الطبية: يؤكدها المختص"
  ].join("\n");
  try{
   await navigator.clipboard.writeText(text);
   if($("contactStatus"))$("contactStatus").textContent="تم نسخ اختيارك للبائع.";
  }catch{
   if($("contactStatus"))$("contactStatus").textContent="اعرضي ملخص طلبك على البائع مباشرة.";
  }
 };

 C.home=function(...args){
  branch="";
  selectedProduct=null;
  pending=null;
  if(!section.hidden)restore();
  return home.apply(this,args);
 };

 let wasHidden=root.hidden;

 const obs=new MutationObserver(()=>{
  if(root.hidden&&!wasHidden){
   branch="";
   selectedProduct=null;
  }
  wasHidden=root.hidden;
  footerSync();
  syncReceipt();
 });

 for(const node of [
 welcome,
 root,
 finish,
 $("screen-group"),
 $("screen-category")
 ]){
  if(node)obs.observe(node,{
   attributes:true,
   attributeFilter:["hidden"]
  });
 }

 obs.observe(finish,{
 subtree:true,
 childList:true,
 characterData:true
 });

 window.addEventListener("pagehide",()=>{
  branch="";
  selectedProduct=null;
  pending=null;
 });

 footerSync();
 console.info("BLUE FRAME V6.8-C | 3 branches ready");
 return true;
}

function boot(){
 if(init())return;
 let count=0;
 const timer=setInterval(()=>{
  if(init()||++count>=20)clearInterval(timer);
 },250);
}

if(typeof document.getElementById==="function"){
 if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",boot,{once:true});
 }else{
  boot();
 }
}

if(calibrate||L.version==="6.7-C")L.version="6.8-C";
})();
// BLUE FRAME V6.9-C | Iris precision + blue receipt
(()=>{
"use strict";
const L=window.LensLibrary;
if(!L||L.version!=="6.8-C")return;
const render=L.apply;
const geometryCache=new WeakMap();
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=(a,b,x)=>{
 const t=clamp((x-a)/(b-a));
 return t*t*(3-2*t);
};
const defs=[
 [468,[469,470,471,472]],
 [473,[474,475,476,477]]
];

function inside(x,y,p){
 let hit=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const a=p[i],b=p[j];
  if((a.y>y)!==(b.y>y)&&
  x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)
  hit=!hit;
 }
 return hit;
}

function dist(x,y,p){
 let d=Infinity;
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length];
  const u=b.x-a.x,v=b.y-a.y;
  const t=clamp(
   ((x-a.x)*u+(y-a.y)*v)/(u*u+v*v||1)
  );
  d=Math.min(d,Math.hypot(x-a.x-u*t,y-a.y-v*t));
 }
 return d;
}

function measure(e,read){
 const [a,b,c,d]=e.ring;
 let ux=(a.x-c.x)/2,uy=(a.y-c.y)/2;
 let vx=(b.x-d.x)/2,vy=(b.y-d.y)/2;

 if(ux<0){ux=-ux;uy=-uy}
 if(vy<0){vx=-vx;vy=-vy}

 if(Math.abs(ux*vy-uy*vx)<e.radius*e.radius*.3){
  ux=e.radius;
  uy=0;
  vx=0;
  vy=e.radius;
 }

 const x=e.x*.8+e.ring.reduce((s,p)=>s+p.x,0)*.05;
 const y=e.y*.8+e.ring.reduce((s,p)=>s+p.y,0)*.05;

 const point=(u,v)=>[
  x+ux*u+vx*v,
  y+uy*u+vy*v
 ];

 const rays=[-.49,-.25,0,.25,.49].flatMap(t=>[
  [Math.cos(t),Math.sin(t)],
  [-Math.cos(t),Math.sin(t)]
 ]);

 function score(dx,dy,s){
  let left=[],right=[];

  for(const [u,v] of rays){
   const p=point(dx+u*(s-.07),dy+v*(s-.07));
   const q=point(dx+u*(s+.07),dy+v*(s+.07));

   if(!inside(...p,e.lid)||
      !inside(...q,e.lid)||
      dist(...q,e.lid)<.5)continue;

   const edge=clamp(read(...q)-read(...p),-20,100);
   (u<0?left:right).push(edge);
  }

  if(left.length<2||right.length<2)return -Infinity;

  const avg=a=>a.sort((x,y)=>y-x)
  .slice(0,Math.max(2,Math.ceil(a.length*.75)))
  .reduce((s,x,i,arr)=>s+x/arr.length,0);

  const l=avg(left),r=avg(right);

  if(Math.min(l,r)<8)return -Infinity;

  return Math.min(l,r)*.65+
  (l+r)*.175-
  8*(Math.abs(dx)+Math.abs(dy))-
  5*Math.abs(1-s);
 }

 let best={
  dx:0,
  dy:0,
  s:.97,
  value:score(0,0,.97)
 };

 for(let dx=-.24;dx<=.241;dx+=.06)
 for(let dy=-.18;dy<=.181;dy+=.06)
 for(let s=.68;s<=1.081;s+=.04){
  const value=score(dx,dy,s);
  if(value>best.value)best={dx,dy,s,value};
 }

 if(!Number.isFinite(best.value)||best.value<13){
  best={dx:0,dy:0,s:.96};
 }

 const center=point(best.dx,best.dy);
 const k=Math.min(1.015,best.s*.985);

 ux*=k;
 uy*=k;
 vx*=k;
 vy*=k;

 return {
  x:center[0],
  y:center[1],
  ux,uy,vx,vy,
  det:ux*vy-uy*vx,
  lid:e.lid,
  R:e.radius*k,
  originalX:e.x,
  originalY:e.y,
  originalR:e.radius
 };
}

L.apply=function(canvas,original,landmarks,product,strength=.72){

 if(!canvas||!original||canvas===original||!landmarks||!product){
  return render.call(
   L,canvas,original,landmarks,product,strength
  );
 }

 const w=canvas.width,h=canvas.height;
 const eyes=L.getEyes(landmarks,w,h);

 if(eyes.length!==2)return false;

 try{

  const ctx=canvas.getContext("2d",{
   willReadFrequently:true
  });

  ctx.clearRect(0,0,w,h);
  ctx.drawImage(original,0,0,w,h);

  const source=ctx.getImageData(0,0,w,h);
  const sd=source.data;

  function read(x,y){
   x=clamp(x-.5,0,w-1);
   y=clamp(y-.5,0,h-1);

   const ix=Math.floor(x),iy=Math.floor(y);
   const tx=x-ix,ty=y-iy;

   const l=(a,b)=>{
    const i=(b*w+a)*4;
    return .2126*sd[i]+
    .7152*sd[i+1]+
    .0722*sd[i+2];
   };

   const X=Math.min(w-1,ix+1);
   const Y=Math.min(h-1,iy+1);

   return (1-ty)*
   (l(ix,iy)*(1-tx)+l(X,iy)*tx)+
   ty*(l(ix,Y)*(1-tx)+l(X,Y)*tx);
  }

  let cache=geometryCache.get(original);

  if(!cache){
   cache=new WeakMap();
   geometryCache.set(original,cache);
  }

  let record=cache.get(landmarks);

  if(!record||record.w!==w||record.h!==h){
   record={
    w,h,
    fit:eyes.map(e=>measure(e,read))
   };
   cache.set(landmarks,record);
  }

  const fit=record.fit;
  const marks=landmarks.map(p=>({...p}));

  fit.forEach((g,i)=>{
   const [id,ring]=defs[i];

   const set=(j,x,y)=>{
    marks[j]={
     ...marks[j],
     x:x/w,
     y:y/h
    };
   };

   set(id,g.x,g.y);

   [
    [g.ux,g.uy],
    [g.vx,g.vy],
    [-g.ux,-g.uy],
    [-g.vx,-g.vy]
   ].forEach(([x,y],j)=>{
    set(ring[j],g.x+x,g.y+y);
   });
  });

  const ok=render.call(
   L,canvas,original,marks,product,strength
  );

  if(!ok)return false;

  const out=ctx.getImageData(0,0,w,h);
  const d=out.data;

  for(const e of fit){

   const rx=Math.abs(e.ux)+Math.abs(e.vx);
   const ry=Math.abs(e.uy)+Math.abs(e.vy);

   e.box=[
    Math.max(0,Math.floor(e.x-rx-2)),
    Math.max(0,Math.floor(e.y-ry-2)),
    Math.min(w,Math.ceil(e.x+rx+2)),
    Math.min(h,Math.ceil(e.y+ry+2))
   ];
  }

  for(let y=0;y<h;y++)
  for(let x=0;x<w;x++){

   const i=(y*w+x)*4;

   if(d[i]===sd[i]&&
      d[i+1]===sd[i+1]&&
      d[i+2]===sd[i+2])continue;

   let alpha=0;

   for(const e of fit){

    const [x0,y0,x1,y1]=e.box;

    if(x<x0||x>=x1||y<y0||y>=y1)continue;

    const X=x+.5,Y=y+.5;
    const dx=X-e.x,dy=Y-e.y;

    const u=(dx*e.vy-dy*e.vx)/e.det;
    const v=(dy*e.ux-dx*e.uy)/e.det;

    const r=Math.hypot(u,v);

    if(r>=1||!inside(X,Y,e.lid))continue;

    const edge=dist(X,Y,e.lid);

    const lid=smooth(
     .18,
     Math.max(.65,e.R*.045),
     edge
    );

    const originalCore=Math.hypot(
     X-e.originalX,
     Y-e.originalY
    )/e.originalR;

    const pupil=smooth(.25,.37,originalCore);

    alpha=Math.max(
     alpha,
     (1-smooth(.91,1,r))*lid*pupil
    );
   }

   for(let c=0;c<3;c++){
    d[i+c]=Math.round(
     sd[i+c]+(d[i+c]-sd[i+c])*alpha
    );
   }
  }

  ctx.putImageData(out,0,0);

  return true;

 }catch(error){

  console.warn("BLUE FRAME iris precision:",error);
  return false;

 }
};

// BLUE FRAME FINAL RECEIPT

function receiptStyle(){

 if(document.getElementById("bf69-receipt-style"))return;

 const st=document.createElement("style");
 st.id="bf69-receipt-style";

 st.textContent=`

 #contactFinish{
 --bf-blue:#123b83;
 --bf-ink:#172b4d;
 color:#172b4d!important;
 background:#f4f7fd!important;
 }

 #contactFinish .b53-receipt{
 background:#fff!important;
 border:1px solid #c9d9f4!important;
 box-shadow:0 10px 30px #123b831a!important;
 }

 #contactFinish .b53-receipt-header{
 background:linear-gradient(
 120deg,#123b83,#164bc5
 )!important;
 color:#fff!important;
 }

 #contactFinish .b53-receipt-header strong,
 #contactFinish .b53-receipt-header small{
 color:#fff!important;
 }

 #contactFinish .b53-receipt-name,
 #contactFinish h2,
 #contactFinish h3{
 color:#123b83!important;
 font-weight:800!important;
 }

 #contactFinish .b53-receipt-brand,
 #contactFinish .b53-detail,
 #contactFinish .b53-detail strong{
 color:#172b4d!important;
 }

 #contactFinish .b53-detail{
 border-color:#dce5f5!important;
 font-size:15px!important;
 }

 #contactFinish .b53-receipt-instruction{
 background:#eaf1ff!important;
 color:#123b83!important;
 font-weight:800!important;
 }

 #contactFinish .b53-stock-note{
 color:#324865!important;
 }

 #contactFinish button{
 background:#123b83!important;
 color:#fff!important;
 border-color:#123b83!important;
 font-weight:800!important;
 }

 #contactFinish button[onclick*="ContactAdvisor.home"],
 #contactFinish button.p52-primary{

 background:linear-gradient(
 120deg,#123b83,#164bc5
 )!important;

 color:#fff!important;
 border-color:#123b83!important;
 font-weight:800!important;
 font-size:17px!important;
 box-shadow:0 5px 15px #123b8325!important;

 }

 #contactFinish .p52-final,
 #contactFinish #contactSummary{
 background:#fff!important;
 color:#172b4d!important;
 border-color:#cad9f2!important;
 }

 `;

 document.head.append(st);
}

if(typeof document!=="undefined"&&document.getElementById){

 if(document.readyState==="loading"){

  document.addEventListener(
   "DOMContentLoaded",
   receiptStyle,
   {once:true}
  );

 }else{

  receiptStyle();

 }
}

L.version="6.9-C";

console.info(
 "BLUE FRAME V6.9-C | iris precision + blue receipt"
);

})();
// BLUE FRAME V70 | Contact lens camera only
(()=>{
"use strict";

function boot(){

 const L=window.LensLibrary;
 const C=window.ContactAdvisor;
 const $=id=>document.getElementById(id);

 const root=$("contactExperience");
 const panel=$("contactCameraPanel");
 const video=$("contactVideo");
 const button=$("contactCapture");
 const consent=$("contactConsent");

 if(!L||!C||!root||!panel||!video||!button||!consent)return false;

 if(window.BlueFrameCamera70)return true;

 const originalStart=C.startCamera;
 const originalCapture=C.capture;
 const getEyes=L.getEyes;

 const sleep=ms=>new Promise(r=>setTimeout(r,ms));

 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

 const hypot=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

 const target=(w,h)=>({
  x:w*.5,
  y:h*.46,
  d:Math.min(w*.33,h*.235)
 });

 const bad=(key,message)=>({
  ok:false,key,message
 });

 function quality(points,w,h,light=true){

  if(!points||points.length<478)
   return bad("face","ضع الوجه كاملاً داخل الإطار");

  const pt=i=>({
   x:points[i]?.x*w,
   y:points[i]?.y*h
  });

  const eyes=getEyes.call(L,points,w,h)
  .sort((a,b)=>a.x-b.x);

  if(eyes.length!==2)
   return bad("eyes","افتح العينين وانظر مباشرة إلى الكاميرا");

  const [a,b]=eyes;
  const t=target(w,h);
  const d=hypot(a,b);

  const mx=(a.x+b.x)/2;
  const my=(a.y+b.y)/2;

  if(!Number.isFinite(d)||d<1)
   return bad("face","ضع الوجه داخل الإطار");

  if(d<t.d*.87||Math.min(a.radius,b.radius)<6)
   return bad("near","اقترب قليلاً من الكاميرا");

  if(d>t.d*1.23)
   return bad("far","ابتعد قليلاً عن الكاميرا");

  if(Math.abs(mx-t.x)>w*.075||
     Math.abs(my-t.y)>h*.078)
   return bad("center","حرّك الوجه حتى تصبح العينان داخل العلامتين");

  const top=pt(10);
  const chin=pt(152);
  const nose=pt(1);

  if(![
   top.x,top.y,
   chin.x,chin.y,
   nose.x,nose.y
  ].every(Number.isFinite))
   return bad("face","ضع الوجه كاملاً داخل الإطار");

  if(top.y<h*.015||
     chin.y>h*.985||
     top.x<0||
     top.x>w||
     chin.x<0||
     chin.x>w)
   return bad("far","أظهر الجبهة والذقن داخل الإطار");

  if(Math.abs(
   Math.atan2(b.y-a.y,b.x-a.x)
  )>5.5*Math.PI/180)
   return bad("roll","اجعل الرأس مستقيماً والعينين على مستوى واحد");

  const ux=(b.x-a.x)/d;
  const uy=(b.y-a.y)/d;

  if(Math.abs(
   (nose.x-mx)*ux+(nose.y-my)*uy
  )>d*.16)
   return bad("turn","واجه الكاميرا مباشرة دون تدوير الرأس");

  if(eyes.some(e=>{
   const v=e.lid.map(p=>-uy*p.x+ux*p.y);
   return Math.max(...v)-Math.min(...v)<e.radius*.88;
  }))
   return bad("blink","افتح العينين بشكل طبيعي");

  for(const [i,j,k] of [
   [33,133,468],
   [362,263,473]
  ]){

   const p=pt(i),q=pt(j),r=pt(k);
   const dx=q.x-p.x,dy=q.y-p.y;

   const f=(
    (r.x-p.x)*dx+(r.y-p.y)*dy
   )/(dx*dx+dy*dy||1);

   if(!Number.isFinite(f)||f<.25||f>.75)
    return bad("look","انظر إلى عدسة الكاميرا مباشرة");
  }

  if(!light)
   return bad("light","تأكد من وجود إضاءة أمام الوجه");

  return {
   ok:true,
   key:"ready",
   message:"وضعية ممتازة • يمكنك التصوير",
   mx,my,d
  };

 }

 const api={
  version:"7.0-C",
  quality
 };

 window.BlueFrameCamera70=api;

 const style=document.createElement("style");

 style.textContent=`

 #contactCameraPanel .bf70-guide-host{
 position:relative!important;
 }

 #contactCameraPanel .bf70-guide-host .p52-oval{
 display:none!important;
 }

 #contactCameraPanel .bf70-overlay{
 position:absolute;
 max-width:none!important;
 margin:0!important;
 pointer-events:none;
 z-index:3;
 display:block;
 border-radius:16px;
 background:transparent!important;
 }

 #contactCameraPanel .bf70-overlay[hidden],
 #contactCameraPanel .bf70-message[hidden]{
 display:none!important;
 }

 #contactCameraPanel .bf70-message{
 position:absolute;
 left:50%;
 top:24px;
 transform:translateX(-50%);
 width:max-content;
 max-width:90%;
 box-sizing:border-box;
 text-align:center;
 color:#fff!important;
 background:#123b83ed;
 border:1px solid #ffffff70;
 border-radius:14px;
 padding:10px 14px;
 font:700 14px/1.65 Tahoma,Arial,sans-serif;
 z-index:4;
 pointer-events:none;
 box-shadow:0 4px 14px #0003;
 }

 #contactCameraPanel .bf70-message[data-ready="yes"]{
 background:#08764a!important;
 color:#fff!important;
 }

 #contactCameraPanel #contactCapture:disabled{
 opacity:.56!important;
 cursor:wait!important;
 }

 `;

 document.head.append(style);

 const overlay=document.createElement("canvas");

 overlay.className="bf70-overlay";
 overlay.hidden=true;
 overlay.setAttribute("aria-hidden","true");

 const message=document.createElement("div");

 message.className="bf70-message";
 message.hidden=true;
 message.setAttribute("role","status");
 message.setAttribute("aria-live","polite");

 const sample=document.createElement("canvas");

 sample.width=96;
 sample.height=96;

 const sampleCtx=sample.getContext("2d",{
  willReadFrequently:true
 });

 let host=null;
 let session=null;
 let closing=Promise.resolve();
 let request=0;

 let ready=false;
 let manual=false;
 let scanning=false;
 let capturing=false;
 let stable=0;
 let last=null;
 let lastGood=0;

 function live(){

  return !root.hidden&&
  !panel.hidden&&
  !video.hidden&&
  consent.checked&&
  !!video.srcObject&&
  !document.hidden;

 }

 function mount(){

  let p=video.parentElement;

  if(!p)return false;

  if(!p.classList.contains("p52-camera-guide")&&
     !p.classList.contains("bf70-guide-host")){

   const wrapper=document.createElement("div");

   wrapper.className="bf70-guide-host";

   video.before(wrapper);
   wrapper.append(video);

   p=wrapper;

  }

  host=p;
  host.classList.add("bf70-guide-host");

  if(overlay.parentElement!==host)
   host.append(overlay,message);

  overlay.hidden=false;
  message.hidden=false;

  return true;

 }

 function draw(){

  if(!host||video.hidden||!video.videoWidth)return;

  const a=video.getBoundingClientRect();
  const b=host.getBoundingClientRect();

  if(a.width<1||a.height<1)return;

  overlay.style.left=(
   a.left-b.left-host.clientLeft
  )+"px";

  overlay.style.top=(
   a.top-b.top-host.clientTop
  )+"px";

  overlay.style.width=a.width+"px";
  overlay.style.height=a.height+"px";

  const scale=Math.min(window.devicePixelRatio||1,2);

  const w=Math.round(a.width*scale);
  const h=Math.round(a.height*scale);

  if(overlay.width!==w||overlay.height!==h){
   overlay.width=w;
   overlay.height=h;
  }

  const ctx=overlay.getContext("2d");
  const t=target(w,h);

  const fac=clamp(t.d*1.03,1,w*.46);

  const ry=Math.min(t.d*1.63,h*.43);

  const cy=clamp(
   t.y+t.d*.14,
   ry+3,
   h-ry-3
  );

  ctx.clearRect(0,0,w,h);

  ctx.strokeStyle=ready?"#5cff9a":"#63b5ff";

  ctx.lineWidth=2.4*scale;
  ctx.lineCap="round";

  ctx.shadowColor="#10233c";
  ctx.shadowBlur=2*scale;

  ctx.beginPath();

  ctx.ellipse(
   t.x,cy,fac,ry,0,0,Math.PI*2
  );

  ctx.stroke();

  ctx.setLineDash([5*scale,7*scale]);

  ctx.beginPath();

  ctx.moveTo(t.x-fac*.92,t.y);
  ctx.lineTo(t.x+fac*.92,t.y);

  ctx.moveTo(t.x,cy-ry*.87);
  ctx.lineTo(t.x,cy+ry*.87);

  ctx.stroke();

  ctx.setLineDash([]);
  ctx.shadowBlur=0;

  for(const x of [
   t.x-t.d*.5,
   t.x+t.d*.5
  ]){

   ctx.beginPath();

   ctx.ellipse(
    x,t.y,t.d*.27,t.d*.145,0,0,Math.PI*2
   );

   ctx.stroke();

   ctx.beginPath();

   ctx.arc(
    x,t.y,t.d*.092,0,Math.PI*2
   );

   ctx.stroke();

  }

 }

 function display(v){

  ready=v.ok;

  if(message.textContent!==v.message)
   message.textContent=v.message;

  message.dataset.ready=ready?"yes":"no";

  if(!capturing)
   button.disabled=!ready&&!manual;

  draw();

 }

 function lightOK(){

  try{

   sampleCtx.drawImage(video,0,0,96,96);

   const d=sampleCtx.getImageData(
    26,30,44,41
   ).data;

   let low=0,high=0,sum=0,n=0;

   for(let i=0;i<d.length;i+=4){

    const v=.2126*d[i]+
    .7152*d[i+1]+
    .0722*d[i+2];

    sum+=v;
    n++;

    if(v<24)low++;
    if(v>246)high++;

   }

   return sum/n>42&&
   low/n<.78&&
   high/n<.72;

  }catch{

   return true;

  }

 }

 function clearState(){

  ready=false;
  manual=false;
  stable=0;
  last=null;
  lastGood=0;

 }

 function closeGuide(hide=true){

  request++;
  scanning=false;

  clearState();

  const old=session;

  session=null;

  if(old){

   old.cancelled=true;

   closing=Promise.resolve(old.pending)
   .catch(()=>{})
   .then(()=>{

    try{return old.mesh.close()}catch{}

   }).catch(()=>{});

  }

  sampleCtx.clearRect(0,0,96,96);

  if(hide){

   overlay.hidden=true;
   message.hidden=true;

  }

  return closing;

 }

 async function startGuide(){

  if(!live()||scanning||capturing)return;

  scanning=true;

  const id=++request;

  clearState();

  if(!mount()){
   scanning=false;
   return;
  }

  display(bad(
   "loading",
   "جاري تهيئة التصوير الذكي..."
  ));

  try{

   const available=await Promise.race([
    closing.then(()=>true),
    sleep(4500).then(()=>false)
   ]);

   if(id!==request||!live())return;

   if(!available)
    throw Error("Previous guide closing");

   const Mesh=window.FaceMesh||
   (typeof FaceMesh!=="undefined"?FaceMesh:null);

   if(!Mesh)
    throw Error("FaceMesh unavailable");

   const mesh=new Mesh({

    locateFile:file=>
    "https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4.1633559619/"+file

   });

   const rec={
    mesh,
    pending:null,
    cancelled:false
   };

   session=rec;

   mesh.setOptions({

    maxNumFaces:1,
    refineLandmarks:true,
    minDetectionConfidence:.65,
    minTrackingConfidence:.65

   });

   mesh.onResults(result=>{

    if(id!==request||!live()||capturing)return;

    const points=result.multiFaceLandmarks?.[0];

    const q=quality(
     points,
     video.videoWidth,
     video.videoHeight,
     lightOK()
    );

    if(!q.ok){

     stable=0;
     last=null;
     display(q);

     return;

    }

    const delta=last?
    Math.hypot(
     q.mx-last.mx,
     q.my-last.my
    )/q.d:0;

    const size=last?
    Math.abs(q.d-last.d)/q.d:0;

    stable=(delta>.055||size>.075)?
    1:stable+1;

    last=q;

    if(stable<3){

     display(bad(
      "steady",
      "ثبّت الرأس لحظة واحدة"
     ));

     return;

    }

    lastGood=Date.now();

    display(q);

   });

   while(id===request&&live()&&!capturing){

    if(video.readyState<2){

     await sleep(150);

     continue;

    }

    if(ready&&Date.now()-lastGood>1250){

     stable=0;

     display(bad(
      "steady",
      "ثبّت الرأس لحظة واحدة"
     ));

    }

    rec.pending=mesh.send({
     image:video
    });

    let timer;

    try{

     await Promise.race([

      rec.pending,

      new Promise((_,reject)=>{

       timer=setTimeout(
        ()=>reject(Error("Guide timeout")),
        16000
       );

      })

     ]);

    }finally{

     clearTimeout(timer);

    }

    rec.pending=null;

    await sleep(180);

   }

  }catch(error){

   if(id===request&&live()){

    console.warn("Contact camera guide:",error);

    closeGuide(false);

    manual=true;

    display(bad(
     "manual",
     "تعذر التحقق المباشر؛ ضع العينين داخل العلامتين ثم التقط الصورة"
    ));

   }

  }finally{

   if(id===request){
    scanning=false;
   }

  }

 }

 function sync(){

  if(capturing)return;

  if(live()){

   if(!scanning&&!manual)
    startGuide();

  }else if(scanning||session||manual||ready){

   closeGuide();

  }

 }

 C.startCamera=async function(...args){

  await Promise.race([
   closeGuide(),
   sleep(1000)
  ]);

  const result=await originalStart.apply(this,args);

  sync();

  if(live()&&!ready&&!manual)
   button.disabled=true;

  return result;

 };

 C.capture=async function(...args){

  if(capturing||!live())return;

  if(!manual&&(!ready||Date.now()-lastGood>1250)){

   display(bad(
    "steady",
    "ثبّت الوجه حتى يصبح الإطار أخضر"
   ));

   return;

  }

  const strict=!manual;

  capturing=true;

  button.disabled=true;

  const stop=closeGuide(false);

  message.textContent="ثبّت الوجه حتى انتهاء العد التنازلي";

  message.dataset.ready="no";

  draw();

  let issue=null;

  const saved=L.getEyes;

  const check=function(points,w,h){

   const result=saved.call(
    this,points,w,h
   );

   if(!panel.hidden&&video.hidden){

    if(L.getEyes===check)
     L.getEyes=saved;

    const q=quality(points,w,h);

    if(strict&&!q.ok){

     issue=q.message;

     return [];

    }

   }

   return result;

  };

  try{

   const closed=await Promise.race([

    stop.then(()=>true),

    sleep(4500).then(()=>false)

   ]);

   if(!live())return;

   if(!closed&&strict){

    issue="انتظر قليلاً حتى تجهز الكاميرا، ثم أعد المحاولة";

    return;

   }

   if(strict)
    L.getEyes=check;

   return await originalCapture.apply(this,args);

  }finally{

   if(L.getEyes===check)
    L.getEyes=saved;

   capturing=false;

   if(issue&&$("contactStatus"))
    $("contactStatus").textContent=issue;

   if(live())
    sync();

   else
    closeGuide();

  }

 };

 const observer=new MutationObserver(sync);

 for(const node of [
  root,
  panel,
  video
 ]){

  observer.observe(node,{

   attributes:true,

   attributeFilter:["hidden"]

  });

 }

 consent.addEventListener("change",sync);

 video.addEventListener("playing",sync);

 video.addEventListener("loadedmetadata",draw);

 window.addEventListener("resize",draw);

 window.addEventListener("pagehide",()=>closeGuide());

 document.addEventListener("visibilitychange",sync);

 sync();

 console.info(
  "BLUE FRAME V70 | contact camera guide ready"
 );

 return true;

}

function init(){

 if(boot())return;

 let n=0;

 const t=setInterval(()=>{

  if(boot()||++n>=20)
   clearInterval(t);

 },250);

}

if(document.readyState==="loading"){

 document.addEventListener(
  "DOMContentLoaded",
  init,
  {once:true}
 );

}else{

 init();

}

})();

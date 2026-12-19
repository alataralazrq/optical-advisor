'use strict';

// Blue Frame: conservative, local photographic correction. No geometry, skin recoloring,
// face smoothing or network transfer. The same RGB offset preserves channel differences.
function bfPhotoPolish(image,top=null,bottom=null){
  const {width:w,height:h,data:d}=image;
  if(w<2||h<2)return;
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const lum=(s,i)=>(54*s[i]+183*s[i+1]+19*s[i+2])/256;
  let sum=0,n=0;
  const step=Math.max(4,Math.floor(Math.sqrt(w*h/2500)));
  for(let y=0;y<h;y+=step)for(let x=0;x<w;x+=step){
    const i=(y*w+x)*4;if(d[i+3]>0){sum+=lum(d,i);n++;}
  }
  const mean=n?sum/n:128;
  const lift=clamp(3.5+(150-mean)*.075,1.8,10);
  const src=new Uint8ClampedArray(d),stride=w*4;
  const feather=Math.max(12,Math.round(h*.055));
  for(let y=0;y<h;y++){
    let weight=1;
    if(top!==null&&bottom!==null){
      if(y>=top&&y<bottom)continue;
      const t=clamp((y<top?top-y:y-bottom+1)/feather,0,1);
      weight=t*t*(3-2*t);
    }
    for(let x=0;x<w;x++){
      const i=y*stride+x*4;if(!src[i+3])continue;
      const l=lum(src,i),t=l/255,midtone=4*t*(1-t);
      let detail=0;
      if(x>0&&x<w-1&&y>0&&y<h-1){
        const local=(lum(src,i-4)+lum(src,i+4)+lum(src,i-stride)+lum(src,i+stride))*.25;
        const diff=l-local;
        if(Math.abs(diff)>2)detail=clamp(diff*.12,-2.5,2.5);
      }
      const low=Math.min(src[i],src[i+1],src[i+2]),high=Math.max(src[i],src[i+1],src[i+2]);
      const delta=Math.round(clamp(weight*(midtone*(lift+.018*(l-128))+detail),-low,255-high));
      d[i]=src[i]+delta;d[i+1]=src[i+1]+delta;d[i+2]=src[i+2]+delta;
    }
  }
}


const Advisor = (() => {

  const $ = id => document.getElementById(id);

  const categories = [
    {id:'optical',name:'نظارات طبية'},
    {id:'sun',name:'نظارات شمسية'}
  ];

  const types = {
    plastic:'بلاستيك',
    metal:'معدن',
    rimless:'ريملس',
    half:'هاف فريم'
  };

  const faces = {
    round:'دائري',
    square:'مربع',
    oval:'بيضاوي',
    long:'طويل',
    heart:'قلبي'
  };

  const state = {
    group:'',
    category:'',
    face:'',
    frameType:'',
    design:null,
    selection:null,
    ready:false,
    recommendationsOpen:false,
    recommendationType:'',
    moreColors:false,
    x:0,
    y:0,
    angle:0,
    fitX:null,fitY:null,
      eyeDistance:0,
    fitWidth:200,
    measurementEyePx:0,measurementPD:null,
      baseWidth:200
  };

  const original = document.createElement('canvas');
  const displayPhoto = document.createElement('canvas');
  let polished=false;

  function preparePhoto(){
    if(polished&&displayPhoto.width===original.width&&displayPhoto.height===original.height)return;
    displayPhoto.width=original.width;displayPhoto.height=original.height;
    const context=displayPhoto.getContext('2d',{willReadFrequently:true});
    context.drawImage(original,0,0);
    try{const im=context.getImageData(0,0,displayPhoto.width,displayPhoto.height);bfPhotoPolish(im);context.putImageData(im,0,0);}catch(error){console.warn('Photo polish fallback',error);}
    polished=true;
  }

  let stream = null;
  let mesh = null;
  let screen = 'welcome';
  let timer = null;
  let session = 0;
  let analyzing = false;
  let capturing = false;

  function text(id,value){
    if($(id)) $(id).textContent = value;
  }

  function visible(id,value){
    const el = $(id);
    if(!el) return;

    el.hidden = !value;

    if(value){
      el.style.removeProperty('display');
    }else{
      el.style.display = 'none';
    }
  }

  function renew(){
    clearTimeout(timer);

    if(screen !== 'welcome'){
      timer = setTimeout(resetSession,300000);
    }
  }

  function stopCamera(){
    session++;
    capturing = false;

    if(stream){
      stream.getTracks().forEach(t=>t.stop());
      stream = null;
    }

    if($('video')){
      $('video').pause();
      $('video').srcObject = null;
    }

    if($('captureButton')){
      $('captureButton').disabled = true;
    }

    text('count','');
  }

  function releaseMesh(){
    const old = mesh;
    mesh = null;

    if(old){
      Promise.resolve()
        .then(()=>old.close())
        .catch(()=>{});
    }
  }

  function clearPhoto(){
    session++;
    analyzing = false;
    state.ready = false;
    state.face = '';

    original.width = 1;
    original.height = 1;
    displayPhoto.width=displayPhoto.height=1;polished=false;
    state.fitX=state.fitY=null;
    resetMeasurement();

    if($('photo')){
      $('photo').width = 1;
      $('photo').height = 1;
    }

    releaseMesh();

    text('faceResult','');
    text('recommendation','');
  }

  function showScreen(name){

    if(name==='budget') name='summary';

    if(name!=='camera') stopCamera();

    screen = name;

    document.querySelectorAll('.screen').forEach(el=>{

      const active = el.id==='screen-'+name;

      el.hidden = !active;

      el.classList.toggle('active',active);

    });

    const screens = [
      'welcome','group','category',
      'camera','tryon','summary'
    ];

    const index = screens.indexOf(name);

    document.querySelectorAll('.progress-step')
      .forEach((el,i)=>{

        el.classList.toggle('active',i===index);
        el.classList.toggle('completed',i<index);

      });

    window.scrollTo(0,0);

    renew();
  }

  function begin(){
    resetSession();
    showScreen('group');
  }

  function chooseGroup(group){

    if(!FrameLibrary.groups.some(g=>g.id===group)){
      return;
    }

    state.group = group;
    state.category = '';

    showScreen('category');
    loadCategories();
  }

  function loadCategories(){

    const container = $('categoryList');

    if(!container) return;

    container.replaceChildren();
    const child=['boys','girls'].includes(state.group);
    const noContact=state.group!=='women';
    visible('contactCategory',!noContact);
    $('screen-category')?.classList.toggle('bf52-child',child);
    $('screen-category')?.classList.toggle('bf53-no-contact',noContact);

    text(
      'catalogStatus',
      'اختر نوع النظارة التي ترغب في تجربتها'
    );

    categories.forEach(category=>{

      const b = document.createElement('button');

      b.type = 'button';
      b.className = 'category-card';

      const title = document.createElement('strong');

      title.textContent = category.name + (state.group==='men'?' رجالية':state.group==='women'?' نسائية':' للأطفال');

      const img=document.createElement('img');
      img.className='bf5-category-photo'+(state.group==='women'?' bf52-women-photo':'');
      img.alt='';
      const file=category.id==='sun'?(state.group==='women'?'bf-sun-03':'bf-sun-01'):(state.group==='women'?'bf-lib-plastic-butterfly':state.group==='girls'?'bf-kid-02':state.group==='boys'?'bf-kid-01':'bf-opt-01');
      img.src=category.id==='sun'&&child?FrameLibrary.categoryPhoto(state.group):'assets/frames/'+file+'.png';
      if(category.id==='sun'&&state.group==='women')img.src=FrameLibrary.categoryPhoto('women')||img.src;
      b.append(img,title);

      b.onclick = ()=>chooseCategory(category.id);

      container.append(b);

    });
  }

  function chooseCategory(category){

    if(!categories.some(c=>c.id===category)){
      return;
    }

    state.category = category;

    retake();
  }

  function updateConsent(){

    const agreed = !!$('cameraConsent')?.checked;

    if($('startCameraButton')){
      $('startCameraButton').disabled = !agreed;
    }

    if(!agreed){

      stopCamera();

      text(
        'cameraStatus',
        'وافق على استخدام الكاميرا لبدء التجربة.'
      );

    }
  }

  async function startCamera(){

    if(screen!=='camera') return;

    if(!$('cameraConsent')?.checked) return;

    stopCamera();
    clearPhoto();

    const token = session;

    text('cameraStatus','جاري تشغيل الكاميرا...');

    try{

      const newStream =
        await navigator.mediaDevices.getUserMedia({

          video:{
            facingMode:'user',
            width:{ideal:1280},
            height:{ideal:960}
          },

          audio:false

        });

      if(
        token!==session ||
        screen!=='camera' ||
        !$('cameraConsent')?.checked
      ){

        newStream.getTracks().forEach(t=>t.stop());

        return;
      }

      stream = newStream;

      const video = $('video');

      video.srcObject = stream;
      video.muted = true;
      video.playsInline = true;

      await video.play();

      if(token!==session) return;

      $('captureButton').disabled = false;

      text(
        'cameraStatus',
        'ضع وجهك داخل الإطار وانظر مباشرة إلى الكاميرا.'
      );

    }catch(error){

      if(token!==session) return;

      stopCamera();

      text(
        'cameraStatus',
        'تعذر تشغيل الكاميرا. تحقق من الصلاحيات.'
      );

    }
  }

  const wait = ms =>
    new Promise(resolve=>setTimeout(resolve,ms));

  async function capture(){

    if(capturing || screen!=='camera') return;

    if(!$('cameraConsent')?.checked) return;

    const video = $('video');

    if(!stream || !video?.videoWidth) return;

    capturing = true;

    const token = session;

    $('captureButton').disabled = true;

    try{

      for(let i=3;i>0;i--){

        if(token!==session) return;

        text('count',String(i));

        await wait(1000);
      }

      if(token!==session) return;

      original.width = video.videoWidth;
      original.height = video.videoHeight;

      const ctx = original.getContext('2d');

      ctx.save();

      ctx.translate(original.width,0);
      ctx.scale(-1,1);

      ctx.drawImage(
        video,0,0,
        original.width,
        original.height
      );

      ctx.restore();
      polished=false;
      preparePhoto();

      Object.assign(state,{

        ready:true,
        face:'',
        design:null,
        selection:null,
        frameType:'',
        recommendationsOpen:false,
        recommendationType:'',
        x:original.width*.5,
        y:original.height*.42,
        fitX:original.width*.5,fitY:original.height*.42,
        angle:0,
      eyeDistance:0,
        fitWidth:original.width*.48,
        baseWidth:original.width*.48

      });

      analyzing = true;

      showScreen('tryon');

      updateControls();

      draw();

      await analyzeFace();

    }finally{

      capturing = false;

      text('count','');

      if(stream && screen==='camera'){
        $('captureButton').disabled = false;
      }

    }
  }

  function distance(a,b){

    return Math.hypot(
      (a.x-b.x)*original.width,
      (a.y-b.y)*original.height
    );

  }

  function classifyFace(p){

    const height = distance(p[10],p[152]);

    const width = Math.max(
      1,distance(p[234],p[454])
    );

    const jaw = distance(p[172],p[397])/width;

    const forehead = distance(p[54],p[284])/width;

    const ratio = height/width;

    if(ratio>1.62) return 'long';

    if(forehead>jaw*1.16 && jaw<.72){
      return 'heart';
    }

    if(ratio<1.34){
      return jaw>.85?'square':'round';
    }

    if(ratio<1.44 && jaw>.88){
      return 'square';
    }

    return 'oval';
  }

  function updateRecommendation(){

    text(
      'faceResult',
      state.face
        ? 'شكل الوجه التقريبي: '+faces[state.face]
        : 'لم يتم تحديد شكل الوجه'
    );

    text(
      'recommendation',
      state.face
        ? FrameLibrary.getRecommendation(state.face).text
        : 'يمكنك تحديد شكل الوجه يدوياً.'
    );

    if($('manualFace')){
      $('manualFace').value = state.face;
    }
  }

  async function analyzeFace(){

    if(!state.ready) return;

    analyzing = true;

    const token = session;

    let timeout;

    text('analysisStatus','جاري تحليل ملامح الوجه...');

    updateControls();

    try{

      if(typeof FaceMesh==='undefined'){
        throw new Error('FaceMesh unavailable');
      }

      releaseMesh();

      const instance = new FaceMesh({

        locateFile:file=>
          'https://cdn.jsdelivr.net/npm/'+
          '@mediapipe/face_mesh@0.4.1633559619/'+file

      });

      mesh = instance;

      instance.setOptions({

        maxNumFaces:1,
        refineLandmarks:true,
        minDetectionConfidence:.65,
        minTrackingConfidence:.65

      });

      let points = null;

      instance.onResults(result=>{

        if(token===session){

          points =
            result.multiFaceLandmarks?.[0] || null;

        }

      });

      await Promise.race([

        instance.send({image:original}),

        new Promise((resolve,reject)=>{

          timeout = setTimeout(
            ()=>reject(new Error('Timeout')),
            20000
          );

        })

      ]);

      if(token!==session || !state.ready) return;

      if(!points){
        throw new Error('Face not detected');
      }

      let left = points[468] || points[33];

      let right = points[473] || points[263];

      if(left.x>right.x){
        [left,right] = [right,left];
      }

      state.x =
        (left.x+right.x)/2*original.width;

      state.y =
        (left.y+right.y)/2*original.height;

      state.fitX=state.x;state.fitY=state.y;

      state.angle = Math.atan2(

        (right.y-left.y)*original.height,

        (right.x-left.x)*original.width

      );

      const eyeWidth = distance(left,right);
      state.eyeDistance=eyeWidth;
      // Only calibrated iris-centre distance; never use outer-eye fallback for mm.
      const irises=[points[468],points[473]],nose=points[1];
      const validIris=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>0&&p.x<1&&p.y>0&&p.y<1;
      if(irises.every(validIris)&&validIris(nose)&&eyeWidth>16&&
         Math.abs(irises[0].x-irises[1].x)*original.width>eyeWidth*.91&&
         Math.abs(nose.x-(irises[0].x+irises[1].x)/2)<Math.abs(irises[0].x-irises[1].x)*.24){
        state.measurementEyePx=eyeWidth;
      }else state.measurementEyePx=0;
      const faceWidth = distance(points[234],points[454]);
      const target = .65 * faceWidth * .98 + .35 * eyeWidth / .49;
      state.baseWidth = Math.max(eyeWidth / .58,
        Math.min(faceWidth * 1.08, target));
      state.fitWidth = state.baseWidth;

      state.face = classifyFace(points);

      updateRecommendation();

      text(
        'analysisStatus',
        'اكتمل تحليل ملامح الوجه'
      );

    }catch(error){

      if(token!==session) return;

      text(
        'analysisStatus',
        'حدد شكل الوجه يدوياً أو أعد التصوير.'
      );

      updateRecommendation();

    }finally{

      clearTimeout(timeout);

      if(token===session && state.ready){

        analyzing = false;

        releaseMesh();

        updateControls();

        draw();

      }
    }
  }

  function getFrameType(d){

    if(d.frameType) return d.frameType;

    if(d.shape==='rimless') return 'rimless';

    if(d.shape==='half') return 'half';

    return ['metal','titanium'].includes(d.material)
      ? 'metal'
      : 'plastic';

  }

  function shapeName(id){

    return FrameLibrary.shapes.find(s=>s.id===id)?.name
      || id;

  }

  function palette(type){
    const all=FrameLibrary.getColors(type,state.group,state.category);
    const women=state.group==='women',child=['boys','girls'].includes(state.group);
    const premium=child?(state.group==='girls'?['#DDB0B9','#A99AB9','#151515','#E4E4E0','#C1C5CA','#426C9C']:['#192D49','#151515','#426C9C','#92999E','#C1C5CA','#E4E4E0']):
      type==='plastic'?(women?['#151515','#704126','#DDB0B9','#E4E4E0','#D6BC98','#503126']:['#151515','#704126','#192D49','#92999E','#503126','#E4E4E0']):
      (women?['#C7A052','#C48F82','#C1C5CA','#151515','#60666C','#AF965F']:['#151515','#60666C','#C1C5CA','#C7A052','#92724F','#192D49']);
    const list=premium.map(value=>all.find(c=>c.value===value)).filter(Boolean);
    return (list.length?list:all.slice(0,6)).map(c=>({...c,colorId:c.value}));
  }

  function lensPalette(design=state.design){
    if(design?.fixedPhoto)return FrameLibrary.lensColors.filter(c=>c.id===design.lensColor);
    const type=design?getFrameType(design):state.frameType;
    const colors=FrameLibrary.getLensColors(state.group,type);
    // Sport uses its existing photographed blue-gray tint; avoid falsely recoloring an opaque asset.
    return design?.shape==='sport' ? FrameLibrary.lensColors.filter(c=>c.id==='blueGray') : colors;
  }

  function availableDesigns(type='',variants=false){
    const seen=new Set();
    return FrameLibrary.getDesigns({group:state.group,category:state.category,frameType:type||undefined,includeUnisex:true})
      .filter(d=>{const k=getFrameType(d)+':'+d.shape;if(variants)return true;if(seen.has(k))return false;seen.add(k);return true;});
  }

  function prepareDesign(model){

    const d = {...model};
    if(d.fixedPhoto){d.colorId=d.color;d.lens='sun';return d;}

    const colors = d.shape==='sport' ? palette(getFrameType(d)).filter(c=>c.value.toLowerCase()==='#151515') : palette(getFrameType(d));

    const color =

      colors.find(c=>c.value===d.color) || colors[0];

    d.color = color.value;

    d.colorName = color.name;

    d.colorId = color.colorId;

    d.lens =

      state.category==='sun'?'sun':'clear';

    const lenses = lensPalette(d);

    if(!lenses.some(c=>c.id===d.lensColor)){

      d.lensColor = lenses[0]?.id || 'black';

    }

    d.finish =

      d.color==='#704126'?'tortoise':['#E4E4E0','#92999E','#DDB0B9'].includes(d.color)?'clear':(d.finish==='matte'?'matte':'glossy');

    return d;

  }

  function preferredShapes(){

    const map = {

      round:['square','rectangle','wayfarer'],

      square:['round','oval'],

      oval:['rectangle','square','aviator'],

      long:['round','square','oval'],

      heart:['oval','round','aviator']

    };

    return map[state.face] || ['square','rectangle'];

  }

  function makeCard(model,label,action){

    const b = document.createElement('button');

    b.type = 'button';

    b.className = 'frame-card';
    b.setAttribute('data-frame-family',getFrameType(model));

    b.style.cssText =

      'min-width:0;width:100%;'+
      'border:1px solid #DCE5F0;'+
      'border-radius:14px;padding:8px;'+
      'background:#FFFFFF;';

    const img = document.createElement('img');

    const ready=FrameLibrary.createPhotoPreview(model);
    img.alt=ready?label:'جاري تحميل صورة النظارة';
    if(ready)img.src=ready;
    else{
      b.disabled=true;
      FrameLibrary.imageReady(model).then(photo=>{
        if(!img.isConnected)return;
        const src=photo?FrameLibrary.createPhotoPreview(model):'';
        if(src){img.src=src;img.alt=label;b.disabled=false;}
        else img.alt='الصورة غير متاحة';
      });
    }

    img.style.cssText =

      'width:100%;height:auto;'+
      'aspect-ratio:2/1;object-fit:contain;';

    const title = document.createElement('strong');

    title.textContent = label;

    title.style.cssText =

      'display:block;text-align:center;'+
      'font-size:14px;color:#17365D;';

    b.append(img,title);

    b.onclick = action;

    return b;

  }

  // V5.1: compact family selection, explicit rimless discovery and immediate photo return.
  const familyOrder=['plastic','metal','rimless','half'];
  const familyLabel=type=>type==='rimless'?'ريملس':types[type];

  function rankDesigns(models){
    const preferred=preferredShapes();
    const common=state.group==='women'
      ? ['catEye','butterfly','oval','square','oversized','rectangle','round','aviator']
      : ['square','rectangle','wayfarer','aviator','navigator','oval','round','panto'];
    const order=[...new Set(state.group==='women'?[...preferred.filter(s=>common.includes(s)),...common,...preferred]:[...preferred,...common])];
    const rank=d=>{if(d.fixedPhoto)return -1;const n=order.indexOf(d.shape);return n<0?100:n;};
    return [...models].sort((a,b)=>rank(a)-rank(b));
  }

  function familyRepresentative(models,type,shape){
    const family=rankDesigns(models.filter(d=>getFrameType(d)===type));
    return (shape&&family.find(d=>d.shape===shape))||family[0]||null;
  }

  function recommendedFamilies(models){
    const chosen=[],seenShapes=new Set();
    for(const type of familyOrder){
      const family=rankDesigns(models.filter(d=>getFrameType(d)===type));
      const match=family.find(d=>!seenShapes.has(d.shape))||family[0];
      if(match){chosen.push(match);seenShapes.add(match.shape);}
    }
    // Children's libraries have only two frame families; show up to four varied choices.
    for(const d of rankDesigns(models)){
      if(chosen.length>=4)break;
      if(!chosen.includes(d)&&!seenShapes.has(d.shape)){chosen.push(d);seenShapes.add(d.shape);}
    }
    return chosen.slice(0,4);
  }

  function addPagedCards(container,models,renderCard,moreLabel='المزيد من الأشكال'){
    let shown=0;
    const more=optionButton(moreLabel,()=>addPage());
    more.classList.add('bf5-more');more.style.gridColumn='1/-1';
    function addPage(){
      more.remove();
      const limit=Math.min(shown+4,models.length);
      for(;shown<limit;shown++)container.append(renderCard(models[shown]));
      if(shown<models.length)container.append(more);
    }
    addPage();
  }

  function renderDesigns(){
    const container=$('frameList');
    if(!container)return;
    container.replaceChildren();
    if(!state.recommendationsOpen)return;
    container.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;';
    const models=availableDesigns();
    const families=familyOrder.filter(type=>models.some(d=>getFrameType(d)===type));
    if(state.recommendationType&&!families.includes(state.recommendationType))state.recommendationType='';
    const filters=document.createElement('div');filters.className='bf51-family-filters';
    filters.style.gridTemplateColumns='repeat('+Math.max(1,families.length)+',minmax(0,1fr))';
    for(const type of ['',...families]){
      const b=optionButton(type?familyLabel(type):'مختارات لك',()=>{
        state.recommendationType=type;
        renderDesigns();
      });
      b.classList.add('bf51-family-filter');
      b.setAttribute('aria-pressed',String(type===state.recommendationType));
      if(type==='rimless')b.title='بدون إطار';
      filters.append(b);
    }
    container.append(filters);
    const featured=!state.recommendationType;
    const list=featured?recommendedFamilies(models):rankDesigns(models.filter(d=>getFrameType(d)===state.recommendationType));
    const build=d=>{
      const model=prepareDesign(d);
      const card=makeCard(model,shapeName(d.shape)+' · '+familyLabel(getFrameType(d)),()=>selectDesign(model));
      if(featured)card.classList.add('bf5-recommended');
      return card;
    };
    addPagedCards(container,list,build);
    text('frameCount',featured?'مختارات متنوعة تناسب ملامحك':familyLabel(state.recommendationType)+' · اختر الشكل');
  }

  function showRecommendations(){

    if(analyzing || !state.ready) return;

    state.recommendationsOpen = true;

    closeOptions();

    updateControls();

    renderDesigns();

    $('recommendationsPanel')?.scrollIntoView({

      behavior:'smooth',

      block:'start'

    });

  }

  function selectDesign(model,{stay=false}={}){

    if(analyzing || !state.ready) return;

    if(!stay)state.moreColors=false;
    state.design = prepareDesign(model);
    const selected=state.design;
    FrameLibrary.imageReady(selected).then(photo=>{if(photo&&state.design===selected&&state.ready)draw();});

    state.frameType = getFrameType(state.design);

    state.selection = null;

    state.recommendationsOpen = false;

    closeOptions();

    updateControls();

    draw();

    text(

      'analysisStatus',

      'تم تطبيق النظارة على صورتك'

    );

    showPhoto();

  }

  function showPhoto(){

    requestAnimationFrame(()=>{

      $('photo')?.scrollIntoView({

        behavior:'smooth',

        block:'center'

      });

    });

  }

  function closeOptions(){

    const panel = $('v3Options');

    if(panel){

      panel.hidden = true;

      panel.style.display = 'none';

      panel.replaceChildren();

    }

  }

  function optionButton(label,action){

    const b = document.createElement('button');

    b.type = 'button';

    b.textContent = label;

    b.className = 'btn secondary';

    b.style.cssText =

      'width:100%;min-width:0;'+
      'padding:12px 8px;'+
      'border:1px solid #164BC5;'+
      'border-radius:12px;'+
      'background:#FFFFFF;'+
      'color:#164BC5;'+
      'font-size:14px;font-weight:700;';

    b.onclick = action;

    return b;

  }

  function sectionTitle(panel,label){

    const title = document.createElement('h3');

    title.textContent = label;

    title.style.cssText =

      'grid-column:1/-1;'+
      'font-size:17px;color:#17365D;'+
      'text-align:center;margin:8px 0;';

    panel.append(title);

  }

  function showOptionsPanel(){

    const panel = $('v3Options');

    if(!panel) return;

    panel.hidden = false;

    panel.style.display = 'grid';

    panel.scrollIntoView({

      behavior:'smooth',

      block:'nearest'

    });

  }

  function appendCancel(panel){

    const cancel = optionButton(

      'رجوع إلى الصورة',

      ()=>{

        closeOptions();

        showPhoto();

      }

    );

    cancel.style.gridColumn = '1/-1';

    panel.append(cancel);

  }

  function makeSwatch(color,selected,action){
    const b=document.createElement('button');
    b.type='button';b.className='bf5-swatch';
    b.setAttribute('aria-pressed',String(selected));
    b.title=color.name;
    const chip=document.createElement('span');chip.className='bf5-chip';
    const value=color.value;
    chip.style.background=color.gradient?'linear-gradient(180deg,'+value+' 12%, '+value+' 35%, #f5f7fa 100%)':
      color.name==='هافانا'?'radial-gradient(ellipse at 20% 30%,#bb7f39 0 15%,transparent 20%),radial-gradient(ellipse at 70% 70%,#ba7834 0 18%,transparent 24%),#42261c':value;
    const label=document.createElement('span');label.className='bf5-swatch-name';label.textContent=color.name;
    b.append(chip,label);
    b.onclick=action;
    return b;
  }

  function renderPalettes(){
    const panel=$('bf5Palettes');
    if(!panel)return;
    panel.replaceChildren();
    const d=state.design;
    if(!state.ready||!d)return;
    const type=getFrameType(d);
    const makeSection=(label,items,key,selection)=>{
      const section=document.createElement('section');section.className='bf5-color-section';
      const h=document.createElement('h3');h.textContent=label;
      const current=document.createElement('span');current.className='bf5-current';current.textContent=items.find(c=>(key==='color'?c.value:c.id)===selection)?.name||'';
      const head=document.createElement('div');head.className='bf5-color-heading';head.append(h,current);
      const grid=document.createElement('div');grid.className='bf5-swatch-grid'+(key==='color'?' bf52-frame-swatches':' bf54-lens-swatches');
      if(key==='lensColor')grid.style.gridTemplateColumns='repeat('+Math.max(1,Math.min(items.length,5))+',minmax(0,1fr))';
      section.append(head,grid);
      const apply=c=>selectDesign({...d,[key]:key==='color'?c.value:c.id},{stay:true});
      items.forEach(c=>grid.append(makeSwatch(c,(key==='color'?c.value:c.id)===selection,()=>apply(c))));
      panel.append(section);
      return section;
    };
    const all=d.fixedPhoto?[{name:d.colorName,value:d.color,colorId:d.color}]:d.shape==='sport'?palette(type).filter(c=>c.value.toLowerCase()==='#151515'):palette(type);
    const shortlist=all.slice(0,4);
    const current=all.find(c=>c.value===d.color);
    if(current&&!shortlist.some(c=>c.value===current.value))shortlist[shortlist.length-1]=current;
    const frame=makeSection('لون الإطار',state.moreColors?all:shortlist,'color',d.color);
    if(all.length>shortlist.length){
      const more=document.createElement('button');more.type='button';more.className='bf5-expand-colors';more.textContent=state.moreColors?'عرض الألوان الأساسية':'المزيد من ألوان الإطار';
      more.setAttribute('aria-expanded',String(state.moreColors));
      more.onclick=()=>{state.moreColors=!state.moreColors;renderPalettes();};
      frame.append(more);
    }
    if(state.category==='sun'){
      const lenses=lensPalette(d);
      if(lenses.length)makeSection('لون العدسة الشمسية',lenses,'lensColor',d.lensColor);
    }
  }

  function openOptions(kind){
    if(!state.design || !state.ready)return;
    if(['color','frameColor','lensColor'].includes(kind)){
      closeOptions();
      $('bf5Palettes')?.scrollIntoView({behavior:'smooth',block:'nearest'});
      return;
    }
    const panel=$('v3Options');if(!panel)return;
    panel.replaceChildren();
    const previous=state.design,type=getFrameType(previous);
    let models=[];
    if(kind==='model'){
      sectionTitle(panel,'اختر الموديل');
      models=availableDesigns(type,true).filter(d=>d.shape===previous.shape);
      models.sort((a,b)=>Number(b.id===previous.id)-Number(a.id===previous.id));
    }else if(kind==='type'){
      sectionTitle(panel,'اختر نوع الإطار');
      const all=availableDesigns();
      models=familyOrder.map(family=>familyRepresentative(all,family,previous.shape)).filter(Boolean);
    }else if(kind==='shape'){
      sectionTitle(panel,'اختر شكل '+familyLabel(type));
      // Only display shapes belonging to the chosen frame family, without duplicates.
      models=rankDesigns(availableDesigns(type));
      models.sort((a,b)=>Number(b.shape===previous.shape)-Number(a.shape===previous.shape));
    }
    const cards=document.createElement('div');
    cards.className='bf51-option-cards';panel.append(cards);
    addPagedCards(cards,models,d=>{
      const model=prepareDesign(d.fixedPhoto||kind!=='model'?d:{...d,color:previous.color,lensColor:previous.lensColor});
      const label=kind==='type'?familyLabel(getFrameType(model)):kind==='model'?d.name:shapeName(d.shape);
      const card=makeCard(model,label,()=>selectDesign(model));
      if(kind==='type'?getFrameType(model)===type:kind==='model'?d.id===previous.id:d.shape===previous.shape)card.classList.add('bf5-active-card');
      return card;
    },kind==='model'?'المزيد من الموديلات':'المزيد من الأشكال');
    if(!models.length)sectionTitle(panel,'لا توجد خيارات إضافية');
    appendCancel(panel);showOptionsPanel();
  }

  function customize(key,value){

    if(!state.design) return;
    if(state.design.fixedPhoto&&['color','lensColor'].includes(key))return;

    if(key==='color'){

      const color = palette(

        getFrameType(state.design)

      ).find(c=>c.value===value);

      if(color){

        selectDesign({

          ...state.design,

          color:color.value,

          colorName:color.name

        });

      }

    }else if(key==='shape'){

      const model = availableDesigns(

        getFrameType(state.design)

      ).find(d=>d.id===value || d.shape===value);

      if(model){

        selectDesign(model.fixedPhoto?model:{

          ...model,

          color:state.design.color,

          colorName:state.design.colorName,

          lensColor:state.design.lensColor

        });

      }

    }else if(key==='lensColor'){

      if(state.category!=='sun') return;

      selectDesign({

        ...state.design,

        lensColor:value

      });

    }

  }

  function chooseFrameType(type){
    if(!types[type])return;
    if(state.design){
      const model=familyRepresentative(availableDesigns(),type,state.design.shape);
      if(model)selectDesign(model.fixedPhoto?model:{...model,color:state.design.color,lensColor:state.design.lensColor});
    }else{
      state.recommendationType=type;
      showRecommendations();
    }
  }

  function updateControls(){

    const selected =

      state.ready && !!state.design && !analyzing;

    visible(

      'tryFramesButton',

      !selected && !state.recommendationsOpen

    );

    visible(

      'recommendationsPanel',

      state.recommendationsOpen

    );

    visible('customizationPanel',selected);

    visible('positionPanel',selected);
    visible('v33Fit',selected);

    visible('approveSelectionButton',selected);

    visible('moreFramesButton',false);

    visible('lensColorPanel',false);

    visible(

      'manualFacePanel',

      state.ready && !analyzing && !selected

    );

    if($('tryFramesButton')){

      $('tryFramesButton').disabled =

        analyzing || !state.ready;

    }

    if($('manualFace')){

      $('manualFace').disabled = analyzing;

    }

    text(

      'selectedFrame',

      selected

        ? state.design.name+' - '+types[state.frameType]

        : ''

    );

    text(

      'v3SelectedColor',

      selected

        ? 'لون الإطار: '+state.design.colorName

        : ''

    );

    if(selected && state.category==='sun'){

      const lens = FrameLibrary.lensColors.find(

        c=>c.id===state.design.lensColor

      );

      text(

        'v3SelectedLens',

        'لون العدسة: '+(lens?.name || 'أسود')

      );

      visible('v3SelectedLens',true);

    }else{

      visible('v3SelectedLens',false);

    }
    renderPalettes();

  }

  function frameOptions(){
    return {...state.design,x:state.x,y:state.y,width:state.baseWidth,
      angle:state.angle,heightScale:1,eyeDistance:state.eyeDistance,
      fitScale:state.fitWidth?state.baseWidth/state.fitWidth:1};
  }
  function selectedSize(){
    const percent=Math.round(100*state.baseWidth/Math.max(1,state.fitWidth));
    const result={percent,label:percent<98?'أصغر من التلقائي':percent>102?'أكبر من التلقائي':'المقاس التلقائي',calibrated:false};
    if(!state.design||!state.measurementEyePx||!state.measurementPD)return result;
    const g=FrameLibrary.measureFrame(frameOptions());
    if(!g)return result;
    const mm=state.measurementPD/state.measurementEyePx;
    const width=g.frontWidthPx*mm;
    if(!Number.isFinite(width)||width<65||width>230)return result;
    result.calibrated=true;result.frontWidthMm=Math.round(width);
    if(Number.isFinite(g.lensWidthPx)){
      result.lensWidthMm=Math.round(g.lensWidthPx*mm);
      result.bridgeWidthMm=Math.round(g.bridgeWidthPx*mm);
      result.lensPairWidthMm=Math.round(g.lensPairWidthPx*mm);
    }
    return result;
  }
  function resetMeasurement(){
    state.measurementPD=null;state.measurementEyePx=0;
    if($('bf55PD'))$('bf55PD').value='';
    if($('bf55MeasureDetails'))$('bf55MeasureDetails').open=false;
  }
  function updateSize(){
    const size=selectedSize();
    text('bf55SizeValue',size.label+' · '+size.percent+'%');
    text('bf55ApproxWidth',size.calibrated?'عرض الواجهة التقريبي: '+size.frontWidthMm+' مم':'');
    text('bf55Dimensions',size.calibrated&&size.lensWidthMm
      ? 'العدسة '+size.lensWidthMm+' مم · الجسر '+size.bridgeWidthMm+' مم · امتداد العدستين '+size.lensPairWidthMm+' مم':'');
    const field=$('bf55PD');
    if(field)field.disabled=!state.measurementEyePx;
    text('bf55MeasureHelp',state.measurementEyePx
      ? 'أدخل المسافة المقاسة مسبقاً بين الحدقتين بواسطة البائع. المقاسات تقريبية لاستخدام التجربة فقط.'
      : 'يتوفر المقاس النسبي؛ المعايرة تتطلب صورة أمامية واضحة للعينين.');
  }
  function draw(){

    const canvas = $('photo');

    if(!canvas || !state.ready) return;

    canvas.width = original.width;

    canvas.height = original.height;

    const ctx = canvas.getContext('2d');

    preparePhoto();
    ctx.drawImage(displayPhoto,0,0);

    if(!state.design) return;

    FrameLibrary.draw(ctx,frameOptions());
    updateSize();

  }

  function moveFrame(dx,dy){
    if(!state.ready||!state.design||analyzing)return;
    if(!Number.isFinite(state.fitX))state.fitX=state.x;
    if(!Number.isFinite(state.fitY))state.fitY=state.y;
    const xLimit=original.width*.12,yLimit=original.height*.10;
    state.x=Math.max(state.fitX-xLimit,Math.min(state.fitX+xLimit,state.x+dx*original.width*.004));
    state.y=Math.max(state.fitY-yLimit,Math.min(state.fitY+yLimit,state.y+dy*original.height*.004));
    draw();
  }

  function openSummary(){

    if(!state.design || !state.ready || analyzing){

      return;

    }

    const d = state.design;

    const group = FrameLibrary.groups.find(

      g=>g.id===state.group

    );

    const category = categories.find(

      c=>c.id===state.category

    );

    const type = getFrameType(d);

    const lens = FrameLibrary.lensColors.find(

      c=>c.id===d.lensColor

    );

    state.selection = {

      branch:null,

      group:state.group,

      groupName:group?.name||'',

      category:state.category,

      categoryName:category?.name||'',

      modelId:d.id,

      modelName:d.name,

      frameType:type,

      frameTypeName:types[type],

      shape:d.shape,

      shapeName:shapeName(d.shape),

      color:d.color,

      colorName:d.colorName,

      lensColor:state.category==='sun'

        ? d.lensColor:'clear',

      lensColorName:state.category==='sun'

        ? lens?.name||'أسود':'شفافة',

      sizePreference:selectedSize(),

      virtual:true,

      stockVerified:false,

      submitted:false,

      createdAt:new Date().toISOString()

    };

    const container=$('selection');
    if(container){
      container.replaceChildren();
      const brand=document.createElement('div');brand.className='bf5-brand';brand.textContent='THE BLUE FRAME';
      const headline=document.createElement('h2');headline.className='bf5-summary-title';headline.textContent='اختيار يليق بأناقتك';
      const product=document.createElement('div');product.className='bf5-summary-product';
      const img=document.createElement('img');img.alt='النظارة المختارة';
      const preview=FrameLibrary.createPhotoPreview(d);if(preview)img.src=preview;
      else FrameLibrary.imageReady(d).then(photo=>{if(photo&&img.isConnected)img.src=FrameLibrary.createPhotoPreview(d);});
      product.append(img);
      const name=document.createElement('h3');name.className='bf5-summary-name';name.textContent=d.name;
      const spec=document.createElement('div');spec.className='bf5-summary-spec';
      const rows=[
        ['الفئة',state.selection.groupName],
        ['نوع النظارة',state.selection.categoryName],
        ['خامة الإطار',types[type]],
        ['الشكل',shapeName(d.shape)],
        ['لون الإطار',d.colorName],
        ['لون العدسة',state.selection.lensColorName],
        ['المقاس المختار',state.selection.sizePreference.label+' · '+state.selection.sizePreference.percent+'%']
      ];
      const size=state.selection.sizePreference;
      if(size.calibrated){
        rows.push(['عرض الواجهة (تقريبي)',size.frontWidthMm+' مم']);
        if(size.lensWidthMm)rows.push(['عرض العدسة التقريبي',size.lensWidthMm+' مم'],
          ['عرض الجسر التقريبي',size.bridgeWidthMm+' مم'],
          ['امتداد العدستين',size.lensPairWidthMm+' مم']);
      }
      rows.forEach(([label,value])=>{
        const cell=document.createElement('div');
        const sub=document.createElement('span');sub.textContent=label;
        const val=document.createElement('strong');val.textContent=value||'';
        cell.append(sub,val);spec.append(cell);
      });
      const instruction=document.createElement('div');instruction.className='bf5-summary-instruction';
      const icon=document.createElement('span');icon.className='bf5-camera-icon';icon.setAttribute('aria-hidden','true');
      const copy=document.createElement('strong');copy.textContent='صوّر اختيارك بجوالك واعرضه على البائع.';
      instruction.append(icon,copy);
      const note=document.createElement('small');note.className='bf5-summary-note';note.textContent=size.calibrated
        ? 'المقاسات تقديرية للتجربة فقط؛ يؤكد البائع التصميم والمقاس الفعلي.'
        : 'لم تتم معايرة المقاس بالمليمتر؛ يؤكد البائع التصميم والمقاس الفعلي.';
      container.append(brand,headline,product,name,spec,instruction,note);
    }

    clearPhoto();

    state.design = null;

    closeOptions();

    text(

      'summaryStatus',

      'صوّر اختيارك بجوالك واعرضه على البائع.'

    );

    showScreen('summary');

  }

  function clearTryon(){

    Object.assign(state,{

      face:'',

      frameType:'',

      design:null,

      selection:null,

      recommendationsOpen:false,
      recommendationType:'',
      moreColors:false

    });

    closeOptions();

    [

      'faceResult',

      'recommendation',

      'analysisStatus',

      'selectedFrame',

      'frameCount',

      'selectedColorName',

      'selectedLensName',

      'v3SelectedColor',

      'v3SelectedLens'

    ].forEach(id=>text(id,''));

    [

      'frameList',

      'colorOptions',

      'lensColorOptions',

      'selection'

    ].forEach(id=>$(id)?.replaceChildren());

    if($('manualFace')){

      $('manualFace').value = '';

    }

    if($('manualFacePanel')){

      $('manualFacePanel').open = false;

    }

    updateControls();

  }

  function retake(){

    stopCamera();

    clearPhoto();

    clearTryon();

    if($('cameraConsent')){

      $('cameraConsent').checked = false;

    }

    showScreen('camera');

    updateConsent();

  }

  function resetSession(){

    stopCamera();

    clearTimeout(timer);

    clearPhoto();

    clearTryon();

    Object.assign(state,{

      group:'',

      category:'',

      face:'',

      frameType:'',

      design:null,

      selection:null,

      ready:false,

      recommendationsOpen:false,
      recommendationType:'',
      moreColors:false,

      x:0,

      y:0,

      angle:0,
      eyeDistance:0,

      fitWidth:200,
      baseWidth:200

    });

    if($('cameraConsent')){

      $('cameraConsent').checked = false;

    }

    if($('customerPhone')){

      $('customerPhone').value = '';

    }

    if($('deliveryConsent')){

      $('deliveryConsent').checked = false;

    }

    $('categoryList')?.replaceChildren();

    text('cameraStatus','');

    text('summaryStatus','');

    showScreen('welcome');

  }

  function back(){

    if(screen==='group'){

      resetSession();

    }else if(screen==='category'){

      showScreen('group');

    }else if(screen==='camera'){

      stopCamera();

      clearPhoto();

      if($('cameraConsent')){

        $('cameraConsent').checked = false;

      }

      showScreen('category');

      loadCategories();

    }else if(screen==='tryon' || screen==='summary'){

      retake();

    }

  }

  function installFaceControl(){

    if(!$('faceResult') || $('manualFace')) return;

    const panel = document.createElement('details');

    panel.id = 'manualFacePanel';

    const title = document.createElement('summary');

    title.textContent = 'تصحيح شكل الوجه';

    const select = document.createElement('select');

    select.id = 'manualFace';

    select.style.cssText =

      'width:100%;padding:10px;margin-top:10px';

    select.add(new Option('اختر شكل الوجه',''));

    Object.entries(faces).forEach(([id,name])=>{

      select.add(new Option(name,id));

    });

    select.onchange = ()=>{

      if(analyzing || !state.ready) return;

      if(!faces[select.value]) return;

      state.face = select.value;

      state.design = null;

      state.selection = null;

      state.recommendationsOpen = false;

      panel.open = false;

      closeOptions();

      updateRecommendation();

      updateControls();

      draw();

    };

    panel.append(title,select);

    $('faceResult').insertAdjacentElement(

      'afterend',panel

    );

  }

  function installV3(){
    const parent=$('customizationPanel');
    if(!parent||$('v3Options'))return;
    Array.from(parent.children).forEach(el=>{el.hidden=true;el.style.display='none';});
    const head=document.createElement('h2');head.className='bf5-custom-title';head.textContent='نسّق نظارتك';
    const row=document.createElement('div');row.className='bf5-choice-row';
    [['shape','الشكل'],['type','نوع الإطار'],['model','الموديل']].forEach(([kind,label])=>{
      const b=optionButton(label,()=>openOptions(kind));
      b.classList.add('bf5-choice-button');row.append(b);
    });
    const palettes=document.createElement('div');palettes.id='bf5Palettes';
    const options=document.createElement('div');options.id='v3Options';
    options.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:8px;padding:10px;border-radius:14px;background:#eef5ff';
    parent.append(head,row,options,palettes);
    closeOptions();
    const oldTypes=document.querySelector('#recommendationsPanel .frame-type-grid');
    if(oldTypes){oldTypes.hidden=true;oldTypes.style.display='none';}
    const recIntro=document.querySelector('#recommendationsPanel > p');
    if(recIntro)recIntro.hidden=true;
    const approve=$('approveSelectionButton');if(approve)approve.textContent='اعتماد اختياري';
    // The product-only receipt replaces the redundant next-step panel on glasses only.
    const summary=$('screen-summary');
    if(summary){
      const heading=summary.querySelector(':scope > h1');if(heading)heading.hidden=true;
      const intro=summary.querySelector(':scope > p');if(intro)intro.hidden=true;
      const next=$('summaryStatus')?.closest('.panel');if(next)next.hidden=true;
    }
  }

  function init(){

    installFaceControl();

    installV3();
    const delivery=$('deliveryPanel');if(delivery){delivery.hidden=true;delivery.style.display='none';}
    const privacy=document.querySelector('#screen-summary .privacy-panel');if(privacy)privacy.style.display='none';
    const style=document.createElement('style');
    style.textContent=`
      #screen-category.bf53-no-contact #contactCategory{display:none!important}
      #screen-category .unified-categories{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}
      #screen-category #contactCategory .category-card{grid-column:1/-1;min-height:92px!important;display:grid!important;grid-template-columns:54px minmax(0,1fr);grid-template-rows:auto auto;align-items:center;gap:3px 12px;text-align:right;padding:12px 18px!important;background:linear-gradient(130deg,#e4efff,#fff)!important;border:1px solid #c5d9f3!important}
      #screen-category #contactCategory .feature-icon{grid-column:1;grid-row:1/3;font-size:32px!important;margin:0!important;text-align:center}
      #screen-category #contactCategory h2{grid-column:2;grid-row:1;font-size:18px!important;margin:0!important;color:#153b76!important}
      #screen-category #contactCategory p{grid-column:2;grid-row:2;font-size:13px!important;line-height:1.4;margin:0!important;color:#36557b!important}
      #screen-category #categoryList .category-card{background:linear-gradient(150deg,#fff,#eaf3ff);border:1px solid #d3e1f7;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:9px;box-shadow:0 5px 14px #153e7212}
      #screen-category #categoryList .bf5-category-photo{display:block;width:100%;max-width:180px;height:54px;object-fit:contain}
      #screen-category #categoryList .bf52-women-photo{height:94px;max-width:245px;filter:drop-shadow(0 5px 5px #102f5a24)}
      #screen-category #categoryList .category-card strong{line-height:1.45;font-size:clamp(12px,2.8vw,18px)!important}
      #screen-tryon{--bf-navy:#09264b;--bf-blue:#164bc5;--bf-light:#e8f1ff}
      #screen-tryon .analysis-panel{background:linear-gradient(135deg,#eff6ff,#fff);border:1px solid #dce8f7;padding:10px 12px;margin:8px 0}
      #screen-tryon .analysis-panel #faceResult{font-size:17px;margin:4px 0}
      #screen-tryon .analysis-panel p{font-size:12px;margin:3px 0}
      #screen-tryon .stage{background:#0a2344!important;border-radius:20px!important;padding:6px!important;box-shadow:0 8px 26px #09264b22;overflow:hidden}
      #screen-tryon #photo{margin:0 auto!important;max-height:56dvh;max-width:100%;width:auto!important;height:auto!important;object-fit:contain;border-radius:14px}
      #screen-tryon #v33Fit{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px!important;margin:7px 0 0!important}
      #screen-tryon #bf55SizeBox{grid-column:1/-1;background:#eaf3ff;color:#123b83;text-align:right;border-radius:11px;padding:8px 11px;font-size:12px;line-height:1.55}
      #screen-tryon .bf55-size-label{display:inline-block;margin-inline-end:8px;color:#395c84;font-size:11px}
      #screen-tryon #bf55SizeValue{font-weight:800;color:#103f89}
      #screen-tryon #bf55ApproxWidth,#screen-tryon #bf55Dimensions{font-weight:600}
      #screen-tryon #bf55MeasureDetails{margin-top:4px;border-top:1px solid #cbdcf3;padding-top:4px;color:#315780}
      #screen-tryon #bf55MeasureDetails summary{cursor:pointer;font-size:11px;color:#153e80}
      #screen-tryon #bf55MeasureDetails label{display:block;margin:5px 0 2px}
      #screen-tryon #bf55PD{max-width:100%;width:100%;padding:6px;border:1px solid #bad0ed;border-radius:6px;background:#fff;color:#173d76;box-sizing:border-box}
      #screen-tryon #bf55MeasureHelp{display:block;margin:3px 0;font-size:10.5px;line-height:1.5}
      #screen-tryon #v33Fit button{min-width:0!important;min-height:40px!important;width:100%!important;padding:6px 2px!important;font-size:13px!important;background:#f1f6ff!important;color:#123b83!important;border:1px solid #b7cbea!important;margin:0!important}
      #screen-tryon .position-controls{grid-template-columns:repeat(4,42px);grid-template-rows:42px;gap:5px;margin:5px auto}
      #screen-tryon .position-controls button:nth-child(1){grid-column:1;grid-row:1}
      #screen-tryon .position-controls button:nth-child(2){grid-column:2;grid-row:1}
      #screen-tryon .position-controls button:nth-child(3){grid-column:3;grid-row:1}
      #screen-tryon .position-controls button:nth-child(4){grid-column:4;grid-row:1}
      #screen-tryon #customizationPanel{border:1px solid #dbe6f7;background:#f8fbff!important;border-radius:20px;padding:12px!important;margin:10px auto;max-width:560px}
      #screen-tryon .bf5-custom-title{font-size:19px!important;color:#09264b!important;margin:0 0 8px!important;text-align:right}
      #screen-tryon .bf5-choice-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:10px}
      #screen-tryon .bf5-choice-button{min-height:40px!important;margin:0!important;padding:8px 3px!important;background:#e9f2ff!important;border-color:#c7d8f4!important}
      #screen-tryon .bf5-color-section{padding:10px 0;border-top:1px solid #dce7f6}
      #screen-tryon .bf5-color-heading{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 0 8px}
      #screen-tryon .bf5-color-heading h3{font-size:14px;margin:0;color:#09264b}
      #screen-tryon .bf5-current{font-size:12px;color:#426080;font-weight:600}
      #screen-tryon .bf5-swatch-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px}
      #screen-tryon .bf5-swatch-grid.bf52-frame-swatches{grid-template-columns:repeat(4,minmax(0,1fr))}
      #screen-tryon .bf5-swatch{display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;min-width:0!important;min-height:58px!important;width:100%!important;padding:3px 0!important;margin:0!important;border:1px solid transparent!important;border-radius:10px!important;background:transparent!important;color:#17365d!important;box-shadow:none!important}
      #screen-tryon .bf5-chip{display:block;width:30px;height:30px;border-radius:50%;border:1px solid #183b6426;box-shadow:inset 0 1px 2px #ffffff44}
      #screen-tryon .bf5-swatch[aria-pressed="true"]{background:#e1edff!important;border-color:#164bc5!important}
      #screen-tryon .bf5-swatch[aria-pressed="true"] .bf5-chip{outline:2px solid #164bc5;outline-offset:2px}
      #screen-tryon .bf5-swatch-name{font-size:10px!important;line-height:1.3;text-align:center;white-space:normal;overflow-wrap:anywhere}
      #screen-tryon .bf5-expand-colors{background:transparent!important;color:#164bc5!important;border:0!important;font-weight:700;min-height:36px!important;padding:5px!important;margin:3px 0!important;box-shadow:none!important;font-size:12px!important;text-decoration:underline}
      #screen-tryon .frame-card img{display:block;width:100%!important;max-height:none!important;aspect-ratio:2/1!important;object-fit:contain;border-radius:9px;background:linear-gradient(145deg,#f7faff,#e2eaf5);filter:drop-shadow(0 3px 3px #23334e12)}
      #screen-tryon .frame-card[data-frame-family="rimless"] img,#screen-tryon .frame-card[data-frame-family="metal"] img,#screen-tryon .frame-card[data-frame-family="half"] img{background:linear-gradient(145deg,#b9c9dd,#e3edf8)}
      #screen-tryon .frame-card{box-shadow:0 4px 18px #143d6710;transition:transform .15s,border-color .15s}
      #screen-tryon .frame-card:active{transform:scale(.98)}
      #screen-tryon .frame-card strong{color:#123963!important;font-weight:700}
      #screen-tryon .bf51-family-filters{grid-column:1/-1;display:grid;gap:6px;margin:0 0 5px}
      #screen-tryon .bf51-family-filter:first-child{grid-column:1/-1}
      #screen-tryon .bf51-family-filter{width:100%!important;min-width:0!important;min-height:39px!important;margin:0!important;font-size:12px!important;padding:8px 2px!important;border-color:#c9daf4!important;background:#f0f6ff!important;color:#123b83!important}
      #screen-tryon .bf51-family-filter[aria-pressed="true"]{color:white!important;background:#164bc5!important;border-color:#164bc5!important}
      #screen-tryon .bf51-option-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-column:1/-1;gap:8px}
      #screen-tryon .bf5-recommended,#screen-tryon .bf5-active-card{border:2px solid #739ee6!important;background:linear-gradient(150deg,#fff,#f1f6ff)!important}
      #screen-tryon #v3Options{background:#eef5ff!important;border:1px solid #dce8f7}
      #screen-tryon #approveSelectionButton{background:linear-gradient(110deg,#123a85,#0678ee)!important;color:white!important;box-shadow:0 6px 18px #1759bd33;font-size:17px!important}
      #screen-summary{padding:clamp(8px,2vw,20px)!important}
      #screen-summary #selection{background:linear-gradient(150deg,#081d40,#103b78 70%,#0a5289)!important;border:1px solid #3062a1;border-radius:24px;padding:18px 14px!important;box-shadow:0 10px 30px #11396c30;color:#fff!important;text-align:center;max-width:540px;margin:10px auto}
      #screen-summary .bf5-brand{font-size:12px;font-weight:700;letter-spacing:3px;color:#a8dcff;margin:3px 0 10px;direction:ltr}
      #screen-summary .bf5-summary-title{font-size:clamp(21px,5vw,29px)!important;color:#fff!important;margin:0 0 12px!important;line-height:1.35}
      #screen-summary .bf5-summary-product{background:radial-gradient(ellipse at center,#fff 10%,#dceaff 100%);border-radius:16px;overflow:hidden;margin:0 auto 12px;padding:0 4px}
      #screen-summary .bf5-summary-product img{display:block;width:100%;height:auto;aspect-ratio:12/7;object-fit:contain;margin:0}
      #screen-summary .bf5-summary-name{color:#fff!important;font-size:19px;margin:8px 0 12px;font-weight:800}
      #screen-summary .bf5-summary-spec{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;text-align:right}
      #screen-summary .bf5-summary-spec div{background:#ffffff12;border:1px solid #ffffff20;border-radius:10px;padding:7px 9px;min-width:0}
      #screen-summary .bf5-summary-spec span{display:block;font-size:11px;color:#b4d5fa;line-height:1.5}
      #screen-summary .bf5-summary-spec strong{display:block;font-size:14px;color:white;line-height:1.45;overflow-wrap:anywhere}
      #screen-summary .bf5-summary-instruction{display:flex;align-items:center;justify-content:center;gap:10px;background:#fff;color:#0d3977;border-radius:14px;margin:14px 0 8px;padding:12px 9px;line-height:1.6;font-size:15px;text-align:right}
      #screen-summary .bf5-camera-icon{display:block;width:25px;height:18px;border:2px solid #164bc5;border-radius:4px;position:relative;flex:none}
      #screen-summary .bf5-camera-icon::before{content:'';position:absolute;width:7px;height:4px;top:-5px;left:4px;border-radius:2px 2px 0 0;background:#164bc5}
      #screen-summary .bf5-camera-icon::after{content:'';position:absolute;left:6px;top:2px;width:9px;height:9px;border:2px solid #164bc5;border-radius:50%}
      #screen-summary .bf5-summary-note{font-size:11px;line-height:1.5;color:#c9e1ff;display:block;margin:6px 0}
      #screen-summary .navigation{max-width:540px;margin:12px auto 4px;gap:8px}
      @media(max-width:440px){#screen-tryon #photo{max-height:43dvh}#screen-tryon .bf5-swatch-grid{grid-template-columns:repeat(6,minmax(0,1fr));gap:3px}#screen-tryon .bf5-chip{width:26px;height:26px}#screen-tryon .bf5-swatch-name{font-size:9.5px!important}#screen-summary .bf5-summary-product img{aspect-ratio:12/6}}
      @media(max-width:330px){#screen-tryon .bf5-swatch-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
`;document.head.append(style);
    const fit = document.createElement('div');
    fit.id = 'v33Fit';
    fit.style.cssText = 'display:flex;gap:8px;justify-content:center;margin:10px 0;';
    [['تصغير',.95],['تلقائي',0],['تكبير',1.05]].forEach(([label,factor])=>{
      const b = optionButton(label,()=>{
        if(!state.ready || !state.design || analyzing) return;
        const base = state.fitWidth || state.baseWidth;
        state.baseWidth = factor ? Math.max(base*.75,Math.min(base*1.3,state.baseWidth*factor)) : base;
        if(!factor){if(Number.isFinite(state.fitX))state.x=state.fitX;if(Number.isFinite(state.fitY))state.y=state.fitY;}
        draw();
      });
      fit.append(b);
    });
    const sizeBox=document.createElement('div');sizeBox.id='bf55SizeBox';
    const label=document.createElement('span');label.className='bf55-size-label';label.textContent='المقاس على صورتك';
    const value=document.createElement('strong');value.id='bf55SizeValue';
    const width=document.createElement('div');width.id='bf55ApproxWidth';
    const dims=document.createElement('div');dims.id='bf55Dimensions';
    const details=document.createElement('details');details.id='bf55MeasureDetails';
    const summary=document.createElement('summary');summary.textContent='معايرة المقاس مع البائع (اختياري)';
    const fieldLabel=document.createElement('label');fieldLabel.textContent='المسافة المقاسة بين الحدقتين (مم)';
    fieldLabel.setAttribute('for','bf55PD');
    const pd=document.createElement('input');pd.id='bf55PD';pd.type='number';pd.min='35';pd.max='85';pd.step='0.5';pd.inputMode='decimal';pd.placeholder='مم';
    pd.oninput=()=>{
      const n=Number(pd.value);
      state.measurementPD=state.measurementEyePx&&pd.value!==''&&Number.isFinite(n)&&n>=35&&n<=85?n:null;
      updateSize();
    };
    const help=document.createElement('small');help.id='bf55MeasureHelp';
    details.append(summary,fieldLabel,pd,help);sizeBox.append(label,value,width,dims,details);fit.append(sizeBox);
    $('photo')?.insertAdjacentElement('afterend',fit);

    // No tap-to-position: photo scrolling cannot displace the frame.

    $('cameraConsent')?.addEventListener(

      'change',updateConsent

    );

    document.addEventListener('pointerdown',renew);

    document.addEventListener('keydown',renew);

    document.addEventListener('input',renew);

    window.addEventListener('pagehide',resetSession);

    document.addEventListener(

      'visibilitychange',()=>{

        if(document.hidden) resetSession();

      }

    );

    resetSession();

    updateConsent();

  }

  return {

    state,

    init,

    begin,

    back,

    chooseGroup,

    chooseCategory,

    loadCategories,

    startCamera,

    capture,

    analyzeFace,

    showRecommendations,

    chooseFrameType,

    renderDesigns,

    showMore:renderDesigns,

    customize,

    moveFrame,

    openBudget:openSummary,

    openSummary,

    retake,

    resetSession

  };

})();

window.Advisor = Advisor;

document.addEventListener(

  'DOMContentLoaded',

  Advisor.init

);

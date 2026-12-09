'use strict';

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
    x:0,
    y:0,
    angle:0,
    baseWidth:200
  };

  const original = document.createElement('canvas');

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

    text(
      'catalogStatus',
      'اختر نوع النظارة التي ترغب في تجربتها'
    );

    categories.forEach(category=>{

      const b = document.createElement('button');

      b.type = 'button';
      b.className = 'category-card';

      const title = document.createElement('strong');

      title.textContent = category.name;

      b.append(title);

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

      Object.assign(state,{

        ready:true,
        face:'',
        design:null,
        selection:null,
        frameType:'',
        recommendationsOpen:false,
        x:original.width*.5,
        y:original.height*.42,
        angle:0,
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

      state.angle = Math.atan2(

        (right.y-left.y)*original.height,

        (right.x-left.x)*original.width

      );

      state.baseWidth = distance(left,right)/.54;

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

    const colors = {

      black:{
        name:'أسود',
        value:'#151515'
      },

      brown:{
        name:'بني',
        value:'#704126'
      },

      gray:{
        name:'رمادي',
        value:'#60666C'
      },

      navy:{
        name:'كحلي',
        value:'#26374D'
      },

      silver:{
        name:'فضي',
        value:'#BFC5CC'
      },

      gold:{
        name:'ذهبي',
        value:'#C7A052'
      },

      titanium:{
        name:'تيتانيوم',
        value:'#85888C'
      },

      roseGold:{
        name:'ذهبي وردي',
        value:'#C99083'
      },

      pink:{
        name:'وردي شفاف',
        value:'#D8A3B4'
      },

      purple:{
        name:'بنفسجي',
        value:'#8265A7'
      },

      blue:{
        name:'أزرق',
        value:'#356BA5'
      },

      clear:{
        name:'شفاف',
        value:'#D5DDE2'
      }

    };

    const palettes = {

      men:{

        plastic:['black','brown','gray','navy'],

        metal:['black','silver','gold','titanium'],

        rimless:['black','silver','gold','titanium'],

        half:['black','brown','silver','gray']

      },

      women:{

        plastic:['black','brown','pink','clear'],

        metal:['black','gold','silver','roseGold'],

        rimless:['black','gold','silver','roseGold'],

        half:['black','brown','gold','roseGold']

      },

      boys:{

        plastic:['black','blue','gray','clear'],

        metal:['black','blue','silver','gray']

      },

      girls:{

        plastic:['black','pink','purple','clear'],

        metal:['black','pink','purple','roseGold']

      }

    };

    const group = palettes[state.group] || palettes.men;

    const selected = group[type] || group.plastic;

    return selected.map(id=>({

      ...colors[id],

      colorId:id

    }));

  }

  function lensPalette(){

    const ids = state.group==='women'

      ? ['black','brownGradient','grayGradient','pinkGradient']

      : ['black','brown','gray','green'];

    return ids.map(id=>

      FrameLibrary.lensColors.find(c=>c.id===id)

    ).filter(Boolean);

  }

  function availableDesigns(type=''){

    const child =
      ['boys','girls'].includes(state.group);

    let shapes = child

      ? ['square','rectangle','round','oval']

      : [
          'square','rectangle','round',
          'oval','hexagon','aviator','butterfly'
        ];

    if(state.group==='men'){

      shapes = shapes.filter(s=>

        s!=='butterfly' &&

        !(state.category==='sun' && s==='oval')

      );

    }

    if(
      state.group==='women' &&
      state.category==='optical'
    ){

      shapes = shapes.filter(s=>s!=='aviator');

    }

    const seen = new Set();

    return FrameLibrary.getDesigns({

      group:state.group,
      category:state.category,
      frameType:type||undefined,
      includeUnisex:true

    }).filter(d=>{

      const t = getFrameType(d);

      const key = t+':'+d.shape;

      if(!shapes.includes(d.shape)) return false;

      if(child && !['plastic','metal'].includes(t)){
        return false;
      }

      if(seen.has(key)) return false;

      seen.add(key);

      return true;

    }).map(d=>({

      ...d,

      name:shapeName(d.shape)

    }));

  }

  function prepareDesign(model){

    const d = {...model};

    const colors = palette(getFrameType(d));

    const color =

      colors.find(c=>c.value===d.color) || colors[0];

    d.color = color.value;

    d.colorName = color.name;

    d.colorId = color.colorId;

    d.lens =

      state.category==='sun'?'sun':'clear';

    const lenses = lensPalette();

    if(!lenses.some(c=>c.id===d.lensColor)){

      d.lensColor = lenses[0]?.id || 'black';

    }

    d.finish =

      d.color==='#704126'?'tortoise':'glossy';

    return d;

  }

  function preferredShapes(){

    const map = {

      round:['square','rectangle','hexagon'],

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

    b.style.cssText =

      'min-width:0;width:100%;'+
      'border:1px solid #DCE5F0;'+
      'border-radius:14px;padding:8px;'+
      'background:#FFFFFF;';

    const img = document.createElement('img');

    img.src = FrameLibrary.createPreview(model);

    img.alt = label;

    img.style.cssText =

      'width:100%;height:auto;'+
      'aspect-ratio:12/7;object-fit:contain;';

    const title = document.createElement('strong');

    title.textContent = label;

    title.style.cssText =

      'display:block;text-align:center;'+
      'font-size:14px;color:#17365D;';

    b.append(img,title);

    b.onclick = action;

    return b;

  }

  function renderDesigns(){

    const container = $('frameList');

    if(!container) return;

    container.replaceChildren();

    if(!state.recommendationsOpen) return;

    container.style.cssText =

      'display:grid;'+
      'grid-template-columns:repeat(2,minmax(0,1fr));'+
      'gap:10px;';

    const models = availableDesigns();

    const shape = preferredShapes().find(s=>

      models.some(d=>d.shape===s)

    ) || models[0]?.shape;

    models.filter(d=>d.shape===shape)
      .forEach(d=>{

        const model = prepareDesign({

          ...d,

          color:'#151515',

          colorName:'أسود',

          lensColor:'black'

        });

        container.append(

          makeCard(

            model,

            types[getFrameType(model)],

            ()=>selectDesign(model)

          )

        );

      });

    text(

      'frameCount',

      shape

        ? 'الشكل المرشح: '+shapeName(shape)

        : 'لا توجد تصاميم مناسبة'

    );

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

  function selectDesign(model){

    if(analyzing || !state.ready) return;

    state.design = prepareDesign(model);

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

  function openColorMenu(){

    if(!state.design) return;

    const panel = $('v3Options');

    if(!panel) return;

    panel.replaceChildren();

    sectionTitle(panel,'ماذا تريد تغيير؟');

    const frame = optionButton(

      'لون الإطار',

      ()=>openOptions('frameColor')

    );

    frame.style.gridColumn = '1/-1';

    panel.append(frame);

    if(state.category==='sun'){

      const lens = optionButton(

        'لون العدسة الشمسية',

        ()=>openOptions('lensColor')

      );

      lens.style.gridColumn = '1/-1';

      panel.append(lens);

    }

    appendCancel(panel);

    showOptionsPanel();

  }

  function openOptions(kind){

    if(!state.design || !state.ready) return;

    if(kind==='color'){

      if(state.category==='sun'){

        openColorMenu();

      }else{

        openOptions('frameColor');

      }

      return;

    }

    const panel = $('v3Options');

    if(!panel) return;

    panel.replaceChildren();

    const previous = state.design;

    const type = getFrameType(previous);

    if(kind==='frameColor'){

      sectionTitle(panel,'اختر لون الإطار');

      palette(type).forEach(color=>{

        const model = prepareDesign({

          ...previous,

          color:color.value,

          colorName:color.name

        });

        const card = makeCard(

          model,

          color.name,

          ()=>selectDesign(model)

        );

        if(previous.color===color.value){

          card.style.border = '2px solid #164BC5';

        }

        panel.append(card);

      });

    }else if(kind==='lensColor'){

      if(state.category!=='sun') return;

      sectionTitle(panel,'اختر لون العدسة الشمسية');

      lensPalette().forEach(color=>{

        const model = prepareDesign({

          ...previous,

          lensColor:color.id

        });

        const card = makeCard(

          model,

          color.name,

          ()=>selectDesign(model)

        );

        if(previous.lensColor===color.id){

          card.style.border = '2px solid #164BC5';

        }

        panel.append(card);

      });

    }else if(kind==='shape' || kind==='type'){

      sectionTitle(

        panel,

        kind==='shape'

          ? 'اختر شكل النظارة'

          : 'اختر نوع الإطار'

      );

      const models = availableDesigns(

        kind==='shape'?type:''

      ).filter(d=>

        kind==='shape' ||

        d.shape===previous.shape

      );

      models.forEach(d=>{

        const model = prepareDesign({

          ...d,

          color:previous.color,

          colorName:previous.colorName,

          lensColor:previous.lensColor

        });

        const card = makeCard(

          model,

          kind==='shape'

            ? model.name

            : types[getFrameType(model)],

          ()=>selectDesign(model)

        );

        if(

          kind==='shape'

            ? model.shape===previous.shape

            : getFrameType(model)===type

        ){

          card.style.border = '2px solid #164BC5';

        }

        panel.append(card);

      });

    }

    if(panel.children.length<=1){

      sectionTitle(panel,'لا توجد خيارات إضافية');

    }

    if(

      state.category==='sun' &&

      ['frameColor','lensColor'].includes(kind)

    ){

      const backColor = optionButton(

        'رجوع إلى خيارات اللون',

        openColorMenu

      );

      backColor.style.gridColumn = '1/-1';

      panel.append(backColor);

    }

    appendCancel(panel);

    showOptionsPanel();

  }

  function customize(key,value){

    if(!state.design) return;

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

        selectDesign({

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

    if(!types[type]) return;

    if(state.design){

      const model = availableDesigns(type)

        .find(d=>d.shape===state.design.shape);

      if(model){

        selectDesign({

          ...model,

          color:state.design.color,

          colorName:state.design.colorName,

          lensColor:state.design.lensColor

        });

      }

    }else{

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

  }

  function draw(){

    const canvas = $('photo');

    if(!canvas || !state.ready) return;

    canvas.width = original.width;

    canvas.height = original.height;

    const ctx = canvas.getContext('2d');

    ctx.drawImage(original,0,0);

    if(!state.design) return;

    FrameLibrary.draw(ctx,{

      ...state.design,

      x:state.x,

      y:state.y,

      width:state.baseWidth,

      angle:state.angle,

      heightScale:1

    });

  }

  function moveFrame(dx,dy){

    if(!state.ready || !state.design || analyzing){

      return;

    }

    state.x += dx*original.width*.004;

    state.y += dy*original.height*.004;

    state.x = Math.max(

      0,Math.min(original.width,state.x)

    );

    state.y = Math.max(

      0,Math.min(original.height,state.y)

    );

    draw();

  }

  function positionFrame(event){

    if(!state.ready || !state.design || analyzing){

      return;

    }

    const canvas = $('photo');

    const rect = canvas.getBoundingClientRect();

    if(!rect.width || !rect.height) return;

    state.x =

      (event.clientX-rect.left)*

      canvas.width/rect.width;

    state.y =

      (event.clientY-rect.top)*

      canvas.height/rect.height;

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

      branch:'غرناطة',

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

      virtual:true,

      stockVerified:false,

      submitted:false,

      createdAt:new Date().toISOString()

    };

    const container = $('selection');

    if(container){

      container.replaceChildren();

      const img = document.createElement('img');

      img.src = FrameLibrary.createPreview(d);

      img.alt = 'النظارة المختارة';

      img.style.cssText =

        'width:100%;max-width:380px;'+

        'display:block;margin:0 auto 16px';

      container.append(img);

      const rows = [

        ['الفرع','غرناطة'],

        ['الفئة',state.selection.groupName],

        ['نوع النظارة',state.selection.categoryName],

        ['نوع الإطار',types[type]],

        ['الشكل',d.name],

        ['لون الإطار',d.colorName],

        ['لون العدسة',state.selection.lensColorName]

      ];

      rows.forEach(([label,value])=>{

        const p = document.createElement('p');

        const strong = document.createElement('strong');

        strong.textContent = label+': ';

        p.append(

          strong,

          document.createTextNode(value||'')

        );

        container.append(p);

      });

    }

    clearPhoto();

    state.design = null;

    closeOptions();

    text(

      'summaryStatus',

      'تم اعتماد تفضيلاتك. تفضل بالتوجه إلى البائع لاستكمال اختيار النظارة الفعلية.'

    );

    showScreen('summary');

  }

  function clearTryon(){

    Object.assign(state,{

      face:'',

      frameType:'',

      design:null,

      selection:null,

      recommendationsOpen:false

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

      x:0,

      y:0,

      angle:0,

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

    const parent = $('customizationPanel');

    if(!parent || $('v3Options')) return;

    Array.from(parent.children).forEach(el=>{

      el.hidden = true;

      el.style.display = 'none';

    });

    const details = document.createElement('div');

    details.style.cssText =

      'display:flex;flex-wrap:wrap;'+

      'justify-content:center;gap:8px;'+

      'font-size:13px;color:#52677F;'+

      'margin:8px 0;';

    const frameLabel = document.createElement('span');

    frameLabel.id = 'v3SelectedColor';

    const lensLabel = document.createElement('span');

    lensLabel.id = 'v3SelectedLens';

    details.append(frameLabel,lensLabel);

    const row = document.createElement('div');

    row.style.cssText =

      'display:grid;'+

      'grid-template-columns:repeat(3,minmax(0,1fr));'+

      'gap:6px;margin:10px 0';

    const buttons = [

      ['color','تغيير اللون'],

      ['shape','تغيير الشكل'],

      ['type','تغيير نوع الإطار']

    ];

    buttons.forEach(([kind,label])=>{

      const b = document.createElement('button');

      b.type = 'button';

      b.className = 'btn secondary';

      b.textContent = label;

      b.style.cssText =

        'font-size:13px;min-width:0;'+

        'padding:10px 4px;border-radius:10px;'+

        'border:1px solid #164BC5;'+

        'background:#fff;color:#164BC5;';

      b.onclick = ()=>openOptions(kind);

      row.append(b);

    });

    const options = document.createElement('div');

    options.id = 'v3Options';

    options.style.cssText =

      'display:grid;'+

      'grid-template-columns:repeat(2,minmax(0,1fr));'+

      'gap:10px;margin-top:10px;'+

      'padding:10px;'+

      'border-radius:14px;'+

      'background:#F5F8FC;';

    parent.append(details,row,options);

    closeOptions();

    const oldTypes = document.querySelector(

      '#recommendationsPanel .frame-type-grid'

    );

    if(oldTypes){

      oldTypes.hidden = true;

      oldTypes.style.display = 'none';

    }

  }

  function init(){

    installFaceControl();

    installV3();

    $('photo')?.addEventListener(

      'click',positionFrame

    );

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
/* BLUE FRAME V3.3 - SMART FIT */

(() => {
  'use strict';

  const advisor = window.Advisor;
  const library = window.FrameLibrary;

  if (!advisor || !library) return;
  if (window.blueFrameSmartFit) return;

  window.blueFrameSmartFit = true;

  const state = advisor.state;
  const originalDraw = library.draw;
  const originalSend = window.FaceMesh?.prototype?.send;
  const originalResults =
    window.FaceMesh?.prototype?.onResults;

  let measurements = null;
  let adjustment = 1;

  if (originalSend && originalResults) {

    window.FaceMesh.prototype.send = function(data) {
      this.blueFrameImage = data.image;
      return originalSend.call(this, data);
    };

    window.FaceMesh.prototype.onResults = function(callback) {

      return originalResults.call(this, result => {

        const p = result.multiFaceLandmarks?.[0];
        const image = this.blueFrameImage;

        measurements = null;
        adjustment = 1;

        if (p && image && p[454]) {

          const w = image.width;
          const h = image.height;

          const distance = (a, b) =>
            Math.hypot(
              (a.x - b.x) * w,
              (a.y - b.y) * h
            );

          const eyes = distance(
            p[468] || p[33],
            p[473] || p[263]
          );

          const face = distance(p[234], p[454]);

          if (eyes > 0 && face > 0) {

            measurements = {
              eyes,
              face,
              width: Math.max(
                eyes / 0.58,
                Math.min(
                  face * 1.08,
                  face * 0.637 +
                  eyes / 0.49 * 0.35
                )
              )
            };
          }
        }

        callback(result);

      });
    };
  }

  library.draw = function(ctx, options = {}) {

    const canvas = document.getElementById('photo');

    if (
      canvas &&
      ctx.canvas === canvas &&
      state.ready &&
      state.design
    ) {

      const width =
        measurements?.width ||
        state.baseWidth ||
        options.width;

      return originalDraw.call(this, ctx, {
        ...options,
        width: width * adjustment
      });
    }

    return originalDraw.call(this, ctx, options);
  };

  function redraw() {

    if (!state.ready || !state.design) return;

    advisor.moveFrame(0, 0);

    const label =
      document.getElementById('smartFitValue');

    if (label) {
      label.textContent =
        Math.round(adjustment * 100) + '%';
    }
  }

  function resetFit() {
    measurements = null;
    adjustment = 1;
  }

  function install() {

    const panel =
      document.getElementById('positionPanel');

    if (!panel) return;
    if (document.getElementById('smartFitPanel')) return;

    const box = document.createElement('div');

    box.id = 'smartFitPanel';

    box.style.cssText =
      'width:100%;margin:12px 0;' +
      'padding:10px;box-sizing:border-box;' +
      'background:#F5F8FC;border-radius:12px;';

    const title = document.createElement('strong');

    title.textContent = 'ضبط مقاس النظارة';

    title.style.cssText =
      'display:block;text-align:center;' +
      'color:#17365D;margin-bottom:10px;';

    const row = document.createElement('div');

    row.style.cssText =
      'display:grid;' +
      'grid-template-columns:repeat(3,minmax(0,1fr));' +
      'gap:6px;';

    const controls = [

      ['تصغير −', () => {
        adjustment = Math.max(
          0.75, adjustment - 0.05
        );
      }],

      ['تلقائي', () => {
        adjustment = 1;
      }],

      ['تكبير +', () => {
        adjustment = Math.min(
          1.30, adjustment + 0.05
        );
      }]

    ];

    controls.forEach(([name, action]) => {

      const button = document.createElement('button');

      button.type = 'button';
      button.textContent = name;

      button.style.cssText =
        'padding:12px 4px;min-width:0;' +
        'border:1px solid #164BC5;' +
        'border-radius:10px;background:#fff;' +
        'color:#164BC5;font-weight:bold;';

      button.onclick = () => {
        action();
        redraw();
      };

      row.append(button);

    });

    const value = document.createElement('div');

    value.id = 'smartFitValue';
    value.textContent = '100%';

    value.style.cssText =
      'text-align:center;margin-top:8px;' +
      'font-size:13px;color:#52677F;';

    box.append(title, row, value);
    panel.append(box);

    document.addEventListener('click', () => {
      if (!state.ready) resetFit();
    });

    window.addEventListener('pagehide', resetFit);

    document.addEventListener(
      'visibilitychange', () => {
        if (document.hidden) resetFit();
      }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded', install
    );
  } else {
    install();
  }

})();

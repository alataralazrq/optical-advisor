
'use strict';

const Advisor = (() => {

  const $ = id => document.getElementById(id);

  const categories = [
    {id:'optical',name:'نظارات طبية'},
    {id:'sun',name:'نظارات شمسية'}
  ];

  const faceNames = {
    round:'دائري',
    square:'مربع',
    oval:'بيضاوي',
    long:'طويل',
    heart:'قلبي'
  };

  const types = {
    plastic:'بلاستيك',
    metal:'معدن',
    rimless:'ريملس',
    half:'هاف فريم'
  };

  const screens = [
    'welcome','group','category',
    'camera','tryon','summary'
  ];

  const state = {
    group:'',
    category:'',
    face:'',
    frameType:'',
    design:null,
    selection:null,
    recommendationsOpen:false,
    ready:false,
    limit:10,
    x:0,
    y:0,
    angle:0,
    baseWidth:200
  };

  const original = document.createElement('canvas');

  let stream = null;
  let mesh = null;
  let session = 0;
  let captureToken = null;
  let analyzing = false;
  let timer = null;
  let currentScreen = 'welcome';

  function message(id,value) {
    if($(id)) $(id).textContent=value;
  }

  function visible(id,value) {
    if($(id)) $(id).hidden=!value;
  }

  function renewInactivity() {
    clearTimeout(timer);

    if(currentScreen!=='welcome') {
      timer=setTimeout(resetSession,300000);
    }
  }

  function stopCamera() {

    session++;

    captureToken=null;

    if(stream) {
      stream.getTracks().forEach(t=>t.stop());
      stream=null;
    }

    const video=$('video');

    if(video) {
      video.pause();
      video.srcObject=null;
    }

    if($('captureButton')) {
      $('captureButton').disabled=true;
    }

    message('count','');
  }

  function releaseMesh() {

    if(!mesh) return;

    const old=mesh;

    mesh=null;

    Promise.resolve()
      .then(()=>old.close())
      .catch(()=>{});
  }

  function clearPhoto() {

    session++;

    state.ready=false;
    state.face='';
    analyzing=false;

    original.width=1;
    original.height=1;

    const photo=$('photo');

    if(photo) {
      photo.width=1;
      photo.height=1;
    }

    releaseMesh();

    message('faceResult','');
    message('recommendation','');

    if($('manualFace')) {
      $('manualFace').value='';
    }
  }

  function showScreen(name) {

    if(name==='budget') name='summary';

    if(name!=='camera') stopCamera();

    currentScreen=name;

    document.querySelectorAll('.screen')
      .forEach(element=>{

        const active=
          element.id==='screen-'+name;

        element.hidden=!active;

        element.classList.toggle(
          'active',active
        );
      });

    const index=screens.indexOf(name);

    document.querySelectorAll('.progress-step')
      .forEach((element,i)=>{

        element.classList.toggle(
          'active',i===index
        );

        element.classList.toggle(
          'completed',i<index
        );
      });

    window.scrollTo(0,0);

    renewInactivity();
  }

  function begin() {

    resetSession();

    showScreen('group');
  }

  function chooseGroup(group) {

    if(!FrameLibrary.groups.some(
      g=>g.id===group
    )) return;

    state.group=group;
    state.category='';

    showScreen('category');

    loadCategories();
  }

  function loadCategories() {

    const container=$('categoryList');

    if(!container) return;

    container.replaceChildren();

    message(
      'catalogStatus',
      'اختر نوع النظارة التي ترغب في تجربتها'
    );

    categories.forEach(category=>{

      const button=document.createElement('button');

      button.type='button';
      button.className='category-card';

      const title=document.createElement('strong');

      title.textContent=category.name;

      button.appendChild(title);

      button.onclick=()=>
        chooseCategory(category.id);

      container.appendChild(button);
    });
  }

  function chooseCategory(category) {

    if(!categories.some(
      c=>c.id===category
    )) return;

    state.category=category;

    retake();
  }

  function updateConsent() {

    const agreed=
      $('cameraConsent')?.checked || false;

    if($('startCameraButton')) {

      $('startCameraButton').disabled=!agreed;
    }

    if(!agreed) {

      stopCamera();

      message(
        'cameraStatus',
        'وافق على استخدام الكاميرا لبدء التجربة.'
      );
    }
  }

  async function startCamera() {

    if(currentScreen!=='camera') return;

    if(!$('cameraConsent')?.checked) {

      updateConsent();

      return;
    }

    stopCamera();

    clearPhoto();

    const token=session;
    const video=$('video');

    message(
      'cameraStatus',
      'جاري تشغيل الكاميرا...'
    );

    try {

      const newStream=
        await navigator.mediaDevices.getUserMedia({

          video:{
            facingMode:'user',
            width:{ideal:1280},
            height:{ideal:960}
          },

          audio:false
        });

      if(token!==session ||
         currentScreen!=='camera' ||
         !$('cameraConsent')?.checked) {

        newStream.getTracks().forEach(
          t=>t.stop()
        );

        return;
      }

      stream=newStream;

      video.srcObject=stream;
      video.muted=true;
      video.playsInline=true;

      await video.play();

      if(token!==session) return;

      $('captureButton').disabled=false;

      message(
        'cameraStatus',
        'ضع وجهك داخل الإطار وانظر مباشرة إلى الكاميرا.'
      );

    } catch(error) {

      if(token!==session) return;

      stopCamera();

      message(
        'cameraStatus',
        'تعذر تشغيل الكاميرا. تحقق من الصلاحيات.'
      );
    }
  }

  const wait=ms=>new Promise(
    resolve=>setTimeout(resolve,ms)
  );

  async function capture() {

    if(captureToken!==null ||
       currentScreen!=='camera') return;

    if(!$('cameraConsent')?.checked) return;

    const video=$('video');

    if(!stream || !video?.videoWidth) {

      message(
        'cameraStatus',
        'شغل الكاميرا أولاً.'
      );

      return;
    }

    const token=session;

    captureToken=token;

    $('captureButton').disabled=true;

    try {

      for(let i=3;i>0;i--) {

        if(token!==session ||
           !$('cameraConsent')?.checked) return;

        message('count',String(i));

        await wait(1000);
      }

      if(token!==session ||
         !$('cameraConsent')?.checked) return;

      original.width=video.videoWidth;
      original.height=video.videoHeight;

      const ctx=original.getContext('2d');

      ctx.save();

      ctx.translate(original.width,0);
      ctx.scale(-1,1);

      ctx.drawImage(
        video,0,0,
        original.width,original.height
      );

      ctx.restore();

      Object.assign(state,{

        ready:true,
        face:'',
        frameType:'',
        design:null,
        selection:null,
        recommendationsOpen:false,
        limit:10,
        x:original.width*.5,
        y:original.height*.42,
        angle:0,
        baseWidth:original.width*.48
      });

      analyzing=true;

      stopCamera();

      showScreen('tryon');

      updateControls();

      draw();

      await analyzeFace();

    } finally {

      if(captureToken===token) {

        captureToken=null;

        message('count','');

        if(stream &&
           currentScreen==='camera') {

          $('captureButton').disabled=false;
        }
      }
    }
  }

  function distance(a,b) {

    return Math.hypot(

      (a.x-b.x)*original.width,

      (a.y-b.y)*original.height
    );
  }

  function classifyFace(points) {

    const height=distance(
      points[10],points[152]
    );

    const width=distance(
      points[234],points[454]
    );

    const jaw=distance(
      points[172],points[397]
    );

    const forehead=distance(
      points[54],points[284]
    );

    const ratio=height/Math.max(1,width);

    const jawRatio=jaw/Math.max(1,width);

    const foreheadRatio=
      forehead/Math.max(1,width);

    if(ratio>1.62) return 'long';

    if(foreheadRatio>jawRatio*1.16 &&
       jawRatio<.72) return 'heart';

    if(ratio<1.34) {

      return jawRatio>.85
        ? 'square'
        : 'round';
    }

    if(ratio<1.44 && jawRatio>.88) {
      return 'square';
    }

    return 'oval';
  }

  function updateRecommendation() {

    if($('manualFace')) {

      $('manualFace').value=state.face;
    }

    message(

      'faceResult',

      state.face

        ? 'شكل الوجه التقريبي: '+
          faceNames[state.face]

        : 'لم يتم تحديد شكل الوجه.'
    );

    message(

      'recommendation',

      state.face

        ? FrameLibrary.getRecommendation(
            state.face
          ).text

        : 'يمكنك اختيار شكل الوجه يدوياً.'
    );
  }

  function installFaceControl() {

    const target=$('faceResult');

    if(!target || $('manualFace')) return;

    const panel=document.createElement('details');

    panel.id='manualFacePanel';

    panel.style.cssText=
      'margin:12px 0;color:#64748B;';

    const title=document.createElement('summary');

    title.textContent='تصحيح شكل الوجه';

    const select=document.createElement('select');

    select.id='manualFace';

    select.style.cssText=
      'width:100%;margin-top:10px;padding:10px;'+
      'border:1px solid #CBD5E1;border-radius:10px;';

    select.add(new Option(
      'اختر شكل الوجه',''
    ));

    Object.entries(faceNames)
      .forEach(([id,name])=>{

        select.add(new Option(name,id));
      });

    select.onchange=()=>{

      if(analyzing || !state.ready) return;

      if(!faceNames[select.value]) return;

      state.face=select.value;

      state.design=null;
      state.selection=null;
      state.limit=10;

      updateRecommendation();

      renderDesigns();

      updateControls();

      draw();

      panel.open=false;
    };

    panel.append(title,select);

    target.insertAdjacentElement(
      'afterend',panel
    );
  }

  async function analyzeFace() {

    if(!state.ready) return;

    analyzing=true;

    const token=session;

    let timeout;

    message(
      'analysisStatus',
      'جاري تحليل ملامح الوجه...'
    );

    updateControls();

    try {

      if(typeof FaceMesh==='undefined') {

        throw new Error('FaceMesh unavailable');
      }

      releaseMesh();

      const instance=new FaceMesh({

        locateFile:file=>
          'https://cdn.jsdelivr.net/npm/'+
          '@mediapipe/face_mesh@0.4.1633559619/'+
          file
      });

      mesh=instance;

      instance.setOptions({

        maxNumFaces:1,
        refineLandmarks:true,
        minDetectionConfidence:.65,
        minTrackingConfidence:.65
      });

      let landmarks=null;

      instance.onResults(results=>{

        if(token!==session) return;

        landmarks=
          results.multiFaceLandmarks?.[0] ||
          null;
      });

      await Promise.race([

        instance.send({image:original}),

        new Promise((resolve,reject)=>{

          timeout=setTimeout(

            ()=>reject(new Error('Timeout')),

            20000
          );
        })
      ]);

      if(token!==session ||
         !state.ready) return;

      if(!landmarks) {

        message(
          'analysisStatus',
          'لم يظهر الوجه بوضوح. أعد التصوير أو حدد شكل الوجه.'
        );

        updateRecommendation();

        return;
      }

      let left=landmarks[468] ||
               landmarks[33];

      let right=landmarks[473] ||
                landmarks[263];

      if(left.x>right.x) {

        [left,right]=[right,left];
      }

      const eyeDistance=distance(left,right);

      state.x=
        (left.x+right.x)/2*original.width;

      state.y=
        (left.y+right.y)/2*original.height;

      state.angle=Math.atan2(

        (right.y-left.y)*original.height,

        (right.x-left.x)*original.width
      );

      state.baseWidth=eyeDistance/.54;

      state.face=classifyFace(landmarks);

      landmarks=null;

      updateRecommendation();

      message(
        'analysisStatus',
        'اكتمل تحليل ملامح الوجه.'
      );

    } catch(error) {

      if(token!==session) return;

      message(
        'analysisStatus',
        'يمكنك تحديد شكل الوجه يدوياً أو إعادة التصوير.'
      );

      updateRecommendation();

    } finally {

      clearTimeout(timeout);

      if(token===session && state.ready) {

        analyzing=false;

        releaseMesh();

        updateControls();

        draw();
      }
    }
  }

  function getFrameType(design) {

    if(!design) return '';

    if(design.frameType) {

      return design.frameType;
    }

    if(design.shape==='rimless') return 'rimless';

    if(design.shape==='half') return 'half';

    return ['metal','titanium'].includes(
      design.material
    ) ? 'metal' : 'plastic';
  }

  function shapeName(id) {

    return FrameLibrary.shapes.find(
      s=>s.id===id
    )?.name || id;
  }

  function palette(type) {

    return FrameLibrary.getColors(

      type,state.group,state.category
    );
  }

  function prepareDesign(design) {

    const result={...design};

    const available=palette(
      getFrameType(result)
    );

    if(!available.some(
      c=>c.value===result.color
    )) {

      result.color=available[0]?.value ||
                   '#151515';

      result.colorName=available[0]?.name ||
                       'أسود';
    }

    result.lens=

      state.category==='sun'

        ? 'sun'

        : 'clear';

    result.lensColor=

      result.lensColor || 'black';

    updateFinish(result);

    return result;
  }

  function updateFinish(design) {

    design.finish=

      design.color==='#704126'

        ? 'tortoise'

        : 'glossy';
  }

  function createTypePreviews() {

    const previews=[

      ['typePreviewMetal','metal',
        'aviator','#C7A052'],

      ['typePreviewPlastic','plastic',
        'square','#151515'],

      ['typePreviewRimless','rimless',
        'rectangle','#C7A052'],

      ['typePreviewHalf','half',
        'rectangle','#60666C']
    ];

    previews.forEach(
      ([id,type,shape,color])=>{

        if(!$(id)) return;

        $(id).src=
          FrameLibrary.createPreview({

            shape,

            frameType:type,

            material:
              type==='plastic'
                ? 'acetate'
                : 'metal',

            color,

            lens:
              state.category==='sun'
                ? 'sun'
                : 'clear',

            lensColor:'blackGradient'
          });
      }
    );
  }

  function updateControls() {

    const selected=

      state.ready &&
      !!state.design &&
      !analyzing;

    visible(
      'tryFramesButton',
      !state.recommendationsOpen
    );

    visible(
      'recommendationsPanel',
      state.recommendationsOpen
    );

    visible(
      'customizationPanel',selected
    );

    visible(
      'positionPanel',selected
    );

    visible(
      'approveSelectionButton',selected
    );

    visible(

      'lensColorPanel',

      selected && state.category==='sun'
    );

    if($('tryFramesButton')) {

      $('tryFramesButton').disabled=

        analyzing || !state.ready;
    }

    if($('manualFace')) {

      $('manualFace').disabled=

        analyzing || !state.ready;
    }

    visible('manualFacePanel',!analyzing);

    document.querySelectorAll(
      '.frame-type-button'
    ).forEach(button=>{

      button.classList.toggle(

        'selected',

        button.dataset.type===state.frameType
      );
    });
  }

  function showRecommendations() {

    if(analyzing || !state.ready) return;

    state.recommendationsOpen=true;

    state.limit=10;

    createTypePreviews();

    updateControls();

    renderDesigns();

    $('recommendationsPanel')?.scrollIntoView({

      behavior:'smooth',

      block:'start'
    });
  }

  function chooseFrameType(type) {

    if(!types[type] ||
       analyzing ||
       !state.ready) return;

    state.frameType=

      state.frameType===type ? '' : type;

    state.limit=10;

    state.design=null;

    state.selection=null;

    updateControls();

    renderDesigns();

    draw();
  }

  function availableDesigns(type='') {

    return FrameLibrary.getDesigns({

      group:state.group,

      category:state.category,

      frameType:type || undefined,

      includeUnisex:true

    }).filter(design=>{

      // Avoid delicate frame constructions
      // in the children's virtual selection.

      const child=

        ['boys','girls'].includes(state.group);

      if(child) {

        return !['shield','heart'].includes(
          design.shape
        );
      }

      return true;
    });
  }

  function scoreDesign(design) {

    const preferred=

      FrameLibrary.getRecommendation(
        state.face
      ).shapes;

    const index=preferred.indexOf(
      design.shape
    );

    let score=index<0

      ? 0

      : 100-index*5;

    if(

      state.group==='women' &&

      state.category==='sun' &&

      design.collection==='womenSun'

    ) score+=15;

    return score;
  }

  function renderDesigns() {

    const container=$('frameList');

    if(!container) return;

    container.replaceChildren();

    visible('moreFramesButton',false);

    if(analyzing ||
       !state.recommendationsOpen) return;

    const designs=availableDesigns(
      state.frameType
    ).sort((a,b)=>

      scoreDesign(b)-scoreDesign(a)
    );

    const preferred=

      FrameLibrary.getRecommendation(
        state.face
      ).shapes;

    const displayed=designs.slice(
      0,state.limit
    );

    displayed.forEach(design=>{

      const model=prepareDesign(design);

      const button=document.createElement(
        'button'
      );

      button.type='button';

      button.className='frame-card';

      if(state.design?.id===model.id) {

        button.classList.add('selected');
      }

      const img=document.createElement('img');

      img.loading='lazy';

      img.alt=model.name;

      img.src=FrameLibrary.createPreview(
        model
      );

      const title=document.createElement(
        'strong'
      );

      title.textContent=model.name;

      const subtitle=document.createElement(
        'small'
      );

      subtitle.textContent=

        types[getFrameType(model)];

      subtitle.style.display='block';

      button.append(img,title,subtitle);

      if(state.face &&
         preferred.includes(model.shape)) {

        const badge=document.createElement(
          'small'
        );

        badge.textContent='مرشح لشكل وجهك';

        badge.style.cssText=

          'display:block;color:#164BC5;'+

          'font-weight:700;margin-top:5px;';

        button.appendChild(badge);
      }

      button.onclick=()=>selectDesign(model);

      container.appendChild(button);
    });

    message(

      'frameCount',

      designs.length

        ? 'عرض '+displayed.length+

          ' من '+designs.length+' تصميماً'

        : 'لا توجد تصاميم لهذا النوع.'
    );

    visible(

      'moreFramesButton',

      displayed.length<designs.length
    );
  }

  function showMore() {

    state.limit+=10;

    renderDesigns();
  }

  function selectDesign(model) {

    if(analyzing || !state.ready) return;

    state.design=prepareDesign(model);

    state.selection=null;

    syncControls();

    updateControls();

    renderDesigns();

    draw();

    message(

      'analysisStatus',

      'تم تطبيق النظارة. يمكنك تخصيص اللون والشكل.'
    );

    $('photo')?.scrollIntoView({

      behavior:'smooth',

      block:'center'
    });
  }

  function renderColors() {

    const container=$('colorOptions');

    if(!container || !state.design) return;

    container.replaceChildren();

    const colors=palette(
      getFrameType(state.design)
    );

    colors.forEach(color=>{

      const button=document.createElement(
        'button'
      );

      button.type='button';

      button.className='color-option';

      button.style.background=

        color.name==='هافانا'

          ? 'repeating-linear-gradient(45deg,'+

            '#422215 0px,#A96B31 9px,'+

            '#30180F 17px)'

          : color.value;

      button.title=color.name;

      button.setAttribute(
        'aria-label',color.name
      );

      button.classList.toggle(

        'selected',

        state.design.color===color.value
      );

      button.onclick=()=>

        customize('color',color.value);

      container.appendChild(button);
    });

    if($('frameColor')) {

      $('frameColor').hidden=true;
    }

    message(

      'selectedColorName',

      state.design.colorName
    );
  }

  function renderLensColors() {

    const container=$('lensColorOptions');

    if(!container) return;

    container.replaceChildren();

    if(!state.design ||
       state.category!=='sun') return;

    const colors=FrameLibrary.getLensColors(

      state.group,

      getFrameType(state.design)
    );

    colors.forEach(color=>{

      const button=document.createElement(
        'button'
      );

      button.type='button';

      button.className='color-option';

      button.style.background=

        color.gradient

          ? 'linear-gradient('+color.value+

            ',#EEEEEE)'

          : color.value;

      button.title=color.name;

      button.setAttribute(
        'aria-label',color.name
      );

      button.classList.toggle(

        'selected',

        state.design.lensColor===color.id
      );

      button.onclick=()=>

        customize('lensColor',color.id);

      container.appendChild(button);
    });

    const selected=colors.find(

      c=>c.id===state.design.lensColor
    );

    message(

      'selectedLensName',

      selected?.name || ''
    );
  }

  function syncControls() {

    if(!state.design) return;

    const type=getFrameType(state.design);

    const select=$('frameShape');

    if(select) {

      select.replaceChildren();

      availableDesigns(type)
        .forEach(model=>{

          select.add(new Option(

            model.name,

            model.id
          ));
        });

      select.value=state.design.id;
    }

    message(

      'selectedFrame',

      state.design.name+' - '+types[type]
    );

    renderColors();

    renderLensColors();
  }

  function customize(key,value) {

    if(!state.design ||
       analyzing ||
       !state.ready) return;

    const type=getFrameType(state.design);

    if(key==='shape') {

      const model=availableDesigns(type)
        .find(d=>d.id===value);

      if(!model) return;

      const previous=state.design;

      state.design=prepareDesign({

        ...model,

        color:previous.color,

        colorName:previous.colorName,

        lensColor:previous.lensColor
      });

    } else if(key==='color') {

      const color=palette(type).find(

        c=>c.value===value
      );

      if(!color) return;

      state.design.color=color.value;

      state.design.colorName=color.name;

      updateFinish(state.design);

    } else if(key==='lensColor') {

      if(state.category!=='sun') return;

      const color=FrameLibrary.getLensColors(

        state.group,type

      ).find(c=>c.id===value);

      if(!color) return;

      state.design.lensColor=color.id;

    } else {

      return;
    }

    state.selection=null;

    syncControls();

    draw();
  }

  function draw() {

    const canvas=$('photo');

    if(!canvas || !state.ready) return;

    canvas.width=original.width;

    canvas.height=original.height;

    const ctx=canvas.getContext('2d');

    ctx.drawImage(original,0,0);

    if(!state.design) return;

    FrameLibrary.draw(ctx,{

      ...state.design,

      x:state.x,

      y:state.y,

      angle:state.angle,

      width:state.baseWidth,

      heightScale:1
    });
  }

  function moveFrame(dx,dy) {

    if(!state.ready ||
       !state.design ||
       analyzing) return;

    state.x+=dx*original.width*.004;

    state.y+=dy*original.height*.004;

    state.x=Math.max(

      0,Math.min(original.width,state.x)
    );

    state.y=Math.max(

      0,Math.min(original.height,state.y)
    );

    draw();
  }

  function positionFrame(event) {

    if(!state.ready ||
       !state.design ||
       analyzing) return;

    const canvas=$('photo');

    const rect=canvas.getBoundingClientRect();

    if(!rect.width || !rect.height) return;

    state.x=

      (event.clientX-rect.left)*

      canvas.width/rect.width;

    state.y=

      (event.clientY-rect.top)*

      canvas.height/rect.height;

    draw();
  }

  function openSummary() {

    if(analyzing ||
       !state.design ||
       !state.ready ||
       currentScreen!=='tryon') return;

    const group=FrameLibrary.groups.find(

      g=>g.id===state.group
    );

    const category=categories.find(

      c=>c.id===state.category
    );

    const type=getFrameType(state.design);

    const lensColor=

      FrameLibrary.lensColors.find(

        c=>c.id===state.design.lensColor
      );

    state.selection={

      branch:'غرناطة',

      group:state.group,

      groupName:group?.name || '',

      category:state.category,

      categoryName:category?.name || '',

      modelId:state.design.id,

      modelName:state.design.name,

      frameType:type,

      frameTypeName:types[type],

      shape:state.design.shape,

      shapeName:shapeName(state.design.shape),

      color:state.design.color,

      colorName:state.design.colorName,

      lensColor:

        state.category==='sun'

          ? lensColor?.id || 'black'

          : 'clear',

      lensColorName:

        state.category==='sun'

          ? lensColor?.name || 'أسود'

          : 'شفافة',

      virtual:true,

      stockVerified:false,

      submitted:false,

      createdAt:new Date().toISOString()
    };

    const container=$('selection');

    if(container) {

      container.replaceChildren();

      const img=document.createElement('img');

      img.src=FrameLibrary.createPreview(

        state.design
      );

      img.alt='تصميم النظارة المختارة';

      img.style.cssText=

        'width:100%;max-width:380px;'+

        'display:block;margin:0 auto 16px;';

      container.appendChild(img);

      const rows=[

        ['الفرع','غرناطة'],

        ['الفئة',group?.name],

        ['نوع النظارة',category?.name],

        ['نوع الإطار',types[type]],

        ['التصميم',state.design.name],

        ['لون الإطار',state.design.colorName],

        ['لون العدسة',

          state.selection.lensColorName]
      ];

      rows.forEach(([label,value])=>{

        if(!value) return;

        const row=document.createElement('p');

        const strong=document.createElement(
          'strong'
        );

        strong.textContent=label+': ';

        row.append(

          strong,

          document.createTextNode(String(value))
        );

        container.appendChild(row);
      });
    }

    clearPhoto();

    state.design=null;

    message(

      'summaryStatus',

      'تم اعتماد تفضيلاتك. تفضل بالتوجه إلى البائع لاستكمال اختيار النظارة الفعلية.'
    );

    showScreen('summary');
  }

  function openBudget() {

    openSummary();
  }

  function clearTryon() {

    Object.assign(state,{

      face:'',

      frameType:'',

      design:null,

      selection:null,

      recommendationsOpen:false,

      limit:10
    });

    [

      'faceResult',

      'recommendation',

      'analysisStatus',

      'selectedFrame',

      'frameCount',

      'selectedColorName',

      'selectedLensName'

    ].forEach(id=>message(id,''));

    [

      'frameList',

      'colorOptions',

      'lensColorOptions',

      'selection'

    ].forEach(id=>{

      if($(id)) $(id).replaceChildren();
    });

    if($('manualFacePanel')) {

      $('manualFacePanel').open=false;
    }

    updateControls();

    visible('moreFramesButton',false);
  }

  function retake() {

    stopCamera();

    clearPhoto();

    clearTryon();

    if($('cameraConsent')) {

      $('cameraConsent').checked=false;
    }

    showScreen('camera');

    updateConsent();
  }

  function resetSession() {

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

      recommendationsOpen:false,

      ready:false,

      limit:10,

      x:0,

      y:0,

      angle:0,

      baseWidth:200
    });

    if($('cameraConsent')) {

      $('cameraConsent').checked=false;
    }

    [

      'categoryList',

      'budgetList'

    ].forEach(id=>{

      if($(id)) $(id).replaceChildren();
    });

    message('cameraStatus','');

    message('summaryStatus','');

    showScreen('welcome');
  }

  function back() {

    if(currentScreen==='group') {

      resetSession();

    } else if(currentScreen==='category') {

      showScreen('group');

    } else if(currentScreen==='camera') {

      stopCamera();

      clearPhoto();

      if($('cameraConsent')) {

        $('cameraConsent').checked=false;
      }

      showScreen('category');

      loadCategories();

    } else if(

      currentScreen==='tryon' ||

      currentScreen==='summary'

    ) {

      retake();
    }
  }

  function installExtraControls() {

    if(!$('moreFramesButton') && $('frameList')) {

      const button=document.createElement(
        'button'
      );

      button.id='moreFramesButton';

      button.type='button';

      button.className='btn secondary';

      button.textContent='عرض المزيد من التصاميم';

      button.style.cssText=

        'width:100%;margin:14px 0;padding:13px;'+

        'border:1px solid #164BC5;'+

        'border-radius:12px;background:white;'+

        'color:#164BC5;font-weight:700;';

      button.onclick=showMore;

      button.hidden=true;

      $('frameList').insertAdjacentElement(

        'afterend',button
      );
    }

    if(!$('selectedColorName') &&
       $('colorOptions')) {

      const label=document.createElement('p');

      label.id='selectedColorName';

      label.style.cssText=

        'font-size:14px;color:#64748B;';

      $('colorOptions').insertAdjacentElement(

        'afterend',label
      );
    }

    if(!$('lensColorPanel') &&
       $('customizationPanel')) {

      const panel=document.createElement('div');

      panel.id='lensColorPanel';

      panel.style.cssText=

        'margin-top:18px;padding-top:15px;'+

        'border-top:1px solid #E2E8F0;';

      const title=document.createElement('h3');

      title.textContent='لون العدسة الشمسية';

      const options=document.createElement('div');

      options.id='lensColorOptions';

      options.className='color-options';

      const name=document.createElement('p');

      name.id='selectedLensName';

      name.style.cssText=

        'font-size:14px;color:#64748B;';

      panel.append(title,options,name);

      panel.hidden=true;

      $('customizationPanel').appendChild(panel);
    }
  }

  function init() {

    installFaceControl();

    installExtraControls();

    createTypePreviews();

    $('photo')?.addEventListener(

      'click',positionFrame
    );

    $('cameraConsent')?.addEventListener(

      'change',updateConsent
    );

    document.addEventListener(

      'pointerdown',renewInactivity
    );

    document.addEventListener(

      'keydown',renewInactivity
    );

    document.addEventListener(

      'input',renewInactivity
    );

    window.addEventListener(

      'pagehide',resetSession
    );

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

    showMore,

    customize,

    moveFrame,

    openBudget,

    openSummary,

    retake,

    resetSession
  };

})();

window.Advisor=Advisor;

document.addEventListener(

  'DOMContentLoaded',

  Advisor.init
);

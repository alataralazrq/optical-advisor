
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

  const reasons = {
    round:'الإطارات المستطيلة والهندسية تضيف تحديداً وتوازناً لملامح الوجه.',
    square:'الإطارات الدائرية والبيضاوية تساعد على إبراز نعومة الملامح.',
    oval:'ملامح الوجه البيضاوي تتناسب مع مجموعة واسعة من الإطارات.',
    long:'الإطارات العريضة تساعد على توازن طول الوجه.',
    heart:'الإطارات البيضاوية والخفيفة تساعد على توازن ملامح الوجه.'
  };

  const frameTypes = {
    metal:'معدن',
    plastic:'بلاستيك',
    rimless:'ريملس',
    half:'هاف فريم'
  };

  const screenOrder = [
    'welcome','group','category',
    'camera','tryon','summary'
  ];

  const state = {
    group:'',
    category:'',
    face:'',
    frameType:'',
    design:null,
    x:0,
    y:0,
    angle:0,
    baseWidth:200,
    ready:false,
    selection:null,
    recommendationsOpen:false
  };

  const original = document.createElement('canvas');

  let stream = null;
  let mesh = null;
  let session = 0;
  let busy = false;
  let analyzing = false;
  let inactivityTimer = null;
  let currentScreen = 'welcome';

  function message(id,value) {
    if($(id)) $(id).textContent = value;
  }

  function visible(id,value) {
    if($(id)) $(id).hidden = !value;
  }

  function renewInactivity() {
    clearTimeout(inactivityTimer);

    if(currentScreen !== 'welcome') {
      inactivityTimer = setTimeout(
        resetSession,300000
      );
    }
  }

  function stopCamera() {
    session++;

    if(stream) {
      stream.getTracks().forEach(
        track=>track.stop()
      );

      stream = null;
    }

    const video = $('video');

    if(video) {
      video.pause();
      video.srcObject = null;
    }

    if($('captureButton')) {
      $('captureButton').disabled = true;
    }

    message('count','');
  }

  function releaseMesh() {
    if(!mesh) return;

    const oldMesh = mesh;
    mesh = null;

    Promise.resolve()
      .then(()=>oldMesh.close())
      .catch(()=>{});
  }

  function clearPhoto() {
    state.ready = false;
    analyzing = false;

    original.width = 1;
    original.height = 1;

    const photo = $('photo');

    if(photo) {
      photo.width = 1;
      photo.height = 1;
    }

    releaseMesh();
  }

  function showScreen(name) {
    if(name==='budget') name='summary';

    if(name!=='camera') stopCamera();

    currentScreen = name;

    document.querySelectorAll('.screen')
      .forEach(element=>{

        const active =
          element.id==='screen-'+name;

        element.classList.toggle(
          'active',active
        );

        element.hidden = !active;
      });

    const index = screenOrder.indexOf(name);

    document.querySelectorAll('.progress-step')
      .forEach((step,i)=>{

        step.classList.toggle(
          'active',i===index
        );

        step.classList.toggle(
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
      item=>item.id===group
    )) return;

    state.group = group;
    state.category = '';
    state.design = null;
    state.selection = null;

    showScreen('category');
    loadCategories();
  }

  function loadCategories() {
    const container = $('categoryList');

    if(!container) return;

    container.replaceChildren();

    message(
      'catalogStatus',
      'اختر نوع النظارة التي ترغب في تجربتها'
    );

    categories.forEach(category=>{

      const button =
        document.createElement('button');

      button.type = 'button';
      button.className = 'category-card';

      const title =
        document.createElement('strong');

      title.textContent = category.name;

      button.appendChild(title);

      button.onclick = ()=>
        chooseCategory(category.id);

      container.appendChild(button);
    });
  }

  function chooseCategory(category) {
    if(!categories.some(
      item=>item.id===category
    )) return;

    state.category = category;

    retake();
  }

  function updateConsent() {
    const agreed =
      $('cameraConsent')?.checked || false;

    if($('startCameraButton')) {
      $('startCameraButton').disabled =
        !agreed;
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

      message(
        'cameraStatus',
        'يرجى الموافقة على استخدام الكاميرا أولاً.'
      );

      return;
    }

    stopCamera();
    clearPhoto();

    const token = session;
    const video = $('video');

    message(
      'cameraStatus',
      'جاري تشغيل الكاميرا...'
    );

    try {

      if(!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Camera unavailable');
      }

      const newStream =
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
          track=>track.stop()
        );

        return;
      }

      stream = newStream;

      video.srcObject = stream;
      video.muted = true;
      video.playsInline = true;

      await video.play();

      if(token!==session) return;

      $('captureButton').disabled = false;

      message(
        'cameraStatus',
        'ضع وجهك داخل الإطار وانظر مباشرة إلى الكاميرا.'
      );

    } catch(error) {

      if(token!==session) return;

      stopCamera();

      message(
        'cameraStatus',
        'تعذر تشغيل الكاميرا. تحقق من صلاحية الوصول إليها.'
      );
    }
  }

  function wait(ms) {
    return new Promise(
      resolve=>setTimeout(resolve,ms)
    );
  }

  async function capture() {

    if(busy || currentScreen!=='camera') return;

    if(!$('cameraConsent')?.checked) {
      updateConsent();
      return;
    }

    const video = $('video');

    if(!stream || !video?.videoWidth) {

      message(
        'cameraStatus',
        'شغل الكاميرا أولاً.'
      );

      return;
    }

    busy = true;

    const token = session;

    $('captureButton').disabled = true;

    try {

      for(let i=3;i>0;i--) {

        if(token!==session ||
           !$('cameraConsent')?.checked) return;

        message('count',String(i));

        await wait(1000);
      }

      if(token!==session ||
         !$('cameraConsent')?.checked) return;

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
        frameType:'',
        design:null,
        selection:null,
        recommendationsOpen:false,
        x:original.width*.5,
        y:original.height*.42,
        angle:0,
        baseWidth:original.width*.48
      });

      analyzing = true;

      message('faceResult','');
      message('recommendation','');
      message('selectedFrame','');

      stopCamera();

      showScreen('tryon');

      updateControls();
      draw();

      await analyzeFace();

    } finally {

      busy = false;

      message('count','');

      if(currentScreen==='camera' &&
         stream &&
         $('cameraConsent')?.checked) {

        $('captureButton').disabled = false;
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

    const faceHeight =
      distance(points[10],points[152]);

    const faceWidth =
      distance(points[234],points[454]);

    const jawWidth =
      distance(points[172],points[397]);

    const foreheadWidth =
      distance(points[54],points[284]);

    const ratio =
      faceHeight/Math.max(1,faceWidth);

    const jawRatio =
      jawWidth/Math.max(1,faceWidth);

    const foreheadRatio =
      foreheadWidth/Math.max(1,faceWidth);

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
      $('manualFace').value = state.face;
    }

    if(!state.face) {

      message(
        'faceResult',
        'لم يتم تحديد شكل الوجه.'
      );

      message(
        'recommendation',
        'يمكنك اختيار شكل الوجه يدوياً.'
      );

      return;
    }

    message(
      'faceResult',
      'شكل الوجه التقريبي: '+
      faceNames[state.face]
    );

    message(
      'recommendation',
      reasons[state.face]
    );
  }

  function installFaceControl() {

    const target = $('faceResult');

    if(!target || $('manualFace')) return;

    const details =
      document.createElement('details');

    details.id = 'manualFacePanel';

    details.style.cssText =
      'margin:12px 0;color:#64748B;font-size:14px;';

    const summary =
      document.createElement('summary');

    summary.textContent =
      'تصحيح شكل الوجه';

    summary.style.cursor = 'pointer';

    const select =
      document.createElement('select');

    select.id = 'manualFace';

    select.style.cssText =
      'width:100%;margin-top:10px;padding:10px;'+
      'border:1px solid #CBD5E1;border-radius:10px;';

    select.add(
      new Option('اختر شكل الوجه','')
    );

    Object.entries(faceNames)
      .forEach(([id,name])=>{

        select.add(new Option(name,id));
      });

    select.onchange = ()=>{

      if(analyzing || !state.ready) return;

      if(!faceNames[select.value]) return;

      state.face = select.value;
      state.design = null;
      state.selection = null;

      updateRecommendation();
      renderDesigns();
      updateControls();
      draw();

      details.open = false;
    };

    details.append(summary,select);

    target.insertAdjacentElement(
      'afterend',details
    );
  }

  async function analyzeFace() {

    if(!state.ready) return;

    analyzing = true;

    const token = session;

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

      mesh = new FaceMesh({

        locateFile:file=>
          'https://cdn.jsdelivr.net/npm/'+
          '@mediapipe/face_mesh@0.4.1633559619/'+
          file
      });

      mesh.setOptions({

        maxNumFaces:1,
        refineLandmarks:true,
        minDetectionConfidence:.65,
        minTrackingConfidence:.65
      });

      let landmarks = null;

      mesh.onResults(results=>{

        landmarks =
          results.multiFaceLandmarks?.[0] ||
          null;
      });

      await mesh.send({image:original});

      if(token!==session ||
         !state.ready) return;

      if(!landmarks) {

        message(
          'analysisStatus',
          'لم يظهر الوجه بوضوح. يمكنك إعادة التصوير أو تحديد شكل الوجه يدوياً.'
        );

        updateRecommendation();

        return;
      }

      const points = landmarks;

      let left = points[468] || points[33];

      let right = points[473] || points[263];

      if(left.x>right.x) {
        [left,right] = [right,left];
      }

      const eyeDistance =
        distance(left,right);

      state.x =
        (left.x+right.x)/2*original.width;

      state.y =
        (left.y+right.y)/2*original.height;

      state.angle = Math.atan2(

        (right.y-left.y)*original.height,

        (right.x-left.x)*original.width
      );

      state.baseWidth = eyeDistance/.54;

      state.face = classifyFace(points);

      landmarks = null;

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

      if(token===session && state.ready) {

        analyzing = false;

        releaseMesh();

        updateControls();
        draw();
      }
    }
  }

  function updateControls() {

    const selected =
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
      'customizationPanel',
      selected
    );

    visible(
      'positionPanel',
      selected
    );

    visible(
      'approveSelectionButton',
      selected
    );

    if($('tryFramesButton')) {

      $('tryFramesButton').disabled =
        analyzing || !state.ready;
    }

    if($('manualFace')) {

      $('manualFace').disabled =
        analyzing || !state.ready;
    }

    if($('manualFacePanel')) {

      $('manualFacePanel').hidden =
        analyzing;
    }
  }

  function showRecommendations() {

    if(analyzing || !state.ready) return;

    state.recommendationsOpen = true;

    updateControls();

    renderDesigns();

    $('recommendationsPanel')
      ?.scrollIntoView({

        behavior:'smooth',
        block:'start'
      });
  }

  function getFrameType(design) {

    if(design.shape==='rimless') {
      return 'rimless';
    }

    if(design.shape==='half') {
      return 'half';
    }

    if(['metal','titanium'].includes(
      design.material
    )) return 'metal';

    if(['plastic','acetate','flexible'].includes(
      design.material
    )) return 'plastic';

    return '';
  }

  function prepareDesign(design) {

    return {

      ...design,

      lens:state.category==='sun'
        ? 'sun'
        : 'clear'
    };
  }

  function shapeName(id) {

    return FrameLibrary.shapes.find(
      item=>item.id===id
    )?.name || id;
  }

  function createTypePreviews() {

    const previews = [

      ['typePreviewMetal',
        'rectangle','metal'],

      ['typePreviewPlastic',
        'square','plastic'],

      ['typePreviewRimless',
        'rimless','metal'],

      ['typePreviewHalf',
        'half','metal']
    ];

    previews.forEach(([id,shape,material])=>{

      if(!$(id)) return;

      $(id).src =
        FrameLibrary.createPreview({

          shape,
          material,
          color:'#253347',
          finish:'glossy',
          lens:'clear',
          thickness:.025
        });
    });
  }

  function chooseFrameType(type) {

    if(!frameTypes[type] ||
       analyzing ||
       !state.ready) return;

    state.frameType =
      state.frameType===type ? '' : type;

    document.querySelectorAll(
      '.frame-type-button'
    ).forEach(button=>{

      button.classList.toggle(

        'selected',

        button.dataset.type===state.frameType
      );
    });

    renderDesigns();
  }

  function renderDesigns() {

    const container = $('frameList');

    if(!container) return;

    container.replaceChildren();

    if(analyzing ||
       !state.recommendationsOpen) return;

    const preferred = state.face

      ? FrameLibrary.getRecommendation(
          state.face
        ).shapes

      : [];

    let designs = FrameLibrary.getDesigns({

      group:state.group,
      includeUnisex:true
    });

    designs = designs.filter(design=>{

      const type = getFrameType(design);

      if(!type) return false;

      return !state.frameType ||
        type===state.frameType;
    });

    designs.sort((a,b)=>

      Number(preferred.includes(b.shape)) -

      Number(preferred.includes(a.shape))
    );

    const unique = new Map();

    designs.forEach(design=>{

      const key =
        design.shape+'-'+getFrameType(design);

      if(!unique.has(key)) {
        unique.set(key,design);
      }
    });

    designs = [...unique.values()];

    const recommended = designs.filter(
      design=>preferred.includes(design.shape)
    );

    const others = designs.filter(
      design=>!preferred.includes(design.shape)
    );

    designs = [...recommended,...others];

    designs = designs.slice(
      0,state.frameType ? 12 : 16
    );

    designs.forEach(design=>{

      const button =
        document.createElement('button');

      button.type = 'button';

      button.className = 'frame-card';

      if(state.design?.id===design.id) {
        button.classList.add('selected');
      }

      const img =
        document.createElement('img');

      img.loading = 'lazy';

      img.alt = shapeName(design.shape);

      img.src = FrameLibrary.createPreview(
        prepareDesign(design)
      );

      const title =
        document.createElement('strong');

      title.textContent =
        shapeName(design.shape);

      const type =
        document.createElement('small');

      type.textContent =
        frameTypes[getFrameType(design)];

      type.style.display = 'block';

      button.append(img,title,type);

      if(preferred.includes(design.shape)) {

        const badge =
          document.createElement('small');

        badge.textContent =
          'مناسب لشكل وجهك';

        badge.style.cssText =
          'display:block;color:#164BC5;'+
          'font-weight:700;margin-top:5px;';

        button.appendChild(badge);
      }

      button.onclick = ()=>{

        if(analyzing || !state.ready) return;

        state.design = prepareDesign(design);

        state.selection = null;

        syncControls();

        updateControls();

        renderDesigns();

        draw();

        message(
          'analysisStatus',
          'تم تطبيق النظارة على صورتك.'
        );

        $('photo')?.scrollIntoView({

          behavior:'smooth',
          block:'center'
        });
      };

      container.appendChild(button);
    });

    message(

      'frameCount',

      designs.length

        ? 'اختر التصميم الذي يعجبك لتجربته'

        : 'لا توجد تصاميم لهذا النوع. اختر نوعاً آخر.'
    );
  }

  function renderColors() {

    const container = $('colorOptions');

    if(!container) return;

    container.replaceChildren();

    FrameLibrary.colors.forEach(color=>{

      const button =
        document.createElement('button');

      button.type = 'button';

      button.className = 'color-option';

      button.style.background = color.value;

      button.title = color.name;

      button.setAttribute(
        'aria-label',color.name
      );

      button.classList.toggle(

        'selected',

        state.design?.color===color.value
      );

      button.onclick = ()=>{

        customize('color',color.value);
      };

      container.appendChild(button);
    });

    if($('frameColor')) {
      $('frameColor').hidden = true;
    }
  }

  function syncControls() {

    if(!state.design) return;

    const type = getFrameType(state.design);

    const shapeSelect = $('frameShape');

    if(shapeSelect) {

      shapeSelect.replaceChildren();

      FrameLibrary.shapes

        .filter(shape=>{

          if(type==='rimless') {
            return shape.id==='rimless';
          }

          if(type==='half') {
            return shape.id==='half';
          }

          if(['rimless','half'].includes(
            shape.id
          )) return false;

          return FrameLibrary.allowedMaterials(

            shape.id,state.group

          ).includes(state.design.material);
        })

        .forEach(shape=>{

          shapeSelect.add(

            new Option(shape.name,shape.id)
          );
        });

      shapeSelect.value =
        state.design.shape;
    }

    if($('frameColor')) {

      $('frameColor').value =
        state.design.color;
    }

    message(

      'selectedFrame',

      shapeName(state.design.shape)+

      ' - '+(frameTypes[type] || '')
    );

    renderColors();
  }

  function customize(key,value) {

    if(!state.design ||
       analyzing ||
       !state.ready) return;

    if(key==='shape') {

      const valid = Array.from(

        $('frameShape')?.options || []

      ).some(option=>option.value===value);

      if(!valid) return;

      state.design.shape = value;

    } else if(key==='color') {

      const color = FrameLibrary.colors.find(
        item=>item.value===value
      );

      if(!color) return;

      state.design.color = color.value;

      state.design.colorName = color.name;

    } else {

      return;
    }

    state.selection = null;

    syncControls();

    draw();
  }

  function draw() {

    const canvas = $('photo');

    if(!canvas || !state.ready) return;

    canvas.width = original.width;

    canvas.height = original.height;

    const ctx = canvas.getContext('2d');

    ctx.drawImage(original,0,0);

    if(state.design) {

      FrameLibrary.draw(ctx,{

        ...state.design,

        x:state.x,
        y:state.y,
        angle:state.angle,

        width:state.baseWidth,

        heightScale:1
      });
    }
  }

  function moveFrame(dx,dy) {

    if(!state.ready ||
       !state.design ||
       analyzing) return;

    state.x += dx*original.width*.005;

    state.y += dy*original.height*.005;

    state.x = Math.max(

      0,Math.min(original.width,state.x)
    );

    state.y = Math.max(

      0,Math.min(original.height,state.y)
    );

    draw();
  }

  function positionFrame(event) {

    if(!state.ready ||
       !state.design ||
       analyzing) return;

    const canvas = $('photo');

    const rect =
      canvas.getBoundingClientRect();

    if(!rect.width || !rect.height) return;

    state.x =

      (event.clientX-rect.left)*

      canvas.width/rect.width;

    state.y =

      (event.clientY-rect.top)*

      canvas.height/rect.height;

    draw();
  }

  function openSummary() {

    if(analyzing ||
       !state.design ||
       !state.ready ||
       currentScreen!=='tryon') return;

    const group = FrameLibrary.groups.find(

      item=>item.id===state.group
    );

    const category = categories.find(

      item=>item.id===state.category
    );

    const type = getFrameType(state.design);

    state.selection = {

      branch:'غرناطة',

      group:state.group,

      groupName:group?.name || '',

      category:state.category,

      categoryName:category?.name || '',

      shape:state.design.shape,

      shapeName:shapeName(state.design.shape),

      frameType:type,

      frameTypeName:frameTypes[type] || '',

      color:state.design.color,

      colorName:state.design.colorName,

      virtual:true,

      stockVerified:false,

      submitted:false,

      createdAt:new Date().toISOString()
    };

    const container = $('selection');

    if(container) {

      container.replaceChildren();

      const preview =
        document.createElement('img');

      preview.src =
        FrameLibrary.createPreview(state.design);

      preview.alt =
        'التصميم الافتراضي المختار';

      preview.style.cssText =

        'width:100%;max-width:360px;'+

        'display:block;margin:0 auto 20px;';

      container.appendChild(preview);

      const rows = [

        ['الفرع','غرناطة'],

        ['الفئة',group?.name],

        ['نوع النظارة',category?.name],

        ['نوع الإطار',frameTypes[type]],

        ['شكل الإطار',
          shapeName(state.design.shape)],

        ['لون الإطار',
          state.design.colorName]
      ];

      rows.forEach(([label,value])=>{

        if(!value) return;

        const row =
          document.createElement('p');

        const strong =
          document.createElement('strong');

        strong.textContent = label+': ';

        row.append(

          strong,

          document.createTextNode(
            String(value)
          )
        );

        container.appendChild(row);
      });
    }

    clearPhoto();

    state.face = '';

    message('faceResult','');

    message('recommendation','');

    if($('manualFace')) {
      $('manualFace').value = '';
    }

    message(

      'summaryStatus',

      'تم اعتماد تفضيلاتك. اعرض اختيارك على البائع ليقدم لك النظارات الفعلية المناسبة.'
    );

    showScreen('summary');
  }

  function openBudget() {
    openSummary();
  }

  function clearTryon() {

    state.face = '';
    state.frameType = '';
    state.design = null;
    state.selection = null;
    state.recommendationsOpen = false;

    [

      'faceResult',
      'recommendation',
      'analysisStatus',
      'selectedFrame',
      'frameCount'

    ].forEach(id=>message(id,''));

    [

      'frameList',
      'colorOptions',
      'selection'

    ].forEach(id=>{

      if($(id)) $(id).replaceChildren();
    });

    if($('manualFace')) {
      $('manualFace').value = '';
    }

    if($('manualFacePanel')) {
      $('manualFacePanel').open = false;
    }

    document.querySelectorAll(

      '.frame-type-button'

    ).forEach(button=>{

      button.classList.remove('selected');
    });

    updateControls();
  }

  function retake() {

    stopCamera();

    clearPhoto();

    clearTryon();

    if($('cameraConsent')) {
      $('cameraConsent').checked = false;
    }

    showScreen('camera');

    updateConsent();
  }

  function resetSession() {

    stopCamera();

    clearTimeout(inactivityTimer);

    clearPhoto();

    clearTryon();

    Object.assign(state,{

      group:'',
      category:'',
      face:'',
      frameType:'',
      design:null,
      x:0,
      y:0,
      angle:0,
      baseWidth:200,
      ready:false,
      selection:null,
      recommendationsOpen:false
    });

    if($('cameraConsent')) {
      $('cameraConsent').checked = false;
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
        $('cameraConsent').checked = false;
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

  function init() {

    installFaceControl();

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
    customize,
    moveFrame,
    openBudget,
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

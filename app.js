'use strict';

const Advisor = (() => {

  const $ = id => document.getElementById(id);

  const categories = [
    {id:'optical',name:'نظارات طبية'},
    {id:'sun',name:'نظارات شمسية'}
  ];

  const state = {
    group:'',
    category:'',
    face:'',
    design:null,
    size:100,
    heightScale:1,
    x:0,
    y:0,
    angle:0,
    baseWidth:200,
    ready:false,
    selection:null
  };

  let stream = null;
  let session = 0;
  let mesh = null;
  let busy = false;
  let inactivityTimer = null;
  let currentScreen = 'welcome';

  const original = document.createElement('canvas');

  const faceNames = {
    round:'دائري',
    square:'مربع',
    oval:'بيضاوي',
    long:'طويل',
    heart:'قلبي'
  };

  const screenOrder = [
    'welcome',
    'group',
    'category',
    'camera',
    'tryon',
    'summary'
  ];

  function message(id,value) {
    const element = $(id);
    if(element) element.textContent = value;
  }

  function prepareInterface() {

    document.querySelectorAll('.brand-logo')
      .forEach(element=>{
        element.style.display = 'none';
      });

    const brand = document.querySelector('.brand');

    if(brand) brand.style.gap = '0';

    const header = document.querySelector('header');

    if(header) header.style.padding = '10px 16px';

    document.querySelectorAll('.progress-step')
      .forEach(element=>{
        if(element.textContent.includes('الميزانية')) {
          element.remove();
        }
      });

    const categoryScreen = $('screen-category');

    if(categoryScreen) {

      categoryScreen.querySelectorAll('p,small,button')
        .forEach(element=>{

          if(element.id === 'catalogStatus') return;

          const text = element.textContent;

          if(
            text.includes('المخزون') ||
            text.includes('الأسعار')
          ) {
            element.hidden = true;
            element.style.display = 'none';
          }

        });

    }

    const tryon = $('screen-tryon');

    if(tryon) {

      tryon.querySelectorAll('button')
        .forEach(button=>{

          const action =
            button.getAttribute('onclick') || '';

          if(action.includes('openBudget')) {
            button.textContent = 'اعتماد اختياري';
          }

        });

    }

    const budget = $('screen-budget');

    if(budget) {
      budget.hidden = true;
      budget.style.display = 'none';
    }

  }

  function showScreen(name) {

    if(name === 'budget') {
      name = 'summary';
    }

    if(name !== 'camera') {
      stopCamera();
    }

    currentScreen = name;

    document.querySelectorAll('.screen')
      .forEach(element=>{

        const active =
          element.id === 'screen-'+name;

        element.classList.toggle('active',active);
        element.hidden = !active;

      });

    const index = screenOrder.indexOf(name);

    document.querySelectorAll('.progress-step')
      .forEach((step,i)=>{

        step.classList.toggle('active',i===index);
        step.classList.toggle('completed',i<index);

      });

    window.scrollTo(0,0);

    renewInactivity();

  }

  function renewInactivity() {

    clearTimeout(inactivityTimer);

    if(currentScreen !== 'welcome') {

      inactivityTimer = setTimeout(
        resetSession,
        300000
      );

    }

  }

  function begin() {

    resetSession();
    showScreen('group');

  }

  function chooseGroup(group) {

    if(!FrameLibrary.groups.some(
      g=>g.id===group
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

      button.onclick = () =>
        chooseCategory(category.id);

      container.appendChild(button);

    });

  }

  function chooseCategory(category) {

    if(!categories.some(
      item=>item.id===category
    )) return;

    state.category = category;
    state.design = null;
    state.selection = null;

    showScreen('camera');

    message(
      'cameraStatus',
      'وافق على استخدام الكاميرا لبدء التجربة.'
    );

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

    message('count','');

  }

  async function startCamera() {

    const consent = $('cameraConsent');

    if(!consent || !consent.checked) {

      message(
        'cameraStatus',
        'يرجى الموافقة على استخدام الكاميرا أولاً.'
      );

      return;

    }

    stopCamera();

    const token = session;
    const video = $('video');

    if(!video) return;

    state.ready = false;

    original.width = 1;
    original.height = 1;

    message(
      'cameraStatus',
      'جاري تشغيل الكاميرا...'
    );

    try {

      if(!navigator.mediaDevices ||
         !navigator.mediaDevices.getUserMedia) {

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

      if(token !== session ||
         currentScreen !== 'camera') {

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

      if(token !== session) return;

      message(
        'cameraStatus',
        'ضع وجهك داخل الإطار وانظر مباشرة إلى الكاميرا.'
      );

    } catch(error) {

      if(token !== session) return;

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

    if(busy) return;

    const video = $('video');

    if(!stream || !video ||
       !video.videoWidth) {

      message(
        'cameraStatus',
        'شغل الكاميرا أولاً.'
      );

      return;

    }

    busy = true;

    const token = session;

    try {

      for(let i=3;i>0;i--) {

        if(token !== session) return;

        message('count',String(i));

        await wait(1000);

      }

      if(token !== session) return;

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

      state.ready = true;
      state.face = '';
      state.x = original.width*.5;
      state.y = original.height*.42;
      state.angle = 0;
      state.baseWidth = original.width*.48;
      state.size = 100;
      state.heightScale = 1;
      state.selection = null;

      stopCamera();

      showScreen('tryon');

      chooseInitialDesign();

      draw();

      await analyzeFace();

    } finally {

      busy = false;
      message('count','');

    }

  }

  function distance(a,b) {

    return Math.hypot(
      (a.x-b.x)*original.width,
      (a.y-b.y)*original.height
    );

  }

  async function analyzeFace() {

    if(!state.ready) return;

    const token = session;

    message(
      'analysisStatus',
      'جاري تحليل ملامح الوجه...'
    );

    try {

      if(typeof FaceMesh === 'undefined') {

        throw new Error('FaceMesh unavailable');

      }

      if(!mesh) {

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

      }

      let landmarks = null;

      mesh.onResults(results=>{

        landmarks =
          results.multiFaceLandmarks?.[0] ||
          null;

      });

      await mesh.send({
        image:original
      });

      if(token !== session ||
         !state.ready) return;

      if(!landmarks) {

        message(
          'analysisStatus',
          'لم يتم تحديد الوجه بوضوح. أعد التصوير أو اضبط النظارة يدوياً.'
        );

        return;

      }

      const points = landmarks;

      let left = points[468] || points[33];
      let right = points[473] || points[263];

      if(left.x > right.x) {

        [left,right] = [right,left];

      }

      const eyeDistance =
        distance(left,right);

      state.x =
        (left.x+right.x)/2*
        original.width;

      state.y =
        (left.y+right.y)/2*
        original.height;

      state.angle = Math.atan2(

        (right.y-left.y)*original.height,

        (right.x-left.x)*original.width

      );

      state.baseWidth =
        eyeDistance/.54;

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

      if(ratio>1.55) {

        state.face = 'long';

      } else if(
        foreheadWidth >
        jawWidth*1.22 &&
        jawRatio < .76
      ) {

        state.face = 'heart';

      } else if(ratio<1.30) {

        state.face =
          jawRatio>.80?'square':'round';

      } else {

        state.face = 'oval';

      }

      message(
        'faceResult',
        'شكل الوجه التقريبي: '+
        faceNames[state.face]
      );

      const recommendation =
        FrameLibrary.getRecommendation(
          state.face
        );

      message(
        'recommendation',
        recommendation.text
      );

      message(
        'analysisStatus',
        'اكتمل التحليل التقريبي للوجه.'
      );

      chooseInitialDesign();

      draw();

    } catch(error) {

      if(token !== session) return;

      message(
        'analysisStatus',
        'التحليل التلقائي غير متاح. يمكنك تجربة النظارات يدوياً.'
      );

    }

  }

  function prepareDesign(design) {

    return {

      ...design,

      lens:state.category === 'sun'
        ? 'sun'
        : 'clear'

    };

  }

  function chooseInitialDesign() {

    const designs =
      FrameLibrary.recommend(
        state.group,state.face
      );

    if(designs.length) {

      state.design =
        prepareDesign(designs[0]);

    }

    renderDesigns();
    syncControls();
    draw();

  }

  function renderDesigns() {

    const container = $('frameList');

    if(!container) return;

    container.replaceChildren();

    const material =
      $('materialFilter')?.value || '';

    const shape =
      $('shapeFilter')?.value || '';

    let designs = FrameLibrary.getDesigns({

      group:state.group,
      material,
      shape,

      includeUnisex:
        $('includeUnisex')?.checked || false

    });

    const preferred =
      FrameLibrary.getRecommendation(
        state.face
      ).shapes;

    designs.sort((a,b)=>
      Number(preferred.includes(b.shape))-
      Number(preferred.includes(a.shape))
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
      img.alt = design.name;

      img.src =
        FrameLibrary.createPreview(
          prepareDesign(design)
        );

      const title =
        document.createElement('strong');

      title.textContent = design.name;

      button.append(img,title);

      button.onclick = ()=>{

        state.design =
          prepareDesign(design);

        state.selection = null;

        syncControls();
        renderDesigns();
        draw();

      };

      container.appendChild(button);

    });

    message(
      'frameCount',
      designs.length+' تصميم افتراضي'
    );

  }

  function syncControls() {

    if(!state.design) return;

    const fields = {

      frameShape:state.design.shape,
      frameMaterial:state.design.material,
      frameColor:state.design.color,
      frameFinish:state.design.finish,
      frameLens:state.design.lens,
      frameThickness:state.design.thickness,
      frameSize:state.size,
      frameHeight:state.heightScale

    };

    Object.entries(fields)
      .forEach(([id,value])=>{

        if($(id)) $(id).value = value;

      });

    message(
      'selectedFrame',
      state.design.name
    );

  }

  function customize(key,value) {

    if(!state.design) return;

    state.selection = null;

    if(key==='size') {

      state.size = Math.max(
        70,Math.min(135,Number(value)||100)
      );

    } else if(key==='heightScale') {

      state.heightScale = Math.max(
        .7,Math.min(1.3,Number(value)||1)
      );

    } else if(key==='material') {

      const allowed =
        FrameLibrary.allowedMaterials(
          state.design.shape,state.group
        );

      if(!allowed.includes(value)) {

        message(
          'analysisStatus',
          'هذه الخامة غير مناسبة لهذا التصميم.'
        );

        syncControls();

        return;

      }

      state.design.material = value;

      const material =
        FrameLibrary.materials.find(
          m=>m.id===value
        );

      if(material) {

        state.design.thickness =
          material.thickness;

      }

    } else if(key==='shape') {

      if(!FrameLibrary.shapes.some(
        shape=>shape.id===value
      )) return;

      state.design.shape = value;

      const allowed =
        FrameLibrary.allowedMaterials(
          value,state.group
        );

      if(!allowed.includes(
        state.design.material
      )) {

        state.design.material = allowed[0];

        const material =
          FrameLibrary.materials.find(
            m=>m.id===allowed[0]
          );

        if(material) {

          state.design.thickness =
            material.thickness;

        }

      }

    } else if(key==='color') {

      state.design.color = value;

      state.design.colorName =
        FrameLibrary.colors.find(
          c=>c.value===value
        )?.name || 'لون مخصص';

    } else if(key==='thickness') {

      state.design.thickness =
        Math.max(.005,
          Math.min(.06,Number(value)||.025)
        );

    } else if(
      ['finish','lens'].includes(key)
    ) {

      state.design[key] = value;

    }

    const shape =
      FrameLibrary.shapes.find(
        s=>s.id===state.design.shape
      );

    const material =
      FrameLibrary.materials.find(
        m=>m.id===state.design.material
      );

    state.design.name =
      (shape?.name || '')+' - '+
      (material?.name || '');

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

        width:
          state.baseWidth*state.size/100,

        heightScale:state.heightScale

      });

    }

  }

  function moveFrame(dx,dy) {

    if(!state.ready) return;

    state.x += dx*original.width*.005;
    state.y += dy*original.height*.005;

    draw();

  }

  function positionFrame(event) {

    if(!state.ready) return;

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

  function openBudget() {

    openSummary();

  }

  function openSummary() {

    if(!state.design ||
       !state.group ||
       !state.category ||
       currentScreen !== 'tryon') return;

    const group =
      FrameLibrary.groups.find(
        g=>g.id===state.group
      );

    const category =
      categories.find(
        c=>c.id===state.category
      );

    const shape =
      FrameLibrary.shapes.find(
        s=>s.id===state.design.shape
      );

    const material =
      FrameLibrary.materials.find(
        m=>m.id===state.design.material
      );

    const lens =
      FrameLibrary.lenses.find(
        l=>l.id===state.design.lens
      );

    const finish =
      FrameLibrary.finishes.find(
        f=>f.id===state.design.finish
      );

    state.selection = {

      branch:'غرناطة',

      group:state.group,
      groupName:group?.name || '',

      category:state.category,
      categoryName:category?.name || '',

      face:state.face,
      faceName:faceNames[state.face] || '',

      shape:state.design.shape,
      shapeName:shape?.name || '',

      material:state.design.material,
      materialName:material?.name || '',

      color:state.design.color,
      colorName:state.design.colorName,

      finish:state.design.finish,
      lens:state.design.lens,
      thickness:state.design.thickness,

      size:state.size,
      heightScale:state.heightScale,

      virtual:true,
      stockVerified:false,
      submitted:false,

      createdAt:new Date().toISOString()

    };

    showScreen('summary');

    const container = $('selection');

    if(container) {

      container.replaceChildren();

      const preview =
        document.createElement('img');

      preview.src =
        FrameLibrary.createPreview(
          state.design
        );

      preview.alt =
        'التصميم الافتراضي المختار';

      preview.style.width = '100%';
      preview.style.maxWidth = '360px';
      preview.style.display = 'block';
      preview.style.margin = '0 auto 20px';

      container.appendChild(preview);

      const rows = [

        ['الفرع','غرناطة'],

        ['الفئة',group?.name],

        ['نوع النظارة',category?.name],

        ['شكل الوجه التقريبي',
          faceNames[state.face]],

        ['شكل الإطار',shape?.name],

        ['الخامة',material?.name],

        ['اللون',state.design.colorName],

        ['التشطيب',finish?.name],

        ['العدسات',lens?.name],

        ['الحجم الافتراضي',
          state.size+'%']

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

    message(
      'summaryStatus',
      'تم اعتماد تفضيلاتك بنجاح. توجه إلى البائع ليقدم لك النظارات الفعلية الأقرب لاختيارك. يؤكد البائع التوفر والمقاس والسعر. لم يتم إرسال طلب إلكتروني بعد.'
    );

    clearPhoto();

  }

  function clearPhoto() {

    state.ready = false;

    original.width = 1;
    original.height = 1;

    const canvas = $('photo');

    if(canvas) {

      canvas.width = 1;
      canvas.height = 1;

    }

  }

  function retake() {

    clearPhoto();

    state.face = '';
    state.selection = null;

    message('faceResult','');
    message('recommendation','');
    message('analysisStatus','');

    showScreen('camera');

    if($('cameraConsent')) {

      $('cameraConsent').checked = false;

    }

    message(
      'cameraStatus',
      'وافق على استخدام الكاميرا لبدء التجربة.'
    );

  }

  function resetSession() {

    stopCamera();

    clearTimeout(inactivityTimer);

    clearPhoto();

    if(mesh) {

      const oldMesh = mesh;

      mesh = null;

      Promise.resolve()
        .then(()=>oldMesh.close())
        .catch(()=>{});

    }

    Object.assign(state,{

      group:'',
      category:'',
      face:'',
      design:null,
      size:100,
      heightScale:1,
      x:0,
      y:0,
      angle:0,
      baseWidth:200,
      ready:false,
      selection:null

    });

    if($('cameraConsent')) {

      $('cameraConsent').checked = false;

    }

    [
      'selection',
      'frameList',
      'budgetList',
      'categoryList'
    ].forEach(id=>{

      if($(id)) $(id).replaceChildren();

    });

    [
      'faceResult',
      'recommendation',
      'analysisStatus',
      'cameraStatus',
      'summaryStatus',
      'selectedFrame',
      'frameCount'
    ].forEach(id=>message(id,''));

    [
      'materialFilter',
      'shapeFilter'
    ].forEach(id=>{

      if($(id)) $(id).value = '';

    });

    if($('includeUnisex')) {

      $('includeUnisex').checked = false;

    }

    showScreen('welcome');

  }

  function back() {

    if(currentScreen==='group') {

      resetSession();

    } else if(currentScreen==='category') {

      showScreen('group');

    } else if(currentScreen==='camera') {

      showScreen('category');
      loadCategories();

    } else if(currentScreen==='tryon') {

      retake();

    } else if(currentScreen==='summary') {

      retake();

    }

  }

  function init() {

    prepareInterface();

    const photo = $('photo');

    if(photo) {

      photo.addEventListener(
        'click',positionFrame
      );

    }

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

        if(document.hidden) {

          resetSession();

        }

      }
    );

    showScreen('welcome');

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

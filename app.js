'use strict';

const Advisor = (() => {

  const $ = id => document.getElementById(id);

  const state = {
    group:'',
    category:'',
    face:'',
    design:null,
    budgetMin:null,
    budgetMax:null,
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
    'budget',
    'summary'
  ];

  function message(id,value) {

    const element = $(id);

    if(element) {
      element.textContent = value;
    }

  }

  function showScreen(name) {

    if(name !== 'camera') {
      stopCamera();
    }

    currentScreen = name;

    document.querySelectorAll('.screen')
      .forEach(element => {

        const active =
          element.id === 'screen-'+name;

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
    state.budgetMin = null;
    state.budgetMax = null;

    showScreen('category');
    loadCategories();

  }

  async function loadCategories() {

    const container = $('categoryList');

    if(!container) return;

    const selectedGroup = state.group;

    container.replaceChildren();

    message(
      'catalogStatus',
      'جاري التحقق من مخزون فرع غرناطة...'
    );

    const result = await Inventory.load();

    if(state.group !== selectedGroup ||
       currentScreen !== 'category') return;

    if(!result.connected) {

      message(
        'catalogStatus',
        'تعذر الاتصال بالمخزون. يمكنك إعادة المحاولة.'
      );

      return;

    }

    const categories =
      Inventory.getCategories(state.group);

    message(
      'catalogStatus',
      categories.length ?
      'اختر نوع النظارة التي تبحث عنها' :
      'لا توجد مجموعات متاحة حالياً.'
    );

    categories.forEach(category=>{

      const button =
        document.createElement('button');

      button.type = 'button';
      button.className = 'category-card';

      const title =
        document.createElement('strong');

      title.textContent = category.name;

      const price =
        document.createElement('span');

      price.className = 'price';

      price.textContent =
        'تبدأ من '+
        Inventory.formatPrice(
          category.minPrice
        );

      button.append(title,price);

      button.onclick = () =>
        chooseCategory(category.id);

      container.appendChild(button);

    });

  }

  function chooseCategory(category) {

    state.category = category;
    state.budgetMin = null;
    state.budgetMax = null;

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

      const ctx =
        original.getContext('2d');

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

  function chooseInitialDesign() {

    const designs =
      FrameLibrary.recommend(
        state.group,state.face
      );

    if(designs.length) {

      state.design = {...designs[0]};

      if(state.category === 'sun' ||
         state.category === 'sport') {

        state.design.lens = 'sun';

      }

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
        FrameLibrary.createPreview(design);

      const title =
        document.createElement('strong');

      title.textContent = design.name;

      button.append(img,title);

      button.onclick = ()=>{

        state.design = {...design};

        if(state.category==='sun' ||
           state.category==='sport') {

          state.design.lens = 'sun';

        }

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

      state.design.shape = value;

      const allowed =
        FrameLibrary.allowedMaterials(
          value,state.group
        );

      if(!allowed.includes(
        state.design.material
      )) {

        state.design.material = allowed[0];

        state.design.thickness =
          FrameLibrary.materials.find(
            m=>m.id===allowed[0]
          ).thickness;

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

    state.x += dx*original.width*.005;
    state.y += dy*original.height*.005;

    draw();

  }

  function positionFrame(event) {

    if(!state.ready) return;

    const canvas = $('photo');

    const rect =
      canvas.getBoundingClientRect();

    state.x =
      (event.clientX-rect.left)*
      canvas.width/rect.width;

    state.y =
      (event.clientY-rect.top)*
      canvas.height/rect.height;

    draw();

  }

  async function openBudget() {

    if(!state.design) return;

    showScreen('budget');

    const container = $('budgetList');

    if(!container) return;

    container.replaceChildren();

    message(
      'budgetStatus',
      'جاري تحديث الأسعار المتاحة...'
    );

    const token = session;

    const result = await Inventory.load();

    if(token!==session ||
       currentScreen!=='budget') return;

    if(!result.connected) {

      message(
        'budgetStatus',
        'تعذر التحقق من الأسعار. أعد المحاولة.'
      );

      return;

    }

    const budgets =
      Inventory.getBudgetOptions(
        state.category
      );

    message(
      'budgetStatus',
      budgets.length ?
      'اختر الميزانية المناسبة لك.' :
      'لا توجد أسعار متاحة لهذه الفئة حالياً.'
    );

    budgets.forEach(budget=>{

      const button =
        document.createElement('button');

      button.type = 'button';
      button.className = 'category-card';

      const title =
        document.createElement('strong');

      title.textContent = budget.name;

      const price =
        document.createElement('span');

      price.className = 'price';

      price.textContent =
        budget.max===null ?

        'من '+Inventory.formatPrice(
          budget.min
        ) :

        budget.min===0 ?

        'حتى '+Inventory.formatPrice(
          budget.max
        ) :

        Inventory.formatPrice(budget.min)+
        ' - '+
        Inventory.formatPrice(budget.max);

      button.append(title,price);

      button.onclick = ()=>{

        state.budgetMin = budget.min;
        state.budgetMax = budget.max;

        openSummary();

      };

      container.appendChild(button);

    });

  }

  async function openSummary() {

    const token = session;

    const result = await Inventory.load();

    if(token!==session ||
       currentScreen!=='budget') return;

    if(!result.connected) {

      message(
        'budgetStatus',
        'تعذر التحقق من المخزون.'
      );

      return;

    }

    const check = Inventory.checkBudget(

      state.category,
      state.budgetMin,
      state.budgetMax

    );

    if(!check.available) {

      message(
        'budgetStatus',
        check.message
      );

      return;

    }

    state.selection =
      Inventory.createSelection({

        ...state.design,

        group:state.group,
        category:state.category,

        size:state.size,

        budgetMin:state.budgetMin,
        budgetMax:state.budgetMax

      });

    showScreen('summary');

    const container = $('selection');

    if(!container) return;

    container.replaceChildren();

    const group =
      FrameLibrary.groups.find(
        g=>g.id===state.group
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

    const rows = [

      ['الفرع','غرناطة'],

      ['الفئة',group?.name],

      ['نوع النظارة',
        state.selection.categoryName],

      ['شكل الإطار',shape?.name],

      ['الخامة',material?.name],

      ['اللون',state.design.colorName],

      ['التشطيب',finish?.name],

      ['العدسات',lens?.name],

      ['الحجم الافتراضي',
        state.size+'%'],

      ['الميزانية',

        state.budgetMax===null ?

        'من '+Inventory.formatPrice(
          state.budgetMin
        ) :

        Inventory.formatPrice(
          state.budgetMin
        )+' - '+
        Inventory.formatPrice(
          state.budgetMax
        )

      ]

    ];

    rows.forEach(([label,value])=>{

      const row =
        document.createElement('p');

      const strong =
        document.createElement('strong');

      strong.textContent = label+': ';

      row.append(
        strong,
        document.createTextNode(
          String(value || '')
        )
      );

      container.appendChild(row);

    });

    message(
      'summaryStatus',
      'تم تجهيز تفضيلاتك. اعرضها على البائع ليقدم لك النظارات الفعلية المناسبة. لم يتم إرسال طلب إلكتروني بعد.'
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

    showScreen('camera');

    if($('cameraConsent')) {

      $('cameraConsent').checked = false;

    }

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
      budgetMin:null,
      budgetMax:null,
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

    } else if(currentScreen==='budget') {

      showScreen('tryon');
      draw();

    } else if(currentScreen==='summary') {

      retake();

    }

  }

  function init() {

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

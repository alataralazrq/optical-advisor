
'use strict';

const FrameLibrary = (() => {

  const groups = [
    {id:'men',name:'رجالي'},
    {id:'women',name:'نسائي'},
    {id:'boys',name:'أطفال - أولاد'},
    {id:'girls',name:'أطفال - بنات'}
  ];

  const shapes = [
    ['rectangle','مستطيل',.64],
    ['square','مربع',.88],
    ['round','دائري',1],
    ['oval','بيضاوي',.70],
    ['aviator','طيار',.91],
    ['hexagon','سداسي',.83],
    ['octagon','ثماني',.87],
    ['oversized','مربع كبير',1.02],
    ['catEye','كات آي',.78],
    ['butterfly','فراشة',.94],
    ['narrow','مستطيل نحيف',.48],
    ['diamond','ألماسي',.87],
    ['heart','قلبي',.86],
    ['geometric','هندسي',.85],
    ['trapezoid','شبه منحرف',.76],
    ['pentagon','خماسي',.88],
    ['wayfarer','وايفارير',.82],
    ['panto','بانتو',.94],
    ['navigator','نافيجيتور',.82],
    ['browline','براولاين',.79],
    ['shield','ماسك',.83],
    ['sport','رياضي',.62],
    ['rimless','بدون إطار',.72],
    ['half','نصف إطار',.75]
  ].map(([id,name,ratio])=>({
    id,name,ratio
  }));

  const materials = [
    {id:'acetate',name:'أسيتات',thickness:.025},
    {id:'plastic',name:'بلاستيك',thickness:.027},
    {id:'metal',name:'معدن',thickness:.009},
    {id:'titanium',name:'تيتانيوم',thickness:.007},
    {id:'mixed',name:'مختلط',thickness:.017},
    {id:'flexible',name:'مرن',thickness:.028}
  ];

  const colors = [
    ['أسود','#151515'],
    ['هافانا','#704126'],
    ['بني شوكولاتة','#503126'],
    ['كحلي','#192D49'],
    ['شفاف','#E4E4E0'],
    ['رمادي شفاف','#92999E'],
    ['شامبين','#D6BC98'],
    ['ذهبي','#C7A052'],
    ['فضي','#C1C5CA'],
    ['رمادي تيتانيوم','#60666C'],
    ['روز جولد','#C48F82'],
    ['برونزي','#92724F'],
    ['ذهبي مطفي','#AF965F'],
    ['بيج','#CDB69C'],
    ['عاجي','#F0E7D6'],
    ['وردي شفاف','#DDB0B9'],
    ['عنابي','#702238'],
    ['زيتي','#666B48'],
    ['موكا','#967765'],
    ['بنفسجي هادئ','#A99AB9'],
    ['أزرق','#426C9C']
  ].map(([name,value])=>({name,value}));

  const thicknesses = [
    {name:'رفيع',value:.009},
    {name:'متوسط',value:.019},
    {name:'عريض',value:.030}
  ];

  const finishes = [
    {id:'glossy',name:'لامع'},
    {id:'matte',name:'مطفي'},
    {id:'clear',name:'شفاف'},
    {id:'tortoise',name:'هافانا'}
  ];

  const lensColors = [
    ['black','أسود صريح','#101010',false],
    ['blackGradient','أسود متدرج','#101010',true],
    ['brown','بني صريح','#62422D',false],
    ['brownGradient','بني متدرج','#50301C',true],
    ['gray','رمادي صريح','#52565B',false],
    ['grayGradient','رمادي متدرج','#41464B',true],
    ['honey','عسلي','#AD7B49',false],
    ['honeyGradient','عسلي متدرج','#946032',true],
    ['pinkGradient','وردي متدرج','#85556B',true],
    ['purpleGradient','بنفسجي متدرج','#574164',true],
    ['blueGradient','أزرق متدرج','#3C557B',true],
    ['green','أخضر G15','#394D43',false],
    ['wineGradient','عنابي متدرج','#662238',true],
    ['champagne','شامبين فاتح','#DDC4A0',false],
    ['roseBrown','بني وردي متدرج','#684638',true],
    ['blueGray','رمادي أزرق','#647A91',false]
  ].map(([id,name,value,gradient])=>({
    id,name,value,gradient
  }));

  const lenses = [
    {id:'clear',name:'شفافة'},
    {id:'sun',name:'شمسية'},
    {id:'gradient',name:'متدرجة'},
    ...lensColors
  ];

  const styles = [
    {id:'classic',name:'كلاسيكي'},
    {id:'modern',name:'عصري'},
    {id:'sport',name:'رياضي'},
    {id:'luxury',name:'فاخر'}
  ];

  const frameTypes = {
    plastic:'بلاستيك',
    metal:'معدن',
    rimless:'ريملس',
    half:'هاف فريم'
  };

  const recommendations = {
    round:{
      shapes:[
        'rectangle','square','narrow',
        'hexagon','wayfarer','catEye',
        'navigator','geometric'
      ],
      text:'الأشكال ذات الزوايا تضيف توازناً للوجه.'
    },
    square:{
      shapes:[
        'round','oval','panto',
        'aviator','butterfly','heart'
      ],
      text:'الأشكال الناعمة توازن حدة الملامح.'
    },
    oval:{
      shapes:[
        'square','rectangle','aviator',
        'hexagon','catEye','oversized',
        'butterfly','octagon'
      ],
      text:'الوجه البيضاوي يناسب أشكالاً متنوعة.'
    },
    long:{
      shapes:[
        'oversized','square','aviator',
        'butterfly','navigator','shield'
      ],
      text:'العدسات المرتفعة تساعد على توازن الوجه.'
    },
    heart:{
      shapes:[
        'oval','round','panto',
        'aviator','butterfly','catEye'
      ],
      text:'الأشكال الخفيفة والناعمة تناسب الملامح.'
    }
  };

  function getRecommendation(face) {
    return recommendations[face] || {
      shapes:['square','rectangle','round','oval'],
      text:'اختر التصميم المناسب لذوقك.'
    };
  }

  function allowedMaterials(shape,group) {

    if(shape==='rimless' || shape==='half') {
      return ['metal','titanium','mixed'];
    }

    return [
      'acetate','plastic','metal',
      'titanium','mixed','flexible'
    ];
  }

  function getColors(type,group,category) {

    const femaleSun =
      group==='women' && category==='sun';

    let indexes;

    if(type==='plastic') {

      indexes = femaleSun
        ? [0,1,2,6,13,14,15,16,5,17,18,19,4]
        : [0,1,2,3,4,5,6];

    } else {

      indexes = type==='rimless'
        ? [7,8,10,0,9,6,11,12]
        : [7,8,0,9,10,11];
    }

    if(group==='boys') {
      indexes = type==='plastic'
        ? [0,3,5,20]
        : [0,8,9];
    }

    if(group==='girls') {
      indexes = type==='plastic'
        ? [0,4,15,19,6]
        : [10,8,7,0];
    }

    return indexes.map(i=>colors[i]);
  }

  function getLensColors(group,type) {

    if(group==='women' || type==='rimless') {
      return lensColors;
    }

    return lensColors.filter(item=>
      [
        'black','blackGradient',
        'brown','brownGradient',
        'gray','grayGradient','green'
      ].includes(item.id)
    );
  }

  // Each entry is a separately defined model.
  // Shape, proportion, rim depth and construction.

  const baseCollections = {

    plastic:[
      ['square','كلاسيك',1,.026],
      ['square','فاخر',1.10,.037],
      ['square','ناعم',.90,.020],
      ['rectangle','كلاسيك',1,.024],
      ['rectangle','رفيع',.84,.018],
      ['aviator','ريترو',1,.029],
      ['aviator','جسر مزدوج',.91,.024],
      ['round','كلاسيك',1,.024],
      ['oval','ناعم',1,.021],
      ['hexagon','عصري',1,.023]
    ],

    metal:[
      ['aviator','كلاسيك',1,.009],
      ['aviator','فاخر',1.08,.013],
      ['aviator','رفيع',.88,.007],
      ['square','كلاسيك',1,.009],
      ['square','تيتانيوم',.92,.006],
      ['rectangle','كلاسيك',1,.008],
      ['rectangle','رفيع',.85,.006],
      ['round','كلاسيك',1,.008],
      ['hexagon','هندسي',1,.008],
      ['octagon','فاخر',1,.009]
    ],

    rimless:[
      ['rectangle','كلاسيك',1,.008],
      ['rectangle','ناعم',1.12,.008],
      ['rectangle','نحيف',.78,.008],
      ['square','كلاسيك',1,.008],
      ['square','كبير',1.12,.009],
      ['square','ناعم',.90,.007],
      ['round','كلاسيك',1,.008],
      ['oval','ناعم',1,.007],
      ['oval','عريض',.86,.008],
      ['aviator','كلاسيك',1,.010],
      ['hexagon','هندسي',1,.008],
      ['hexagon','ناعم',.91,.008],
      ['octagon','فاخر',1,.008],
      ['pentagon','عصري',1,.008],
      ['diamond','ألماسي',1,.009],
      ['geometric','هندسي',1,.008],
      ['trapezoid','فاخر',1,.008],
      ['navigator','كلاسيك',1,.010],
      ['panto','ناعم',1,.008],
      ['narrow','ريترو',1,.008]
    ],

    half:[
      ['rectangle','كلاسيك',1,.012],
      ['rectangle','رفيع',.85,.009],
      ['rectangle','فاخر',1.12,.017],
      ['square','كلاسيك',1,.012],
      ['square','ناعم',.90,.010],
      ['square','عريض',1.10,.016],
      ['aviator','عصري',1,.011],
      ['round','ناعم',1,.010],
      ['oval','كلاسيك',1,.010],
      ['hexagon','هندسي',1,.012]
    ]
  };

  const femaleSunCollections = {

    plastic:[
      ['catEye','كلاسيك',1,.030],
      ['catEye','فاخر',1.10,.038],
      ['catEye','نحيف',.80,.026],
      ['butterfly','كلاسيك',1,.031],
      ['butterfly','كبير',1.15,.038],
      ['oversized','فاخر',1,.038],
      ['oversized','ناعم',.90,.028],
      ['square','كبير',1.12,.032],
      ['square','ريترو',.94,.036],
      ['narrow','عصري',1,.026],
      ['narrow','فاخر',.85,.032],
      ['oval','ريترو',1,.027],
      ['oval','ناعم',.88,.020],
      ['round','كبير',1.05,.029],
      ['aviator','ريترو',1,.029],
      ['hexagon','عصري',1,.027],
      ['octagon','فاخر',1,.030],
      ['geometric','مميز',1,.030],
      ['heart','عصري',1,.026],
      ['shield','فاخر',1,.026]
    ],

    metal:[
      ['aviator','ذهبي',1,.009],
      ['aviator','كبير',1.12,.012],
      ['aviator','رفيع',.88,.007],
      ['round','كبير',1,.008],
      ['oval','ريترو',1,.008],
      ['square','فاخر',1.10,.011],
      ['square','ناعم',.90,.007],
      ['hexagon','هندسي',1,.009],
      ['octagon','فاخر',1,.009],
      ['catEye','ناعم',1,.009],
      ['catEye','فاخر',1.12,.013],
      ['butterfly','كبير',1,.011],
      ['geometric','عصري',1,.010],
      ['diamond','ألماسي',1,.009],
      ['navigator','فاخر',1,.012]
    ],

    rimless:[
      ['rectangle','كلاسيك',1,.008],
      ['rectangle','فاخر',1.12,.009],
      ['rectangle','كريستال',.90,.009],
      ['narrow','ريترو',1,.008],
      ['narrow','كريستال',.85,.009],
      ['square','كبير',1.15,.009],
      ['square','ناعم',.90,.008],
      ['square','كريستال',1.02,.009],
      ['oversized','فاخر',1,.010],
      ['round','كلاسيك',1,.008],
      ['round','كبير',1.12,.009],
      ['oval','ريترو',1,.008],
      ['oval','كريستال',.90,.009],
      ['aviator','كلاسيك',1,.010],
      ['aviator','فاخر',1.12,.012],
      ['hexagon','هندسي',1,.009],
      ['hexagon','كريستال',.90,.009],
      ['octagon','فاخر',1,.009],
      ['octagon','كريستال',1.10,.010],
      ['catEye','كلاسيك',1,.009],
      ['catEye','فاخر',1.12,.010],
      ['catEye','نحيف',.82,.009],
      ['butterfly','كلاسيك',1,.009],
      ['butterfly','كبير',1.15,.011],
      ['diamond','ألماسي',1,.009],
      ['heart','عصري',1,.009],
      ['geometric','كريستال',1,.009],
      ['trapezoid','فاخر',1,.009],
      ['pentagon','عصري',1,.009],
      ['shield','ماسك فاخر',1,.010]
    ],

    half:[
      ['catEye','كلاسيك',1,.016],
      ['catEye','فاخر',1.12,.022],
      ['butterfly','كبير',1,.018],
      ['square','كبير',1.10,.018],
      ['oversized','فاخر',1,.022],
      ['aviator','عصري',1,.012],
      ['oval','ناعم',1,.013],
      ['hexagon','هندسي',1,.014],
      ['octagon','فاخر',1,.015],
      ['rectangle','ريترو',.90,.015]
    ]
  };

  const designs = [];

  function buildCollection(collection,special) {

    Object.entries(collection)
      .forEach(([type,models])=>{

        models.forEach((model,i)=>{

          const [
            shape,variant,ratio,thickness
          ] = model;

          const palette = getColors(
            type,
            special?'women':'men',
            special?'sun':'optical'
          );

          const color = palette[
            i%palette.length
          ];

          const material =
            type==='plastic'
              ? 'acetate'
              : 'metal';

          const info = shapes.find(
            s=>s.id===shape
          );

          designs.push({

            id:
              (special?'ws':'base')+
              '-'+type+'-'+(i+1),

            group:special?'women':'unisex',

            collection:
              special?'womenSun':'base',

            name:
              info.name+' '+variant,

            shape,

            frameType:type,

            material,

            variant,

            proportion:ratio,

            thickness,

            color:color.value,

            colorName:color.name,

            finish:
              color.name==='هافانا'
                ? 'tortoise'
                : 'glossy',

            lens:special?'sun':'clear',

            lensColor:'blackGradient',

            bevel:
              variant.includes('كريستال') ||
              variant.includes('ألماسي'),

            doubleBridge:
              shape==='aviator' ||
              shape==='navigator',

            style:
              variant.includes('فاخر')
                ? 'luxury'
                : 'modern',

            sizeClass:'adult',

            virtual:true
          });
        });
      });
  }

  buildCollection(baseCollections,false);

  buildCollection(femaleSunCollections,true);

  function getDesigns(filters={}) {

    return designs.filter(d=>{

      if(d.collection==='womenSun' &&
         !(filters.group==='women' &&
           filters.category==='sun')) {
        return false;
      }

      if(filters.material &&
         d.material!==filters.material) {
        return false;
      }

      if(filters.frameType &&
         d.frameType!==filters.frameType) {
        return false;
      }

      if(filters.shape &&
         d.shape!==filters.shape) {
        return false;
      }

      if(filters.style &&
         d.style!==filters.style) {
        return false;
      }

      return true;

    }).map(d=>({...d}));
  }

  function recommend(group,face,material,category) {

    const preferred =
      getRecommendation(face).shapes;

    return getDesigns({
      group,material,category
    }).sort((a,b)=>

      Number(preferred.includes(b.shape))-

      Number(preferred.includes(a.shape))
    );
  }

  function rgb(hex) {

    const safe =
      /^#[0-9a-f]{6}$/i.test(hex||'')
        ? hex
        : '#151515';

    const n = parseInt(safe.slice(1),16);

    return [
      n>>16,
      (n>>8)&255,
      n&255
    ];
  }

  function shade(hex,amount) {

    const values = rgb(hex).map(v=>
      Math.max(0,Math.min(255,v+amount))
    );

    return `rgb(${values.join(',')})`;
  }

  function rgba(hex,alpha) {

    return `rgba(${rgb(hex).join(',')},${alpha})`;
  }

  function polygon(ctx,points,w,h) {

    points.forEach(([x,y],i)=>{

      if(i===0) ctx.moveTo(x*w,y*h);

      else ctx.lineTo(x*w,y*h);
    });

    ctx.closePath();
  }

  function lensPath(ctx,shape,w,h,side=1) {

    ctx.beginPath();

    switch(shape) {

      case 'round':
      case 'oval':

        ctx.ellipse(
          0,0,w/2,h/2,0,0,Math.PI*2
        );

        break;

      case 'aviator':

        ctx.moveTo(-w*.49,-h*.38);

        ctx.bezierCurveTo(
          -w*.22,-h*.52,
          w*.27,-h*.52,
          w*.48,-h*.32
        );

        ctx.bezierCurveTo(
          w*.57,h*.10,
          w*.28,h*.51,
          -w*.04,h*.49
        );

        ctx.bezierCurveTo(
          -w*.37,h*.47,
          -w*.52,h*.05,
          -w*.49,-h*.38
        );

        ctx.closePath();

        break;

      case 'hexagon':

        polygon(ctx,[
          [-.29,-.5],[.29,-.5],
          [.5,0],[.29,.5],
          [-.29,.5],[-.5,0]
        ],w,h);

        break;

      case 'octagon':

        polygon(ctx,[
          [-.29,-.5],[.29,-.5],
          [.5,-.28],[.5,.28],
          [.29,.5],[-.29,.5],
          [-.5,.28],[-.5,-.28]
        ],w,h);

        break;

      case 'pentagon':

        polygon(ctx,[
          [-.5,-.36],[.22,-.5],
          [.5,-.05],[.24,.5],
          [-.37,.38]
        ],w,h);

        break;

      case 'diamond':

        polygon(ctx,[
          [0,-.5],[.5,-.08],
          [.32,.32],[0,.5],
          [-.5,.02]
        ],w,h);

        break;

      case 'geometric':

        polygon(ctx,[
          [-.48,-.32],[.18,-.5],
          [.5,-.28],[.44,.24],
          [.13,.5],[-.42,.34]
        ],w,h);

        break;

      case 'trapezoid':
      case 'wayfarer':

        ctx.moveTo(-w*.48,-h*.44);

        ctx.quadraticCurveTo(
          0,-h*.53,w*.48,-h*.44
        );

        ctx.lineTo(w*.36,h*.32);

        ctx.quadraticCurveTo(
          0,h*.58,-w*.36,h*.32
        );

        ctx.closePath();

        break;

      case 'catEye':

        ctx.moveTo(-w*.48,-h*.12);

        ctx.bezierCurveTo(
          -w*.35,-h*.42,
          w*.12,-h*.34,
          w*.51,-h*.53
        );

        ctx.bezierCurveTo(
          w*.48,h*.05,
          w*.22,h*.51,
          -w*.10,h*.46
        );

        ctx.bezierCurveTo(
          -w*.38,h*.42,
          -w*.49,h*.14,
          -w*.48,-h*.12
        );

        ctx.closePath();

        break;

      case 'butterfly':

        ctx.moveTo(-w*.45,-h*.14);

        ctx.bezierCurveTo(
          -w*.22,-h*.46,
          w*.28,-h*.59,
          w*.48,-h*.40
        );

        ctx.bezierCurveTo(
          w*.62,h*.10,
          w*.30,h*.55,
          -w*.05,h*.46
        );

        ctx.bezierCurveTo(
          -w*.36,h*.40,
          -w*.52,h*.08,
          -w*.45,-h*.14
        );

        ctx.closePath();

        break;

      case 'heart':

        ctx.moveTo(0,-h*.23);

        ctx.bezierCurveTo(
          -w*.55,-h*.85,
          -w*.72,-h*.04,
          0,h*.50
        );

        ctx.bezierCurveTo(
          w*.72,-h*.04,
          w*.55,-h*.85,
          0,-h*.23
        );

        ctx.closePath();

        break;

      case 'panto':

        ctx.moveTo(-w*.48,-h*.19);

        ctx.quadraticCurveTo(
          0,-h*.76,w*.48,-h*.19
        );

        ctx.bezierCurveTo(
          w*.59,h*.64,
          -w*.59,h*.64,
          -w*.48,-h*.19
        );

        ctx.closePath();

        break;

      default: {

        const radius = Math.min(w,h)*(
          shape==='square'?.13:
          shape==='navigator'?.09:
          shape==='oversized'?.18:
          shape==='narrow'?.12:.15
        );

        ctx.roundRect(
          -w/2,-h/2,w,h,radius
        );
      }
    }
  }

  function metalGradient(ctx,color,h) {

    const g = ctx.createLinearGradient(
      0,-h/2,0,h/2
    );

    g.addColorStop(0,shade(color,-28));
    g.addColorStop(.12,shade(color,95));
    g.addColorStop(.25,shade(color,38));
    g.addColorStop(.44,color);
    g.addColorStop(.62,shade(color,-40));
    g.addColorStop(.82,shade(color,50));
    g.addColorStop(1,shade(color,-18));

    return g;
  }

  function plasticGradient(ctx,color,h) {

    const g = ctx.createLinearGradient(
      0,-h/2,0,h/2
    );

    g.addColorStop(0,shade(color,50));
    g.addColorStop(.15,shade(color,15));
    g.addColorStop(.45,color);
    g.addColorStop(.80,shade(color,-22));
    g.addColorStop(1,shade(color,18));

    return g;
  }

  function lensGradient(ctx,o,h) {

    const g = ctx.createLinearGradient(
      0,-h/2,0,h/2
    );

    if(!o.lens || o.lens==='clear') {

      g.addColorStop(0,'rgba(205,230,245,.045)');
      g.addColorStop(.5,'rgba(255,255,255,.008)');
      g.addColorStop(1,'rgba(180,210,230,.035)');

      return g;
    }

    const key = o.lensColor || (
      o.lens==='gradient'
        ? 'blackGradient'
        : o.lens==='sun'
          ? 'black'
          : o.lens
    );

    const color = lensColors.find(
      item=>item.id===key
    ) || lensColors[0];

    g.addColorStop(
      0,rgba(color.value,.94)
    );

    g.addColorStop(
      .36,rgba(
        color.value,
        color.gradient?.78:.90
      )
    );

    g.addColorStop(
      1,rgba(
        color.value,
        color.gradient?.12:.84
      )
    );

    return g;
  }

  function draw(ctx,o={}) {

    let shape = o.shape || 'rectangle';

    const type = o.frameType || (

      shape==='rimless'?'rimless':

      shape==='half'?'half':

      ['metal','titanium'].includes(o.material)
        ? 'metal'
        : 'plastic'
    );

    if(['rimless','half'].includes(shape)) {
      shape='rectangle';
    }

    const info = shapes.find(
      s=>s.id===shape
    ) || shapes[0];

    const color =
      /^#[0-9a-f]{6}$/i.test(o.color||'')
        ? o.color
        : '#151515';

    const total = Math.max(
      20,Number(o.width)||200
    );

    const w = total*.425;
    const d = total*.54;

    const h = w*info.ratio*
      (Number(o.proportion)||1)*
      (Number(o.heightScale)||1);

    const line = Math.max(
      .7,total*(
        Number(o.thickness) ||
        (type==='plastic'?.026:.009)
      )
    );

    const isPlastic = type==='plastic';

    ctx.save();

    ctx.translate(
      Number(o.x)||0,
      Number(o.y)||0
    );

    ctx.rotate(Number(o.angle)||0);

    ctx.lineJoin='round';
    ctx.lineCap='round';

    const finish = isPlastic
      ? plasticGradient(ctx,color,h)
      : metalGradient(ctx,color,h);

    // Single-piece shield lens.

    if(shape==='shield') {

      ctx.beginPath();

      ctx.moveTo(-total*.48,-h*.43);

      ctx.quadraticCurveTo(
        0,-h*.61,total*.48,-h*.43
      );

      ctx.bezierCurveTo(
        total*.49,h*.40,
        total*.22,h*.54,
        total*.07,h*.27
      );

      ctx.quadraticCurveTo(
        0,-h*.03,-total*.07,h*.27
      );

      ctx.bezierCurveTo(
        -total*.22,h*.54,
        -total*.49,h*.40,
        -total*.48,-h*.43
      );

      ctx.closePath();

      ctx.fillStyle=lensGradient(ctx,o,h);
      ctx.fill();

      ctx.strokeStyle=
        type==='rimless'
          ? 'rgba(210,225,235,.7)'
          : finish;

      ctx.lineWidth=
        type==='rimless'
          ? total*.004
          : line;

      ctx.stroke();

      ctx.restore();

      return;
    }

    // Temples and hinge construction.

    for(const side of [-1,1]) {

      ctx.strokeStyle=shade(color,-30);

      ctx.lineWidth=Math.max(
        1,line*.85
      );

      ctx.beginPath();

      ctx.moveTo(
        side*(d/2+w*.46),-h*.24
      );

      ctx.quadraticCurveTo(
        side*total*.51,-h*.29,
        side*total*.54,-h*.16
      );

      ctx.stroke();
    }

    for(const side of [-1,1]) {

      ctx.save();

      ctx.translate(side*d/2,0);

      // Mirror asymmetric lens shapes.

      ctx.scale(side,1);

      lensPath(ctx,shape,w,h,side);

      ctx.fillStyle=lensGradient(ctx,o,h);

      ctx.fill();

      if(type==='rimless') {

        // Polished transparent lens edge.

        ctx.strokeStyle=
          'rgba(45,65,80,.24)';

        ctx.lineWidth=total*.005;

        ctx.stroke();

        ctx.strokeStyle=
          'rgba(235,247,255,.80)';

        ctx.lineWidth=total*.0025;

        ctx.stroke();

        if(o.bevel) {

          ctx.save();

          ctx.scale(.965,.955);

          lensPath(ctx,shape,w,h,side);

          ctx.strokeStyle=
            'rgba(255,255,255,.62)';

          ctx.lineWidth=total*.004;

          ctx.stroke();

          ctx.restore();
        }

      } else if(type==='half') {

        // Thin lower retaining wire.

        ctx.strokeStyle=
          'rgba(120,140,155,.48)';

        ctx.lineWidth=total*.003;

        ctx.stroke();

        ctx.save();

        ctx.beginPath();

        ctx.rect(
          -w,-h,w*2,h*.94
        );

        ctx.clip();

        lensPath(ctx,shape,w,h,side);

        ctx.strokeStyle=shade(color,-38);

        ctx.lineWidth=line*1.18;

        ctx.stroke();

        ctx.strokeStyle=finish;

        ctx.lineWidth=line;

        ctx.stroke();

        ctx.restore();

      } else {

        // Outer rim depth.

        ctx.strokeStyle=shade(color,-38);

        ctx.lineWidth=line*1.20;

        ctx.stroke();

        ctx.strokeStyle=finish;

        ctx.lineWidth=line;

        if(
          isPlastic &&
          ['#E4E4E0','#92999E','#DDB0B9']
            .includes(color)
        ) {
          ctx.globalAlpha=.73;
        }

        ctx.stroke();

        ctx.globalAlpha=1;

        // Inner rim bevel.

        ctx.save();

        ctx.scale(.977,.970);

        lensPath(ctx,shape,w,h,side);

        ctx.strokeStyle=
          'rgba(255,255,255,.20)';

        ctx.lineWidth=Math.max(
          .5,line*.14
        );

        ctx.stroke();

        ctx.restore();

        if(
          isPlastic &&
          (o.finish==='tortoise' ||
           color==='#704126')
        ) {

          lensPath(ctx,shape,w,h,side);

          ctx.strokeStyle=
            'rgba(30,13,5,.65)';

          ctx.lineWidth=line*.64;

          ctx.setLineDash([
            line*1.2,line*2.5,
            line*3.2,line*1.8
          ]);

          ctx.stroke();

          ctx.setLineDash([]);
        }
      }

      // Restrained optical reflections.

      lensPath(ctx,shape,w,h,side);

      ctx.save();

      ctx.clip();

      const reflection =
        ctx.createLinearGradient(
          -w*.4,-h*.4,w*.2,h*.3
        );

      reflection.addColorStop(
        0,'rgba(255,255,255,.18)'
      );

      reflection.addColorStop(
        .45,'rgba(255,255,255,.035)'
      );

      reflection.addColorStop(
        1,'rgba(255,255,255,0)'
      );

      ctx.fillStyle=reflection;

      ctx.beginPath();

      ctx.moveTo(-w*.5,-h*.5);

      ctx.lineTo(w*.10,-h*.5);

      ctx.lineTo(-w*.20,h*.10);

      ctx.lineTo(-w*.5,h*.10);

      ctx.closePath();

      ctx.fill();

      ctx.restore();

      // Visible rimless fasteners and hinges.

      if(type==='rimless') {

        for(const px of [-.39,.39]) {

          ctx.fillStyle=shade(color,-20);

          ctx.beginPath();

          ctx.arc(
            w*px,-h*.13,
            total*.006,
            0,Math.PI*2
          );

          ctx.fill();

          ctx.fillStyle=shade(color,90);

          ctx.beginPath();

          ctx.arc(
            w*px,-h*.14,
            total*.0027,
            0,Math.PI*2
          );

          ctx.fill();
        }

      } else {

        ctx.fillStyle=shade(color,65);

        ctx.beginPath();

        ctx.ellipse(
          w*.44,-h*.23,
          total*.005,total*.003,
          0,0,Math.PI*2
        );

        ctx.fill();
      }

      ctx.restore();
    }

    // Bridge between the two lenses.

    const bridgeWidth =
      type==='plastic'
        ? line*.85
        : Math.max(1,line*.80);

    ctx.strokeStyle=shade(color,-35);

    ctx.lineWidth=bridgeWidth*1.15;

    ctx.beginPath();

    ctx.moveTo(
      -d/2+w*.46,-h*.12
    );

    ctx.quadraticCurveTo(
      0,-h*.39,
      d/2-w*.46,-h*.12
    );

    ctx.stroke();

    ctx.strokeStyle=finish;

    ctx.lineWidth=bridgeWidth;

    ctx.stroke();

    if(
      o.doubleBridge ||
      ['aviator','navigator'].includes(shape)
    ) {

      ctx.beginPath();

      ctx.moveTo(
        -d/2+w*.32,-h*.40
      );

      ctx.quadraticCurveTo(
        0,-h*.45,
        d/2-w*.32,-h*.40
      );

      ctx.lineWidth=bridgeWidth*.72;

      ctx.stroke();
    }

    // Nose pads.

    if(!isPlastic) {

      for(const side of [-1,1]) {

        ctx.save();

        ctx.translate(
          side*total*.071,h*.12
        );

        ctx.rotate(-side*.27);

        ctx.strokeStyle=shade(color,-10);

        ctx.lineWidth=total*.003;

        ctx.beginPath();

        ctx.moveTo(
          side*total*.012,-h*.15
        );

        ctx.lineTo(0,0);

        ctx.stroke();

        ctx.fillStyle=
          'rgba(235,240,244,.30)';

        ctx.beginPath();

        ctx.ellipse(
          0,0,total*.010,total*.023,
          0,0,Math.PI*2
        );

        ctx.fill();

        ctx.strokeStyle=
          'rgba(180,195,205,.35)';

        ctx.lineWidth=total*.0015;

        ctx.stroke();

        ctx.restore();
      }
    }

    ctx.restore();
  }

  function createPreview(options={}) {

    const canvas =
      document.createElement('canvas');

    canvas.width=720;
    canvas.height=420;

    const ctx=canvas.getContext('2d');

    draw(ctx,{

      ...options,

      x:360,

      y:210,

      width:565,

      angle:0
    });

    return canvas.toDataURL('image/png');
  }

  return {

    groups,
    shapes,
    materials,
    colors,
    thicknesses,
    finishes,
    lenses,
    lensColors,
    styles,
    frameTypes,
    designs,
    getDesigns,
    getColors,
    getLensColors,
    getRecommendation,
    recommend,
    allowedMaterials,
    createPreview,
    draw
  };

})();

window.FrameLibrary=FrameLibrary;

/* BLUE FRAME - V3.2 PHOTO ENGINE */

(() => {
  'use strict';

  const library = window.FrameLibrary;

  if (!library) return;

  const originalDraw = library.draw;
  const originalPreview = library.createPreview;

  const photo = new Image();

  photo.src =
    './assets/frames/Glossy%20Black%20Wayfarer%20Glasses%20Cutout.png';

  function useRealPhoto(options = {}) {

    const color = String(
      options.color || '#151515'
    ).toLowerCase();

    return (
      options.frameType === 'plastic' &&
      ['square', 'rectangle'].includes(options.shape) &&
      ['#151515', '#000000', '#111111', '#171717'].includes(color) &&
      (!options.lens || options.lens === 'clear')
    );

  }

  function photoReady() {

    return photo.complete &&
      photo.naturalWidth > 0 &&
      photo.naturalHeight > 0;

  }

  library.draw = function(ctx, options = {}) {

    if (!useRealPhoto(options) || !photoReady()) {

      return originalDraw(ctx, options);

    }

    const width = Math.max(
      20, Number(options.width) || 200
    );

    const height =
      width *
      photo.naturalHeight /
      photo.naturalWidth *
      (Number(options.heightScale) || 1);

    ctx.save();

    ctx.translate(
      Number(options.x) || 0,
      Number(options.y) || 0
    );

    ctx.rotate(
      Number(options.angle) || 0
    );

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    ctx.drawImage(
      photo,
      -width / 2,
      -height / 2,
      width,
      height
    );

    ctx.restore();

  };

  library.createPreview = function(options = {}) {

    if (!useRealPhoto(options) || !photoReady()) {

      return originalPreview(options);

    }

    const canvas = document.createElement('canvas');

    canvas.width = 720;
    canvas.height = 420;

    const ctx = canvas.getContext('2d');

    library.draw(ctx, {
      ...options,
      x: 360,
      y: 210,
      width: 565,
      angle: 0
    });

    return canvas.toDataURL('image/png');

  };

  photo.addEventListener('load', () => {

    console.info(
      'V3.2: Real frame image loaded'
    );

  });

  photo.addEventListener('error', () => {

    console.warn(
      'V3.2: Using original frame drawings'
    );

  });

})();

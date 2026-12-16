
/* =========================================
   THE BLUE FRAME
   SMART CONTACT LENS ADVISOR
   VERSION 4.1
   ========================================= */

(() => {

  'use strict';

  const brands = [

    {
      id: 'lensme',
      name: 'LENS ME',
      enabled: true,
      logo: './assets/lenses/lensme/logo.webp'
    },

    {
      id: 'korean',
      name: 'KOREAN STYLE',
      enabled: true,
      logo: './assets/lenses/korean/logo.webp'
    },

    {
      id: 'xlens',
      name: 'X LENS',
      enabled: true,
      logo: './assets/lenses/xlens/logo.webp'
    },

    {
      id: 'diva',
      name: 'DIVA',
      enabled: true,
      logo: './assets/lenses/diva/logo.webp'
    },

    {
      id: 'osize',
      name: 'O SIZE',
      enabled: false,
      logo: './assets/lenses/osize/logo.webp'
    }

  ];

  /* =========================================
     PRODUCT CATALOG
     ========================================= */

  const catalog = {

    lensme: [

      ['TEA', 'تي', '#956044', '#69412F'],
      ['LA BELLA', 'لا بيلا', '#92945E', '#69633D'],
      ['MARBLE', 'ماربل', '#98918B', '#655B55'],
      ['MALAKITE', 'مالاكيت', '#8BABB9', '#667F8B'],
      ['DOLL', 'دول', '#80533C', '#493329'],
      ['MOOD', 'مود', '#B1A18C', '#82796C'],
      ['OPAL', 'أوبال', '#A58A6B', '#77553D'],
      ['STONE', 'ستون', '#969384', '#716957'],
      ['PETROLEUM', 'بتروليوم', '#718D7C', '#475D52'],
      ['DRAMA', 'دراما', '#74513F', '#3E302B'],
      ['ARABIA EYE', 'عربية آي', '#82764C', '#514932'],
      ['DATE', 'ديت', '#775039', '#493123'],
      ['CORTADO', 'كورتادو', '#B19A70', '#78613F'],
      ['CAFFE', 'كافيه', '#967A63', '#65503F'],
      ['GRAY', 'جراي', '#9A9FA5', '#666D76'],
      ['HONEY', 'هاني', '#AD8750', '#795B35'],
      ['SMOKEY', 'سموكي', '#8394AA', '#58677D'],
      ['LATTE', 'لاتيه', '#A68A60', '#6F5539'],
      ['MIST', 'ميست', '#A19A93', '#6B6662'],
      ['CARAMEL', 'كراميل', '#B38B5D', '#815D3D'],
      ['BROWN', 'براون', '#806F65', '#51423C'],
      ['SKY BLUE', 'سكاي بلو', '#79B0CA', '#487C99'],
      ['SUGAR GRAY', 'شوقر جراي', '#A0B1A5', '#697D72'],
      ['OLIVINE', 'أوليفين', '#858B58', '#535D3B'],
      ['CLOUD', 'كلاود', '#92A79A', '#60766A'],
      ['LIME', 'لايم', '#A2AD77', '#737D50'],
      ['CONTOUR', 'كونتور', '#8B7D73', '#54483F'],
      ['SNOWY', 'سنوي', '#B5C0C7', '#788994']

    ],

    korean: [

      ['MUSE', 'ميوز', '#98735A', '#654735'],
      ['LUNA', 'لونا', '#B28A62', '#73503B'],
      ['ELEGANT', 'إليجانت', '#85634F', '#51382D'],
      ['NOVA', 'نوفا', '#AC8955', '#755638'],
      ['FLICK', 'فليك', '#B58C5E', '#795739'],
      ['SHINE', 'شاين', '#AAA38B', '#777565'],
      ['SYLVA', 'سيلفا', '#866A52', '#503A2B'],
      ['RIVA', 'ريفا', '#A38B76', '#755C49'],
      ['VELUNE', 'فيلون', '#886B75', '#51434D'],
      ['VIBE', 'فايب', '#938B80', '#615A52'],
      ['YUNNA', 'يونا', '#AE8B54', '#76572F'],
      ['GLOW', 'جلو', '#A2A6AA', '#676C74'],
      ['NUDE', 'نود', '#A39488', '#665F59'],
      ['CELINE', 'سيلين', '#A79B75', '#6D6959']

    ],

    xlens: [

      ['PEARL', 'بيرل', '#A69D95', '#746B64'],
      ['AZURE', 'أزور', '#4E91AE', '#345D79'],
      ['BISCOTTI', 'بيسكوتي', '#82613D', '#513C29'],
      ['CHESTNUT', 'تشستنت', '#98765C', '#654B39'],
      ['CRYSTAL X', 'كريستال إكس', '#819B90', '#4C655F'],
      ['HONEY', 'هاني', '#947B69', '#655044'],
      ['MOCHA', 'موكا', '#8D8074', '#5C5048'],
      ['OCRE X', 'أوكر إكس', '#B2B9B5', '#77817E'],
      ['OLIVIE', 'أوليفي', '#858C61', '#565F40'],
      ['ORO X', 'أورو إكس', '#89817B', '#514B46'],
      ['SAND', 'ساند', '#7D6C42', '#4C402C'],
      ['SIENNA', 'سيينا', '#A18C59', '#6D5A37'],
      ['TAN X', 'تان إكس', '#805E50', '#4D3731'],
      ['TERRACOTTA', 'تيراكوتا', '#9C896E', '#685B48']

    ],

    diva: [

      /* NEW COLLECTION */

      [
        'BETON',
        'بيتون',
        '#AD8054',
        '#735039',
        'NEW COLLECTION',
        'كراميل غني ممزوج بالبني الدافئ'
      ],

      [
        'GALA',
        'جالا',
        '#9BA99C',
        '#68786D',
        'NEW COLLECTION',
        'رمادي بلمسات خضراء ناعمة'
      ],

      [
        'EITAN',
        'إيتان',
        '#ADA79A',
        '#797362',
        'NEW COLLECTION',
        'مزيج الرمادي اللؤلؤي والعسلي'
      ],

      [
        'LILI',
        'ليلي',
        '#94665D',
        '#573B35',
        'NEW COLLECTION',
        'قرمزي ناعم ممزوج بالبني العميق'
      ],

      /* CHIC DIVA */

      [
        'LAMIR',
        'لامير',
        '#89965E',
        '#59643D',
        'CHIC DIVA',
        'أخضر بلمسات ذهبية'
      ],

      [
        'STEEL',
        'ستيل',
        '#92999A',
        '#60696B',
        'CHIC DIVA',
        'رمادي مع لمسات عسلية'
      ],

      [
        'CEDAR',
        'سيدار',
        '#88654C',
        '#50392D',
        'CHIC DIVA',
        'بني خشبي دافئ'
      ],

      [
        'CREAM',
        'كريم',
        '#B8A47B',
        '#88724D',
        'CHIC DIVA',
        'عسلي فاتح وناعم'
      ],

      /* MISS DIVA */

      [
        'AMBER',
        'أمبر',
        '#9C9084',
        '#6D6056',
        'MISS DIVA',
        'مزيج الرمادي والبني'
      ],

      [
        'LAVA',
        'لافا',
        '#A28A5D',
        '#6C5237',
        'MISS DIVA',
        'بني عسلي'
      ],

      [
        'SAND',
        'ساند',
        '#A8A49B',
        '#77736B',
        'MISS DIVA',
        'رمادي عميق بلمسة بيج'
      ],

      [
        'NAVY',
        'نافي',
        '#667F99',
        '#3D526C',
        'MISS DIVA',
        'أزرق داكن ممزوج بالرمادي'
      ],

      /* DIVA CLASSIC COLLECTION */

      [
        'TRUFFLE',
        'ترافل',
        '#74513D',
        '#493126',
        'DIVA',
        'بني داكن غني'
      ],

      [
        'AMANDE',
        'أماند',
        '#936B5F',
        '#5C4037',
        'DIVA',
        'بني طبيعي بلمسة قرمزية'
      ],

      [
        'WOODY',
        'وودي',
        '#9B8055',
        '#62452E',
        'DIVA',
        'عسلي فاتح مع بني داكن'
      ],

      [
        'NUT',
        'نت',
        '#AE905D',
        '#795D3E',
        'DIVA',
        'عسلي غني مع بني فاتح'
      ],

      [
        'TOFFEE',
        'توفي',
        '#9C7959',
        '#694A36',
        'DIVA',
        'مزيج ناعم من درجات البني'
      ],

      [
        'LATTE',
        'لاتيه',
        '#B09562',
        '#7D623F',
        'DIVA',
        'عسلي دافئ'
      ],

      [
        'CLAY',
        'كلاي',
        '#B1A17B',
        '#827455',
        'DIVA',
        'درجات رملية ذهبية'
      ],

      [
        'MOON',
        'مون',
        '#A1A6AD',
        '#606872',
        'DIVA',
        'رمادي حريري مع رمادي داكن'
      ],

      [
        'GRIS',
        'جريس',
        '#A1A5A6',
        '#697173',
        'DIVA',
        'رمادي طبيعي'
      ],

      [
        'MIDNIGHT',
        'ميدنايت',
        '#788D80',
        '#465950',
        'DIVA',
        'رمادي داكن مع أخضر فاتح'
      ],

      [
        'OLIVIAN',
        'أوليفيان',
        '#8C9560',
        '#59613C',
        'DIVA',
        'زيتوني طبيعي'
      ],

      [
        'IVORY',
        'آيفوري',
        '#B3AC98',
        '#817E72',
        'DIVA',
        'رملي دافئ مع رمادي ناعم'
      ]

    ],

    osize: []

  };

  /* =========================================
     EFFECT LEVELS
     ========================================= */

  const effectLevels = [

    {
      id: 'natural',
      name: 'طبيعي',
      strength: 0.48
    },

    {
      id: 'medium',
      name: 'متوسط',
      strength: 0.72
    },

    {
      id: 'vivid',
      name: 'بارز',
      strength: 0.90
    }

  ];

  function clamp(value, min, max) {

    return Math.max(min, Math.min(max, value));

  }

  function getBrands() {

    return brands.map(brand => ({

      ...brand,

      count: (catalog[brand.id] || []).length,

      image:
        './assets/lenses/' +
        brand.id +
        '/cover.webp'

    }));

  }

  function getProducts(brandId) {

    return (catalog[brandId] || []).map(item => {

      const slug = item[0]

        .toLowerCase()

        .replace(/\s+/g, '-');

      const base =
        './assets/lenses/' +
        brandId + '/' + slug;

      return {

        id: brandId + '-' + slug,

        brand: brandId,

        name: item[0],

        arabicName: item[1],

        color: item[2],

        edge: item[3],

        collection: item[4] || '',

        description: item[5] || '',

        enabled: true,

        stockVerified: false,

        price: null,

        image: base + '.webp',

        marketingImage: base + '-model.webp',

        eyeImage: base + '-eye.webp'

      };

    });

  }

  function getAllProducts() {

    return brands.flatMap(

      brand => getProducts(brand.id)

    );

  }

  function getCollections(brandId) {

    const products = getProducts(brandId);

    const names = [

      ...new Set(

        products.map(p => p.collection)

          .filter(Boolean)

      )

    ];

    return names.map(name => ({

      name,

      count: products.filter(

        p => p.collection === name

      ).length,

      products: products.filter(

        p => p.collection === name

      )

    }));

  }

  function getEffectLevels() {

    return effectLevels.map(level => ({...level}));

  }

  function getProduct(productId) {

    return getAllProducts().find(

      product => product.id === productId

    ) || null;

  }

  /* =========================================
     IRIS DETECTION
     ========================================= */

  function point(p, width, height) {

    return {

      x: p.x * width,

      y: p.y * height

    };

  }

  function distance(a, b) {

    return Math.hypot(

      a.x - b.x,

      a.y - b.y

    );

  }

  function getEyes(landmarks, width, height) {

    if (

      !landmarks ||

      landmarks.length < 478 ||

      !width ||

      !height

    ) {

      return [];

    }

    const definitions = [

      {

        center: 468,

        ring: [469, 470, 471, 472],

        lid: [

          33, 246, 161, 160, 159, 158,

          157, 173, 133, 155, 154, 153,

          145, 144, 163, 7

        ]

      },

      {

        center: 473,

        ring: [474, 475, 476, 477],

        lid: [

          362, 398, 384, 385, 386, 387,

          388, 466, 263, 249, 390, 373,

          374, 380, 381, 382

        ]

      }

    ];

    return definitions.map(def => {

      const center = point(

        landmarks[def.center],

        width,

        height

      );

      const ring = def.ring.map(

        id => point(

          landmarks[id],

          width,

          height

        )

      );

      const radius = ring.reduce(

        (sum, p) => sum + distance(center, p),

        0

      ) / ring.length;

      const lid = def.lid.map(

        id => point(

          landmarks[id],

          width,

          height

        )

      );

      return {

        x: center.x,

        y: center.y,

        radius,

        ring,

        lid

      };

    }).filter(eye =>

      Number.isFinite(eye.x) &&

      Number.isFinite(eye.y) &&

      Number.isFinite(eye.radius) &&

      eye.radius > 2 &&

      eye.radius < width * 0.08 &&

      eye.x > 0 &&

      eye.x < width &&

      eye.y > 0 &&

      eye.y < height

    );

  }

  /* =========================================
     COLOR ENGINE
     ========================================= */

  function rgb(hex) {

    const n = parseInt(

      String(hex).replace('#', ''),

      16

    );

    return [

      (n >> 16) & 255,

      (n >> 8) & 255,

      n & 255

    ];

  }

  function rgba(hex, alpha) {

    const c = rgb(hex);

    return 'rgba(' +

      c[0] + ',' +

      c[1] + ',' +

      c[2] + ',' +

      clamp(alpha, 0, 1) + ')';

  }

  function mix(a, b, amount) {

    return a + (b - a) * amount;

  }

  function smoothstep(a, b, value) {

    const t = clamp(

      (value - a) / (b - a),

      0,

      1

    );

    return t * t * (3 - 2 * t);

  }

  function insidePolygon(x, y, points) {

    let inside = false;

    for (

      let i = 0, j = points.length - 1;

      i < points.length;

      j = i++

    ) {

      const a = points[i];

      const b = points[j];

      const intersects =

        ((a.y > y) !== (b.y > y)) &&

        (

          x <

          (b.x - a.x) *

          (y - a.y) /

          (b.y - a.y) + a.x

        );

      if (intersects) {

        inside = !inside;

      }

    }

    return inside;

  }

  function luminance(r, g, b) {

    return (

      r * 0.2126 +

      g * 0.7152 +

      b * 0.0722

    );

  }

  /* =========================================
     REALISTIC IRIS RENDERING
     ========================================= */

  function drawEye(ctx, eye, product, strength) {

    const x = eye.x;

    const y = eye.y;

    const radius = eye.radius;

    const width = ctx.canvas.width;

    const height = ctx.canvas.height;

    const left = Math.max(

      0,

      Math.floor(x - radius - 1)

    );

    const top = Math.max(

      0,

      Math.floor(y - radius - 1)

    );

    const right = Math.min(

      width,

      Math.ceil(x + radius + 1)

    );

    const bottom = Math.min(

      height,

      Math.ceil(y + radius + 1)

    );

    const w = right - left;

    const h = bottom - top;

    if (w < 2 || h < 2) return;

    const image = ctx.getImageData(

      left,

      top,

      w,

      h

    );

    const pixels = image.data;

    const color = rgb(product.color);

    const edge = rgb(product.edge);

    for (let py = 0; py < h; py++) {

      for (let px = 0; px < w; px++) {

        const gx = left + px + 0.5;

        const gy = top + py + 0.5;

        const dx = gx - x;

        const dy = gy - y;

        const d = Math.hypot(dx, dy) / radius;

        /* Preserve the central pupil. */

        if (d <= 0.36 || d >= 1) {

          continue;

        }

        /* Do not color eyelids or skin. */

        if (!insidePolygon(gx, gy, eye.lid)) {

          continue;

        }

        const index = (py * w + px) * 4;

        const r = pixels[index];

        const g = pixels[index + 1];

        const b = pixels[index + 2];

        const light = luminance(r, g, b);

        const saturation =

          Math.max(r, g, b) -

          Math.min(r, g, b);

        /* Preserve natural eye reflections. */

        if (light > 190 && saturation < 55) {

          continue;

        }

        /* Protect dark pupil pixels near center. */

        if (d < 0.57 && light < 28) {

          continue;

        }

        const angle = Math.atan2(dy, dx);

        /* Soft transition around pupil. */

        const inner = smoothstep(

          0.36,

          0.52,

          d

        );

        /* Soft outer iris boundary. */

        const outer = 1 - smoothstep(

          0.94,

          1,

          d

        );

        /* Subtle radial iris pattern. */

        const texture =

          0.96 +

          Math.sin(angle * 37 + d * 13) * 0.045 +

          Math.sin(angle * 61 - d * 18) * 0.025;

        /* Darker natural outer ring. */

        const edgeMix = smoothstep(

          0.78,

          0.98,

          d

        ) * 0.65;

        /* Preserve the original iris texture. */

        const lighting = clamp(

          0.82 + light / 255 * 0.38,

          0.82,

          1.18

        );

        /* Preserve bright reflections gradually. */

        const highlight =

          1 - smoothstep(155, 230, light) * 0.9;

        const alpha = clamp(

          strength *

          inner *

          outer *

          highlight,

          0,

          0.92

        );

        for (let c = 0; c < 3; c++) {

          const target = clamp(

            mix(color[c], edge[c], edgeMix) *

            texture *

            lighting,

            0,

            255

          );

          pixels[index + c] = Math.round(

            mix(

              pixels[index + c],

              target,

              alpha

            )

          );

        }

      }

    }

    ctx.putImageData(image, left, top);

  }

  /* =========================================
     APPLY CONTACT LENS
     ========================================= */

  function apply(

    canvas,

    originalImage,

    landmarks,

    product,

    strength = 0.72

  ) {

    if (

      !canvas ||

      !originalImage ||

      !product ||

      !product.color ||

      !product.edge

    ) {

      return false;

    }

    const ctx = canvas.getContext('2d');

    if (!ctx) return false;

    const eyes = getEyes(

      landmarks,

      canvas.width,

      canvas.height

    );

    ctx.clearRect(

      0,

      0,

      canvas.width,

      canvas.height

    );

    ctx.drawImage(

      originalImage,

      0,

      0,

      canvas.width,

      canvas.height

    );

    if (eyes.length !== 2) {

      return false;

    }

    const numeric = Number(strength);

    const opacity = clamp(

      Number.isFinite(numeric)

        ? numeric

        : 0.72,

      0,

      0.92

    );

    try {

      eyes.forEach(eye => {

        drawEye(

          ctx,

          eye,

          product,

          opacity

        );

      });

      return true;

    } catch (error) {

      ctx.clearRect(

        0,

        0,

        canvas.width,

        canvas.height

      );

      ctx.drawImage(

        originalImage,

        0,

        0,

        canvas.width,

        canvas.height

      );

      return false;

    }

  }

  /* =========================================
     EYE CLOSE-UP
     ========================================= */

  function createEyePreview(

    source,

    target,

    landmarks,

    padding = 1.65

  ) {

    if (!source || !target) {

      return false;

    }

    const eyes = getEyes(

      landmarks,

      source.width,

      source.height

    );

    if (eyes.length !== 2) {

      return false;

    }

    const sorted = eyes.slice().sort(

      (a, b) => a.x - b.x

    );

    const left = sorted[0];

    const right = sorted[1];

    const radius = Math.max(

      left.radius,

      right.radius

    );

    const margin = radius * clamp(

      Number(padding) || 1.65,

      1.3,

      4

    );

    const x = Math.max(

      0,

      left.x - margin * 2

    );

    const y = Math.max(

      0,

      Math.min(left.y, right.y) - margin

    );

    const endX = Math.min(

      source.width,

      right.x + margin * 2

    );

    const endY = Math.min(

      source.height,

      Math.max(left.y, right.y) + margin

    );

    const w = endX - x;

    const h = endY - y;

    if (w <= 0 || h <= 0) {

      return false;

    }

    target.width = 1000;

    target.height = Math.max(

      1,

      Math.round(1000 * h / w)

    );

    const ctx = target.getContext('2d');

    if (!ctx) return false;

    ctx.imageSmoothingEnabled = true;

    ctx.imageSmoothingQuality = 'high';

    ctx.drawImage(

      source,

      x,

      y,

      w,

      h,

      0,

      0,

      target.width,

      target.height

    );

    return true;

  }

  /* =========================================
     PRODUCT COLOR PREVIEW
     FALLBACK UNTIL CATALOG IMAGES ARE UPLOADED
     ========================================= */

  function createPreview(product, size = 240) {

    if (!product) return '';

    const canvas = document.createElement('canvas');

    canvas.width = size;

    canvas.height = size;

    const ctx = canvas.getContext('2d');

    const center = size / 2;

    const radius = size * 0.43;

    ctx.clearRect(0, 0, size, size);

    const gradient = ctx.createRadialGradient(

      center,

      center,

      0,

      center,

      center,

      radius

    );

    gradient.addColorStop(0, '#151515');

    gradient.addColorStop(0.33, '#151515');

    gradient.addColorStop(

      0.45,

      product.color

    );

    gradient.addColorStop(

      0.75,

      product.color

    );

    gradient.addColorStop(

      0.94,

      product.edge

    );

    gradient.addColorStop(

      1,

      product.edge

    );

    ctx.beginPath();

    ctx.arc(

      center,

      center,

      radius,

      0,

      Math.PI * 2

    );

    ctx.fillStyle = gradient;

    ctx.fill();

    ctx.save();

    ctx.clip();

    for (let i = 0; i < 160; i++) {

      const angle = i / 160 * Math.PI * 2;

      const start = radius *

        (0.38 + 0.05 * Math.sin(i * 1.9));

      const end = radius *

        (0.91 + 0.04 * Math.sin(i * 2.7));

      ctx.beginPath();

      ctx.moveTo(

        center + Math.cos(angle) * start,

        center + Math.sin(angle) * start

      );

      ctx.lineTo(

        center + Math.cos(angle + 0.015) * end,

        center + Math.sin(angle + 0.015) * end

      );

      ctx.strokeStyle = rgba(

        product.edge,

        0.12 + 0.10 * Math.abs(Math.sin(i))

      );

      ctx.lineWidth = size * 0.004;

      ctx.stroke();

    }

    ctx.restore();

    ctx.beginPath();

    ctx.arc(

      center,

      center,

      radius * 0.33,

      0,

      Math.PI * 2

    );

    ctx.fillStyle = '#151515';

    ctx.fill();

    return canvas.toDataURL('image/png');

  }

  /* =========================================
     PRIVACY TEXT
     ========================================= */

  const privacy = {

    title: 'خصوصيتك تهمنا',

    camera:

      'صورتك الشخصية التي يتم التقاطها الآن ' +

      'تُستخدم لأغراض التجربة الافتراضية فقط، ' +

      'ولن يتم حفظها على الجهاز أو في أي خوادم أخرى، ' +

      'ويتم حذفها مباشرة عند انتهاء التجربة.',

    reassurance:

      'استمتع بتجربتك بكل ثقة وخصوصية.',

    selectionTitle:

      'اختيارك بأمان وخصوصية',

    selection:

      'البائع سيطلع على تفاصيل اختيارك فقط، ' +

      'ولن يشاهد صورتك أو تفاصيل وجهك.'

  };

  /* =========================================
     PUBLIC LIBRARY
     ========================================= */

  window.LensLibrary = {

    version: '4.1',

    getBrands,

    getProducts,

    getAllProducts,

    getCollections,

    getProduct,

    getEffectLevels,

    getEyes,

    apply,

    createPreview,

    createEyePreview,

    privacy: Object.freeze({...privacy})

  };

  console.info(

    'THE BLUE FRAME V4.1',

    getAllProducts().length,

    'contact lens colors loaded'

  );

})();



/* =========================================
   THE BLUE FRAME
   PREMIUM IRIS ENGINE V5.3
   ========================================= */

(() => {

  'use strict';

  const base = window.LensLibrary;

  if (!base || base.version === '5.3') return;

  const clamp = (v,a,b) =>
    Math.max(a,Math.min(b,v));

  const mix = (a,b,t) =>
    a+(b-a)*t;

  function smooth(a,b,v) {

    const t = clamp((v-a)/(b-a),0,1);

    return t*t*(3-2*t);

  }

  function rgb(hex) {

    const n = parseInt(
      String(hex).replace('#',''),16
    );

    return [
      (n>>16)&255,
      (n>>8)&255,
      n&255
    ];

  }

  function light(r,g,b) {

    return r*.2126+g*.7152+b*.0722;

  }

  function hash(text) {

    let n = 2166136261;

    for (const ch of String(text)) {

      n = Math.imul(
        n ^ ch.charCodeAt(0),
        16777619
      );

    }

    return n>>>0;

  }

  function inside(x,y,points) {

    let result = false;

    for (
      let i=0,j=points.length-1;
      i<points.length;
      j=i++
    ) {

      const a=points[i];
      const b=points[j];

      if (
        (a.y>y)!==(b.y>y) &&
        x<(b.x-a.x)*(y-a.y)/
          (b.y-a.y)+a.x
      ) {

        result=!result;

      }

    }

    return result;

  }

  function distanceToEdge(x,y,points) {

    let min=Infinity;

    for (let i=0;i<points.length;i++) {

      const a=points[i];
      const b=points[(i+1)%points.length];

      const dx=b.x-a.x;
      const dy=b.y-a.y;

      const len=dx*dx+dy*dy;

      const t=len
        ? clamp(
          ((x-a.x)*dx+(y-a.y)*dy)/len,
          0,1
        )
        : 0;

      min=Math.min(
        min,
        Math.hypot(
          x-a.x-t*dx,
          y-a.y-t*dy
        )
      );

    }

    return min;

  }

  /* PRODUCT IMAGE PATHS */

  const getProducts = brandId => {

    return base.getProducts(brandId)
      .map(product => {

        const slug=product.name
          .toLowerCase()
          .replace(/\s+/g,'-');

        const path=
          './assets/lenses/'+
          brandId+'/'+slug;

        return {

          ...product,

          collection:
            product.collection==='NEW COLLECTION'
              ? 'HER DIVA'
              : product.collection,

          image:path+'-model.webp',

          marketingImage:path+'-model.webp',

          eyeImage:path+'-eye.webp'

        };

      });

  };

  function getBrands() {

    return base.getBrands().map(brand => ({

      ...brand,

      image:
        './assets/lenses/'+
        brand.id+'/cover.webp'

    }));

  }

  function getAllProducts() {

    return getBrands().flatMap(
      brand=>getProducts(brand.id)
    );

  }

  function getProduct(id) {

    return getAllProducts().find(
      product=>product.id===id
    ) || null;

  }

  function getCollections(brandId) {

    const products=getProducts(brandId);

    const names=[
      ...new Set(
        products.map(p=>p.collection)
          .filter(Boolean)
      )
    ];

    return names.map(name=>({

      name,

      count:products.filter(
        p=>p.collection===name
      ).length,

      products:products.filter(
        p=>p.collection===name
      )

    }));

  }

  /* PROCEDURAL IRIS PROFILES */

  function profile(product) {

    const seed=hash(
      product.brand+':'+product.name
    );

    const color=rgb(product.color);
    const edge=rgb(product.edge);

    const mean=light(...color);

    const saturation=
      Math.max(...color)-
      Math.min(...color);

    return {

      seed,

      color:color.map(c=>
        clamp(
          mean+(c-mean)*1.15,
          0,255
        )
      ),

      edge,

      fibers:38+(seed%37),

      secondary:65+(seed%41),

      phase:(seed%628)/100,

      ring:.25+((seed>>>8)%30)/100,

      warmth:.04+((seed>>>16)%12)/100,

      contrast:.10+((seed>>>20)%8)/100,

      saturation

    };

  }

  /* EYE RENDERING */

  function renderEye(
    ctx,eye,product,strength
  ) {

    const radius=eye.radius;

    if (!Number.isFinite(radius) ||
        radius<3) return;

    const left=Math.max(
      0,Math.floor(eye.x-radius-2)
    );

    const top=Math.max(
      0,Math.floor(eye.y-radius-2)
    );

    const right=Math.min(
      ctx.canvas.width,
      Math.ceil(eye.x+radius+2)
    );

    const bottom=Math.min(
      ctx.canvas.height,
      Math.ceil(eye.y+radius+2)
    );

    const w=right-left;
    const h=bottom-top;

    if (w<2 || h<2) return;

    const image=ctx.getImageData(
      left,top,w,h
    );

    const pixels=image.data;
    const original=new Uint8ClampedArray(
      pixels
    );

    const p=profile(product);

    let total=0;
    let count=0;

    /* Estimate original iris brightness. */

    for (let y=0;y<h;y++) {

      for (let x=0;x<w;x++) {

        const gx=left+x+.5;
        const gy=top+y+.5;

        const d=Math.hypot(
          gx-eye.x,
          gy-eye.y
        )/radius;

        if (
          d<.52 || d>.84 ||
          !inside(gx,gy,eye.lid)
        ) continue;

        const i=(y*w+x)*4;

        const l=light(
          original[i],
          original[i+1],
          original[i+2]
        );

        if (l>12 && l<175) {

          total+=l;
          count++;

        }

      }

    }

    const average=count
      ? total/count
      : 65;

    for (let y=0;y<h;y++) {

      for (let x=0;x<w;x++) {

        const gx=left+x+.5;
        const gy=top+y+.5;

        const dx=gx-eye.x;
        const dy=gy-eye.y;

        const d=Math.hypot(dx,dy)/radius;

        if (d<=.34 || d>=1) continue;

        if (!inside(gx,gy,eye.lid)) {
          continue;
        }

        const i=(y*w+x)*4;

        const r=original[i];
        const g=original[i+1];
        const b=original[i+2];

        const l=light(r,g,b);

        const sat=
          Math.max(r,g,b)-
          Math.min(r,g,b);

        /* Protect pupil and reflections. */

        if (d<.58 && l<30) continue;

        if (l>185 && sat<50) continue;

        const angle=Math.atan2(dy,dx);

        const inner=smooth(.34,.51,d);

        const outer=
          1-smooth(.91,1,d);

        const lidFade=smooth(
          0,
          Math.max(1,radius*.065),
          distanceToEdge(gx,gy,eye.lid)
        );

        /* Distinct simulated fiber patterns. */

        const wave1=Math.sin(
          angle*p.fibers+
          d*14+p.phase
        );

        const wave2=Math.sin(
          angle*p.secondary-
          d*23+p.phase*2
        );

        const wave3=Math.sin(
          angle*13+d*29+p.phase
        );

        const texture=
          1+
          wave1*p.contrast*.55+
          wave2*.035+
          wave3*.035;

        const ring=smooth(
          .74,.98,d
        )*p.ring;

        const innerTone=
          (1-smooth(.46,.76,d))*
          p.warmth;

        /* Retain original iris detail. */

        const detail=clamp(
          (l-average)*.40,
          -38,38
        );

        const illumination=clamp(
          .78+average/255*.55,
          .78,1.12
        );

        const highlight=
          1-smooth(125,220,l)*.96;

        const pupilProtection=
          d<.62
            ? smooth(12,45,l)
            : 1;

        const alpha=clamp(

          strength*1.17*
          inner*
          outer*
          lidFade*
          highlight*
          pupilProtection,

          0,.94

        );

        for (let c=0;c<3;c++) {

          let target=mix(
            p.color[c],
            p.edge[c],
            ring
          );

          target=mix(
            target,
            [177,128,72][c],
            innerTone
          );

          target=clamp(
            target*texture*
            illumination+detail,
            0,255
          );

          pixels[i+c]=Math.round(
            mix(
              original[i+c],
              target,
              alpha
            )
          );

        }

      }

    }

    ctx.putImageData(
      image,left,top
    );

  }

  /* MAIN APPLICATION */

  function apply(
    canvas,
    originalImage,
    landmarks,
    product,
    strength=.72
  ) {

    if (
      !canvas ||
      !originalImage ||
      !product ||
      !product.color ||
      !product.edge
    ) return false;

    const ctx=canvas.getContext('2d');

    if (!ctx) return false;

    const eyes=base.getEyes(
      landmarks,
      canvas.width,
      canvas.height
    );

    const value=Number(strength);

    const opacity=clamp(
      Number.isFinite(value)
        ? value
        : .72,
      0,.92
    );

    try {

      ctx.clearRect(
        0,0,
        canvas.width,
        canvas.height
      );

      ctx.drawImage(
        originalImage,
        0,0,
        canvas.width,
        canvas.height
      );

      if (eyes.length!==2) {
        return false;
      }

      eyes.forEach(eye=>{

        renderEye(
          ctx,eye,product,opacity
        );

      });

      return true;

    } catch(error) {

      console.warn(
        'Premium iris fallback',
        error
      );

      return base.apply(
        canvas,
        originalImage,
        landmarks,
        product,
        strength
      );

    }

  }

  /* IMPROVED EYE PREVIEW */

  function createEyePreview(
    source,target,landmarks,padding=1.65
  ) {

    if (!source || !target) {
      return false;
    }

    const eyes=base.getEyes(
      landmarks,
      source.width,
      source.height
    );

    if (eyes.length!==2) {
      return false;
    }

    const radius=Math.max(
      ...eyes.map(e=>e.radius)
    );

    const margin=radius*clamp(
      Number(padding)||1.65,
      1.3,3
    );

    const x=Math.max(
      0,
      Math.min(
        ...eyes.map(e=>e.x)
      )-margin*2
    );

    const y=Math.max(
      0,
      Math.min(
        ...eyes.map(e=>e.y)
      )-margin
    );

    const endX=Math.min(
      source.width,
      Math.max(
        ...eyes.map(e=>e.x)
      )+margin*2
    );

    const endY=Math.min(
      source.height,
      Math.max(
        ...eyes.map(e=>e.y)
      )+margin
    );

    const w=endX-x;
    const h=endY-y;

    if (w<=0 || h<=0) return false;

    target.width=1000;

    target.height=Math.max(
      1,Math.round(1000*h/w)
    );

    const ctx=target.getContext('2d');

    if (!ctx) return false;

    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality='high';

    ctx.drawImage(
      source,
      x,y,w,h,
      0,0,
      target.width,
      target.height
    );

    return true;

  }

  /* PRIVACY LANGUAGE */

  const privacy=Object.freeze({

    ...base.privacy,

    reassurance:
      'استمتعي بتجربتك بكل ثقة وخصوصية.'

  });

  /* PRESERVE ALL EXISTING FUNCTIONS */

  window.LensLibrary={

    ...base,

    version:'5.3',

    getBrands,
    getProducts,
    getAllProducts,
    getProduct,
    getCollections,
    apply,
    createEyePreview,
    privacy

  };

  console.info(
    'THE BLUE FRAME V5.3 PREMIUM IRIS',
    getAllProducts().length,
    'colors ready'
  );

})();


/* =========================================
   THE BLUE FRAME
   NATURAL IRIS ENGINE V5.4
   ========================================= */

(() => {

  'use strict';

  const base = window.LensLibrary;

  if (!base || base.version === '5.4') return;

  const clamp = (v, a, b) =>
    Math.max(a, Math.min(b, v));

  const mix = (a, b, t) =>
    a + (b - a) * t;

  function smooth(a, b, v) {

    const t = clamp((v - a) / (b - a), 0, 1);

    return t * t * (3 - 2 * t);

  }

  function rgb(hex) {

    const n = parseInt(
      String(hex).replace('#', ''), 16
    );

    return [
      (n >> 16) & 255,
      (n >> 8) & 255,
      n & 255
    ];

  }

  function luminance(r, g, b) {

    return r * .2126 +
           g * .7152 +
           b * .0722;

  }

  function inside(x, y, points) {

    let result = false;

    for (
      let i = 0, j = points.length - 1;
      i < points.length;
      j = i++
    ) {

      const a = points[i];
      const b = points[j];

      if (
        (a.y > y) !== (b.y > y) &&
        x < (b.x - a.x) * (y - a.y) /
            (b.y - a.y) + a.x
      ) {

        result = !result;

      }

    }

    return result;

  }

  function edgeDistance(x, y, points) {

    let min = Infinity;

    for (let i = 0; i < points.length; i++) {

      const a = points[i];
      const b = points[(i + 1) % points.length];

      const dx = b.x - a.x;
      const dy = b.y - a.y;

      const len = dx * dx + dy * dy;

      const t = len
        ? clamp(
            ((x - a.x) * dx +
             (y - a.y) * dy) / len,
            0, 1
          )
        : 0;

      min = Math.min(
        min,
        Math.hypot(
          x - a.x - t * dx,
          y - a.y - t * dy
        )
      );

    }

    return min;

  }

  function renderNaturalEye(
    ctx, eye, product, strength
  ) {

    const radius = eye.radius;

    if (!Number.isFinite(radius) ||
        radius < 3) return;

    const rx = clamp(
      Math.abs(eye.ring[0].x - eye.ring[2].x) / 2,
      radius * .75,
      radius * 1.15
    );

    const ry = clamp(
      Math.abs(eye.ring[1].y - eye.ring[3].y) / 2,
      radius * .75,
      radius * 1.15
    );

    const left = Math.max(
      0, Math.floor(eye.x - rx - 2)
    );

    const top = Math.max(
      0, Math.floor(eye.y - ry - 2)
    );

    const right = Math.min(
      ctx.canvas.width,
      Math.ceil(eye.x + rx + 2)
    );

    const bottom = Math.min(
      ctx.canvas.height,
      Math.ceil(eye.y + ry + 2)
    );

    const w = right - left;
    const h = bottom - top;

    if (w < 2 || h < 2) return;

    const image = ctx.getImageData(
      left, top, w, h
    );

    const pixels = image.data;

    const original = new Uint8ClampedArray(
      pixels
    );

    const color = rgb(product.color);
    const edge = rgb(product.edge);

    let total = 0;
    let count = 0;

    const samples = [];

    /* Analyze natural iris lighting. */

    for (let y = 0; y < h; y++) {

      for (let x = 0; x < w; x++) {

        const gx = left + x + .5;
        const gy = top + y + .5;

        const d = Math.hypot(
          (gx - eye.x) / rx,
          (gy - eye.y) / ry
        );

        if (
          d < .48 || d > .86 ||
          !inside(gx, gy, eye.lid)
        ) continue;

        const i = (y * w + x) * 4;

        const l = luminance(
          original[i],
          original[i + 1],
          original[i + 2]
        );

        if (l > 10 && l < 170) {

          total += l;
          count++;
          samples.push(l);

        }

      }

    }

    samples.sort((a, b) => a - b);

    const average = count
      ? total / count
      : 60;

    const median = samples.length
      ? samples[Math.floor(samples.length / 2)]
      : average;

    const reference = average * .4 + median * .6;

    /* Natural color transmission. */

    for (let y = 0; y < h; y++) {

      for (let x = 0; x < w; x++) {

        const gx = left + x + .5;
        const gy = top + y + .5;

        const dx = (gx - eye.x) / rx;
        const dy = (gy - eye.y) / ry;

        const d = Math.hypot(dx, dy);

        if (d <= .30 || d >= 1) continue;

        if (!inside(gx, gy, eye.lid)) continue;

        const i = (y * w + x) * 4;

        const r = original[i];
        const g = original[i + 1];
        const b = original[i + 2];

        const l = luminance(r, g, b);

        const sat =
          Math.max(r, g, b) -
          Math.min(r, g, b);

        /* Preserve real reflections. */

        if (l > 180 && sat < 55) continue;

        /* Preserve the natural pupil. */

        if (d < .60 && l < 25) continue;

        const inner = smooth(.34, .57, d);

        const outer =
          1 - smooth(.86, 1, d);

        const lidFade = smooth(
          0,
          Math.max(1, radius * .09),
          edgeDistance(gx, gy, eye.lid)
        );

        const pupilProtection =
          d < .65
            ? smooth(12, 43, l)
            : 1;

        const reflectionProtection =
          1 - smooth(115, 220, l) * .98;

        const ring =
          smooth(.76, .97, d) * .48;

        /* Retain the actual iris texture. */

        const detail = clamp(
          (l - reference) * .88,
          -55, 55
        );

        const illumination = clamp(
          .64 + reference / 255 * .60,
          .64, 1.04
        );

        const localShadow = clamp(
          (l + 25) / (reference + 25),
          .48, 1.35
        );

        const targetColor = color.map(
          (channel, c) =>
            mix(channel, edge[c], ring)
        );

        const targetLight = luminance(
          ...targetColor
        );

        const alpha = clamp(
          strength * .96 *
          inner *
          outer *
          lidFade *
          pupilProtection *
          reflectionProtection,
          0, .86
        );

        for (let c = 0; c < 3; c++) {

          const naturalColor =
            targetLight +
            (targetColor[c] - targetLight) * .94;

          const target = clamp(

            naturalColor *
            illumination *
            (.76 + localShadow * .24) +
            detail,

            0, 255

          );

          pixels[i + c] = Math.round(

            mix(
              original[i + c],
              target,
              alpha
            )

          );

        }

      }

    }

    ctx.putImageData(image, left, top);

  }

  function apply(
    canvas,
    originalImage,
    landmarks,
    product,
    strength = .72
  ) {

    if (
      !canvas ||
      !originalImage ||
      !product ||
      !product.color ||
      !product.edge
    ) return false;

    const ctx = canvas.getContext('2d');

    if (!ctx) return false;

    const eyes = base.getEyes(
      landmarks,
      canvas.width,
      canvas.height
    );

    const numeric = Number(strength);

    const opacity = clamp(
      Number.isFinite(numeric)
        ? numeric
        : .72,
      0, .92
    );

    try {

      ctx.clearRect(
        0, 0,
        canvas.width,
        canvas.height
      );

      ctx.drawImage(
        originalImage,
        0, 0,
        canvas.width,
        canvas.height
      );

      if (eyes.length !== 2) return false;

      eyes.forEach(eye => {

        renderNaturalEye(
          ctx,
          eye,
          product,
          opacity
        );

      });

      return true;

    } catch (error) {

      console.warn(
        'V5.4 natural iris fallback',
        error
      );

      return base.apply(
        canvas,
        originalImage,
        landmarks,
        product,
        strength
      );

    }

  }

  /* Preserve catalog and existing functions. */

  window.LensLibrary = {

    ...base,

    version: '5.4',

    apply

  };

  console.info(
    'THE BLUE FRAME V5.4',
    'Natural iris engine ready'
  );

})();


/* =========================================
   THE BLUE FRAME
   REAL CATALOG IRIS ENGINE V5.5
   ALL BRANDS - ALL PRODUCTS
   ========================================= */

(() => {

  'use strict';

  const base = window.LensLibrary;

  if (!base || base.version === '5.5') return;

  const textures = new Map();
  const pending = new Map();

  let mesh = null;
  let queue = Promise.resolve();

  const SIZE = 128;

  const clamp = (v,a,b) =>
    Math.max(a,Math.min(b,v));

  const mix = (a,b,t) =>
    a+(b-a)*t;

  function smooth(a,b,v) {

    const t = clamp((v-a)/(b-a),0,1);

    return t*t*(3-2*t);

  }

  function light(r,g,b) {

    return r*.2126+g*.7152+b*.0722;

  }

  function inside(x,y,points) {

    let result = false;

    for (
      let i=0,j=points.length-1;
      i<points.length;
      j=i++
    ) {

      const a=points[i];
      const b=points[j];

      if (
        (a.y>y)!==(b.y>y) &&
        x<(b.x-a.x)*(y-a.y)/
          (b.y-a.y)+a.x
      ) {

        result=!result;

      }

    }

    return result;

  }

  function geometry(eye) {

    const r=eye.radius;

    const xs=eye.ring.map(p=>p.x);
    const ys=eye.ring.map(p=>p.y);

    return {

      x:eye.x,
      y:eye.y,

      rx:clamp(
        (Math.max(...xs)-Math.min(...xs))/2,
        r*.70,r*1.25
      ),

      ry:clamp(
        (Math.max(...ys)-Math.min(...ys))/2,
        r*.70,r*1.25
      )

    };

  }

  /* LOAD ORIGINAL CATALOG PHOTOS */

  function loadImage(src) {

    return new Promise((resolve,reject)=>{

      const img=new Image();

      const timer=setTimeout(()=>{

        reject(new Error('Image timeout'));

      },12000);

      img.onload=()=>{

        clearTimeout(timer);
        resolve(img);

      };

      img.onerror=()=>{

        clearTimeout(timer);
        reject(new Error('Image unavailable'));

      };

      img.src=src;

    });

  }

  /* DETECT IRIS IN CATALOG MODEL */

  async function detect(image) {

    if (!window.FaceMesh) {

      throw new Error('FaceMesh unavailable');

    }

    if (!mesh) {

      mesh=new window.FaceMesh({

        locateFile:file=>
          'https://cdn.jsdelivr.net/npm/' +
          '@mediapipe/face_mesh/'+file

      });

      mesh.setOptions({

        maxNumFaces:1,
        refineLandmarks:true,
        minDetectionConfidence:.45,
        minTrackingConfidence:.45,
        staticImageMode:true

      });

    }

    let result=null;

    mesh.onResults(data=>{

      result=data.multiFaceLandmarks?.[0]
        || null;

    });

    await mesh.send({image});

    return result;

  }

  /* EXTRACT REAL IRIS SAMPLES */

  function extractTexture(image,landmarks) {

    const canvas=document.createElement('canvas');

    canvas.width=image.naturalWidth;
    canvas.height=image.naturalHeight;

    const ctx=canvas.getContext('2d',{

      willReadFrequently:true

    });

    ctx.drawImage(image,0,0);

    const eyes=base.getEyes(

      landmarks,
      canvas.width,
      canvas.height

    );

    if (!eyes.length) return null;

    const eye=eyes.slice().sort(

      (a,b)=>b.radius-a.radius

    )[0];

    if (eye.radius<6) return null;

    const geo=geometry(eye);

    const data=ctx.getImageData(

      0,0,canvas.width,canvas.height

    ).data;

    const texture=new Float32Array(

      SIZE*SIZE*4

    );

    const samples=[];

    for (let y=0;y<SIZE;y++) {

      for (let x=0;x<SIZE;x++) {

        const nx=(x+.5-SIZE/2)/(SIZE/2);
        const ny=(y+.5-SIZE/2)/(SIZE/2);

        const d=Math.hypot(nx,ny);

        if (d<.38 || d>.97) continue;

        const gx=geo.x+nx*geo.rx;
        const gy=geo.y+ny*geo.ry;

        if (!inside(gx,gy,eye.lid)) continue;

        const px=Math.round(gx);
        const py=Math.round(gy);

        if (
          px<0 || py<0 ||
          px>=canvas.width ||
          py>=canvas.height
        ) continue;

        const i=(py*canvas.width+px)*4;

        const r=data[i];
        const g=data[i+1];
        const b=data[i+2];

        const l=light(r,g,b);

        const sat=
          Math.max(r,g,b)-
          Math.min(r,g,b);

        /* Remove reflections and pupil. */

        if (l<18) continue;

        if (l>190 && sat<55) continue;

        const k=(y*SIZE+x)*4;

        texture[k]=r;
        texture[k+1]=g;
        texture[k+2]=b;
        texture[k+3]=1;

        samples.push(l);

      }

    }

    if (samples.length<400) return null;

    samples.sort((a,b)=>a-b);

    const reference=

      samples[Math.floor(samples.length/2)];

    /* Reconstruct missing angular regions
       using actual neighboring iris samples. */

    const completed=new Float32Array(texture);

    for (let y=0;y<SIZE;y++) {

      for (let x=0;x<SIZE;x++) {

        const k=(y*SIZE+x)*4;

        if (texture[k+3]) continue;

        const nx=(x+.5-SIZE/2)/(SIZE/2);
        const ny=(y+.5-SIZE/2)/(SIZE/2);

        const d=Math.hypot(nx,ny);

        if (d<.38 || d>.97) continue;

        const angle=Math.atan2(ny,nx);

        for (let step=1;step<=48;step++) {

          let found=false;

          for (const sign of [-1,1]) {

            const a=angle+sign*step*.065;

            const sx=clamp(

              Math.floor(
                SIZE/2+
                Math.cos(a)*d*SIZE/2
              ),

              0,SIZE-1

            );

            const sy=clamp(

              Math.floor(
                SIZE/2+
                Math.sin(a)*d*SIZE/2
              ),

              0,SIZE-1

            );

            const j=(sy*SIZE+sx)*4;

            if (!texture[j+3]) continue;

            completed[k]=texture[j];
            completed[k+1]=texture[j+1];
            completed[k+2]=texture[j+2];
            completed[k+3]=.80;

            found=true;

            break;

          }

          if (found) break;

        }

      }

    }

    return {

      pixels:completed,
      reference

    };

  }

  /* CATALOG PROCESSING */

  async function prepareProduct(product) {

    const sources=[

      product.marketingImage,
      product.eyeImage,
      product.image

    ].filter(Boolean);

    for (const src of new Set(sources)) {

      try {

        const image=await loadImage(src);

        const landmarks=await detect(image);

        if (!landmarks) continue;

        const texture=extractTexture(

          image,landmarks

        );

        if (texture) {

          return texture;

        }

      } catch(error) {

        console.warn(

          'Catalog texture unavailable:',
          product.name,
          error.message

        );

      }

    }

    return null;

  }

  function prepare(product) {

    if (!product) return Promise.resolve(null);

    const id=product.id;

    if (textures.has(id)) {

      return Promise.resolve(textures.get(id));

    }

    if (pending.has(id)) {

      return pending.get(id);

    }

    const task=queue.then(async()=>{

      const texture=await prepareProduct(product);

      textures.set(id,texture);

      return texture;

    }).catch(()=>{

      textures.set(id,null);

      return null;

    });

    queue=task.then(()=>undefined);

    pending.set(id,task);

    task.finally(()=>pending.delete(id));

    return task;

  }

  /* REAL CATALOG TEXTURE RENDERING */

  function renderEye(ctx,eye,texture,strength) {

    const geo=geometry(eye);

    const left=Math.max(

      0,Math.floor(geo.x-geo.rx-2)

    );

    const top=Math.max(

      0,Math.floor(geo.y-geo.ry-2)

    );

    const right=Math.min(

      ctx.canvas.width,
      Math.ceil(geo.x+geo.rx+2)

    );

    const bottom=Math.min(

      ctx.canvas.height,
      Math.ceil(geo.y+geo.ry+2)

    );

    const w=right-left;
    const h=bottom-top;

    if (w<2 || h<2) return;

    const image=ctx.getImageData(

      left,top,w,h

    );

    const pixels=image.data;

    const original=new Uint8ClampedArray(

      pixels

    );

    const samples=[];

    for (let y=0;y<h;y++) {

      for (let x=0;x<w;x++) {

        const gx=left+x+.5;
        const gy=top+y+.5;

        const d=Math.hypot(

          (gx-geo.x)/geo.rx,
          (gy-geo.y)/geo.ry

        );

        if (d<.48 || d>.86) continue;

        if (!inside(gx,gy,eye.lid)) continue;

        const i=(y*w+x)*4;

        const l=light(

          original[i],
          original[i+1],
          original[i+2]

        );

        if (l>12 && l<175) samples.push(l);

      }

    }

    samples.sort((a,b)=>a-b);

    const reference=samples.length

      ? samples[Math.floor(samples.length/2)]

      : 55;

    for (let y=0;y<h;y++) {

      for (let x=0;x<w;x++) {

        const gx=left+x+.5;
        const gy=top+y+.5;

        const nx=(gx-geo.x)/geo.rx;
        const ny=(gy-geo.y)/geo.ry;

        const d=Math.hypot(nx,ny);

        if (d<.35 || d>=1) continue;

        if (!inside(gx,gy,eye.lid)) continue;

        const i=(y*w+x)*4;

        const r=original[i];
        const g=original[i+1];
        const b=original[i+2];

        const l=light(r,g,b);

        const sat=

          Math.max(r,g,b)-
          Math.min(r,g,b);

        /* Preserve customer pupil. */

        if (d<.60 && l<26) continue;

        /* Preserve real light reflections. */

        if (l>180 && sat<55) continue;

        const tx=clamp(

          Math.floor((nx+1)*SIZE/2),

          0,SIZE-1

        );

        const ty=clamp(

          Math.floor((ny+1)*SIZE/2),

          0,SIZE-1

        );

        const j=(ty*SIZE+tx)*4;

        const t=texture.pixels;

        if (!t[j+3]) continue;

        const inner=smooth(.36,.53,d);

        const outer=

          1-smooth(.90,1,d);

        const reflection=

          1-smooth(130,225,l)*.98;

        const pupil=

          d<.62

            ? smooth(12,40,l)

            : 1;

        const illumination=clamp(

          .80+reference/255*.35,

          .80,1.10

        );

        const naturalDetail=clamp(

          (l-reference)*.38,

          -35,35

        );

        const alpha=clamp(

          strength*1.20*
          inner*
          outer*
          reflection*
          pupil*
          t[j+3],

          0,.94

        );

        for (let c=0;c<3;c++) {

          const target=clamp(

            t[j+c]*illumination+
            naturalDetail,

            0,255

          );

          pixels[i+c]=Math.round(

            mix(

              original[i+c],
              target,
              alpha

            )

          );

        }

      }

    }

    ctx.putImageData(image,left,top);

  }

  /* MAIN ENGINE */

  let generation=0;

  function apply(

    canvas,
    originalImage,
    landmarks,
    product,
    strength=.72

  ) {

    const token=++generation;

    if (
      !canvas ||
      !originalImage ||
      !product
    ) return false;

    const texture=textures.get(product.id);

    if (!texture) {

      if (!textures.has(product.id)) {

        prepare(product).then(result=>{

          if (!result) return;

          if (token!==generation) return;

          const root=document.getElementById(

            'contactExperience'

          );

          const panel=document.getElementById(

            'contactTryon'

          );

          const selected=document.getElementById(

            'contactSelected'

          );

          if (
            !root || root.hidden ||
            !panel || panel.hidden ||
            canvas.width<2 ||
            canvas.height<2
          ) return;

          const text=

            selected?.textContent || '';

          if (

            !text.toUpperCase().includes(

              product.name.toUpperCase()

            )

          ) return;

          /* The new texture will be used on
             the next strength or color change. */

          const status=document.getElementById(

            'contactStatus'

          );

          if (status) {

            status.textContent=

              'تم تجهيز معاينة الكتالوج. '+
              'اختاري درجة التأثير لتحديثها.';

          }

        });

      }

      return base.apply(

        canvas,
        originalImage,
        landmarks,
        product,
        strength

      );

    }

    try {

      const ctx=canvas.getContext('2d');

      if (!ctx) return false;

      const eyes=base.getEyes(

        landmarks,
        canvas.width,
        canvas.height

      );

      if (eyes.length!==2) {

        return base.apply(

          canvas,
          originalImage,
          landmarks,
          product,
          strength

        );

      }

      ctx.clearRect(

        0,0,canvas.width,canvas.height

      );

      ctx.drawImage(

        originalImage,
        0,0,
        canvas.width,
        canvas.height

      );

      const opacity=clamp(

        Number(strength)||.72,

        0,.92

      );

      eyes.forEach(eye=>{

        renderEye(

          ctx,
          eye,
          texture,
          opacity

        );

      });

      return true;

    } catch(error) {

      console.warn(

        'V5.5 fallback',

        error

      );

      return base.apply(

        canvas,
        originalImage,
        landmarks,
        product,
        strength

      );

    }

  }

  /* PREPARE SELECTED BRAND IN ADVANCE */

  function initPreload() {

    const root=document.getElementById(

      'contactExperience'

    );

    if (!root) return;

    root.addEventListener('click',event=>{

      const button=event.target.closest(

        '.p52-color,.p52-tab,.contact-card'

      );

      if (!button) return;

      if (button.dataset.product) {

        const product=base.getProduct(

          button.dataset.product

        );

        if (product) prepare(product);

        return;

      }

      const name=button.querySelector(

        '.p52-name'

      )?.textContent.trim();

      if (!name) return;

      const product=base.getAllProducts().find(

        p=>p.name===name &&

        button.closest('#contactProductList')

      );

      if (product) {

        prepare(product);

      }

    },true);

  }

  /* PRESERVE ALL EXISTING FEATURES */

  window.LensLibrary={

    ...base,

    version:'5.5',

    apply,

    prepareTexture:prepare,

    textureStatus:()=>({

      total:base.getAllProducts().length,

      ready:[...textures.values()]
        .filter(Boolean).length,

      unavailable:[...textures.values()]
        .filter(v=>v===null).length,

      pending:pending.size

    })

  };

  if (document.readyState==='loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initPreload

    );

  } else {

    initPreload();

  }

  console.info(

    'THE BLUE FRAME V5.5',

    base.getAllProducts().length,

    'CATALOG PRODUCTS SUPPORTED'

  );

})();


/* =========================================
   THE BLUE FRAME
   REAL LENS PRO V5.6
   ALL 80 CONTACT LENS PRODUCTS
   ========================================= */

(() => {

  'use strict';

  const base = window.LensLibrary;

  if (!base || base.version === '5.6') return;

  const SIZE = 128;

  const cache = new Map();

  let revision = 0;
  let auditing = false;

  const clamp = (v,a,b) =>
    Math.max(a,Math.min(b,v));

  const mix = (a,b,t) =>
    a+(b-a)*t;

  function smooth(a,b,v) {

    const t=clamp((v-a)/(b-a),0,1);

    return t*t*(3-2*t);

  }

  function light(r,g,b) {

    return r*.2126+g*.7152+b*.0722;

  }

  function inside(x,y,points) {

    let result=false;

    for (
      let i=0,j=points.length-1;
      i<points.length;
      j=i++
    ) {

      const a=points[i];
      const b=points[j];

      if (
        (a.y>y)!==(b.y>y) &&
        x<(b.x-a.x)*(y-a.y)/
          (b.y-a.y)+a.x
      ) {

        result=!result;

      }

    }

    return result;

  }

  function edgeDistance(x,y,points) {

    let distance=Infinity;

    for (let i=0;i<points.length;i++) {

      const a=points[i];
      const b=points[(i+1)%points.length];

      const dx=b.x-a.x;
      const dy=b.y-a.y;

      const len=dx*dx+dy*dy;

      const t=len
        ? clamp(
            ((x-a.x)*dx+(y-a.y)*dy)/len,
            0,1
          )
        : 0;

      distance=Math.min(

        distance,

        Math.hypot(
          x-a.x-t*dx,
          y-a.y-t*dy
        )

      );

    }

    return distance;

  }

  /* =========================================
     HIGH QUALITY TEXTURE SAMPLING
     ========================================= */

  function sample(texture,nx,ny) {

    const x=clamp(
      (nx+1)*SIZE/2-.5,
      0,SIZE-1
    );

    const y=clamp(
      (ny+1)*SIZE/2-.5,
      0,SIZE-1
    );

    const x0=Math.floor(x);
    const y0=Math.floor(y);

    const x1=Math.min(x0+1,SIZE-1);
    const y1=Math.min(y0+1,SIZE-1);

    const fx=x-x0;
    const fy=y-y0;

    const points=[

      [x0,y0,(1-fx)*(1-fy)],
      [x1,y0,fx*(1-fy)],
      [x0,y1,(1-fx)*fy],
      [x1,y1,fx*fy]

    ];

    const result=[0,0,0,0];

    for (const [px,py,w] of points) {

      const i=(py*SIZE+px)*4;

      const alpha=texture.pixels[i+3];

      const weight=w*alpha;

      result[0]+=texture.pixels[i]*weight;
      result[1]+=texture.pixels[i+1]*weight;
      result[2]+=texture.pixels[i+2]*weight;
      result[3]+=weight;

    }

    if (result[3]>.001) {

      for (let c=0;c<3;c++) {

        result[c]/=result[3];

      }

    }

    return result;

  }

  /* =========================================
     ADAPTIVE IRIS GEOMETRY
     ========================================= */

  function geometry(eye) {

    const xs=eye.ring.map(p=>p.x);
    const ys=eye.ring.map(p=>p.y);

    return {

      x:eye.x,
      y:eye.y,

      rx:clamp(

        (Math.max(...xs)-Math.min(...xs))/2,

        eye.radius*.72,
        eye.radius*1.20

      ),

      ry:clamp(

        (Math.max(...ys)-Math.min(...ys))/2,

        eye.radius*.72,
        eye.radius*1.20

      )

    };

  }

  /* =========================================
     NATURAL LIGHT AND LENS BLENDING
     ========================================= */

  function renderEye(ctx,eye,texture,strength) {

    const geo=geometry(eye);

    const left=Math.max(

      0,Math.floor(geo.x-geo.rx-2)

    );

    const top=Math.max(

      0,Math.floor(geo.y-geo.ry-2)

    );

    const right=Math.min(

      ctx.canvas.width,
      Math.ceil(geo.x+geo.rx+2)

    );

    const bottom=Math.min(

      ctx.canvas.height,
      Math.ceil(geo.y+geo.ry+2)

    );

    const w=right-left;
    const h=bottom-top;

    if (w<2 || h<2) return;

    const image=ctx.getImageData(

      left,top,w,h

    );

    const pixels=image.data;

    const original=new Uint8ClampedArray(

      pixels

    );

    const samples=[];

    for (let y=0;y<h;y++) {

      for (let x=0;x<w;x++) {

        const gx=left+x+.5;
        const gy=top+y+.5;

        const d=Math.hypot(

          (gx-geo.x)/geo.rx,
          (gy-geo.y)/geo.ry

        );

        if (d<.48 || d>.85) continue;

        if (!inside(gx,gy,eye.lid)) continue;

        const i=(y*w+x)*4;

        const l=light(

          original[i],
          original[i+1],
          original[i+2]

        );

        if (l>12 && l<175) {

          samples.push(l);

        }

      }

    }

    samples.sort((a,b)=>a-b);

    const reference=samples.length

      ? samples[Math.floor(samples.length/2)]

      : 60;

    const catalogLight=

      Number(texture.reference)||100;

    const exposure=clamp(

      .85+.15*Math.sqrt(

        (reference+25)/(catalogLight+25)

      ),

      .78,1.12

    );

    for (let y=0;y<h;y++) {

      for (let x=0;x<w;x++) {

        const gx=left+x+.5;
        const gy=top+y+.5;

        const nx=(gx-geo.x)/geo.rx;
        const ny=(gy-geo.y)/geo.ry;

        const d=Math.hypot(nx,ny);

        if (d<.35 || d>=1) continue;

        if (!inside(gx,gy,eye.lid)) continue;

        const i=(y*w+x)*4;

        const r=original[i];
        const g=original[i+1];
        const b=original[i+2];

        const l=light(r,g,b);

        const saturation=

          Math.max(r,g,b)-
          Math.min(r,g,b);

        /* Preserve natural pupil. */

        if (d<.62 && l<24) continue;

        /* Preserve reflections. */

        if (l>180 && saturation<55) continue;

        const t=sample(texture,nx,ny);

        if (t[3]<.01) continue;

        const inner=smooth(.35,.54,d);

        const outer=

          1-smooth(.86,1,d);

        const lidFade=smooth(

          0,

          Math.max(1,eye.radius*.11),

          edgeDistance(gx,gy,eye.lid)

        );

        const reflection=

          1-smooth(125,225,l)*.98;

        const pupil=

          d<.64

            ? smooth(12,42,l)

            : 1;

        /* Retain original iris detail. */

        const naturalDetail=clamp(

          (l-reference)*.48,

          -36,36

        );

        const localShadow=clamp(

          (l+35)/(reference+35),

          .55,1.35

        );

        const textureLight=light(

          t[0],t[1],t[2]

        );

        /* Preserve the catalog hue. */

        const alpha=clamp(

          strength*1.24*
          inner*
          outer*
          lidFade*
          reflection*
          pupil*
          t[3],

          0,.94

        );

        for (let c=0;c<3;c++) {

          const catalogColor=

            textureLight+

            (t[c]-textureLight)*.98;

          const target=clamp(

            catalogColor*
            exposure*
            (.80+localShadow*.20)+

            naturalDetail,

            0,255

          );

          pixels[i+c]=Math.round(

            mix(

              original[i+c],
              target,
              alpha

            )

          );

        }

      }

    }

    ctx.putImageData(image,left,top);

  }

  /* =========================================
     CATALOG TEXTURE CACHE
     ========================================= */

  async function prepare(product) {

    if (!product) return null;

    if (cache.has(product.id)) {

      return cache.get(product.id);

    }

    try {

      const texture=

        await base.prepareTexture(product);

      if (

        texture &&
        texture.pixels &&
        texture.pixels.length===SIZE*SIZE*4

      ) {

        cache.set(product.id,texture);

        return texture;

      }

      cache.set(product.id,null);

      return null;

    } catch(error) {

      console.warn(

        'V5.6 texture error',

        product.name,

        error

      );

      return null;

    }

  }

  /* =========================================
     AUTOMATIC PREVIEW REFRESH
     ========================================= */

  function refresh(token,product) {

    if (token!==revision) return;

    const root=document.getElementById(

      'contactExperience'

    );

    const panel=document.getElementById(

      'contactTryon'

    );

    const selected=document.getElementById(

      'contactSelected'

    );

    const strength=document.getElementById(

      'contactStrength'

    );

    const canvas=document.getElementById(

      'contactCanvas'

    );

    if (

      !root || root.hidden ||
      !panel || panel.hidden ||
      !canvas || canvas.width<2 ||
      !strength

    ) return;

    const text=

      selected?.textContent.toUpperCase()||'';

    if (!text.includes(

      product.name.toUpperCase()

    )) return;

    const status=document.getElementById(

      'contactStatus'

    );

    if (

      status &&
      status.textContent.includes(

        'تم تجهيز معاينة الكتالوج'

      )

    ) {

      status.textContent='';

    }

    strength.dispatchEvent(

      new Event('input',{bubbles:true})

    );

  }

  /* =========================================
     MAIN V5.6 ENGINE
     ========================================= */

  function apply(

    canvas,
    originalImage,
    landmarks,
    product,
    strength=.72

  ) {

    const token=++revision;

    if (

      !canvas ||
      !originalImage ||
      !product

    ) return false;

    const texture=cache.get(product.id);

    if (!texture) {

      const result=base.apply(

        canvas,
        originalImage,
        landmarks,
        product,
        strength

      );

      if (!cache.has(product.id)) {

        prepare(product).then(texture=>{

          if (!texture) return;

          requestAnimationFrame(()=>{

            refresh(token,product);

          });

        });

      }

      return result;

    }

    try {

      const ctx=canvas.getContext('2d');

      if (!ctx) return false;

      const eyes=base.getEyes(

        landmarks,
        canvas.width,
        canvas.height

      );

      if (eyes.length!==2) {

        return base.apply(

          canvas,
          originalImage,
          landmarks,
          product,
          strength

        );

      }

      ctx.clearRect(

        0,0,canvas.width,canvas.height

      );

      ctx.drawImage(

        originalImage,
        0,0,
        canvas.width,
        canvas.height

      );

      const numeric=Number(strength);

      const opacity=clamp(

        Number.isFinite(numeric)

          ? numeric

          : .72,

        0,.92

      );

      eyes.forEach(eye=>{

        renderEye(

          ctx,
          eye,
          texture,
          opacity

        );

      });

      return true;

    } catch(error) {

      console.warn(

        'V5.6 fallback',

        error

      );

      return base.apply(

        canvas,
        originalImage,
        landmarks,
        product,
        strength

      );

    }

  }

  /* =========================================
     AUTOMATIC AUDIT - ALL PRODUCTS
     ========================================= */

  async function auditAll() {

    if (auditing) {

      console.warn('Audit already running');

      return null;

    }

    auditing=true;

    const products=base.getAllProducts();

    const results=[];

    try {

      for (let i=0;i<products.length;i++) {

        const product=products[i];

        const texture=await prepare(product);

        let coverage=0;

        if (texture) {

          let valid=0;
          let total=0;

          for (let y=0;y<SIZE;y++) {

            for (let x=0;x<SIZE;x++) {

              const nx=

                (x+.5-SIZE/2)/(SIZE/2);

              const ny=

                (y+.5-SIZE/2)/(SIZE/2);

              const d=Math.hypot(nx,ny);

              if (d<.38 || d>.97) continue;

              total++;

              const k=(y*SIZE+x)*4;

              if (texture.pixels[k+3]>.5) {

                valid++;

              }

            }

          }

          coverage=total

            ? Math.round(valid/total*100)

            : 0;

        }

        results.push({

          brand:product.brand,

          product:product.name,

          status:!texture

            ? 'FALLBACK'

            : coverage>=85

              ? 'READY'

              : 'REVIEW',

          coverage:coverage+'%'

        });

        console.info(

          'V5.6 AUDIT',

          (i+1)+'/'+products.length,

          product.name,

          results[results.length-1].status

        );

        await new Promise(resolve=>{

          setTimeout(resolve,50);

        });

      }

      const report={

        total:results.length,

        ready:results.filter(

          p=>p.status==='READY'

        ).length,

        review:results.filter(

          p=>p.status==='REVIEW'

        ).length,

        fallback:results.filter(

          p=>p.status==='FALLBACK'

        ).length,

        products:results

      };

      console.table(results);

      console.info(

        'V5.6 FINAL AUDIT',

        report

      );

      window.LensAuditReport=report;

      return report;

    } finally {

      auditing=false;

    }

  }

  /* =========================================
     SESSION PROTECTION
     ========================================= */

  function init() {

    const root=document.getElementById(

      'contactExperience'

    );

    if (!root) return;

    root.addEventListener('click',()=>{

      revision++;

    },true);

    const panel=document.getElementById(

      'contactTryon'

    );

    const observer=new MutationObserver(()=>{

      if (root.hidden || panel?.hidden) {

        revision++;

      }

    });

    observer.observe(root,{

      attributes:true,

      attributeFilter:['hidden']

    });

    if (panel) {

      observer.observe(panel,{

        attributes:true,

        attributeFilter:['hidden']

      });

    }

  }

  window.addEventListener('pagehide',()=>{

    revision++;

  });

  document.addEventListener(

    'visibilitychange',

    ()=>{

      if (document.hidden) revision++;

    }

  );

  /* =========================================
     PRESERVE EXISTING FEATURES
     ========================================= */

  window.LensLibrary={

    ...base,

    version:'5.6',

    apply,

    prepareTexture:prepare,

    auditAll,

    textureStatus:()=>({

      total:base.getAllProducts().length,

      ready:[...cache.values()]
        .filter(Boolean).length,

      unavailable:[...cache.values()]
        .filter(v=>v===null).length,

      auditing

    })

  };

  if (document.readyState==='loading') {

    document.addEventListener(

      'DOMContentLoaded',

      init

    );

  } else {

    init();

  }

  console.info(

    'THE BLUE FRAME V5.6 REAL LENS PRO',

    base.getAllProducts().length,

    'PRODUCTS SUPPORTED'

  );

})();

/* =========================================
   THE BLUE FRAME
   IRIS PRECISION ENGINE V5.7
   ========================================= */

(() => {
  'use strict';

  const base = window.LensLibrary;

  if (!base || base.version !== '5.6') return;

  const cache = new Map();
  const pending = new Map();

  const clamp = (v, a, b) =>
    Math.max(a, Math.min(b, v));

  const light = (r, g, b) =>
    r * .2126 + g * .7152 + b * .0722;

  function smooth(a, b, v) {
    const t = clamp((v-a)/(b-a), 0, 1);
    return t*t*(3-2*t);
  }

  function inside(x, y, points) {
    let result = false;

    for (
      let i=0, j=points.length-1;
      i<points.length;
      j=i++
    ) {
      const a=points[i];
      const b=points[j];

      if (
        (a.y>y)!==(b.y>y) &&
        x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x
      ) result=!result;
    }

    return result;
  }

  function geometry(eye) {

    const ring=eye.ring;

    const cx=ring.reduce(
      (s,p)=>s+p.x,0
    )/ring.length;

    const cy=ring.reduce(
      (s,p)=>s+p.y,0
    )/ring.length;

    const x=eye.x*.65+cx*.35;
    const y=eye.y*.65+cy*.35;

    const rx=clamp(
      (
        Math.max(...ring.map(p=>p.x))-
        Math.min(...ring.map(p=>p.x))
      )/2,
      eye.radius*.72,
      eye.radius*1.18
    );

    const ry=clamp(
      (
        Math.max(...ring.map(p=>p.y))-
        Math.min(...ring.map(p=>p.y))
      )/2,
      eye.radius*.72,
      eye.radius*1.18
    );

    return {x,y,rx,ry};
  }

  function prepareTexture(product) {

    if (!product) return Promise.resolve(null);

    const id=product.id;

    if (cache.has(id)) {
      return Promise.resolve(cache.get(id));
    }

    if (pending.has(id)) {
      return pending.get(id);
    }

    const task=Promise.resolve()
      .then(()=>base.prepareTexture(product))
      .then(texture=>{

        if (
          texture &&
          texture.pixels &&
          texture.pixels.length===128*128*4
        ) {
          cache.set(id,texture);
          return texture;
        }

        cache.set(id,null);
        return null;

      })
      .catch(()=>null)
      .finally(()=>pending.delete(id));

    pending.set(id,task);

    return task;
  }

  function sample(texture,u,v) {

    const size=128;

    const x=clamp(
      (u+1)*size/2-.5,0,size-1
    );

    const y=clamp(
      (v+1)*size/2-.5,0,size-1
    );

    const x0=Math.floor(x);
    const y0=Math.floor(y);

    const x1=Math.min(x0+1,size-1);
    const y1=Math.min(y0+1,size-1);

    const fx=x-x0;
    const fy=y-y0;

    const points=[
      [x0,y0,(1-fx)*(1-fy)],
      [x1,y0,fx*(1-fy)],
      [x0,y1,(1-fx)*fy],
      [x1,y1,fx*fy]
    ];

    const result=[0,0,0,0];

    for (const [px,py,w] of points) {

      const i=(py*size+px)*4;

      let a=texture.pixels[i+3];

      if (a>1) a/=255;

      a=clamp(a,0,1)*w;

      for(let c=0;c<3;c++) {
        result[c]+=texture.pixels[i+c]*a;
      }

      result[3]+=a;
    }

    if(result[3]>0) {
      for(let c=0;c<3;c++) {
        result[c]/=result[3];
      }
    }

    return result;
  }

  function renderEye(
    ctx,eye,texture,strength,product
  ) {

    const g=geometry(eye);

    const left=Math.max(
      0,Math.floor(g.x-g.rx-2)
    );

    const top=Math.max(
      0,Math.floor(g.y-g.ry-2)
    );

    const right=Math.min(
      ctx.canvas.width,
      Math.ceil(g.x+g.rx+2)
    );

    const bottom=Math.min(
      ctx.canvas.height,
      Math.ceil(g.y+g.ry+2)
    );

    const w=right-left;
    const h=bottom-top;

    if(w<2 || h<2) return;

    const image=ctx.getImageData(
      left,top,w,h
    );

    const data=image.data;

    const original=new Uint8ClampedArray(data);

    const samples=[];

    for(let y=0;y<h;y++) {
      for(let x=0;x<w;x++) {

        const gx=left+x+.5;
        const gy=top+y+.5;

        const d=Math.hypot(
          (gx-g.x)/g.rx,
          (gy-g.y)/g.ry
        );

        if(
          d<.48 || d>.85 ||
          !inside(gx,gy,eye.lid)
        ) continue;

        const i=(y*w+x)*4;

        const l=light(
          original[i],
          original[i+1],
          original[i+2]
        );

        if(l>15 && l<180) samples.push(l);
      }
    }

    samples.sort((a,b)=>a-b);

    const reference=samples.length
      ? samples[Math.floor(samples.length/2)]
      : 65;

    const isDiva=product.brand==='diva';

    for(let y=0;y<h;y++) {
      for(let x=0;x<w;x++) {

        const gx=left+x+.5;
        const gy=top+y+.5;

        const u=(gx-g.x)/g.rx;
        const v=(gy-g.y)/g.ry;

        const d=Math.hypot(u,v);

        if(d<=.35 || d>=1) continue;

        if(!inside(gx,gy,eye.lid)) continue;

        const i=(y*w+x)*4;

        const r=original[i];
        const green=original[i+1];
        const b=original[i+2];

        const l=light(r,green,b);

        const saturation=
          Math.max(r,green,b)-
          Math.min(r,green,b);

        if(l>185 && saturation<55) continue;

        if(d<.58 && l<25) continue;

        const t=sample(texture,u,v);

        if(t[3]<.1) continue;

        const inner=smooth(.35,.49,d);

        const outer=1-smooth(.92,1,d);

        const reflection=
          1-smooth(145,235,l)*.96;

        const pupil=d<.60
          ? smooth(15,38,l)
          : 1;

        const shadow=clamp(
          (l+35)/(reference+35),
          .72,1.20
        );

        const illumination=
          .92+shadow*.08;

        const detail=clamp(
          (l-reference)*.18,
          -18,18
        );

        const alpha=clamp(
          strength*
          (isDiva?1.35:1.22)*
          inner*
          outer*
          reflection*
          pupil*
          t[3],
          0,.96
        );

        for(let c=0;c<3;c++) {

          const target=clamp(
            t[c]*illumination+detail,
            0,255
          );

          data[i+c]=Math.round(
            original[i+c]*(1-alpha)+
            target*alpha
          );
        }
      }
    }

    ctx.putImageData(image,left,top);
  }

  function apply(
    canvas,
    originalImage,
    landmarks,
    product,
    strength=.72
  ) {

    if(!canvas || !originalImage || !product) {
      return false;
    }

    const texture=cache.get(product.id);

    if(!texture) {

      if(!cache.has(product.id)) {
        prepareTexture(product);
      }

      return base.apply(
        canvas,
        originalImage,
        landmarks,
        product,
        strength
      );
    }

    try {

      const ctx=canvas.getContext('2d');

      const eyes=base.getEyes(
        landmarks,
        canvas.width,
        canvas.height
      );

      if(!ctx || eyes.length!==2) return false;

      ctx.clearRect(
        0,0,canvas.width,canvas.height
      );

      ctx.drawImage(
        originalImage,
        0,0,
        canvas.width,
        canvas.height
      );

      const numeric=Number(strength);

      const opacity=clamp(
        Number.isFinite(numeric)
          ? numeric
          : .72,
        0,.92
      );

      eyes.forEach(eye=>{
        renderEye(
          ctx,
          eye,
          texture,
          opacity,
          product
        );
      });

      return true;

    } catch(error) {

      console.warn('V5.7 fallback',error);

      return base.apply(
        canvas,
        originalImage,
        landmarks,
        product,
        strength
      );
    }
  }

  window.LensLibrary={

    ...base,

    version:'5.7',

    apply,

    prepareTexture

  };

  console.info(
    'THE BLUE FRAME V5.7 IRIS PRECISION',
    base.getAllProducts().length,
    'contact lens colors'
  );

})();



/* =========================================
   THE BLUE FRAME
   IRIS PRECISION ENGINE V5.8
   ========================================= */

(() => {
  'use strict';

  const base = window.LensLibrary;

  if (!base || base.version === '5.8') return;

  const clamp = (v,a,b) =>
    Math.max(a,Math.min(b,v));

  const mix = (a,b,t) => a+(b-a)*t;

  function smooth(a,b,v) {
    const t=clamp((v-a)/(b-a),0,1);
    return t*t*(3-2*t);
  }

  const light=(r,g,b)=>
    r*.2126+g*.7152+b*.0722;

  const profiles = {
    "diva-amande":[[77,40,37],[80,44,38],[87,48,40],[90,51,42],[95,53,44],[97,54,44],[98,56,46],[100,57,48],[102,58,50],[102,59,51],[104,66,59],[114,77,72]],
    "diva-amber":[[75,44,38],[85,54,45],[88,56,50],[88,58,51],[92,60,55],[94,65,54],[94,66,61],[96,66,62],[92,66,60],[92,68,60],[94,66,61],[98,72,66]],
    "diva-beton":[[156,103,91],[167,104,93],[170,104,93],[172,104,93],[173,110,98],[179,122,102],[180,130,105],[180,130,105],[180,130,105],[173,116,100],[173,115,95],[173,115,95]],
    "diva-cedar":[[81,47,36],[79,46,36],[77,45,32],[77,45,34],[74,46,36],[72,46,37],[70,45,36],[66,42,35],[60,41,34],[62,46,36],[78,50,38],[88,62,50]],
    "diva-clay":[[98,68,64],[106,74,68],[114,78,70],[118,82,74],[122,86,81],[120,90,81],[126,92,82],[132,101,90],[139,110,101],[144,120,108],[153,131,120],[158,129,120]],
    "diva-cream":[[68,31,28],[74,34,30],[80,40,31],[82,44,34],[84,45,34],[88,50,36],[92,56,37],[98,61,39],[94,57,39],[90,55,38],[88,52,38],[92,58,49]],
    "diva-eitan":[[110,92,87],[110,90,84],[110,90,84],[110,90,86],[118,96,90],[132,116,112],[133,116,112],[136,119,114],[140,112,106],[132,102,89],[132,94,86],[121,93,86]],
    "diva-gala":[[82,65,63],[82,67,65],[82,60,56],[79,61,57],[92,74,68],[86,71,68],[92,74,68],[102,88,88],[106,91,91],[106,91,91],[111,96,96],[139,102,98]],
    "diva-gris":[[91,70,70],[94,74,72],[103,84,80],[109,88,84],[106,86,82],[103,85,83],[107,88,86],[115,98,92],[120,104,96],[124,112,111],[138,121,118],[134,112,105]],
    "diva-ivory":[[96,67,64],[98,70,67],[102,71,72],[112,78,77],[116,82,78],[121,88,86],[124,93,92],[128,100,98],[130,102,99],[138,113,108],[141,119,114],[142,122,118]],
    "diva-lamir":[[85,52,31],[86,56,28],[88,58,30],[88,58,29],[88,60,32],[92,60,36],[88,61,37],[87,62,41],[96,62,41],[107,72,60],[95,63,52],[93,61,51]],
    "diva-latte":[[93,68,55],[106,74,60],[111,78,64],[117,80,68],[120,84,74],[121,88,79],[125,92,80],[126,98,86],[126,101,90],[128,104,95],[128,106,96],[128,104,98]],
    "diva-lava":[[73,43,38],[78,48,44],[84,54,44],[88,56,46],[92,58,47],[92,60,47],[90,61,47],[94,63,50],[96,65,52],[103,67,59],[106,64,60],[110,66,62]],
    "diva-lili":[[86,47,38],[81,43,35],[79,46,37],[77,45,40],[75,46,43],[99,58,44],[96,61,61],[85,66,63],[108,69,66],[109,74,68],[108,74,66],[88,61,59]],
    "diva-midnight":[[89,72,67],[92,73,65],[96,80,70],[97,81,72],[98,86,76],[98,87,78],[97,88,78],[100,94,85],[104,98,90],[114,106,99],[120,106,100],[121,110,102]],
    "diva-moon":[[75,56,55],[86,69,66],[88,73,68],[92,74,70],[90,75,70],[90,73,66],[88,73,64],[84,68,60],[81,68,60],[82,71,62],[83,68,62],[90,73,69]],
    "diva-navy":[[80,61,58],[83,65,59],[86,66,62],[88,68,64],[88,72,67],[87,75,69],[87,76,72],[98,81,80],[102,90,84],[124,96,87],[129,100,90],[131,106,100]],
    "diva-nut":[[60,30,27],[71,41,33],[86,58,46],[92,63,51],[96,68,52],[97,68,52],[96,70,54],[93,65,52],[93,70,53],[97,73,58],[106,80,68],[114,93,82]],
    "diva-olivian":[[76,54,50],[79,58,54],[92,69,63],[94,74,68],[98,76,72],[106,84,79],[106,85,80],[111,93,88],[114,98,93],[118,95,89],[114,96,92],[116,99,94]],
    "diva-sand":[[75,46,45],[82,51,46],[90,57,52],[93,62,54],[102,73,62],[106,79,64],[100,76,66],[100,77,65],[110,80,68],[110,81,66],[112,80,68],[114,84,71]],
    "diva-steel":[[101,67,55],[98,62,48],[98,66,54],[96,68,54],[90,65,54],[88,67,55],[84,74,67],[86,80,76],[90,82,74],[110,88,75],[120,94,77],[115,95,78]],
    "diva-toffee":[[93,55,43],[96,55,42],[103,62,46],[106,66,49],[111,69,50],[112,68,53],[110,72,54],[112,76,60],[115,77,62],[120,80,65],[124,85,70],[117,84,74]],
    "diva-truffle":[[79,58,52],[74,55,52],[77,59,52],[74,54,48],[72,51,46],[74,54,50],[84,63,57],[90,68,62],[88,70,60],[96,70,60],[96,65,58],[96,65,56]],
    "diva-woody":[[53,22,19],[50,22,20],[61,26,24],[69,32,28],[72,32,29],[68,32,27],[70,33,28],[71,37,29],[70,37,30],[78,42,32],[88,48,36],[91,52,39]]
  };

  const cache=new Map();
  const pending=new Map();
  const SIZE=128;

  function inside(x,y,points) {
    let result=false;

    for(let i=0,j=points.length-1;
        i<points.length;j=i++) {

      const a=points[i];
      const b=points[j];

      if(
        (a.y>y)!==(b.y>y) &&
        x<(b.x-a.x)*(y-a.y)/
        (b.y-a.y)+a.x
      ) result=!result;
    }

    return result;
  }

  function lidDistance(x,y,points) {
    let min=Infinity;

    for(let i=0;i<points.length;i++) {

      const a=points[i];
      const b=points[(i+1)%points.length];

      const dx=b.x-a.x;
      const dy=b.y-a.y;
      const len=dx*dx+dy*dy;

      const t=len
        ? clamp(
            ((x-a.x)*dx+(y-a.y)*dy)/len,
            0,1
          )
        : 0;

      min=Math.min(
        min,
        Math.hypot(
          x-a.x-t*dx,
          y-a.y-t*dy
        )
      );
    }

    return min;
  }

  function geometry(eye) {

    const ring=eye.ring;

    const mx=ring.reduce(
      (s,p)=>s+p.x,0
    )/ring.length;

    const my=ring.reduce(
      (s,p)=>s+p.y,0
    )/ring.length;

    const x=eye.x*.65+mx*.35;
    const y=eye.y*.65+my*.35;

    const rx=clamp(
      (Math.max(...ring.map(p=>p.x))-
       Math.min(...ring.map(p=>p.x)))/2,
      eye.radius*.72,
      eye.radius*1.18
    );

    const ry=clamp(
      (Math.max(...ring.map(p=>p.y))-
       Math.min(...ring.map(p=>p.y)))/2,
      eye.radius*.72,
      eye.radius*1.18
    );

    return {x,y,rx,ry};
  }

  function catalogTexture(product) {

    const profile=profiles[product.id];

    if(!profile) return null;

    const pixels=new Float32Array(
      SIZE*SIZE*4
    );

    for(let y=0;y<SIZE;y++) {
      for(let x=0;x<SIZE;x++) {

        const u=(x+.5)/SIZE*2-1;
        const v=(y+.5)/SIZE*2-1;

        const d=Math.hypot(u,v);

        if(d<.35 || d>=1) continue;

        const position=clamp(
          (d-.35)/.65*(profile.length-1),
          0,profile.length-1
        );

        const a=Math.floor(position);
        const b=Math.min(
          a+1,profile.length-1
        );

        const t=position-a;

        const i=(y*SIZE+x)*4;

        for(let c=0;c<3;c++) {

          pixels[i+c]=mix(
            profile[a][c],
            profile[b][c],
            t
          );
        }

        pixels[i+3]=1;
      }
    }

    return {
      pixels,
      size:SIZE,
      source:'catalog-radial-estimate',
      reference:100
    };
  }

  function prepareTexture(product) {

    if(!product) return Promise.resolve(null);

    const id=product.id;

    if(cache.has(id)) {
      return Promise.resolve(cache.get(id));
    }

    if(profiles[id]) {

      const texture=catalogTexture(product);

      cache.set(id,texture);

      return Promise.resolve(texture);
    }

    if(pending.has(id)) {
      return pending.get(id);
    }

    const task=Promise.resolve()
      .then(()=>base.prepareTexture(product))
      .then(texture=>{

        const valid=
          texture &&
          texture.pixels &&
          texture.pixels.length===SIZE*SIZE*4;

        const result=valid?texture:null;

        cache.set(id,result);

        return result;
      })
      .catch(()=>null)
      .finally(()=>pending.delete(id));

    pending.set(id,task);

    return task;
  }

  function sample(texture,u,v) {

    const x=clamp(
      (u+1)*SIZE/2-.5,0,SIZE-1
    );

    const y=clamp(
      (v+1)*SIZE/2-.5,0,SIZE-1
    );

    const x0=Math.floor(x);
    const y0=Math.floor(y);

    const x1=Math.min(x0+1,SIZE-1);
    const y1=Math.min(y0+1,SIZE-1);

    const fx=x-x0;
    const fy=y-y0;

    const points=[
      [x0,y0,(1-fx)*(1-fy)],
      [x1,y0,fx*(1-fy)],
      [x0,y1,(1-fx)*fy],
      [x1,y1,fx*fy]
    ];

    const result=[0,0,0,0];

    for(const [px,py,w] of points) {

      const i=(py*SIZE+px)*4;

      let a=texture.pixels[i+3];

      if(a>1) a/=255;

      a=clamp(a,0,1)*w;

      for(let c=0;c<3;c++) {
        result[c]+=texture.pixels[i+c]*a;
      }

      result[3]+=a;
    }

    if(result[3]>0) {

      for(let c=0;c<3;c++) {
        result[c]/=result[3];
      }
    }

    return result;
  }

  function renderEye(
    ctx,eye,texture,strength,product
  ) {

    const g=geometry(eye);

    const left=Math.max(
      0,Math.floor(g.x-g.rx-2)
    );

    const top=Math.max(
      0,Math.floor(g.y-g.ry-2)
    );

    const right=Math.min(
      ctx.canvas.width,
      Math.ceil(g.x+g.rx+2)
    );

    const bottom=Math.min(
      ctx.canvas.height,
      Math.ceil(g.y+g.ry+2)
    );

    const w=right-left;
    const h=bottom-top;

    if(w<2 || h<2) return;

    const image=ctx.getImageData(
      left,top,w,h
    );

    const data=image.data;

    const original=
      new Uint8ClampedArray(data);

    const samples=[];

    for(let y=0;y<h;y++) {
      for(let x=0;x<w;x++) {

        const gx=left+x+.5;
        const gy=top+y+.5;

        const d=Math.hypot(
          (gx-g.x)/g.rx,
          (gy-g.y)/g.ry
        );

        if(
          d<.48 || d>.85 ||
          !inside(gx,gy,eye.lid)
        ) continue;

        const i=(y*w+x)*4;

        const l=light(
          original[i],
          original[i+1],
          original[i+2]
        );

        if(l>15 && l<180) {
          samples.push(l);
        }
      }
    }

    samples.sort((a,b)=>a-b);

    const reference=samples.length
      ? samples[Math.floor(samples.length/2)]
      : 65;

    const isDiva=product.brand==='diva';

    for(let y=0;y<h;y++) {
      for(let x=0;x<w;x++) {

        const gx=left+x+.5;
        const gy=top+y+.5;

        const u=(gx-g.x)/g.rx;
        const v=(gy-g.y)/g.ry;

        const d=Math.hypot(u,v);

        if(d<=.35 || d>=1) continue;

        if(!inside(gx,gy,eye.lid)) continue;

        const i=(y*w+x)*4;

        const r=original[i];
        const green=original[i+1];
        const b=original[i+2];

        const l=light(r,green,b);

        const saturation=
          Math.max(r,green,b)-
          Math.min(r,green,b);

        if(l>185 && saturation<55) continue;

        if(d<.58 && l<25) continue;

        const t=sample(texture,u,v);

        if(t[3]<.1) continue;

        const inner=smooth(.35,.49,d);

        const outer=1-smooth(.92,1,d);

        const reflection=
          1-smooth(145,235,l)*.96;

        const pupil=d<.60
          ? smooth(15,38,l)
          : 1;

        const shadow=clamp(
          (l+35)/(reference+35),
          .72,1.20
        );

        const illumination=
          .92+shadow*.08;

        const detail=clamp(
          (l-reference)*.18,
          -18,18
        );

        const lidFade=smooth(
          0,
          Math.max(1,eye.radius*.10),
          lidDistance(gx,gy,eye.lid)
        );

        const alpha=clamp(
          strength*
          (isDiva?1.35:1.22)*
          inner*
          outer*
          lidFade*
          reflection*
          pupil*
          t[3],
          0,.96
        );

        for(let c=0;c<3;c++) {

          const target=clamp(
            t[c]*illumination+detail,
            0,255
          );

          data[i+c]=Math.round(
            original[i+c]*(1-alpha)+
            target*alpha
          );
        }
      }
    }

    ctx.putImageData(image,left,top);
  }

  function apply(
    canvas,
    originalImage,
    landmarks,
    product,
    strength=.72
  ) {

    if(!canvas || !originalImage || !product) {
      return false;
    }

    if(
      profiles[product.id] &&
      !cache.has(product.id)
    ) {

      cache.set(
        product.id,
        catalogTexture(product)
      );
    }

    const texture=cache.get(product.id);

    if(!texture) {

      if(!cache.has(product.id)) {
        prepareTexture(product);
      }

      return base.apply(
        canvas,
        originalImage,
        landmarks,
        product,
        strength
      );
    }

    try {

      const ctx=canvas.getContext('2d');

      const eyes=base.getEyes(
        landmarks,
        canvas.width,
        canvas.height
      );

      if(!ctx || eyes.length!==2) {
        return false;
      }

      ctx.clearRect(
        0,0,canvas.width,canvas.height
      );

      ctx.drawImage(
        originalImage,
        0,0,
        canvas.width,
        canvas.height
      );

      const numeric=Number(strength);

      const opacity=clamp(
        Number.isFinite(numeric)
          ? numeric
          : .72,
        0,.92
      );

      eyes.forEach(eye=>{

        renderEye(
          ctx,
          eye,
          texture,
          opacity,
          product
        );
      });

      return true;

    } catch(error) {

      console.warn('V5.8 fallback',error);

      return base.apply(
        canvas,
        originalImage,
        landmarks,
        product,
        strength
      );
    }
  }

  async function auditAll() {

    const report=[];

    for(const product of base.getAllProducts()) {

      const texture=await prepareTexture(
        product
      );

      report.push({

        id:product.id,

        status:profiles[product.id]
          ? 'RADIAL_ESTIMATE'
          : texture
            ? 'LEGACY_TEXTURE'
            : 'FALLBACK'

      });
    }

    console.table(report);

    window.LensAuditReport=report;

    return report;
  }

  window.LensLibrary={

    ...base,

    version:'5.8',

    apply,

    prepareTexture,

    auditAll

  };

  console.info(
    'THE BLUE FRAME V5.8 IRIS PRECISION',
    base.getAllProducts().length,
    'contact lens colors'
  );

})();

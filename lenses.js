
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

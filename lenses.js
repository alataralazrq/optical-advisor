
/* BLUE FRAME V4 - CONTACT LENSES */

(() => {
  'use strict';

  const brands = [
    {
      id: 'lensme',
      name: 'LENS ME',
      enabled: true
    },
    {
      id: 'korean',
      name: 'KOREAN STYLE',
      enabled: true
    },
    {
      id: 'xlens',
      name: 'X LENS',
      enabled: true
    },
    {
      id: 'osize',
      name: 'O SIZE',
      enabled: false
    },
    {
      id: 'diva',
      name: 'DIVA',
      enabled: false
    }
  ];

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

    osize: [],
    diva: []
  };

  function getBrands() {
    return brands.map(brand => ({
      ...brand,
      count: catalog[brand.id].length
    }));
  }

  function getProducts(brandId) {

    return (catalog[brandId] || []).map(item => {

      const slug = item[0]
        .toLowerCase()
        .replace(/\s+/g, '-');

      return {
        id: brandId + '-' + slug,
        brand: brandId,
        name: item[0],
        arabicName: item[1],
        color: item[2],
        edge: item[3],
        enabled: true,
        stockVerified: false,
        price: null,
        image:
          './assets/lenses/' +
          brandId + '/' + slug + '.webp'
      };
    });
  }

  function getAllProducts() {
    return brands.flatMap(
      brand => getProducts(brand.id)
    );
  }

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

    if (!landmarks || landmarks.length < 478) {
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

      return {
        x: center.x,
        y: center.y,
        radius,
        lid: def.lid.map(
          id => point(
            landmarks[id],
            width,
            height
          )
        )
      };

    }).filter(eye =>
      Number.isFinite(eye.radius) &&
      eye.radius > 2 &&
      eye.radius < width * 0.08
    );
  }

  function rgba(hex, alpha) {

    const n = parseInt(
      hex.replace('#', ''),
      16
    );

    return 'rgba(' +
      ((n >> 16) & 255) + ',' +
      ((n >> 8) & 255) + ',' +
      (n & 255) + ',' +
      alpha + ')';
  }

  function drawEye(ctx, eye, product, strength) {

    const x = eye.x;
    const y = eye.y;
    const r = eye.radius;

    ctx.save();

    ctx.beginPath();

    eye.lid.forEach((p, index) => {
      if (index === 0) {
        ctx.moveTo(p.x, p.y);
      } else {
        ctx.lineTo(p.x, p.y);
      }
    });

    ctx.closePath();
    ctx.clip();

    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();

    const gradient = ctx.createRadialGradient(
      x, y, 0,
      x, y, r
    );

    gradient.addColorStop(
      0, rgba(product.color, 0)
    );

    gradient.addColorStop(
      0.32, rgba(product.color, 0)
    );

    gradient.addColorStop(
      0.48, rgba(product.color, strength * 0.75)
    );

    gradient.addColorStop(
      0.75, rgba(product.color, strength)
    );

    gradient.addColorStop(
      0.94, rgba(product.edge, strength * 0.85)
    );

    gradient.addColorStop(
      1, rgba(product.edge, 0)
    );

    ctx.fillStyle = gradient;

    ctx.fillRect(
      x - r,
      y - r,
      r * 2,
      r * 2
    );

    ctx.restore();
  }

  function apply(
    canvas,
    originalImage,
    landmarks,
    product,
    strength = 0.65
  ) {

    if (!canvas || !originalImage || !product) {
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
      0, 0, canvas.width, canvas.height
    );

    ctx.drawImage(
      originalImage,
      0, 0, canvas.width, canvas.height
    );

    if (eyes.length !== 2) {
      return false;
    }

    const opacity = Math.max(
      0,
      Math.min(0.85, Number(strength) || 0)
    );

    eyes.forEach(eye => {
      drawEye(ctx, eye, product, opacity);
    });

    return true;
  }

  window.LensLibrary = {
    version: '4.0',
    getBrands,
    getProducts,
    getAllProducts,
    getEyes,
    apply
  };

  console.info(
    'BLUE FRAME V4:',
    getAllProducts().length,
    'contact lens colors loaded'
  );

})();


/* ==========================================
   THE BLUE FRAME
   LUXURY BEAUTY EXPERIENCE
   VERSION 5.0
   ========================================== */

(() => {

  'use strict';

  function init() {

    const $ = id => document.getElementById(id);

    const library = window.LensLibrary;
    const advisor = window.ContactAdvisor;

    const root = $('contactExperience');

    if (!root || !library || !advisor) return;

    if ($('luxury-v5-style')) return;

    root.classList.add('luxury-v5');

    /* ======================================
       BRAND IDENTITIES
       ====================================== */

    const identities = {

      lensme: {
        name: 'LENS ME',
        arabic: 'لينس مي',
        color: '#765340',
        light: '#EDE0D4',
        dark: '#4C3429',
        slogan: 'جمال طبيعي بتفاصيل ساحرة',
        description: 'ألوان تنسجم مع جمالك'
      },

      korean: {
        name: 'KOREAN STYLE',
        arabic: 'كوريان ستايل',
        color: '#92677D',
        light: '#F0E2E9',
        dark: '#674557',
        slogan: 'نعومة تلامس جمالك',
        description: 'لمسات عصرية وإطلالة ناعمة'
      },

      xlens: {
        name: 'X LENS',
        arabic: 'إكس لينس',
        color: '#55766C',
        light: '#DFE9E2',
        dark: '#304F46',
        slogan: 'تميّزي بنظرة لا تُنسى',
        description: 'ألوان تعبّر عن شخصيتك'
      },

      diva: {
        name: 'DIVA',
        arabic: 'ديفا',
        color: '#9C8056',
        light: '#F0E5D4',
        dark: '#6B5130',
        slogan: 'كوني عنواناً للأناقة',
        description: 'إطلالات تليق بتفرّدك'
      }

    };

    /* ======================================
       LUXURY DESIGN SYSTEM
       ====================================== */

    const css = document.createElement('style');

    css.id = 'luxury-v5-style';

    css.textContent = `

      #contactExperience.luxury-v5 {

        --lux-navy:#102A56;
        --lux-gold:#B9A17A;
        --lux-pearl:#FBF8F3;
        --lux-muted:#827362;

        direction:rtl;
        width:100%;
        max-width:1000px;
        min-height:90vh;
        margin:auto;
        padding:18px;
        box-sizing:border-box;
        color:var(--lux-navy);

        background:
          radial-gradient(
            ellipse at 0% 0%,
            #E9DDCA 0%,
            transparent 38%
          ),
          radial-gradient(
            ellipse at 100% 40%,
            #E5EAF5 0%,
            transparent 45%
          ),
          linear-gradient(
            150deg,
            #FFFFFF,
            #FBF8F3 60%,
            #F0E9DF
          );

        border-radius:26px;
        overflow:hidden;

      }

      .luxury-v5 *,
      .luxury-v5 *::before,
      .luxury-v5 *::after {

        box-sizing:border-box;

      }

      .luxury-v5 h1 {

        color:#102A56 !important;
        font-size:clamp(26px,5vw,40px) !important;
        line-height:1.5;
        font-weight:800;
        text-align:center;
        margin:12px 0 5px;

      }

      .luxury-v5 h2 {

        color:#102A56 !important;
        text-align:center;
        font-size:clamp(21px,4vw,28px) !important;
        margin:18px 0 10px;

      }

      .luxury-v5 p {

        line-height:1.8;

      }

      .lux5-signature {

        text-align:center;
        color:#102A56;
        letter-spacing:3px;
        font-family:Georgia,serif;
        font-size:13px;
        padding:12px 0 5px;

      }

      .lux5-signature small {

        display:block;
        font-size:8px;
        letter-spacing:4px;
        color:#9C8056;
        margin-top:7px;

      }

      .lux5-divider {

        display:flex;
        align-items:center;
        justify-content:center;
        gap:10px;
        margin:10px auto;
        color:#B9A17A;

      }

      .lux5-divider::before,
      .lux5-divider::after {

        content:'';
        width:55px;
        height:1px;
        background:linear-gradient(
          90deg,
          transparent,
          #B9A17A,
          transparent
        );

      }

      .lux5-intro {

        text-align:center;
        color:#827362;
        font-size:14px;
        margin:6px auto 20px;
        max-width:420px;

      }

      .luxury-v5 .bf42-progress {

        gap:8px;
        margin:18px 0 24px;

      }

      .luxury-v5 .bf42-progress span {

        border-bottom:2px solid #E3D9C9;
        color:#9A8D7D;
        padding:9px 0;
        font-size:11px;

      }

      .luxury-v5 .bf42-progress span.selected {

        border-color:#B9A17A;
        color:#102A56;

      }

      /* ==================================
         BRAND GALLERY
         ================================== */

      #contactExperience #contactBrandList {

        display:grid !important;
        grid-template-columns:
          repeat(2,minmax(0,1fr)) !important;
        gap:14px !important;

      }

      #contactExperience
      #contactBrandList .lux5-brand {

        position:relative;
        display:flex !important;
        flex-direction:column;
        align-items:stretch;
        padding:0 !important;
        margin:0;
        border:1px solid #FFFFFF;
        border-radius:22px !important;
        overflow:hidden;
        background:var(--brand-light);
        color:var(--brand-dark);
        box-shadow:0 8px 24px #102A5612;
        min-height:0;
        cursor:pointer;
        text-align:center;
        transition:
          transform .3s ease,
          box-shadow .3s ease;

      }

      #contactBrandList .lux5-brand:hover {

        transform:translateY(-3px);
        box-shadow:0 14px 30px #102A5622;

      }

      .lux5-brand-visual {

        position:relative;
        width:100%;
        aspect-ratio:4/4.5;
        overflow:hidden;
        display:flex;
        align-items:center;
        justify-content:center;

        background:
          radial-gradient(
            circle at 25% 15%,
            #FFFFFF88,
            transparent 50%
          ),
          linear-gradient(
            145deg,
            var(--brand-light),
            var(--brand-color)
          );

      }

      .lux5-brand-visual::after {

        content:'';
        position:absolute;
        inset:0;
        pointer-events:none;
        background:linear-gradient(
          transparent 55%,
          #00000025
        );

      }

      .lux5-brand-photo {

        position:absolute;
        inset:0;
        width:100%;
        height:100%;
        object-fit:cover;
        opacity:0;
        transition:opacity .6s ease;

      }

      .lux5-brand-photo.loaded {

        opacity:1;

      }

      .lux5-brand-monogram {

        font-family:Georgia,serif;
        font-size:clamp(55px,13vw,105px);
        font-weight:400;
        color:#FFFFFFAA;
        letter-spacing:-5px;
        text-shadow:0 8px 35px #00000012;

      }

      .lux5-brand-count {

        position:absolute;
        z-index:2;
        top:12px;
        right:12px;
        background:#FFFFFFE8;
        color:var(--brand-dark);
        border-radius:50px;
        font-size:11px;
        padding:7px 11px;

      }

      .lux5-brand-body {

        display:flex;
        flex-direction:column;
        align-items:center;
        flex:1;
        padding:16px 10px 14px;
        gap:7px;

      }

      .lux5-brand-name {

        direction:ltr;
        font-family:Georgia,serif;
        font-size:clamp(16px,3.5vw,25px);
        letter-spacing:1.5px;
        color:var(--brand-dark);
        font-weight:700;

      }

      .lux5-brand-slogan {

        font-size:13px;
        line-height:1.7;
        color:var(--brand-dark);

      }

      .lux5-brand-cta {

        display:block;
        width:100%;
        margin-top:auto;
        padding:11px 5px;
        border-radius:50px;
        background:var(--brand-dark);
        color:white;
        font-size:12px;

      }

      #contactBrandList .contact-card:disabled {

        grid-column:1/-1;
        min-height:75px !important;
        opacity:.65;
        border:1px dashed #CBB68D !important;
        background:#FFFFFF77 !important;
        box-shadow:none !important;

      }

      /* ==================================
         PRODUCT GALLERY
         ================================== */

      #contactExperience #contactProductList {

        display:grid !important;
        grid-template-columns:
          repeat(2,minmax(0,1fr)) !important;
        gap:14px !important;

      }

      #contactExperience
      #contactProductList .lux5-product {

        display:flex !important;
        flex-direction:column;
        align-items:stretch;
        min-width:0;
        border:1px solid #E6DDD0 !important;
        border-radius:20px !important;
        padding:0 !important;
        overflow:hidden;
        background:#FFFFFF !important;
        box-shadow:0 7px 20px #102A5609;
        text-align:center;
        color:#102A56;
        transition:transform .25s ease;

      }

      .lux5-product-visual {

        position:relative;
        width:100%;
        aspect-ratio:1/1;
        display:flex;
        align-items:center;
        justify-content:center;
        overflow:hidden;

        background:radial-gradient(
          circle at 35% 25%,
          #FFFFFF,
          var(--brand-light)
        );

      }

      .lux5-iris {

        width:66%;
        max-width:140px;
        aspect-ratio:1/1;
        border-radius:50%;
        object-fit:contain;
        filter:drop-shadow(
          0 8px 12px #00000018
        );

      }

      .lux5-product-photo {

        position:absolute;
        inset:0;
        width:100%;
        height:100%;
        object-fit:cover;
        opacity:0;
        transition:opacity .5s ease;

      }

      .lux5-product-photo.loaded {

        opacity:1;

      }

      .lux5-eye-photo {

        width:100%;
        aspect-ratio:2.6/1;
        object-fit:cover;
        display:block;

      }

      .lux5-product-body {

        display:flex;
        flex-direction:column;
        align-items:center;
        flex:1;
        padding:12px 8px;
        gap:6px;

      }

      .lux5-product-name {

        font-family:Georgia,serif;
        font-weight:700;
        font-size:18px;
        letter-spacing:1px;
        direction:ltr;
        color:#102A56;

      }

      .lux5-product-description {

        font-size:12px;
        line-height:1.7;
        color:#827362;
        min-height:35px;

      }

      .lux5-product-cta {

        display:block;
        width:100%;
        padding:10px 5px;
        margin-top:auto;
        background:#102A56;
        color:white;
        border-radius:50px;
        font-size:12px;

      }

      .luxury-v5 .bf42-collection {

        grid-column:1/-1;
        padding:16px 10px;
        margin-top:12px;
        border-radius:0;
        background:transparent;
        color:#102A56;
        border-bottom:1px solid #CBB68D;
        text-align:center;
        font-family:Georgia,serif;
        letter-spacing:2px;
        font-size:18px;

      }

      /* ==================================
         CAMERA
         ================================== */

      #contactCameraPanel {

        text-align:center;

      }

      .lux5-camera-wrap {

        position:relative;
        width:100%;
        max-width:620px;
        margin:14px auto;
        overflow:hidden;
        border-radius:28px;
        background:#102A56;

      }

      #contactVideo {

        width:100% !important;
        max-height:55vh;
        object-fit:contain;
        display:block;
        border-radius:28px;

      }

      .lux5-camera-guide {

        position:absolute;
        top:50%;
        left:50%;
        width:57%;
        height:78%;
        border:2px dashed #FFFFFFB8;
        border-radius:48%;
        transform:translate(-50%,-50%);
        box-shadow:0 0 0 200px #102A5620;
        pointer-events:none;

      }

      .lux5-camera-caption {

        position:absolute;
        bottom:10px;
        left:50%;
        transform:translateX(-50%);
        color:white;
        background:#102A5680;
        padding:7px 12px;
        border-radius:50px;
        font-size:11px;
        white-space:nowrap;
        pointer-events:none;

      }

      #contactCount {

        color:#FFFFFF;
        font-size:64px;
        text-shadow:0 2px 12px #102A56;

      }

      /* ==================================
         PRIVACY
         ================================== */

      .luxury-v5 .bf42-privacy {

        background:#FFFFFFB8;
        border:1px solid #E2D7C5;
        border-radius:20px;
        padding:14px;
        box-shadow:0 5px 20px #102A5606;

      }

      .luxury-v5 .bf42-privacy h3 {

        color:#102A56;

      }

      .luxury-v5 .bf42-privacy p {

        color:#776C60;
        font-size:12px;

      }

      .luxury-v5 .bf42-shield {

        color:#B9A17A;

      }

      /* ==================================
         VIRTUAL TRY ON
         ================================== */

      .luxury-v5 .bf42-gallery {

        grid-template-columns:
          minmax(0,1fr) minmax(0,1fr);
        background:#FFFFFFB8;
        border:1px solid #E3D9C9;
        border-radius:25px;
        padding:10px;
        gap:10px;
        box-shadow:0 8px 25px #102A5610;

      }

      .luxury-v5 .bf42-photo h3 {

        color:#827362;
        font-size:12px;
        font-weight:500;

      }

      #contactCanvas,
      #contactZoom {

        max-width:100% !important;
        height:auto !important;
        border-radius:18px !important;

      }

      .luxury-v5 #contactCanvas {

        max-height:420px;
        object-fit:contain;

      }

      .luxury-v5 .bf42-current {

        color:#102A56;
        background:#FFFFFFB8;
        border:1px solid #D8C9B1;
        border-radius:18px;
        font-size:14px;
        line-height:1.8;
        padding:14px;

      }

      .luxury-v5 .bf42-heading {

        color:#827362;
        font-size:13px;
        font-weight:500;

      }

      .luxury-v5 .bf42-levels {

        background:#EDE6DB;
        padding:5px;
        border-radius:50px;
        gap:4px;

      }

      .luxury-v5 .bf42-levels button {

        border:0;
        border-radius:50px;
        background:transparent;
        color:#827362;
        font-size:12px;

      }

      .luxury-v5
      .bf42-levels button.selected {

        background:#102A56;
        color:#FFFFFF;
        box-shadow:0 4px 12px #102A5625;

      }

      .luxury-v5 .bf42-navigation button,
      .luxury-v5 .bf42-return {

        border:1px solid #CBB68D !important;
        background:#FFFFFFB8 !important;
        border-radius:50px !important;
        color:#102A56 !important;
        font-size:12px;

      }

      /* ==================================
         QUICK COLOR BOUTIQUE
         ================================== */

      .lux5-boutique {

        margin:16px 0;
        padding:14px;
        background:#FFFFFFB8;
        border:1px solid #E3D9C9;
        border-radius:22px;

      }

      .lux5-boutique h3 {

        text-align:center;
        color:#102A56;
        font-size:17px;
        margin:4px 0 12px;

      }

      .lux5-brand-tabs {

        display:grid;
        grid-template-columns:repeat(2,minmax(0,1fr));
        gap:7px;
        margin-bottom:12px;

      }

      .lux5-brand-tab {

        padding:11px 4px;
        border:1px solid #E3D9C9;
        border-radius:50px;
        background:#FFFFFF;
        color:#102A56;
        font-family:Georgia,serif;
        font-size:11px;
        cursor:pointer;

      }

      .lux5-brand-tab.active {

        color:#FFFFFF;
        background:#102A56;
        border-color:#102A56;

      }

      .lux5-color-strip {

        display:flex;
        gap:10px;
        overflow-x:auto;
        padding:8px 2px 14px;
        scroll-snap-type:x proximity;

      }

      .lux5-color-choice {

        flex:0 0 82px;
        min-width:0;
        padding:6px;
        background:white;
        border:1px solid #E3D9C9;
        border-radius:14px;
        color:#102A56;
        scroll-snap-align:start;
        cursor:pointer;

      }

      .lux5-color-choice.active {

        border:2px solid #B9A17A;
        background:#F8F1E5;

      }

      .lux5-color-choice img {

        display:block;
        width:100%;
        aspect-ratio:1/1;
        object-fit:cover;
        border-radius:50%;
        margin-bottom:5px;

      }

      .lux5-color-choice span {

        display:block;
        font-size:10px;
        line-height:1.5;
        overflow-wrap:anywhere;

      }

      .lux5-scroll-note {

        color:#827362;
        text-align:center;
        font-size:11px;
        margin:4px 0;

      }

      /* ==================================
         PRIMARY ACTIONS
         ================================== */

      .luxury-v5 button.lux5-primary {

        width:100%;
        min-height:54px;
        padding:15px 10px;
        color:#FFFFFF !important;
        border:1px solid #B9A17A !important;
        border-radius:50px !important;
        background:linear-gradient(
          135deg,
          #102A56,
          #21467E
        ) !important;
        font-weight:700;
        font-size:15px;
        box-shadow:0 8px 20px #102A5620;

      }

      .luxury-v5 button:disabled {

        cursor:not-allowed;
        opacity:.5;

      }

      /* ==================================
         FINAL SELECTION
         ================================== */

      .lux5-final {

        overflow:hidden;
        border:1px solid #D8C9B1;
        border-radius:26px;
        text-align:center;
        background:linear-gradient(
          160deg,
          #FFFFFF,
          #F0E6D6
        );
        padding:22px;
        margin:16px 0;

      }

      .lux5-final-photo {

        display:block;
        width:100%;
        max-width:330px;
        max-height:320px;
        object-fit:contain;
        border-radius:20px;
        margin:0 auto 15px;

      }

      .lux5-final-name {

        font-family:Georgia,serif;
        color:#102A56;
        font-size:25px;
        margin:10px 0;

      }

      .lux5-final-description {

        color:#827362;
        font-size:14px;
        line-height:1.9;

      }

      #contactSummary {

        border-radius:20px;
        padding:16px;
        background:#FFFFFFB8;
        border:1px solid #E3D9C9;

      }

      .lux5-enter {

        animation:lux5Reveal .5s ease both;

      }

      @keyframes lux5Reveal {

        from {

          opacity:0;
          transform:translateY(10px);

        }

        to {

          opacity:1;
          transform:translateY(0);

        }

      }

      @media(max-width:600px) {

        #contactExperience.luxury-v5 {

          padding:12px;
          border-radius:18px;

        }

        #contactExperience #contactBrandList,
        #contactExperience #contactProductList {

          gap:10px !important;

        }

        .lux5-brand-body {

          padding:12px 7px;

        }

        .lux5-brand-slogan {

          font-size:12px;

        }

        .lux5-brand-cta {

          font-size:11px;

        }

        .luxury-v5 #contactCanvas {

          max-height:280px;

        }

        .luxury-v5 .bf42-gallery {

          gap:7px;
          padding:7px;

        }

        .lux5-product-name {

          font-size:16px;

        }

      }

      @media(prefers-reduced-motion:reduce) {

        .luxury-v5 *,
        .luxury-v5 *::before,
        .luxury-v5 *::after {

          animation:none !important;
          transition:none !important;

        }

      }

      [hidden] {

        display:none !important;

      }

    `;

    document.head.append(css);

    /* ======================================
       UTILITIES
       ====================================== */

    function element(tag,className,text) {

      const node = document.createElement(tag);

      if (className) node.className = className;

      if (text !== undefined) {

        node.textContent = text;

      }

      return node;

    }

    function getIdentity(brand) {

      return identities[brand.id] || {

        name:brand.name,
        color:'#B9A17A',
        light:'#F0E6D6',
        dark:'#102A56',
        slogan:'اكتشفي إطلالتك المميزة'

      };

    }

    function setIdentity(node,brand) {

      const id = getIdentity(brand);

      node.style.setProperty(
        '--brand-color',id.color
      );

      node.style.setProperty(
        '--brand-light',id.light
      );

      node.style.setProperty(
        '--brand-dark',id.dark
      );

    }

    function optionalImage(src,className,alt) {

      if (!src) return null;

      const img = element('img',className);

      img.alt = alt || '';
      img.loading = 'lazy';

      img.onload = () => {

        img.classList.add('loaded');

      };

      img.onerror = () => {

        img.remove();

      };

      img.src = src;

      return img;

    }

    function irisImage(product,className) {

      const img = element('img',className);

      img.alt = product.name;

      try {

        img.src = library.createPreview(
          product,240
        );

      } catch (error) {

        img.style.background =
          product.color || '#9C8056';

      }

      return img;

    }

    function activeBrands() {

      return library.getBrands().filter(
        brand => brand.enabled !== false
      );

    }

    function animate(panel) {

      panel.classList.remove('lux5-enter');

      void panel.offsetWidth;

      panel.classList.add('lux5-enter');

    }

    /* ======================================
       LUXURY SIGNATURE
       ====================================== */

    const signature = element(
      'div',
      'lux5-signature',
      'THE BLUE FRAME'
    );

    signature.append(

      element(
        'small',
        '',
        'BEAUTY EXPERIENCE'
      )

    );

    root.prepend(signature);

    const title = root.querySelector('h1');

    if (title) {

      title.textContent = 'جمالك يبدأ من نظرة';

      title.after(

        element('div','lux5-divider','✦')

      );

    }

    /* ======================================
       BRAND BOUTIQUE
       ====================================== */

    const brandPanel = $('contactBrands');
    const brandList = $('contactBrandList');

    if (brandPanel && brandList) {

      const heading = brandPanel.querySelector('h2');

      if (heading) {

        heading.textContent = 'لكل نظرة حكاية';

      }

      const intro = element(

        'p',
        'lux5-intro',
        'اكتشفي عالم الألوان واختاري ما يشبه جمالك'

      );

      brandList.before(intro);

    }

    function decorateBrands() {

      if (!brandList) return;

      const cards = Array.from(
        brandList.querySelectorAll('.contact-card')
      );

      const brands = library.getBrands();

      cards.forEach((card,index) => {

        const brand = brands[index];

        if (!brand ||
            card.disabled ||
            card.dataset.lux5 === 'brand') {

          return;

        }

        card.dataset.lux5 = 'brand';

        const identity = getIdentity(brand);

        const products = library.getProducts(
          brand.id
        );

        card.classList.add('lux5-brand');

        setIdentity(card,brand);

        const visual = element(
          'div','lux5-brand-visual'
        );

        const monogram = element(

          'div',
          'lux5-brand-monogram',
          identity.name.charAt(0)

        );

        visual.append(monogram);

        const image = optionalImage(

          brand.image,
          'lux5-brand-photo',
          identity.name

        );

        if (image) visual.append(image);

        visual.append(

          element(

            'span',
            'lux5-brand-count',
            products.length + ' لوناً'

          )

        );

        const body = element(
          'div','lux5-brand-body'
        );

        body.append(

          element(
            'div',
            'lux5-brand-name',
            identity.name
          ),

          element(
            'div',
            'lux5-brand-slogan',
            identity.slogan
          ),

          element(
            'span',
            'lux5-brand-cta',
            'اكتشفي المجموعة'
          )

        );

        card.replaceChildren(visual,body);

      });

    }

    /* ======================================
       PRODUCT BOUTIQUE
       ====================================== */

    const productList = $('contactProductList');

    function currentBrand() {

      const title = $('contactBrandTitle');

      if (!title) return null;

      const text = title.textContent.toUpperCase();

      return library.getBrands().find(brand => {

        return text.includes(
          brand.name.toUpperCase()
        );

      });

    }

    function decorateProducts() {

      if (!productList) return;

      const brand = currentBrand();

      if (!brand) return;

      const products = library.getProducts(
        brand.id
      );

      const cards = Array.from(

        productList.querySelectorAll(
          '.contact-card'
        )

      );

      cards.forEach((card,index) => {

        const product = products[index];

        if (!product ||
            card.dataset.lux5 === 'product') {

          return;

        }

        card.dataset.lux5 = 'product';

        card.classList.add('lux5-product');

        setIdentity(card,brand);

        const visual = element(
          'div','lux5-product-visual'
        );

        visual.append(

          irisImage(product,'lux5-iris')

        );

        const photo = optionalImage(

          product.marketingImage,
          'lux5-product-photo',
          product.name

        );

        if (photo) visual.append(photo);

        const body = element(
          'div','lux5-product-body'
        );

        body.append(

          element(
            'div',
            'lux5-product-name',
            product.name
          ),

          element(
            'div',
            '',
            product.arabicName || ''
          ),

          element(
            'div',
            'lux5-product-description',
            product.description ||
            'لمسة جمال تليق بإطلالتك'
          ),

          element(
            'span',
            'lux5-product-cta',
            'جرّبي هذا اللون'
          )

        );

        card.replaceChildren(visual);

        const eye = optionalImage(

          product.eyeImage,
          'lux5-eye-photo',
          product.name

        );

        if (eye) card.append(eye);

        card.append(body);

      });

    }

    /* ======================================
       CAMERA GUIDE
       ====================================== */

    const video = $('contactVideo');

    if (video && video.parentNode) {

      const cameraWrap = element(
        'div','lux5-camera-wrap'
      );

      video.before(cameraWrap);

      cameraWrap.append(video);

      const guide = element(
        'div','lux5-camera-guide'
      );

      const caption = element(

        'div',
        'lux5-camera-caption',
        'ضعي وجهك داخل الإطار'

      );

      cameraWrap.append(guide,caption);

      function syncCamera() {

        cameraWrap.hidden = video.hidden;

      }

      new MutationObserver(syncCamera).observe(

        video,

        {
          attributes:true,
          attributeFilter:['hidden']
        }

      );

      syncCamera();

    }

    /* ======================================
       QUICK SWITCHING WITHOUT NEW CAPTURE
       ====================================== */

    const tryon = $('contactTryon');
    const selected = $('contactSelected');

    let selectedBrand = null;
    let selectedProduct = null;
    let browsingBrand = null;
    let switching = false;
    let scheduled = false;

    const boutique = element(
      'div','lux5-boutique'
    );

    const tabs = element(
      'div','lux5-brand-tabs'
    );

    const strip = element(
      'div','lux5-color-strip'
    );

    boutique.append(

      element(
        'h3',
        '',
        'اكتشفي المزيد من الإطلالات'
      ),

      tabs,

      strip,

      element(
        'p',
        'lux5-scroll-note',
        'مرّري الألوان واختاري إطلالتك المفضلة'
      )

    );

    if (tryon) {

      const gallery = tryon.querySelector(
        '.bf42-gallery'
      );

      const levels = tryon.querySelector(
        '.bf42-levels'
      );

      if (levels) {

        levels.after(boutique);

      } else if (gallery) {

        gallery.after(boutique);

      } else {

        tryon.append(boutique);

      }

    }

    function readSelection() {

      if (!selected) return;

      const text = selected.textContent.toUpperCase();

      for (const brand of activeBrands()) {

        const products = library.getProducts(
          brand.id
        );

        const match = products.find(product => {

          const prefix = (
            brand.name + ' - ' + product.name
          ).toUpperCase();

          return text.startsWith(prefix + ' |') ||
                 text === prefix;

        });

        if (match) {

          selectedBrand = brand;
          selectedProduct = match;

          return;

        }

      }

    }

    function switchProduct(brand,product) {

      if (switching || !tryon || tryon.hidden) {

        return;

      }

      switching = true;

      const oldScroll = window.scrollY;

      const strength = $('contactStrength');

      const oldStrength = strength
        ? strength.value
        : '0.72';

      try {

        const brands = library.getBrands();

        const brandIndex = brands.findIndex(
          item => item.id === brand.id
        );

        const products = library.getProducts(
          brand.id
        );

        const productIndex = products.findIndex(
          item => item.id === product.id
        );

        if (brandIndex < 0 || productIndex < 0) {

          throw new Error('Product not found');

        }

        advisor.showBrands();

        const brandCards = brandList
          .querySelectorAll('.contact-card');

        const brandCard = brandCards[brandIndex];

        if (!brandCard || brandCard.disabled) {

          throw new Error('Brand unavailable');

        }

        brandCard.click();

        const productCards = productList
          .querySelectorAll('.contact-card');

        const productCard = productCards[productIndex];

        if (!productCard) {

          throw new Error('Color unavailable');

        }

        productCard.click();

        if (!tryon.hidden) {

          if (strength) {

            strength.value = oldStrength;

            strength.dispatchEvent(

              new Event('input',{
                bubbles:true
              })

            );

          }

          selectedBrand = brand;
          selectedProduct = product;
          browsingBrand = brand;

          renderBoutique();

          requestAnimationFrame(() => {

            window.scrollTo(0,oldScroll);

          });

        }

      } catch (error) {

        console.warn(
          'Luxury color switch:',
          error
        );

        const status = $('contactStatus');

        if (status) {

          status.textContent =
            'اختاري اللون من المجموعة للمتابعة.';

        }

      } finally {

        switching = false;

      }

    }

    function renderBoutique() {

      if (!tryon || tryon.hidden) return;

      readSelection();

      if (!browsingBrand) {

        browsingBrand =
          selectedBrand || activeBrands()[0];

      }

      if (!browsingBrand) return;

      const oldScroll = strip.scrollLeft;

      tabs.replaceChildren();
      strip.replaceChildren();

      activeBrands().forEach(brand => {

        const tab = element(

          'button',
          'lux5-brand-tab',
          getIdentity(brand).name

        );

        tab.type = 'button';

        tab.classList.toggle(

          'active',
          brand.id === browsingBrand.id

        );

        tab.onclick = () => {

          browsingBrand = brand;

          renderBoutique();

          strip.scrollLeft = 0;

        };

        tabs.append(tab);

      });

      library.getProducts(browsingBrand.id)
        .forEach(product => {

          const brand = browsingBrand;

          const button = element(

            'button',
            'lux5-color-choice'

          );

          button.type = 'button';

          button.classList.toggle(

            'active',

            selectedBrand?.id === brand.id &&
            selectedProduct?.id === product.id

          );

          const img = irisImage(product,'');

          if (product.eyeImage) {

            const fallback = img.src;

            img.onerror = () => {

              img.onerror = null;
              img.src = fallback;

            };

            img.src = product.eyeImage;

          }

          button.append(

            img,

            element(
              'span',
              '',
              product.name
            )

          );

          button.onclick = () => {

            switchProduct(brand,product);

          };

          strip.append(button);

        });

      strip.scrollLeft = oldScroll;

    }

    function scheduleBoutique() {

      if (scheduled) return;

      scheduled = true;

      requestAnimationFrame(() => {

        scheduled = false;

        if (!switching) renderBoutique();

      });

    }

    if (selected) {

      new MutationObserver(scheduleBoutique)
        .observe(selected,{

          childList:true,
          characterData:true,
          subtree:true

        });

    }

    /* ======================================
       FINAL CHOICE
       ====================================== */

    const finish = $('contactFinish');

    let finalCard = null;

    function renderFinal() {

      if (!finish || finish.hidden) return;

      if (finalCard) finalCard.remove();

      finalCard = element(
        'div','lux5-final'
      );

      finalCard.append(

        element(
          'div',
          'lux5-divider',
          '✦'
        ),

        element(
          'h2',
          '',
          'اختيار يليق بجمالك'
        )

      );

      if (selectedProduct) {

        const photo = optionalImage(

          selectedProduct.marketingImage,
          'lux5-final-photo',
          selectedProduct.name

        );

        if (photo) {

          const fallback = irisImage(

            selectedProduct,
            'lux5-final-photo'

          );

          photo.onerror = () => {

            photo.replaceWith(fallback);

          };

          finalCard.append(photo);

        } else {

          finalCard.append(

            irisImage(
              selectedProduct,
              'lux5-final-photo'
            )

          );

        }

        finalCard.append(

          element(

            'div',
            'lux5-final-name',

            (selectedBrand?.name || '') +
            ' · ' +
            selectedProduct.name

          )

        );

      }

      finalCard.append(

        element(

          'p',
          'lux5-final-description',

          'إطلالة جميلة تبدأ باختيارك. ' +
          'توجهي إلى مستشار المبيعات ' +
          'للتأكد من توفر المنتج وإتمام طلبك.'

        )

      );

      finish.prepend(finalCard);

    }

    /* ======================================
       POLISHED ACTION BUTTONS
       ====================================== */

    root.querySelectorAll('button')
      .forEach(button => {

        const action =
          button.getAttribute('onclick') || '';

        if (
          action.includes('ContactAdvisor.approve')
        ) {

          button.classList.add('lux5-primary');

          button.textContent =
            'هذا اختياري المفضل';

        }

        if (
          action.includes('ContactAdvisor.compare')
        ) {

          button.textContent =
            'قارني قبل وبعد';

        }

      });

    [
      'contactStart',
      'contactCapture'
    ].forEach(id => {

      const button = $(id);

      if (button) {

        button.classList.add('lux5-primary');

      }

    });

    /* ======================================
       PANEL TRANSITIONS
       ====================================== */

    const panels = {

      contactBrands:'لكل نظرة حكاية',

      contactProducts:'اكتشفي لونك المفضل',

      contactCameraPanel:'لنكتشف جمال عينيك',

      contactTryon:'تألقي بإطلالة جديدة',

      contactFinish:'اختيار يليق بجمالك'

    };

    Object.keys(panels).forEach(id => {

      const panel = $(id);

      if (!panel) return;

      new MutationObserver(() => {

        if (panel.hidden) return;

        if (title) {

          title.textContent = panels[id];

        }

        animate(panel);

        if (id === 'contactBrands') {

          decorateBrands();

        }

        if (id === 'contactProducts') {

          decorateProducts();

        }

        if (id === 'contactTryon') {

          readSelection();

          browsingBrand =
            selectedBrand || browsingBrand;

          scheduleBoutique();

        }

        if (id === 'contactFinish') {

          renderFinal();

        }

      }).observe(panel,{

        attributes:true,
        attributeFilter:['hidden']

      });

    });

    /* ======================================
       WATCH DYNAMIC CATALOGS
       ====================================== */

    if (brandList) {

      new MutationObserver(decorateBrands)
        .observe(brandList,{
          childList:true
        });

    }

    if (productList) {

      new MutationObserver(decorateProducts)
        .observe(productList,{
          childList:true
        });

    }

    /* ======================================
       SESSION RESET
       ====================================== */

    new MutationObserver(() => {

      if (!root.hidden) return;

      selectedBrand = null;
      selectedProduct = null;
      browsingBrand = null;

      tabs.replaceChildren();
      strip.replaceChildren();

      if (finalCard) {

        finalCard.remove();
        finalCard = null;

      }

    }).observe(root,{

      attributes:true,
      attributeFilter:['hidden']

    });

    decorateBrands();
    decorateProducts();

    console.info(

      'THE BLUE FRAME - LUXURY V5.0 READY'

    );

  }

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      init
    );

  } else {

    init();

  }

})();

/* ==========================================
   THE BLUE FRAME - V5.1
   LUXURY BEAUTY EDITION
   ========================================== */

(() => {

  'use strict';

  function init() {

    const $ = id => document.getElementById(id);
    const root = $('contactExperience');
    const tryon = $('contactTryon');
    const finish = $('contactFinish');

    if (!root || $('luxury51-style')) return;

    const style = document.createElement('style');
    style.id = 'luxury51-style';

    style.textContent = `

      #contactExperience.luxury-v5 {

        --lux-navy:#123B83;
        --lux-gold:#B89B72;
        --lux-pearl:#FAF7F2;
        --lux-muted:#62554E;

        font-family:Tahoma,Arial,sans-serif;
        color:#181818;
        background:#FAF7F2;
        padding:18px;
        border-radius:24px;

      }

      #contactExperience button {
        font-family:inherit;
      }

      #contactExperience h1 {

        color:#650F32 !important;
        font-size:clamp(27px,5vw,42px) !important;
        font-weight:800;
        line-height:1.5;

      }

      #contactExperience h2 {

        color:#181818 !important;
        font-size:24px !important;
        font-weight:800;

      }

      #contactExperience p {

        font-size:15px;
        line-height:1.9;
        color:#51443D;

      }

      .lux5-signature {

        color:#123B83;
        font-family:Arial,sans-serif;
        font-size:16px;
        font-weight:800;
        letter-spacing:3px;

      }

      .lux5-signature small {

        color:#650F32;
        font-size:10px;
        font-weight:700;

      }

      .lux5-divider {
        color:#B89B72;
      }

      .lux5-intro {

        color:#650F32 !important;
        font-size:16px !important;
        font-weight:700;

      }

      /* BRAND COLLECTION */

      #contactExperience
      #contactBrandList .lux5-brand {

        border:1px solid #D8C7AE;
        border-radius:20px !important;
        background:#FFFFFF;
        box-shadow:0 8px 24px #18181812;

      }

      .lux5-brand-visual {

        background:linear-gradient(
          145deg,
          var(--brand-dark),
          var(--brand-color)
        );

      }

      .lux5-brand-monogram {

        color:#E8D5B8;
        font-family:Georgia,serif;
        font-size:clamp(65px,14vw,110px);
        text-shadow:0 8px 25px #00000035;

      }

      .lux5-brand-body {

        background:#FFFFFF;
        padding:16px 10px;

      }

      .lux5-brand-name {

        color:#181818;
        font-family:Arial,sans-serif;
        font-weight:800;
        font-size:clamp(17px,3.5vw,26px);
        letter-spacing:1px;

      }

      .lux5-brand-slogan {

        color:#51443D;
        font-size:14px;
        font-weight:600;

      }

      .lux5-brand-count {

        background:#FAF7F2;
        color:#181818;
        font-size:12px;
        font-weight:700;

      }

      .lux5-brand-cta {

        background:#650F32;
        color:#FFFFFF;
        font-size:14px;
        font-weight:700;
        padding:12px 6px;

      }

      /* PRODUCT COLLECTION */

      #contactExperience
      #contactProductList .lux5-product {

        background:#FFFFFF !important;
        border:1px solid #D8C7AE !important;
        border-radius:20px !important;
        box-shadow:0 6px 20px #1818180C;

      }

      .lux5-product-visual {

        background:radial-gradient(
          circle at center,
          #FFFFFF,
          #E9DFD1
        );

      }

      .lux5-product-name {

        color:#181818;
        font-family:Arial,sans-serif;
        font-size:20px;
        font-weight:800;

      }

      .lux5-product-description {

        color:#51443D;
        font-size:14px;
        font-weight:600;
        line-height:1.8;

      }

      .lux5-product-cta {

        background:#650F32;
        color:white;
        font-size:14px;
        font-weight:700;
        padding:12px 6px;

      }

      .luxury-v5 .bf42-collection {

        color:#650F32;
        font-family:Arial,sans-serif;
        font-size:20px;
        font-weight:800;
        border-color:#B89B72;

      }

      /* JOURNEY PROGRESS */

      .luxury-v5 .bf42-progress {

        margin:12px 0 18px;

      }

      .luxury-v5 .bf42-progress span {

        font-size:12px;
        font-weight:700;
        color:#62554E;
        border-color:#DED3C3;

      }

      .luxury-v5 .bf42-progress span.selected {

        color:#650F32;
        border-color:#650F32;

      }

      /* PRIVACY */

      .luxury-v5 .bf42-privacy {

        background:#FFFFFF;
        border:1px solid #D8C7AE;
        border-radius:18px;
        padding:14px;

      }

      .luxury-v5 .bf42-privacy h3 {

        color:#650F32;
        font-size:18px;
        font-weight:800;

      }

      .luxury-v5 .bf42-privacy p {

        color:#51443D;
        font-size:14px;

      }

      .luxury-v5 .bf42-shield {

        color:#92754D;

      }

      /* FACE AND EYE PREVIEW */

      .luxury-v5 .bf42-gallery {

        background:#FFFFFF;
        border:1px solid #D8C7AE;
        border-radius:22px;
        box-shadow:0 8px 24px #18181812;
        padding:9px;

      }

      .luxury-v5 .bf42-photo h3 {

        color:#181818;
        font-size:14px;
        font-weight:700;

      }

      .luxury-v5 .bf42-current {

        background:#650F32;
        color:#FFFFFF;
        border:1px solid #B89B72;
        font-size:16px;
        font-weight:700;

      }

      /* EFFECT CONTROL */

      .luxury-v5 .bf42-heading {

        color:#181818;
        font-size:16px;
        font-weight:800;

      }

      .luxury-v5 .bf42-levels {

        background:#EDE5D9;
        border-radius:50px;
        padding:5px;

      }

      .luxury-v5 .bf42-levels button {

        color:#51443D;
        font-size:14px;
        font-weight:700;
        min-height:44px;

      }

      .luxury-v5
      .bf42-levels button.selected {

        background:#181818;
        color:#FFFFFF;

      }

      /* QUICK SELECTION */

      .lux5-boutique {

        background:#FFFFFF;
        border:1px solid #D8C7AE;
        border-radius:22px;
        padding:14px;

      }

      .lux5-boutique h3 {

        color:#181818;
        font-size:18px;
        font-weight:800;

      }

      .lux5-brand-tabs {
        gap:9px;
      }

      .lux5-brand-tab {

        background:#FAF7F2;
        color:#181818;
        border:1px solid #CDBB9F;
        border-radius:12px;
        font-family:Arial,sans-serif;
        font-size:13px;
        font-weight:800;
        min-height:46px;

      }

      .lux5-brand-tab.active {

        background:#650F32;
        color:#FFFFFF;
        border-color:#650F32;

      }

      .lux5-color-choice {

        flex:0 0 88px;
        background:#FFFFFF;
        border:1px solid #D8C7AE;
        border-radius:14px;

      }

      .lux5-color-choice.active {

        background:#F5E8ED;
        border:2px solid #650F32;

      }

      .lux5-color-choice span {

        color:#181818;
        font-family:Arial,sans-serif;
        font-size:12px;
        font-weight:800;

      }

      .lux5-scroll-note {

        color:#62554E !important;
        font-size:13px !important;

      }

      /* MAIN BUTTONS */

      .luxury-v5 button.lux5-primary {

        background:#650F32 !important;
        color:#FFFFFF !important;
        border:1px solid #B89B72 !important;
        border-radius:50px !important;
        min-height:54px;
        font-size:16px;
        font-weight:800;
        box-shadow:0 8px 20px #650F3225;

      }

      #contactTryon .contact-actions button {

        font-size:14px;
        font-weight:700;

      }

      /* FINAL SCREEN */

      .lux5-final {

        background:#FFFFFF;
        border:1px solid #B89B72;
        border-radius:24px;
        box-shadow:0 8px 24px #18181810;

      }

      .lux5-final-name {

        color:#650F32;
        font-family:Arial,sans-serif;
        font-size:25px;
        font-weight:800;

      }

      .lux5-final-description {

        color:#51443D !important;
        font-size:16px !important;
        font-weight:600;

      }

      #contactSummary {

        background:#FFFFFF;
        color:#181818;
        border:1px solid #D8C7AE;
        font-size:15px;
        line-height:1.9;

      }

      .lux51-privacy {

        background:#F1EAE0;
        border:1px solid #D8C7AE;
        border-radius:18px;
        color:#51443D;
        font-size:14px;
        line-height:1.9;
        text-align:center;
        padding:16px;
        margin:14px 0;

      }

      .lux51-privacy strong {

        display:block;
        color:#650F32;
        font-size:17px;
        margin-bottom:8px;

      }

      @media(max-width:600px) {

        #contactExperience.luxury-v5 {
          padding:10px;
        }

        .lux5-brand-name {
          font-size:17px;
        }

        .lux5-brand-slogan {
          font-size:13px;
        }

        .lux5-product-name {
          font-size:18px;
        }

        .lux5-brand-tab {
          font-size:12px;
        }

      }

      [hidden] {
        display:none !important;
      }

    `;

    document.head.appendChild(style);

    /* BRAND PERSONALITIES */

    const palettes = {

      'LENS ME':[
        '#8C6950',
        '#E7D7C5',
        '#35251E'
      ],

      'KOREAN STYLE':[
        '#A94F70',
        '#F2DCE4',
        '#650F32'
      ],

      'X LENS':[
        '#4F7567',
        '#DCE7DF',
        '#183C33'
      ],

      'DIVA':[
        '#9C8056',
        '#E8D9C2',
        '#181818'
      ]

    };

    function updateBrands() {

      root.querySelectorAll('.lux5-brand')
        .forEach(card => {

          const name = card.querySelector(
            '.lux5-brand-name'
          );

          if (!name) return;

          const palette = palettes[
            name.textContent.trim().toUpperCase()
          ];

          if (!palette) return;

          card.style.setProperty(
            '--brand-color',palette[0]
          );

          card.style.setProperty(
            '--brand-light',palette[1]
          );

          card.style.setProperty(
            '--brand-dark',palette[2]
          );

        });

    }

    /* REMOVE DUPLICATE CONTROLS */

    function cleanTryon() {

      if (!tryon || tryon.hidden) return;

      const boutique = tryon.querySelector(
        '.lux5-boutique'
      );

      const tabs = boutique?.querySelector(
        '.lux5-brand-tabs'
      );

      const colors = boutique?.querySelector(
        '.lux5-color-strip'
      );

      const ready = Boolean(
        tabs?.children.length &&
        colors?.children.length
      );

      const navigation = tryon.querySelector(
        '.bf42-navigation'
      );

      if (navigation) {
        navigation.hidden = ready;
      }

      tryon.querySelectorAll('button')
        .forEach(button => {

          if (boutique?.contains(button)) return;

          const action =
            button.getAttribute('onclick') || '';

          const text = button.textContent.trim();

          if (

            action.includes('ContactAdvisor.showBrands') ||

            action.includes('ContactAdvisor.showProducts') ||

            /^(تغيير الماركة|تبديل الماركة|تغيير لون العدسة|تجربة لون آخر)$/.test(text)

          ) {

            if (ready) button.hidden = true;

          }

          if (
            action.includes('ContactAdvisor.approve')
          ) {

            const title =
              'اعتمدي إطلالتك المفضلة';

            if (button.textContent !== title) {
              button.textContent = title;
            }

            button.classList.add('lux5-primary');

          }

        });

      const strength = $('contactStrength');

      if (strength) {

        strength.hidden = true;

        const label = strength.closest('label');

        if (label) {

          if (
            !label.querySelector('.bf42-levels')
          ) {

            label.hidden = true;

          } else {

            Array.from(label.childNodes)
              .forEach(node => {

                if (
                  node.nodeType === 3 &&
                  /درجة|تأثير/.test(node.textContent)
                ) {

                  node.textContent = '';

                }

              });

          }

        }

        tryon.querySelectorAll(
          'label[for="contactStrength"]'
        ).forEach(label => {

          if (
            !label.querySelector('.bf42-levels')
          ) {

            label.hidden = true;

          }

        });

      }

    }

    /* PRIVACY CLEANUP */

    function cleanPrivacy() {

      const panel = $('contactCameraPanel');

      if (!panel) return;

      const cards = panel.querySelectorAll(
        '.bf42-privacy'
      );

      cards.forEach((card,index) => {

        if (index > 0) card.hidden = true;

      });

      if (!cards.length) return;

      panel.querySelectorAll('p')
        .forEach(paragraph => {

          if (
            cards[0].contains(paragraph) ||
            paragraph.closest('label') ||
            paragraph.querySelector('input')
          ) return;

          const text = paragraph.textContent;

          if (
            text.includes('صورتك الشخصية') &&
            text.includes('التجربة الافتراضية')
          ) {

            paragraph.hidden = true;

          }

        });

    }

    /* ACCURATE ORDER STATUS */

    function replaceSavedText(container) {

      if (!container) return;

      const walker = document.createTreeWalker(
        container,
        NodeFilter.SHOW_TEXT
      );

      let node;

      while ((node = walker.nextNode())) {

        const oldText = node.nodeValue;

        const newText = oldText

          .replace(
            /تم حفظ الطلب بنجاح/g,
            'اختيارك جاهز للإرسال'
          )

          .replace(
            /تم حفظ الطلب/g,
            'اختيارك جاهز'
          )

          .replace(
            /تم حفظ اختيارك/g,
            'تم تأكيد اختيارك'
          )

          .replace(
            /تم حفظ الاختيار/g,
            'تم تأكيد الاختيار'
          );

        if (oldText !== newText) {

          node.nodeValue = newText;

        }

      }

    }

    function updateFinish() {

      if (!finish || finish.hidden) return;

      replaceSavedText(finish);
      replaceSavedText($('contactStatus'));

      const card = finish.querySelector(
        '.lux5-final'
      );

      if (card) {

        const heading = card.querySelector('h2');

        if (heading) {

          heading.textContent =
            'اختيار رائع يليق بجمالك!';

        }

        const description = card.querySelector(
          '.lux5-final-description'
        );

        if (description) {

          description.textContent =
            'اختيارك جاهز. تفضلي بالتوجه إلى ' +
            'مستشار المبيعات لإتمام طلبك ' +
            'بعد التأكد من توفر العدسة.';

        }

      }

      if (!finish.querySelector('.lux51-privacy')) {

        const privacy = document.createElement('div');

        privacy.className = 'lux51-privacy';

        privacy.innerHTML = `

          <strong>خصوصيتك تهمنا</strong>

          تفاصيل اختيارك المخصصة للبائع
          لا تتضمن صورتك الشخصية
          أو بيانات ملامح وجهك.

          <br><br>

          شكراً لاختيارك الإطار الأزرق.

        `;

        const summary = $('contactSummary');

        if (summary) {

          summary.after(privacy);

        } else {

          finish.append(privacy);

        }

      }

      finish.querySelectorAll('button')
        .forEach(button => {

          const action =
            button.getAttribute('onclick') || '';

          if (
            action.includes('ContactAdvisor.home')
          ) {

            button.textContent = 'إنهاء التجربة';

            button.classList.add('lux5-primary');

          }

        });

    }

    /* SCREEN SYNCHRONIZATION */

    let pending = false;

    function update() {

      if (pending) return;

      pending = true;

      requestAnimationFrame(() => {

        pending = false;

        updateBrands();
        cleanTryon();
        cleanPrivacy();
        updateFinish();

      });

    }

    [

      'contactBrands',
      'contactProducts',
      'contactCameraPanel',
      'contactTryon',
      'contactFinish'

    ].forEach(id => {

      const panel = $(id);

      if (!panel) return;

      new MutationObserver(update).observe(

        panel,

        {
          attributes:true,
          attributeFilter:['hidden']
        }

      );

    });

    const brandList = $('contactBrandList');

    if (brandList) {

      new MutationObserver(update).observe(

        brandList,

        {
          childList:true,
          subtree:true
        }

      );

    }

    const strip = root.querySelector(
      '.lux5-color-strip'
    );

    if (strip) {

      new MutationObserver(update).observe(

        strip,

        {
          childList:true
        }

      );

    }

    const status = $('contactStatus');

    if (status) {

      new MutationObserver(() => {

        if (finish && !finish.hidden) {

          replaceSavedText(status);

        }

      }).observe(status,{

        childList:true,
        characterData:true,
        subtree:true

      });

    }

    update();

    console.info(
      'THE BLUE FRAME - LUXURY V5.1 READY'
    );

  }

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      init
    );

  } else {

    init();

  }

})();


/* THE BLUE FRAME
   V5.2 - PREMIUM BEAUTY
*/

(() => {
  'use strict';

  function init() {

    const $ = id => document.getElementById(id);
    const root = $('contactExperience');
    const library = window.LensLibrary;
    const advisor = window.ContactAdvisor;

    if (!root || !library || !advisor) return;
    if ($('premium52-style')) return;

    const brandsPanel = $('contactBrands');
    const brandList = $('contactBrandList');
    const productsPanel = $('contactProducts');
    const productList = $('contactProductList');
    const camera = $('contactCameraPanel');
    const tryon = $('contactTryon');
    const finish = $('contactFinish');
    const selected = $('contactSelected');
    const strength = $('contactStrength');

    root.classList.add('premium52');

    const style = document.createElement('style');
    style.id = 'premium52-style';

    style.textContent = `

    #contactExperience.premium52 {
      --wine:#681332;
      --dark:#21151C;
      --gold:#B4976A;
      --cream:#FAF6F0;
      --muted:#75646C;
      background:linear-gradient(
        160deg,#FFFFFF,#FAF6F0 60%,#F2E8DF
      );
      color:var(--dark);
      font-family:Tahoma,Arial,sans-serif;
      padding:18px;
      border-radius:26px;
      box-sizing:border-box;
    }

    .premium52 * {
      box-sizing:border-box;
    }

    .premium52 button {
      font-family:inherit;
      cursor:pointer;
      -webkit-tap-highlight-color:transparent;
    }

    .premium52 [hidden] {
      display:none!important;
    }

    .p52-signature {
      color:#123B83;
      text-align:center;
      font-family:Georgia,serif;
      font-size:19px;
      font-weight:bold;
      letter-spacing:3px;
      padding:12px 0 5px;
    }

    .p52-signature small {
      display:block;
      color:#8B6B43;
      font-family:Arial,sans-serif;
      font-size:10px;
      letter-spacing:4px;
      margin-top:8px;
    }

    .premium52 h1 {
      color:#681332!important;
      font-size:clamp(26px,5vw,40px)!important;
      line-height:1.6;
      text-align:center;
      font-weight:800;
      margin:12px 0!important;
    }

    .premium52 h2 {
      color:#21151C!important;
      font-size:23px!important;
      font-weight:800;
    }

    .premium52 p {
      line-height:1.85;
      font-size:15px;
    }

    .p52-divider {
      display:flex;
      align-items:center;
      justify-content:center;
      gap:12px;
      color:#B4976A;
      margin:10px auto 18px;
      width:65%;
    }

    .p52-divider:before,
    .p52-divider:after {
      content:'';
      height:1px;
      flex:1;
      background:linear-gradient(
        90deg,transparent,#B4976A,transparent
      );
    }

    .p52-intro {
      text-align:center;
      color:#75646C;
      margin:8px 0 22px;
      font-size:16px!important;
    }

    #contactBrandList,
    #contactProductList {
      display:grid!important;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:14px!important;
    }

    .premium52 .p52-card {
      display:flex!important;
      flex-direction:column;
      padding:0!important;
      overflow:hidden;
      border:1px solid #DFD0BD!important;
      border-radius:22px!important;
      background:#FFFFFF!important;
      color:#21151C!important;
      text-align:center;
      box-shadow:0 10px 28px #3D172012;
      min-width:0;
    }

    .p52-brand-visual {
      position:relative;
      width:100%;
      aspect-ratio:4/4.3;
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:center;
      overflow:hidden;
      isolation:isolate;
      background:
        radial-gradient(
          ellipse at 25% 15%,
          #FFFFFF35,transparent 55%
        ),
        linear-gradient(
          145deg,var(--brand-light),
          var(--brand-dark) 75%
        );
    }

    .p52-brand-visual:before {
      content:'';
      position:absolute;
      inset:13px;
      border:1px solid #E7D0A966;
      border-radius:12px;
      pointer-events:none;
      z-index:2;
    }

    .p52-monogram {
      font-family:Georgia,serif;
      font-size:clamp(68px,14vw,120px);
      font-weight:normal;
      color:#F3DEB8;
      text-shadow:0 8px 30px #00000045;
      line-height:1;
    }

    .p52-edition {
      font-size:9px;
      letter-spacing:3px;
      color:#F5E7D3;
      margin-top:15px;
      font-family:Arial,sans-serif;
    }

    .p52-photo {
      position:absolute;
      inset:0;
      width:100%;
      height:100%;
      object-fit:cover;
      opacity:0;
      transition:opacity .25s ease;
    }

    .p52-photo.loaded {
      opacity:1;
    }

    .p52-count {
      position:absolute;
      top:20px;
      right:20px;
      z-index:3;
      background:#FFFFFFE8;
      color:#21151C;
      font-size:11px;
      font-weight:bold;
      padding:6px 10px;
      border-radius:30px;
    }

    .p52-card-body {
      width:100%;
      padding:15px 10px;
      display:flex;
      flex-direction:column;
      gap:8px;
      flex:1;
    }

    .p52-name {
      font-family:Arial,sans-serif;
      font-size:clamp(17px,3.5vw,24px);
      letter-spacing:.7px;
      font-weight:800;
      color:#21151C;
      overflow-wrap:anywhere;
    }

    .p52-description {
      color:#75646C;
      font-size:13px;
      line-height:1.8;
    }

    .p52-cta {
      display:block;
      background:linear-gradient(
        115deg,#481022,#811B42
      );
      color:white;
      padding:12px 8px;
      border-radius:40px;
      font-size:14px;
      font-weight:bold;
      margin-top:auto;
    }

    .p52-product-visual {
      position:relative;
      display:flex;
      justify-content:center;
      align-items:center;
      width:100%;
      aspect-ratio:1;
      overflow:hidden;
      background:radial-gradient(
        circle,#FFFFFF,#EEE3D6
      );
    }

    .p52-iris {
      display:block;
      width:86%;
      height:auto;
      aspect-ratio:1;
      object-fit:contain;
      border-radius:50%;
      background:radial-gradient(
        circle,#21151C 20%,
        var(--iris,#95816A) 25%,
        #65513F 60%,transparent 61%
      );
    }

    .premium52 .bf42-collection {
      grid-column:1/-1;
      color:#681332!important;
      font-family:Arial,sans-serif;
      font-size:20px;
      font-weight:bold;
      border-color:#B4976A;
      margin:14px 0 5px;
    }

    .premium52 .bf42-progress {
      margin:12px 0;
      font-size:11px;
    }

    .premium52 .bf42-privacy {
      background:#FFFFFF!important;
      border:1px solid #DDCDB8!important;
      border-radius:18px!important;
      padding:14px!important;
    }

    .premium52 .bf42-privacy h3 {
      color:#681332!important;
      font-size:17px;
    }

    .premium52 .bf42-privacy p {
      font-size:14px;
      color:#51434B;
    }

    #contactCameraPanel video {
      width:100%;
      border-radius:22px;
      object-fit:contain;
    }

    .premium52 .bf42-gallery {
      display:grid!important;
      grid-template-columns:1.15fr 1fr;
      align-items:stretch;
      gap:8px!important;
      padding:8px!important;
      border:1px solid #D8C5AC;
      border-radius:22px;
      background:#FFFFFF;
      box-shadow:0 10px 30px #21151C12;
      scroll-margin-top:12px;
    }

    .premium52 .bf42-photo {
      min-width:0;
      overflow:hidden;
      border-radius:15px;
      background:#F5EEE6;
    }

    .premium52 .bf42-photo h3 {
      font-size:13px!important;
      color:#21151C;
      text-align:center;
      padding:8px 3px;
    }

    #contactCanvas,
    #contactZoom {
      display:block;
      width:100%!important;
      height:auto!important;
      max-width:100%!important;
      object-fit:contain;
      border-radius:12px;
    }

    #contactSelected {
      color:#FFFFFF!important;
      background:linear-gradient(
        115deg,#421023,#7C2146
      )!important;
      border:1px solid #B4976A;
      border-radius:14px!important;
      padding:13px!important;
      text-align:center;
      font-weight:bold;
      font-size:15px;
      margin:12px 0;
    }

    .p52-section {
      background:#FFFFFF;
      border:1px solid #DFD0BD;
      border-radius:20px;
      padding:14px;
      margin:12px 0;
      box-shadow:0 5px 18px #21151C08;
    }

    .p52-section h3 {
      color:#21151C;
      font-size:17px;
      font-weight:800;
      margin:0 0 12px;
    }

    .p52-strip {
      display:flex;
      overflow-x:auto;
      gap:9px;
      padding:3px 2px 10px;
      scrollbar-width:thin;
      scrollbar-color:#B4976A #F2E8DF;
      overscroll-behavior-x:contain;
    }

    .p52-color {
      flex:0 0 83px;
      min-width:0;
      padding:7px!important;
      border:1px solid #DDCDB8!important;
      background:#FFFFFF!important;
      border-radius:15px!important;
      color:#21151C!important;
      display:flex;
      flex-direction:column;
      align-items:center;
      gap:6px;
    }

    .p52-color.active {
      border:2px solid #681332!important;
      background:#F5E8ED!important;
      box-shadow:0 3px 12px #68133218;
    }

    .p52-color-picture {
      position:relative;
      width:100%;
      aspect-ratio:1;
      border-radius:10px;
      overflow:hidden;
      display:flex;
      align-items:center;
      justify-content:center;
      background:#F5EEE6;
    }

    .p52-color span {
      font-family:Arial,sans-serif;
      font-size:11px;
      font-weight:800;
      overflow-wrap:anywhere;
    }

    .p52-note {
      color:#75646C;
      font-size:12px!important;
      margin:5px 0 0;
    }

    .p52-tabs {
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:9px;
    }

    .p52-tab {
      background:#FAF6F0!important;
      border:1px solid #D8C5AC!important;
      color:#21151C!important;
      border-radius:13px!important;
      min-height:48px;
      padding:10px 5px!important;
      font-family:Arial,sans-serif!important;
      font-size:13px;
      font-weight:800;
    }

    .p52-tab.active {
      background:linear-gradient(
        135deg,#4C1028,#811B42
      )!important;
      color:#FFFFFF!important;
      border-color:#B4976A!important;
    }

    .premium52 .bf42-heading {
      color:#21151C!important;
      font-size:16px!important;
      font-weight:800;
      margin:14px 0 8px;
    }

    .premium52 .bf42-levels {
      background:#EDE4D9!important;
      border-radius:30px!important;
      padding:5px!important;
    }

    .premium52 .bf42-levels button {
      font-size:14px;
      font-weight:bold;
      min-height:42px;
      border-radius:30px!important;
    }

    .premium52 .bf42-levels button.selected,
    .premium52 .bf42-levels button.active {
      background:#21151C!important;
      color:#FFFFFF!important;
    }

    .premium52 .p52-primary {
      background:linear-gradient(
        115deg,#481022,#8A204A
      )!important;
      border:1px solid #B4976A!important;
      border-radius:40px!important;
      color:#FFFFFF!important;
      font-size:16px!important;
      font-weight:800!important;
      min-height:52px;
      box-shadow:0 8px 22px #68133222;
    }

    .premium52 .p52-secondary {
      background:#FFFFFF!important;
      border:1px solid #B4976A!important;
      color:#681332!important;
      border-radius:40px!important;
      font-weight:bold;
      min-height:45px;
    }

    .p52-final {
      display:flex;
      flex-direction:column;
      align-items:center;
      gap:10px;
      background:#FFFFFF;
      border:1px solid #B4976A;
      border-radius:24px;
      padding:22px 15px;
      box-shadow:0 10px 25px #21151C12;
      text-align:center;
    }

    .p52-final-image {
      position:relative;
      width:145px;
      max-width:65%;
      aspect-ratio:1;
      border-radius:20px;
      overflow:hidden;
      background:#F3E9DC;
      display:flex;
      align-items:center;
      justify-content:center;
    }

    .p52-final .p52-name {
      color:#681332;
      font-size:25px;
    }

    #contactSummary {
      background:#FFFFFF!important;
      color:#21151C!important;
      border:1px solid #DFD0BD;
      border-radius:16px;
      padding:14px;
      font-size:15px;
      line-height:1.9;
    }

    .p52-privacy {
      text-align:center;
      color:#51434B;
      background:#F1E8DE;
      border:1px solid #DFD0BD;
      border-radius:16px;
      padding:14px;
      margin:12px 0;
      font-size:14px;
      line-height:1.9;
    }

    .p52-privacy strong {
      color:#681332;
      display:block;
      margin-bottom:5px;
    }

    .premium52 .p52-camera-guide {
      position:relative;
      overflow:hidden;
      border-radius:22px;
    }

    .p52-oval {
      position:absolute;
      width:55%;
      height:76%;
      left:22.5%;
      top:8%;
      border:2px solid #E4C999;
      border-radius:50%;
      pointer-events:none;
      box-shadow:0 0 0 1000px #00000016;
    }

    @media(max-width:600px) {
      #contactExperience.premium52 {
        padding:10px;
      }

      #contactBrandList,
      #contactProductList {
        gap:9px!important;
      }

      .p52-card-body {
        padding:12px 7px;
      }

      .p52-section {
        padding:11px;
      }

      .p52-name {
        font-size:17px;
      }
    }

    `;

    document.head.appendChild(style);

    function el(tag, cls, text) {
      const node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text) node.textContent = text;
      return node;
    }

    function button(cls, text, action) {
      const b = el('button',cls,text);
      b.type = 'button';
      b.addEventListener('click',action);
      return b;
    }

    function imageOverlay(parent, src, alt) {
      if (!src) return;

      const img = el('img','p52-photo');
      img.alt = alt || '';
      img.decoding = 'async';

      img.onload = () => {
        img.classList.add('loaded');
      };

      img.onerror = () => img.remove();

      parent.append(img);
      img.src = src;
    }

    const previewCache = new Map();

    function iris(product) {
      const img = el('img','p52-iris');
      img.alt = product.name || '';

      const key = product.brand + ':' + product.id;

      try {

        if (!previewCache.has(key)) {
          previewCache.set(
            key,
            library.createPreview(product,240)
          );
        }

        img.src = previewCache.get(key);

      } catch(error) {

        img.style.setProperty(
          '--iris',product.color || '#95816A'
        );

      }

      return img;
    }

    const identities = {

      lensme:{
        name:'LENS ME',
        light:'#9C7657',
        dark:'#33231D',
        slogan:'جمال طبيعي بلمسة استثنائية'
      },

      korean:{
        name:'KOREAN STYLE',
        light:'#B86683',
        dark:'#50122D',
        slogan:'نعومة آسرة وأناقة متجددة'
      },

      xlens:{
        name:'X LENS',
        light:'#67877C',
        dark:'#183A33',
        slogan:'نظرة مختلفة وحضور لا ينسى'
      },

      diva:{
        name:'DIVA',
        light:'#A88A58',
        dark:'#20191B',
        slogan:'الفخامة في أدق التفاصيل'
      }

    };

    function identity(brand) {
      return identities[brand.id] || {
        name:brand.name,
        light:'#98765C',
        dark:'#38272D',
        slogan:'اكتشفي جمال الألوان'
      };
    }

    function activeBrands() {
      return library.getBrands().filter(
        b => b.enabled !== false
      );
    }

    const signature = el(
      'div','p52-signature','THE BLUE FRAME'
    );

    signature.append(
      el('small','','PREMIUM BEAUTY')
    );

    root.prepend(signature);

    const title = root.querySelector('h1');

    if (title) {
      title.after(
        el('div','p52-divider','✦')
      );
    }

    if (brandList) {

      brandList.before(
        el(
          'p','p52-intro',
          'اكتشفي مجموعة مختارة من أجمل العدسات'
        )
      );

    }

    function decorateBrands() {

      if (!brandList) return;

      const brands = library.getBrands();

      brandList.querySelectorAll('.contact-card')
        .forEach((card,index) => {

          const brand = brands[index];

          if (!brand || card.disabled ||
              card.dataset.p52) return;

          card.dataset.p52 = 'brand';

          const id = identity(brand);
          const count = library.getProducts(
            brand.id
          ).length;

          card.classList.add('p52-card');

          const visual = el(
            'div','p52-brand-visual'
          );

          visual.style.setProperty(
            '--brand-light',id.light
          );

          visual.style.setProperty(
            '--brand-dark',id.dark
          );

          visual.append(
            el(
              'div','p52-monogram',
              id.name.charAt(0)
            ),
            el(
              'div','p52-edition',
              'BEAUTY COLLECTION'
            )
          );

          imageOverlay(
            visual,brand.image,id.name
          );

          visual.append(
            el('span','p52-count',count+' لوناً')
          );

          const body = el(
            'div','p52-card-body'
          );

          body.append(
            el('div','p52-name',id.name),
            el(
              'div','p52-description',
              id.slogan
            ),
            el(
              'span','p52-cta',
              'اكتشفي المجموعة'
            )
          );

          card.replaceChildren(visual,body);

        });

    }

    function decorateProducts() {

      if (!productList) return;

      const brandTitle = $('contactBrandTitle');

      const text = (
        brandTitle?.textContent || ''
      ).toUpperCase();

      const brand = activeBrands().find(
        b => text.includes(
          b.name.toUpperCase()
        )
      );

      if (!brand) return;

      const products = library.getProducts(
        brand.id
      );

      productList.querySelectorAll('.contact-card')
        .forEach((card,index) => {

          const product = products[index];

          if (!product || card.dataset.p52) {
            return;
          }

          card.dataset.p52 = 'product';
          card.classList.add('p52-card');

          const visual = el(
            'div','p52-product-visual'
          );

          visual.append(iris(product));

          imageOverlay(
            visual,
            product.marketingImage || product.image,
            product.name
          );

          const body = el(
            'div','p52-card-body'
          );

          body.append(
            el('div','p52-name',product.name),
            el(
              'div','p52-description',
              product.arabicName || ''
            ),
            el(
              'div','p52-description',
              product.description || ''
            ),
            el(
              'span','p52-cta',
              'جربي هذا اللون'
            )
          );

          card.replaceChildren(visual,body);

        });

    }

    /* CAMERA */

    const video = $('contactVideo');

    if (video && video.parentElement) {

      const wrap = el(
        'div','p52-camera-guide'
      );

      video.before(wrap);
      wrap.append(video);

      const oval = el('div','p52-oval');

      wrap.append(oval);

      function syncCamera() {
        wrap.hidden = video.hidden;
      }

      new MutationObserver(syncCamera)
        .observe(video,{
          attributes:true,
          attributeFilter:['hidden']
        });

      syncCamera();

    }

    /* QUICK COLOR EXPERIENCE */

    let chosenBrand = null;
    let chosenProduct = null;
    let browsingBrand = null;
    let renderedBrand = null;
    let switching = false;

    const colorsBox = el(
      'section','p52-section'
    );

    const colorsTitle = el(
      'h3','','اختاري لونك المفضل'
    );

    const strip = el('div','p52-strip');

    colorsBox.append(
      colorsTitle,
      strip,
      el(
        'p','p52-note',
        'مرري الألوان لتجربة المزيد'
      )
    );

    const brandsBox = el(
      'section','p52-section'
    );

    const tabs = el('div','p52-tabs');

    brandsBox.append(
      el('h3','','جربي الماركات المتاحة'),
      tabs
    );

    function readSelection() {

      const text = (
        selected?.textContent || ''
      ).trim().toUpperCase();

      for (const brand of activeBrands()) {

        const match = library.getProducts(
          brand.id
        ).find(product => {

          const prefix = (
            brand.name+' - '+product.name
          ).toUpperCase();

          return text === prefix ||
                 text.startsWith(prefix+' |');

        });

        if (match) {

          chosenBrand = brand;
          chosenProduct = match;

          if (!browsingBrand) {
            browsingBrand = brand;
          }

          return true;

        }

      }

      return false;

    }

    function gallery() {
      return tryon?.querySelector(
        '.bf42-gallery'
      );
    }

    function focusPreview() {

      requestAnimationFrame(() => {

        const target = gallery() ||
                       $('contactCanvas');

        if (target && !tryon.hidden) {

          target.scrollIntoView({
            behavior:'smooth',
            block:'start'
          });

        }

      });

    }

    function switchProduct(brand,product) {

      if (switching || !tryon ||
          tryon.hidden) return;

      switching = true;

      const oldStrength =
        strength?.value || '0.72';

      try {

        const brandIndex = library.getBrands()
          .findIndex(b => b.id === brand.id);

        const productIndex =
          library.getProducts(brand.id)
            .findIndex(p => p.id === product.id);

        if (brandIndex < 0 ||
            productIndex < 0) {

          throw new Error('Product unavailable');

        }

        advisor.showBrands();

        const brandCard = brandList
          .querySelectorAll('.contact-card')
          [brandIndex];

        if (!brandCard || brandCard.disabled) {
          throw new Error('Brand unavailable');
        }

        brandCard.click();

        const productCard = productList
          .querySelectorAll('.contact-card')
          [productIndex];

        if (!productCard || productCard.disabled) {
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

          chosenBrand = brand;
          chosenProduct = product;
          browsingBrand = brand;

          renderColors();
          renderTabs();
          focusPreview();

        }

      } catch(error) {

        console.warn('Premium Beauty:',error);

        const status = $('contactStatus');

        if (status) {
          status.textContent =
            'تعذر تغيير اللون، حاولي مرة أخرى.';
        }

      } finally {

        switching = false;

      }

    }

    function updateActiveColors() {

      strip.querySelectorAll('.p52-color')
        .forEach(b => {

          const active =
            b.dataset.product ===
              String(chosenProduct?.id) &&
            b.dataset.brand ===
              String(chosenBrand?.id);

          b.classList.toggle('active',active);

          b.setAttribute(
            'aria-pressed',String(active)
          );

        });

    }

    function renderColors() {

      if (!browsingBrand) return;

      colorsTitle.textContent =
        'اختاري لونك من '+
        identity(browsingBrand).name;

      if (renderedBrand === browsingBrand.id &&
          strip.children.length) {

        updateActiveColors();
        return;

      }

      renderedBrand = browsingBrand.id;
      strip.replaceChildren();

      const brand = browsingBrand;

      library.getProducts(brand.id)
        .forEach(product => {

          const b = button(
            'p52-color','',
            () => switchProduct(brand,product)
          );

          b.dataset.product = String(product.id);
          b.dataset.brand = String(brand.id);

          const picture = el(
            'div','p52-color-picture'
          );

          picture.append(iris(product));

          imageOverlay(
            picture,
            product.eyeImage,
            product.name
          );

          b.append(
            picture,
            el('span','',product.name)
          );

          strip.append(b);

        });

      strip.scrollLeft = 0;

      updateActiveColors();

    }

    function renderTabs() {

      if (!tabs.children.length) {

        activeBrands().forEach(brand => {

          const b = button(
            'p52-tab',
            identity(brand).name,
            () => {

              browsingBrand = brand;
              renderColors();
              renderTabs();

              colorsBox.scrollIntoView({
                behavior:'smooth',
                block:'nearest'
              });

            }
          );

          b.dataset.brand = String(brand.id);

          tabs.append(b);

        });

      }

      tabs.querySelectorAll('.p52-tab')
        .forEach(b => {

          const active =
            b.dataset.brand ===
            String(browsingBrand?.id);

          b.classList.toggle('active',active);

          b.setAttribute(
            'aria-pressed',String(active)
          );

        });

    }

    function arrangeTryon() {

      if (!tryon || tryon.hidden) return;

      readSelection();

      if (!browsingBrand) {

        browsingBrand =
          chosenBrand || activeBrands()[0];

      }

      const g = gallery();

      const heading = tryon.querySelector(
        '.bf42-heading'
      );

      const levels = tryon.querySelector(
        '.bf42-levels'
      );

      if (g) {

        let anchor = g;

        [
          selected,
          colorsBox,
          heading,
          levels,
          brandsBox

        ].filter(Boolean).forEach(node => {

          if (anchor.nextElementSibling !== node) {
            anchor.after(node);
          }

          anchor = node;

        });

      } else if (!colorsBox.isConnected) {

        tryon.prepend(colorsBox);
        colorsBox.after(brandsBox);

      }

      if (strength && levels) {

        strength.hidden = true;

        const label = strength.closest('label');

        if (label && !label.contains(levels)) {
          label.hidden = true;
        }

        tryon.querySelectorAll(
          'label[for="contactStrength"]'
        ).forEach(label => {

          if (!label.contains(levels)) {
            label.hidden = true;
          }

        });

      }

      renderColors();
      renderTabs();

      const ready =
        strip.children.length &&
        tabs.children.length;

      const navigation = tryon.querySelector(
        '.bf42-navigation'
      );

      if (navigation && ready) {
        navigation.hidden = true;
      }

      tryon.querySelectorAll('button')
        .forEach(b => {

          const action =
            b.getAttribute('onclick') || '';

          if (ready && (
            action.includes(
              'ContactAdvisor.showBrands'
            ) ||
            action.includes(
              'ContactAdvisor.showProducts'
            )
          )) {

            b.hidden = true;

          }

          if (action.includes(
            'ContactAdvisor.approve'
          )) {

            setText(
              b,'اعتمدي إطلالتك المفضلة'
            );

            b.classList.add('p52-primary');

          }

          if (
            action.includes('ContactAdvisor.compare') ||
            action.includes('ContactAdvisor.retake')
          ) {

            b.classList.add('p52-secondary');

          }

        });

    }

    /* FINAL CHOICE */

    let finalCard = null;

    function renderFinal() {

      if (!finish || finish.hidden) return;

      if (finalCard) finalCard.remove();

      finalCard = el('div','p52-final');

      finalCard.append(
        el('div','p52-divider','✦')
      );

      if (chosenProduct) {

        const picture = el(
          'div','p52-final-image'
        );

        picture.append(iris(chosenProduct));

        imageOverlay(
          picture,
          chosenProduct.marketingImage ||
          chosenProduct.image,
          chosenProduct.name
        );

        finalCard.append(
          picture,
          el(
            'div','p52-name',
            chosenProduct.name
          ),
          el(
            'div','p52-description',
            chosenBrand?.name || ''
          )
        );

      }

      finalCard.append(
        el(
          'p','p52-description',
          'اختيارك جاهز. تفضلي بالتوجه إلى '+
          'مستشار المبيعات للتأكد من توفر العدسة '+
          'وإتمام طلبك.'
        )
      );

      finish.prepend(finalCard);

      if (!finish.querySelector('.p52-privacy')) {

        const privacy = el(
          'div','p52-privacy'
        );

        privacy.append(
          el('strong','','خصوصيتك تهمنا'),
          el(
            'div','',
            'تفاصيل اختيارك المخصصة للبائع '+
            'لا تتضمن صورتك الشخصية '+
            'أو بيانات ملامح وجهك.'
          )
        );

        const summary = $('contactSummary');

        if (summary) {
          summary.after(privacy);
        } else {
          finish.append(privacy);
        }

      }

      finish.querySelectorAll('button')
        .forEach(b => {

          const action =
            b.getAttribute('onclick') || '';

          if (action.includes(
            'ContactAdvisor.copySelection'
          )) {

            setText(b,'نسخ تفاصيل الاختيار');
            b.classList.add('p52-primary');

          }

          if (action.includes(
            'ContactAdvisor.home'
          )) {

            setText(b,'إنهاء التجربة');
            b.classList.add('p52-secondary');

          }

        });

    }

    /* LANGUAGE AND CLEANUP */

    function setText(node,text) {

      if (node && node.textContent !== text) {
        node.textContent = text;
      }

    }

    function replacePhrases(container) {

      if (!container) return;

      const walker = document.createTreeWalker(
        container,NodeFilter.SHOW_TEXT
      );

      let node;

      while ((node = walker.nextNode())) {

        if (node.parentElement?.closest(
          'script,style'
        )) continue;

        const old = node.nodeValue;

        const next = old

          .replace(
            /جرب العدسات/g,
            'جربي العدسات'
          )

          .replace(
            /تم حفظ الطلب بنجاح/g,
            'اختيارك جاهز'
          )

          .replace(
            /تم حفظ الطلب/g,
            'اختيارك جاهز'
          )

          .replace(
            /تم حفظ اختيارك/g,
            'تم تأكيد اختيارك'
          );

        if (old !== next) {
          node.nodeValue = next;
        }

      }

    }

    function hideHeading(panel) {

      const h = panel?.querySelector('h2');

      if (h && h.id !== 'contactBrandTitle') {
        h.hidden = true;
      }

    }

    function cleanPrivacy() {

      if (!camera) return;

      const card = camera.querySelector(
        '.bf42-privacy'
      );

      if (!card) return;

      camera.querySelectorAll('p')
        .forEach(p => {

          if (
            card.contains(p) ||
            p.closest('label') ||
            p.querySelector('input')
          ) return;

          const text = p.textContent;

          if (
            text.includes('صورتك الشخصية') &&
            text.includes('التجربة الافتراضية')
          ) {

            p.hidden = true;

          }

        });

    }

    function styleActions() {

      ['contactStart','contactCapture']
        .forEach(id => {

          const b = $(id);

          if (b) b.classList.add('p52-primary');

        });

    }

    const screens = [

      [brandsPanel,'لكل نظرة حكاية'],
      [productsPanel,'اختاري لونك المفضل'],
      [camera,'استعدي لتجربة الجمال'],
      [tryon,'اكتشفي جمال عينيك'],
      [finish,'اختيار يليق بجمالك']

    ];

    let previousPanel = null;
    let pending = false;

    function refresh() {

      if (pending) return;

      pending = true;

      requestAnimationFrame(() => {

        pending = false;

        if (root.hidden) {

          chosenBrand = null;
          chosenProduct = null;
          browsingBrand = null;
          renderedBrand = null;
          previousPanel = null;

          strip.replaceChildren();

          return;

        }

        const current = screens.find(
          item => item[0] && !item[0].hidden
        );

        if (!current) return;

        const panel = current[0];
        const changed = panel !== previousPanel;

        setText(title,current[1]);

        if (panel === brandsPanel) {

          hideHeading(brandsPanel);
          decorateBrands();

        }

        if (panel === productsPanel) {
          decorateProducts();
        }

        if (panel === camera) {
          cleanPrivacy();
        }

        if (panel === tryon) {

          hideHeading(tryon);
          arrangeTryon();

        }

        if (panel === finish && changed) {

          hideHeading(finish);
          renderFinal();

        }

        styleActions();
        replacePhrases(root);

        previousPanel = panel;

      });

    }

    screens.forEach(([panel]) => {

      if (!panel) return;

      new MutationObserver(refresh)
        .observe(panel,{
          attributes:true,
          attributeFilter:['hidden']
        });

    });

    [brandList,productList,selected]
      .filter(Boolean)
      .forEach(node => {

        new MutationObserver(refresh)
          .observe(node,{
            childList:true,
            subtree:true,
            characterData:true
          });

      });

    new MutationObserver(refresh)
      .observe(root,{
        attributes:true,
        attributeFilter:['hidden']
      });

    root.addEventListener('click',event => {

      const b = event.target.closest('button');

      const action =
        b?.getAttribute('onclick') || '';

      if (action.includes(
        'ContactAdvisor.approve'
      )) {

        readSelection();

      }

    },true);

    const category = $('contactCategory');

    if (category) {
      replacePhrases(category);
    }

    const categoryList = $('categoryList');

    if (categoryList) {

      new MutationObserver(() => {
        replacePhrases(categoryList);
      }).observe(categoryList,{
        childList:true,
        subtree:true
      });

      replacePhrases(categoryList);

    }

    refresh();

    console.info(
      'THE BLUE FRAME - PREMIUM BEAUTY V5.2 READY'
    );

  }

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',init
    );

  } else {

    init();

  }

})();



/* =====================================
   THE BLUE FRAME
   V5.3 DIGITAL BEAUTY BOUTIQUE
   ===================================== */

(() => {

  'use strict';

  function init() {

    const $ = id => document.getElementById(id);

    const root = $('contactExperience');
    const library = window.LensLibrary;

    if (!root || !library) return;
    if ($('beauty53-style')) return;

    root.classList.add('beauty53');

    const style = document.createElement('style');

    style.id = 'beauty53-style';

    style.textContent = `

    #contactExperience.beauty53 {
      background:#FCFAF8!important;
      color:#21151C;
      padding:14px;
      border-radius:20px;
    }

    .beauty53 .p52-signature {
      font-size:23px;
      letter-spacing:3px;
      color:#123B83;
    }

    .beauty53 .p52-signature small {
      color:#681332;
      font-size:11px;
      font-weight:bold;
    }

    .beauty53 h1 {
      color:#351020!important;
      font-weight:900!important;
      font-size:clamp(25px,5vw,38px)!important;
    }

    .beauty53 .p52-divider {
      display:none!important;
    }

    .beauty53 .p52-intro {
      color:#4A2637;
      font-weight:bold;
    }

    .beauty53 #contactBrandList,
    .beauty53 #contactProductList {
      gap:12px!important;
    }

    .beauty53 .p52-card {
      border:0!important;
      border-radius:16px!important;
      box-shadow:0 8px 25px #30102020;
      background:#FFFFFF!important;
    }

    .beauty53 .p52-brand-visual {
      aspect-ratio:4/5;
      border-radius:0;
      background:linear-gradient(
        145deg,
        var(--b53-light,#B72163),
        var(--b53-dark,#351020)
      );
    }

    .beauty53 .p52-brand-visual:before {
      display:none;
    }

    .beauty53 .p52-brand-visual:after {
      content:'';
      position:absolute;
      inset:50% 0 0;
      background:linear-gradient(
        transparent,#000000A0
      );
      pointer-events:none;
      z-index:1;
    }

    .beauty53 .p52-count {
      top:12px;
      right:12px;
      background:#FFFFFF;
      color:#21151C;
      font-size:12px;
    }

    .beauty53 .p52-card-body {
      padding:16px 10px;
      gap:9px;
    }

    .beauty53 .p52-name {
      font-size:clamp(17px,4vw,25px);
      font-weight:900;
      color:#21151C;
    }

    .beauty53 .p52-description {
      font-size:14px;
      color:#54434D;
    }

    .beauty53 .p52-cta {
      background:linear-gradient(
        120deg,
        var(--b53-dark,#481022),
        var(--b53-light,#A61951)
      );
      border-radius:9px;
      font-size:14px;
      padding:13px 8px;
    }

    .beauty53 .p52-product-visual {
      aspect-ratio:4/5;
      background:#EDE5E0;
    }

    .beauty53 .p52-photo {
      object-fit:cover;
      object-position:center 35%;
    }

    .beauty53 .p52-product-visual .p52-photo {
      object-fit:contain;
      background:#F3EAE5;
    }

    .beauty53 .b53-eye-strip {
      width:100%;
      height:80px;
      object-fit:cover;
      object-position:center;
      display:block;
    }

    .beauty53 .p52-section {
      border:1px solid #E6D9DD;
      border-radius:16px;
      padding:14px;
      box-shadow:none;
    }

    .beauty53 .p52-section h3 {
      color:#481022;
      font-size:18px;
    }

    .beauty53 .p52-color {
      flex:0 0 110px;
      padding:5px!important;
      border-radius:12px!important;
    }

    .beauty53 .p52-color-picture {
      aspect-ratio:1.25;
      border-radius:8px;
    }

    .beauty53 .p52-color span {
      font-size:12px;
      padding:4px 0;
    }

    .beauty53 .p52-color.active {
      border:3px solid #A71951!important;
      background:#FCE7EF!important;
    }

    .beauty53 .p52-tab {
      background:linear-gradient(
        135deg,
        var(--b53-dark,#351020),
        var(--b53-light,#A71951)
      )!important;
      color:white!important;
      border:2px solid transparent!important;
      border-radius:10px!important;
      min-height:55px;
      font-size:14px;
    }

    .beauty53 .p52-tab.active {
      border-color:#D8B77B!important;
      box-shadow:0 0 0 2px #351020;
    }

    .beauty53 .bf42-gallery {
      grid-template-columns:1fr!important;
      gap:8px!important;
      padding:6px!important;
      background:#FFFFFF;
      border:0;
      border-radius:18px;
      align-items:start!important;
    }

    .beauty53 .bf42-photo {
      height:auto!important;
      min-height:0!important;
      background:#FFFFFF;
    }

    .beauty53 #contactCanvas {
      width:100%!important;
      max-height:480px!important;
      object-fit:contain;
      background:#F3EAE5;
    }

    .beauty53 #contactZoom {
      width:100%!important;
      height:auto!important;
      max-height:none!important;
      object-fit:contain;
    }

    .beauty53 #contactSelected {
      background:#351020!important;
      border:0!important;
      border-radius:10px!important;
      font-size:16px;
    }

    .beauty53 .p52-primary {
      background:linear-gradient(
        115deg,#5B1032,#B71D59
      )!important;
      border:0!important;
      border-radius:12px!important;
      min-height:54px;
    }

    .beauty53 .p52-secondary {
      border-radius:12px!important;
    }

    .beauty53 .bf42-privacy {
      border-radius:12px!important;
      box-shadow:none!important;
    }

    .beauty53 #contactTryon .bf42-privacy,
    .beauty53 #contactTryon .privacy-panel,
    .beauty53 #contactTryon .p52-privacy,
    .beauty53 #contactFinish .bf42-privacy,
    .beauty53 #contactFinish .privacy-panel,
    .beauty53 #contactFinish .p52-privacy {
      display:none!important;
    }

    .beauty53 #contactFinish .p52-final {
      display:none!important;
    }

    .beauty53 #contactFinish
    button[onclick*="copySelection"] {
      display:none!important;
    }

    .beauty53 .b53-receipt {
      background:#FFFFFF;
      border:1px solid #DDC8B0;
      border-radius:20px;
      overflow:hidden;
      box-shadow:0 10px 30px #35102015;
      margin:12px 0;
    }

    .beauty53 .b53-receipt-header {
      background:#123B83;
      color:white;
      padding:20px 14px;
      text-align:center;
    }

    .beauty53 .b53-receipt-header strong {
      font-size:22px;
      display:block;
    }

    .beauty53 .b53-receipt-header small {
      display:block;
      font-size:12px;
      letter-spacing:2px;
      margin-top:6px;
    }

    .beauty53 .b53-receipt-product {
      display:grid;
      grid-template-columns:100px 1fr;
      align-items:center;
      gap:14px;
      padding:16px;
    }

    .beauty53 .b53-receipt-photo {
      width:100px;
      height:110px;
      object-fit:cover;
      border-radius:10px;
    }

    .beauty53 .b53-receipt-name {
      font-size:24px;
      font-weight:900;
      color:#681332;
    }

    .beauty53 .b53-receipt-brand {
      font-size:15px;
      font-weight:bold;
      color:#51434B;
    }

    .beauty53 .b53-receipt-details {
      padding:0 16px 14px;
    }

    .beauty53 .b53-detail {
      display:flex;
      justify-content:space-between;
      gap:10px;
      padding:11px 0;
      border-bottom:1px solid #EDE4E8;
      font-size:14px;
    }

    .beauty53 .b53-detail strong {
      color:#21151C;
      text-align:left;
    }

    .beauty53 .b53-receipt-instruction {
      background:#F2F5FA;
      color:#123B83;
      padding:16px;
      text-align:center;
      font-size:16px;
      line-height:1.8;
      font-weight:bold;
    }

    .beauty53 .b53-stock-note {
      color:#62535B;
      font-size:12px;
      text-align:center;
      padding:12px;
      line-height:1.7;
    }

    @media(max-width:600px) {

      #contactExperience.beauty53 {
        padding:9px;
      }

      .beauty53 .p52-card-body {
        padding:12px 8px;
      }

      .beauty53 .p52-color {
        flex-basis:95px;
      }

      .beauty53 .b53-eye-strip {
        height:60px;
      }

    }

    `;

    document.head.append(style);

    const colors = {

      lensme:['#442016','#BD7638'],

      korean:['#581044','#D52B85'],

      xlens:['#073F39','#168D77'],

      diva:['#191319','#A67B39']

    };

    const brands = library.getBrands();

    const products = brands.flatMap(
      b => library.getProducts(b.id)
    );

    function el(tag,cls,text) {

      const node = document.createElement(tag);

      if (cls) node.className = cls;

      if (text) node.textContent = text;

      return node;

    }

    function setColors(node,id) {

      const palette = colors[id];

      if (!palette) return;

      node.style.setProperty(
        '--b53-dark',palette[0]
      );

      node.style.setProperty(
        '--b53-light',palette[1]
      );

    }

    function photo(src,cls,alt) {

      const img = el('img',cls);

      img.alt = alt || '';

      img.decoding = 'async';

      img.onerror = () => img.remove();

      img.src = src;

      return img;

    }

    function productFromCard(card) {

      const name = card.querySelector(
        '.p52-name'
      )?.textContent.trim();

      const title = (
        $('contactBrandTitle')?.textContent || ''
      ).toUpperCase();

      const brand = brands.find(
        b => title.includes(
          b.name.toUpperCase()
        )
      );

      if (!brand || !name) return null;

      return library.getProducts(
        brand.id
      ).find(p => p.name === name);

    }

    function enhanceCards() {

      root.querySelectorAll(
        '#contactBrandList .p52-card'
      ).forEach(card => {

        const name = card.querySelector(
          '.p52-name'
        )?.textContent.trim();

        const brand = brands.find(
          b => b.name.toUpperCase() ===
            String(name).toUpperCase()
        );

        if (brand) setColors(card,brand.id);

      });

      root.querySelectorAll(
        '#contactProductList .p52-card'
      ).forEach(card => {

        if (card.dataset.b53) return;

        const product = productFromCard(card);

        if (!product) return;

        card.dataset.b53 = 'true';

        setColors(card,product.brand);

        const visual = card.querySelector(
          '.p52-product-visual'
        );

        if (visual && product.eyeImage) {

          const eye = photo(
            product.eyeImage,
            'b53-eye-strip',
            product.name
          );

          visual.after(eye);

        }

      });

      root.querySelectorAll(
        '.p52-tab'
      ).forEach(tab => {

        setColors(tab,tab.dataset.brand);

      });

      root.querySelectorAll(
        '.p52-color'
      ).forEach(card => {

        if (card.dataset.b53) return;

        const product = products.find(
          p => String(p.id) ===
            card.dataset.product &&
            String(p.brand) ===
            card.dataset.brand
        );

        if (!product) return;

        card.dataset.b53 = 'true';

        const picture = card.querySelector(
          '.p52-color-picture'
        );

        if (!picture) return;

        const existing = picture.querySelector(
          '.p52-photo'
        );

        function fallback() {

          if (picture.querySelector(
            '.b53-fallback'
          )) return;

          if (!product.marketingImage) return;

          const img = photo(
            product.marketingImage,
            'p52-photo loaded b53-fallback',
            product.name
          );

          picture.append(img);

        }

        if (existing) {

          existing.addEventListener(
            'error',fallback,{once:true}
          );

          if (
            existing.complete &&
            !existing.naturalWidth
          ) fallback();

        } else {

          fallback();

        }

      });

    }

    function language(container) {

      if (!container) return;

      const walker = document.createTreeWalker(
        container,NodeFilter.SHOW_TEXT
      );

      let node;

      while ((node=walker.nextNode())) {

        const old = node.nodeValue;

        const next = old

          .replace(
            /جرب اللون على عينيك/g,
            'جربي اللون على عينيك'
          )

          .replace(
            /جرّب اللون على عينيك/g,
            'جربي اللون على عينيك'
          )

          .replace(
            /جرّب العدسات/g,
            'جربي العدسات'
          )

          .replace(
            /جرب العدسات/g,
            'جربي العدسات'
          )

          .replace(
            /استمتع بتجربتك/g,
            'استمتعي بتجربتك'
          )

          .replace(
            /اختر اللون/g,
            'اختاري اللون'
          )

          .replace(
            /اختر العدسة/g,
            'اختاري العدسة'
          )

          .replace(
            /وافق على استخدام الكاميرا/g,
            'وافقي على استخدام الكاميرا'
          );

        if (old !== next) {
          node.nodeValue = next;
        }

      }

    }

    function cleanPrivacy() {

      const camera = $('contactCameraPanel');

      if (!camera) return;

      const cards = camera.querySelectorAll(
        '.bf42-privacy'
      );

      cards.forEach((card,index) => {

        if (
          index > 0 &&
          !card.querySelector('input')
        ) card.hidden = true;

      });

      camera.querySelectorAll('p')
        .forEach(p => {

          if (
            p.closest('.bf42-privacy') ||
            p.closest('label') ||
            p.querySelector('input')
          ) return;

          const text = p.textContent;

          if (
            cards.length &&
            text.includes('صورتك الشخصية') &&
            text.includes('التجربة الافتراضية')
          ) p.hidden = true;

        });

    }

    let chosen = null;

    function readSelection() {

      const text = (
        $('contactSelected')?.textContent || ''
      ).trim().toUpperCase();

      for (const brand of brands) {

        for (const product of
          library.getProducts(brand.id)
        ) {

          const prefix = (
            brand.name+' - '+product.name
          ).toUpperCase();

          if (
            text === prefix ||
            text.startsWith(prefix+' |')
          ) {

            chosen = {brand,product};

            return;

          }

        }

      }

    }

    root.addEventListener('click',event => {

      const button = event.target.closest(
        'button'
      );

      const action = button?.getAttribute(
        'onclick'
      ) || '';

      if (action.includes(
        'ContactAdvisor.approve'
      )) readSelection();

    },true);

    function detail(label,value) {

      const row = el('div','b53-detail');

      row.append(
        el('span','',label),
        el('strong','',String(value))
      );

      return row;

    }

    function renderReceipt() {

      const finish = $('contactFinish');

      if (!finish || finish.hidden) return;

      if (!chosen) return;

      if (finish.querySelector(
        '.b53-receipt'
      )) return;

      const {brand,product} = chosen;

      const receipt = el(
        'section','b53-receipt'
      );

      const header = el(
        'div','b53-receipt-header'
      );

      header.append(
        el('strong','','ملخص طلبك'),
        el('small','','THE BLUE FRAME')
      );

      const item = el(
        'div','b53-receipt-product'
      );

      const img = photo(
        product.marketingImage ||
        product.image,
        'b53-receipt-photo',
        product.name
      );

      const names = el('div');

      names.append(

        el(
          'div','b53-receipt-name',
          product.name
        ),

        el(
          'div','b53-receipt-brand',
          brand.name
        )

      );

      item.append(img,names);

      const details = el(
        'div','b53-receipt-details'
      );

      details.append(

        detail(
          'نوع المنتج',
          'عدسات لاصقة ملونة'
        ),

        detail('الماركة',brand.name),

        detail('اللون',product.name),

        detail('رمز الاختيار',product.id),

        detail('الفرع','غرناطة')

      );

      receipt.append(

        header,

        item,

        details,

        el(
          'div',
          'b53-receipt-instruction',
          'بإمكانك تصوير ملخص طلبك '+
          'وعرضه على البائع لإتمام الشراء.'
        ),

        el(
          'div','b53-stock-note',
          'يتم التأكد من توفر العدسة '+
          'والسعر والمقاس المناسب لدى البائع.'
        )

      );

      finish.prepend(receipt);

      const summary = $('contactSummary');

      if (summary) summary.hidden = true;

      finish.querySelectorAll('button')
        .forEach(button => {

          const action = button.getAttribute(
            'onclick'
          ) || '';

          if (action.includes(
            'ContactAdvisor.copySelection'
          )) button.hidden = true;

          if (action.includes(
            'ContactAdvisor.home'
          )) {

            button.textContent =
              'إنهاء التجربة';

            button.classList.add(
              'p52-primary'
            );

          }

        });

    }

    let scheduled = false;

    function refresh() {

      if (scheduled) return;

      scheduled = true;

      requestAnimationFrame(() => {

        scheduled = false;

        const finish = $('contactFinish');

        if (root.hidden) {

          chosen = null;

          finish?.querySelector(
            '.b53-receipt'
          )?.remove();

          const summary = $('contactSummary');

          if (summary) summary.hidden = false;

          return;

        }

        enhanceCards();

        cleanPrivacy();

        language(root);

        if (!$('contactTryon')?.hidden) {

          readSelection();

        }

        if (finish && !finish.hidden) {

          renderReceipt();

          if (finish.querySelector(
            '.b53-receipt'
          )) {

            const title = root.querySelector(
              'h1'
            );

            if (
              title &&
              title.textContent !==
                'اختيارك جاهز'
            ) {

              title.textContent =
                'اختيارك جاهز';

            }

          }

        } else {

          finish?.querySelector(
            '.b53-receipt'
          )?.remove();

          const summary = $('contactSummary');

          if (summary) summary.hidden = false;

        }

      });

    }

    const observer = new MutationObserver(
      refresh
    );

    observer.observe(root,{

      childList:true,

      subtree:true,

      characterData:true,

      attributes:true,

      attributeFilter:['hidden']

    });

    language($('contactCategory'));

    refresh();

    console.info(
      'THE BLUE FRAME V5.3 BEAUTY READY'
    );

  }

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',init
    );

  } else {

    init();

  }

})();


/* =========================================
   THE BLUE FRAME
   V5.4 COMPACT BEAUTY EXPERIENCE
   ========================================= */

(() => {

  'use strict';

  function init() {

    const root = document.getElementById(
      'contactExperience'
    );

    const tryon = document.getElementById(
      'contactTryon'
    );

    if (!root || !tryon) return;

    if (document.getElementById(
      'beauty54-style'
    )) return;

    root.classList.add('beauty54');

    const style = document.createElement('style');

    style.id = 'beauty54-style';

    style.textContent = `

    /* COMPACT PREVIEW */

    #contactExperience.beauty54
    #contactTryon .bf42-gallery {

      display:grid!important;

      grid-template-columns:
        minmax(0,1fr) minmax(0,1fr)!important;

      align-items:center!important;

      gap:7px!important;

      padding:5px!important;

      margin:0!important;

      border-radius:14px!important;

      scroll-margin-top:5px;

    }

    #contactExperience.beauty54
    #contactTryon .bf42-photo {

      min-width:0!important;

      min-height:0!important;

      height:auto!important;

      overflow:hidden;

      background:#FFFFFF!important;

    }

    #contactExperience.beauty54
    #contactTryon .bf42-photo h3 {

      font-size:12px!important;

      padding:5px 2px!important;

      margin:0!important;

      line-height:1.4!important;

    }

    /* FACE */

    #contactExperience.beauty54
    #contactCanvas {

      width:100%!important;

      height:auto!important;

      max-height:32vh!important;

      max-height:32dvh!important;

      object-fit:contain!important;

      border-radius:10px!important;

    }

    /* EYES */

    #contactExperience.beauty54
    #contactZoom {

      width:100%!important;

      height:auto!important;

      max-height:26vh!important;

      max-height:26dvh!important;

      object-fit:contain!important;

      border-radius:10px!important;

    }

    /* SELECTED LENS */

    #contactExperience.beauty54
    #contactSelected {

      padding:7px!important;

      margin:5px 0!important;

      font-size:13px!important;

      line-height:1.5!important;

      border-radius:9px!important;

    }

    /* COLOR COLLECTION */

    #contactExperience.beauty54
    #contactTryon .p52-section:has(.p52-strip) {

      padding:7px!important;

      margin:5px 0!important;

      border-radius:12px!important;

    }

    #contactExperience.beauty54
    #contactTryon .p52-section:has(.p52-strip) h3 {

      font-size:14px!important;

      margin:0 0 6px!important;

    }

    #contactExperience.beauty54
    #contactTryon .p52-strip {

      gap:6px!important;

      padding:3px 2px 5px!important;

      overflow-x:auto!important;

      overflow-y:hidden!important;

      flex-wrap:nowrap!important;

      scroll-behavior:auto!important;

      overscroll-behavior-x:contain;

    }

    #contactExperience.beauty54
    #contactTryon .p52-color {

      flex:0 0 85px!important;

      padding:4px!important;

      gap:3px!important;

      border-radius:10px!important;

      border-width:3px!important;

      border-color:#E6D9DD!important;

    }

    #contactExperience.beauty54
    #contactTryon .p52-color.active {

      border-color:#A71951!important;

    }

    #contactExperience.beauty54
    #contactTryon .p52-color-picture {

      height:54px!important;

      width:100%!important;

      aspect-ratio:auto!important;

    }

    #contactExperience.beauty54
    #contactTryon .p52-color span {

      font-size:11px!important;

      padding:2px 0!important;

    }

    #contactExperience.beauty54
    #contactTryon .p52-note {

      font-size:11px!important;

      margin:3px 0!important;

    }

    /* TABLET */

    @media(min-width:768px) {

      #contactExperience.beauty54
      #contactCanvas {

        max-height:38vh!important;

        max-height:38dvh!important;

      }

      #contactExperience.beauty54
      #contactZoom {

        max-height:30vh!important;

        max-height:30dvh!important;

      }

      #contactExperience.beauty54
      #contactTryon .p52-color {

        flex-basis:105px!important;

      }

      #contactExperience.beauty54
      #contactTryon .p52-color-picture {

        height:68px!important;

      }

    }

    /* COMPACT HEADER */

    #contactExperience.beauty54.b54-active {

      padding:8px!important;

      overflow-anchor:none;

    }

    #contactExperience.beauty54.b54-active
    .p52-signature {

      font-size:16px!important;

      padding:5px 0!important;

    }

    #contactExperience.beauty54.b54-active
    .p52-signature small {

      display:none!important;

    }

    #contactExperience.beauty54.b54-active
    h1 {

      font-size:20px!important;

      margin:4px 0!important;

      line-height:1.4!important;

    }

    #contactExperience.beauty54.b54-active
    .bf42-progress {

      margin:4px 0!important;

      padding:4px!important;

    }

    `;

    document.head.appendChild(style);

    /* FIX CONSENT LANGUAGE */

    function fixConsent() {

      const camera = document.getElementById(
        'contactCameraPanel'
      );

      if (!camera) return;

      const walker = document.createTreeWalker(
        camera,
        NodeFilter.SHOW_TEXT
      );

      let node;

      while ((node = walker.nextNode())) {

        const old = node.nodeValue;

        const next = old.replace(
          /أوافقي(?:\s+على استخدام الكاميرا)?/g,
          'أوافق\u200C على استخدام الكاميرا'
        );

        if (old !== next) {

          node.nodeValue = next;

        }

      }

    }

    /* KEEP PREVIEW AND COLORS TOGETHER */

    function focusGallery() {

      if (root.hidden || tryon.hidden) return;

      const gallery = tryon.querySelector(
        '.bf42-gallery'
      );

      if (!gallery) return;

      gallery.scrollIntoView({

        behavior:'instant',

        block:'start',

        inline:'nearest'

      });

    }

    /* PREVENT AUTOMATIC SCROLL JUMPS */

    let switching = false;

    let switchToken = 0;

    let savedX = 0;

    let savedY = 0;

    let savedStrip = 0;

    let savedBrand = '';

    const originalScrollTo = window.scrollTo;

    const originalScrollIntoView =
      Element.prototype.scrollIntoView;

    window.scrollTo = function(...args) {

      if (switching && !root.hidden) return;

      return originalScrollTo.apply(
        window,args
      );

    };

    Element.prototype.scrollIntoView =
      function(...args) {

        if (
          switching &&
          !root.hidden &&
          root.contains(this)
        ) return;

        return originalScrollIntoView.apply(
          this,args
        );

      };

    root.addEventListener('click',event => {

      const button = event.target.closest(
        '.p52-color'
      );

      if (
        !button ||
        root.hidden ||
        tryon.hidden
      ) return;

      const strip = tryon.querySelector(
        '.p52-strip'
      );

      const token = ++switchToken;

      savedX = window.scrollX;

      savedY = window.scrollY;

      savedStrip = strip
        ? strip.scrollLeft
        : 0;

      savedBrand = button.dataset.brand || '';

      switching = true;

      requestAnimationFrame(() => {

        requestAnimationFrame(() => {

          if (token !== switchToken) return;

          switching = false;

          if (root.hidden || tryon.hidden) return;

          const currentStrip = tryon.querySelector(
            '.p52-strip'
          );

          if (currentStrip) {

            const currentBrand =
              currentStrip.querySelector(
                '.p52-color'
              )?.dataset.brand || '';

            if (currentBrand === savedBrand) {

              currentStrip.scrollLeft = savedStrip;

            }

          }

          originalScrollTo.call(window,{

            left:savedX,

            top:savedY,

            behavior:'instant'

          });

          const gallery = tryon.querySelector(
            '.bf42-gallery'
          );

          const colors = currentStrip?.closest(
            '.p52-section'
          );

          if (gallery && colors) {

            const a =
              gallery.getBoundingClientRect();

            const b =
              colors.getBoundingClientRect();

            const height =
              window.visualViewport?.height ||
              window.innerHeight;

            if (
              a.top < 0 ||
              b.bottom > height
            ) {

              focusGallery();

            }

          }

        });

      });

    },true);

    /* SCREEN STATE */

    let wasActive = false;

    function syncLayout() {

      const active =
        !root.hidden && !tryon.hidden;

      root.classList.toggle(
        'b54-active',active
      );

      fixConsent();

      if (
        active &&
        !wasActive &&
        !switching
      ) {

        requestAnimationFrame(() => {

          requestAnimationFrame(focusGallery);

        });

      }

      wasActive = active;

    }

    const observer = new MutationObserver(
      syncLayout
    );

    observer.observe(root,{

      attributes:true,

      attributeFilter:['hidden']

    });

    observer.observe(tryon,{

      attributes:true,

      attributeFilter:['hidden']

    });

    const camera = document.getElementById(
      'contactCameraPanel'
    );

    if (camera) {

      new MutationObserver(fixConsent)
        .observe(camera,{

          childList:true,

          subtree:true,

          characterData:true

        });

    }

    syncLayout();

    console.info(

      'THE BLUE FRAME V5.4',

      'COMPACT BEAUTY EXPERIENCE READY'

    );

  }

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',init
    );

  } else {

    init();

  }

})();

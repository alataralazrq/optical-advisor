
/* =========================================
   THE BLUE FRAME
   SMART ADVISOR - V4.2
   ========================================= */

(() => {

  'use strict';

  function init() {

    const $ = id => document.getElementById(id);

    const advisor = window.ContactAdvisor;
    const library = window.LensLibrary;

    if (!advisor || !library) return;

    const experience = $('contactExperience');
    const tryon = $('contactTryon');
    const face = $('contactCanvas');
    const zoom = $('contactZoom');
    const strength = $('contactStrength');
    const finish = $('contactFinish');

    if (!experience || !tryon || !face ||
        !zoom || !strength || !finish) return;

    if (document.getElementById('bf42-style')) return;

    /* =====================================
       VISUAL DESIGN
       ===================================== */

    const style = document.createElement('style');

    style.id = 'bf42-style';

    style.textContent = `

      #contactExperience {
        width:100%;
        max-width:960px;
        box-sizing:border-box;
        margin:auto;
        padding:16px;
        color:#17365D;
      }

      #contactExperience h1 {
        color:#17365D;
        font-size:25px;
        text-align:center;
      }

      #contactExperience h2 {
        color:#17365D;
        font-size:20px;
      }

      #contactExperience .contact-grid {
        display:grid;
        grid-template-columns:repeat(2,minmax(0,1fr));
        gap:12px;
      }

      #contactExperience .contact-card {
        min-width:0;
        border:1px solid #DCE5F0;
        border-radius:18px;
        background:white;
        color:#17365D;
        padding:12px;
        box-shadow:0 3px 12px #17365D09;
      }

      #contactBrandList .contact-card {
        min-height:110px;
      }

      #contactBrandList strong {
        font-size:18px;
      }

      #contactProductList .contact-card {
        min-height:125px;
      }

      .bf42-gallery {
        display:grid;
        grid-template-columns:1fr 1fr;
        align-items:center;
        gap:10px;
        padding:10px;
        background:#F3F6FC;
        border:1px solid #DCE5F0;
        border-radius:20px;
        margin:12px 0;
      }

      .bf42-photo {
        min-width:0;
        text-align:center;
      }

      .bf42-photo h3 {
        font-size:13px;
        color:#17365D;
        margin:8px 0;
      }

      #contactCanvas,
      #contactZoom {
        display:block;
        width:100%;
        height:auto;
        max-width:100%;
        margin:0 auto;
        border-radius:14px;
        background:white;
      }

      #contactCanvas {
        max-height:390px;
        object-fit:contain;
      }

      .bf42-levels {
        display:grid;
        grid-template-columns:repeat(3,minmax(0,1fr));
        gap:8px;
        margin:12px 0;
      }

      .bf42-levels button {
        background:white;
        border:1px solid #CBD8EA;
        color:#17365D;
        padding:12px 4px;
        border-radius:12px;
        font:inherit;
        font-weight:700;
        cursor:pointer;
      }

      .bf42-levels button.selected {
        background:#164BC5;
        border-color:#164BC5;
        color:white;
      }

      .bf42-heading {
        color:#17365D;
        font-size:15px;
        font-weight:700;
        text-align:center;
        margin:12px 0 6px;
      }

      .bf42-current {
        background:#EDF4FF;
        color:#164BC5;
        border-radius:12px;
        padding:12px;
        margin:10px 0;
        text-align:center;
        font-weight:700;
      }

      .bf42-privacy {
        border:1px solid #DCE5F0;
        border-radius:18px;
        background:#F3F6FC;
        color:#17365D;
        padding:14px;
        text-align:center;
        margin:12px 0;
      }

      .bf42-privacy h3 {
        font-size:18px;
        color:#164BC5;
        margin:6px 0;
      }

      .bf42-privacy p {
        font-size:13px;
        line-height:1.9;
        margin:8px 0;
      }

      .bf42-shield {
        width:38px;
        height:38px;
        color:#164BC5;
        margin:auto;
        display:block;
      }

      .bf42-progress {
        display:grid;
        grid-template-columns:repeat(4,1fr);
        gap:5px;
        margin:12px 0;
      }

      .bf42-progress span {
        text-align:center;
        font-size:12px;
        color:#64748B;
        border-bottom:3px solid #DCE5F0;
        padding:8px 2px;
      }

      .bf42-progress span.selected {
        border-color:#164BC5;
        color:#164BC5;
        font-weight:700;
      }

      .bf42-product-image {
        display:block;
        width:76px;
        height:76px;
        object-fit:contain;
        border-radius:50%;
        margin:6px auto;
      }

      .bf42-brand-image {
        display:block;
        width:100%;
        height:100px;
        object-fit:contain;
        border-radius:12px;
        margin-bottom:8px;
      }

      .bf42-collection {
        grid-column:1/-1;
        background:#EDF4FF;
        color:#164BC5;
        padding:10px;
        border-radius:10px;
        font-size:14px;
        font-weight:700;
      }

      .bf42-navigation {
        display:grid;
        grid-template-columns:1fr 1fr;
        gap:10px;
        margin:12px 0;
      }

      .bf42-navigation button {
        padding:13px 5px;
        background:#F3F6FC;
        border:1px solid #CBD8EA;
        border-radius:12px;
        color:#164BC5;
        font:inherit;
        font-weight:700;
        cursor:pointer;
      }

      #screen-category #categoryList {
        gap:10px;
      }

      #screen-category .category-card {
        border:1px solid #DCE5F0;
        border-radius:18px;
        box-sizing:border-box;
      }

      #screen-category #categoryList .category-card {
        min-width:0;
        min-height:150px;
        height:100%;
      }

      @media(max-width:600px) {

        #contactExperience {
          padding:10px;
        }

        .bf42-gallery {
          grid-template-columns:1fr 1fr;
          gap:6px;
          padding:6px;
        }

        #contactCanvas {
          max-height:250px;
        }

        .bf42-photo h3 {
          font-size:12px;
        }

        #contactExperience .contact-card {
          padding:8px;
        }

        #contactBrandList strong {
          font-size:15px;
        }

      }

      [hidden] {
        display:none !important;
      }

    `;

    document.head.appendChild(style);

    /* =====================================
       FACE AND EYES TOGETHER
       ===================================== */

    const gallery = document.createElement('div');

    gallery.className = 'bf42-gallery';

    const faceBox = document.createElement('div');
    faceBox.className = 'bf42-photo';

    const faceTitle = document.createElement('h3');
    faceTitle.textContent = 'إطلالتك الكاملة';

    const eyeBox = document.createElement('div');
    eyeBox.className = 'bf42-photo';

    const eyeTitle = document.createElement('h3');
    eyeTitle.textContent = 'تفاصيل العدسة';

    faceBox.append(faceTitle,face);
    eyeBox.append(eyeTitle,zoom);

    gallery.append(faceBox,eyeBox);

    tryon.prepend(gallery);

    function showPhotos() {

      if (tryon.hidden) return;

      face.hidden = false;
      zoom.hidden = false;

    }

    /* =====================================
       EFFECT LEVELS
       ===================================== */

    strength.min = '0.25';
    strength.max = '0.90';
    strength.step = '0.01';

    const levelsTitle = document.createElement('div');

    levelsTitle.className = 'bf42-heading';
    levelsTitle.textContent = 'درجة تأثير اللون';

    const levels = document.createElement('div');

    levels.className = 'bf42-levels';

    const presets = [

      ['طبيعي',0.48],
      ['متوسط',0.72],
      ['بارز',0.90]

    ];

    function syncLevels() {

      const value = Number(strength.value);

      let nearest = 0;

      presets.forEach((item,index) => {

        if (
          Math.abs(item[1]-value) <
          Math.abs(presets[nearest][1]-value)
        ) {

          nearest = index;

        }

      });

      Array.from(levels.children)
        .forEach((button,index) => {

          button.classList.toggle(
            'selected',
            index === nearest
          );

        });

    }

    presets.forEach(([name,value]) => {

      const button = document.createElement('button');

      button.type = 'button';
      button.textContent = name;

      button.onclick = () => {

        strength.value = String(value);

        strength.dispatchEvent(
          new Event('input',{bubbles:true})
        );

        showPhotos();
        syncLevels();

      };

      levels.append(button);

    });

    strength.after(levelsTitle,levels);

    strength.hidden = true;

    strength.addEventListener('input',syncLevels);

    /* =====================================
       SELECTED PRODUCT
       ===================================== */

    const selected = $('contactSelected');

    if (selected) {

      selected.classList.add('bf42-current');

      gallery.after(selected);

    }

    /* =====================================
       ORIGINAL NAVIGATION
       ===================================== */

    const navigation = document.createElement('div');

    navigation.className = 'bf42-navigation';

    function makeButton(text,action) {

      const button = document.createElement('button');

      button.type = 'button';
      button.textContent = text;
      button.onclick = action;

      return button;

    }

    const changeColor = makeButton(
      'تغيير لون العدسة',
      () => advisor.showProducts()
    );

    const changeBrand = makeButton(
      'تغيير الماركة',
      () => advisor.showBrands()
    );

    navigation.append(changeColor,changeBrand);

    levels.after(navigation);

    /* Hide only duplicate navigation buttons. */

    Array.from(tryon.querySelectorAll('button'))
      .forEach(button => {

        if (navigation.contains(button)) return;

        const action =
          button.getAttribute('onclick') || '';

        if (
          action.includes('ContactAdvisor.showProducts') ||
          action.includes('ContactAdvisor.showBrands')
        ) {

          button.hidden = true;

        }

      });

    /* =====================================
       PRIVACY
       ===================================== */

    const shield = `

      <svg class="bf42-shield"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round">

        <path d="M12 2L21 6V11C21 16 17 20 12 22C7 20 3 16 3 11V6Z"/>

        <path d="M8 12L11 15L16 9"/>

      </svg>

    `;

    function privacyCard(selection = false) {

      const box = document.createElement('div');

      box.className = 'bf42-privacy';

      if (selection) {

        box.innerHTML = shield + `

          <h3>اختيارك بأمان وخصوصية</h3>

          <p>
            البائع سيطلع على تفاصيل اختيارك فقط،
            ولن يشاهد صورتك أو تفاصيل وجهك.
          </p>

          <p>
            نوع المنتج والماركة<br>
            الموديل واللون المختار<br>
            رمز المنتج وتفاصيل الطلب
          </p>

        `;

      } else {

        box.innerHTML = shield + `

          <h3>خصوصيتك تهمنا</h3>

          <p>
            صورتك الشخصية التي يتم التقاطها الآن
            تُستخدم لأغراض التجربة الافتراضية فقط،
            ولن يتم حفظها على الجهاز أو في أي خوادم أخرى،
            ويتم حذفها مباشرة عند انتهاء التجربة.
          </p>

          <strong>
            استمتع بتجربتك بكل ثقة وخصوصية.
          </strong>

        `;

      }

      return box;

    }

    function installCameraPrivacy(panelId,consentId) {

      const panel = $(panelId);
      const consent = $(consentId);

      if (!panel || !consent) return;

      const old = panel.querySelector('.privacy-panel');

      const label = consent.closest('label');

      if (old && label && old.contains(label)) {

        old.replaceChildren(
          privacyCard(),
          label
        );

      } else if (label) {

        label.before(privacyCard());

      } else {

        consent.before(privacyCard());

      }

    }

    installCameraPrivacy(
      'screen-camera',
      'cameraConsent'
    );

    installCameraPrivacy(
      'contactCameraPanel',
      'contactConsent'
    );

    const approveGlasses = $('approveSelectionButton');

    if (approveGlasses) {

      const notice = privacyCard(true);

      approveGlasses.before(notice);

      function syncGlassesNotice() {

        notice.hidden = approveGlasses.hidden;

      }

      new MutationObserver(syncGlassesNotice)
        .observe(approveGlasses,{
          attributes:true,
          attributeFilter:['hidden']
        });

      syncGlassesNotice();

    }

    const approveContact = Array.from(
      tryon.querySelectorAll('button')
    ).find(button => {

      return (
        button.getAttribute('onclick') || ''
      ).includes('ContactAdvisor.approve');

    });

    if (approveContact) {

      approveContact.before(privacyCard(true));

    }

    /* =====================================
       PROGRESS
       ===================================== */

    const progress = document.createElement('div');

    progress.className = 'bf42-progress';

    [
      'الاختيار',
      'التصوير',
      'التجربة',
      'التأكيد'
    ].forEach(name => {

      const span = document.createElement('span');

      span.textContent = name;

      progress.append(span);

    });

    experience.querySelector('h1')?.after(progress);

    function syncProgress() {

      let step = 0;

      const camera = $('contactCameraPanel');

      if (camera && !camera.hidden) step = 1;
      if (!tryon.hidden) step = 2;
      if (!finish.hidden) step = 3;

      Array.from(progress.children)
        .forEach((item,index) => {

          item.classList.toggle(
            'selected',
            index <= step
          );

        });

    }

    /* =====================================
       PRODUCT IMAGE FALLBACK
       ===================================== */

    function productImage(product) {

      const img = document.createElement('img');

      img.className = 'bf42-product-image';
      img.alt = product.name;
      img.loading = 'lazy';

      function fallback() {

        img.onerror = null;

        if (typeof library.createPreview === 'function') {

          try {

            img.src = library.createPreview(product,180);

          } catch (error) {

            img.remove();

          }

        } else {

          img.remove();

        }

      }

      img.onerror = fallback;

      if (product.image) {

        img.src = product.image;

      } else {

        fallback();

      }

      return img;

    }

    /* =====================================
       BRAND CARDS
       ===================================== */

    function decorateBrands() {

      const list = $('contactBrandList');

      if (!list) return;

      const cards = Array.from(
        list.querySelectorAll('.contact-card')
      );

      const brands = library.getBrands();

      cards.forEach((card,index) => {

        const brand = brands[index];

        if (!brand || !brand.enabled) return;

        if (card.dataset.bf42 === 'yes') return;

        card.dataset.bf42 = 'yes';

        if (!brand.image) return;

        const img = document.createElement('img');

        img.className = 'bf42-brand-image';
        img.alt = brand.name;
        img.loading = 'lazy';

        img.onerror = () => img.remove();

        img.src = brand.image;

        card.prepend(img);

      });

    }

    /* =====================================
       PRODUCT CARDS AND COLLECTIONS
       ===================================== */

    function decorateProducts() {

      const list = $('contactProductList');
      const title = $('contactBrandTitle');

      if (!list || !title) return;

      const text = title.textContent.toUpperCase();

      const brand = library.getBrands().find(item => {

        return text.includes(item.name.toUpperCase());

      });

      if (!brand) return;

      const cards = Array.from(
        list.querySelectorAll('.contact-card')
      );

      const products = library.getProducts(brand.id);

      let lastCollection = '';

      cards.forEach((card,index) => {

        const product = products[index];

        if (!product) return;

        if (card.dataset.bf42 !== 'yes') {

          card.dataset.bf42 = 'yes';

          const swatch =
            card.querySelector('.contact-swatch');

          if (swatch) {

            const image = productImage(product);

            swatch.replaceWith(image);

          }

        }

        if (
          product.collection &&
          product.collection !== lastCollection &&
          !card.dataset.bf42Collection
        ) {

          const heading = document.createElement('div');

          heading.className = 'bf42-collection';

          heading.textContent =
            product.collection === 'NEW COLLECTION'
              ? 'HER DIVA'
              : product.collection;

          card.before(heading);

          card.dataset.bf42Collection = 'yes';

        }

        lastCollection = product.collection || '';

      });

    }

    const brandList = $('contactBrandList');
    const productList = $('contactProductList');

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

    /* =====================================
       RETURN TO CURRENT EXPERIENCE
       ===================================== */

    function installReturnButton(panelId) {

      const panel = $(panelId);

      if (!panel) return;

      const button = makeButton(

        'العودة إلى تجربتي الحالية',

        () => {

          if (face.width <= 1 || zoom.width <= 1) return;

          [
            'contactBrands',
            'contactProducts',
            'contactCameraPanel',
            'contactFinish'
          ].forEach(id => {

            const item = $(id);

            if (item) item.hidden = true;

          });

          tryon.hidden = false;

          showPhotos();

          window.scrollTo(0,0);

        }

      );

      button.className = 'bf42-return';

      button.style.cssText = `
        width:100%;
        margin:10px 0;
        padding:12px;
        border:1px solid #CBD8EA;
        border-radius:12px;
        background:#F3F6FC;
        color:#164BC5;
        font:inherit;
        font-weight:700;
      `;

      button.hidden = true;

      panel.prepend(button);

      function sync() {

        button.hidden =
          panel.hidden ||
          face.width <= 1 ||
          zoom.width <= 1;

      }

      new MutationObserver(sync)
        .observe(panel,{
          attributes:true,
          attributeFilter:['hidden']
        });

    }

    installReturnButton('contactBrands');
    installReturnButton('contactProducts');

    /* =====================================
       SESSION CLEANUP
       ===================================== */

    function clearVisibleImages() {

      [face,zoom].forEach(canvas => {

        const ctx = canvas.getContext('2d');

        if (ctx) {

          ctx.clearRect(
            0,0,canvas.width,canvas.height
          );

        }

        canvas.width = 1;
        canvas.height = 1;

        canvas.hidden = true;

      });

      if (selected) selected.textContent = '';

    }

    const originalApprove = advisor.approve;

    advisor.approve = function(...args) {

      const result = originalApprove.apply(this,args);

      if (!finish.hidden) {

        clearVisibleImages();

      }

      return result;

    };

    const originalHome = advisor.home;

    advisor.home = function(...args) {

      const result = originalHome.apply(this,args);

      clearVisibleImages();

      return result;

    };

    /* =====================================
       PANEL SYNCHRONIZATION
       ===================================== */

    [
      'contactBrands',
      'contactProducts',
      'contactCameraPanel',
      'contactTryon',
      'contactFinish'
    ].forEach(id => {

      const panel = $(id);

      if (!panel) return;

      new MutationObserver(() => {

        syncProgress();

        if (id === 'contactBrands' && !panel.hidden) {

          decorateBrands();

        }

        if (id === 'contactProducts' && !panel.hidden) {

          decorateProducts();

        }

        if (id === 'contactTryon' && !panel.hidden) {

          showPhotos();
          syncLevels();

        }

        if (id === 'contactFinish' && !panel.hidden) {

          clearVisibleImages();

        }

      }).observe(panel,{
        attributes:true,
        attributeFilter:['hidden']
      });

    });

    new MutationObserver(() => {

      if (experience.hidden) {

        clearVisibleImages();

      }

    }).observe(experience,{
      attributes:true,
      attributeFilter:['hidden']
    });

    window.addEventListener(
      'pagehide',
      clearVisibleImages
    );

    syncProgress();
    syncLevels();

    console.info(
      'THE BLUE FRAME - V4.2 UI READY'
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

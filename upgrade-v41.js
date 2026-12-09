
/* THE BLUE FRAME - UPGRADE V4.1 */

(() => {
  'use strict';

  function init() {

    const $ = id => document.getElementById(id);

    if (!window.ContactAdvisor || !window.LensLibrary) {
      return;
    }

    const advisor = window.ContactAdvisor;
    const library = window.LensLibrary;

    const experience = $('contactExperience');
    const tryon = $('contactTryon');
    const zoom = $('contactZoom');
    const canvas = $('contactCanvas');
    const strength = $('contactStrength');

    if (!experience || !tryon || !zoom || !canvas || !strength) {
      return;
    }

    /* ==============================
       VISUAL IDENTITY
       ============================== */

    const style = document.createElement('style');

    style.textContent = `
      #contactExperience {
        max-width:900px;
        padding:18px;
        border-radius:24px;
        background:#fff;
        box-shadow:0 8px 32px #17365D0D;
      }

      #contactExperience h1 {
        color:#17365D;
        font-size:26px;
      }

      #contactExperience h2 {
        font-size:21px;
      }

      #contactExperience .contact-card {
        border:1px solid #DCE5F0;
        border-radius:18px;
        background:#fff;
        box-shadow:0 4px 12px #17365D08;
        transition:background .2s,border-color .2s;
      }

      #contactExperience .contact-card.selected {
        border:2px solid #164BC5;
        background:#EDF4FF;
      }

      #contactBrandList .contact-card {
        min-height:130px;
      }

      #contactBrandList strong {
        font-size:19px;
        letter-spacing:1px;
      }

      #contactProductList {
        grid-template-columns:repeat(3,minmax(0,1fr));
        gap:10px;
      }

      #contactProductList .contact-card {
        min-height:135px;
      }

      #contactProductList .contact-swatch {
        width:76px;
        height:76px;
      }

      #contactZoom {
        width:100%;
        max-width:none;
        height:auto;
        border:1px solid #DCE5F0;
        border-radius:18px;
        background:#F3F6FC;
      }

      #contactCanvas {
        max-width:420px;
      }

      .bf41-privacy {
        background:#F3F6FC;
        border:1px solid #DCE5F0;
        border-radius:18px;
        padding:18px;
        margin:16px 0;
        text-align:center;
        color:#17365D;
      }

      .bf41-privacy h3 {
        color:#164BC5;
        margin:8px 0;
        font-size:20px;
      }

      .bf41-privacy p {
        font-size:14px;
        line-height:1.9;
        margin:8px 0;
      }

      .bf41-shield {
        display:block;
        width:44px;
        height:44px;
        margin:auto;
        color:#164BC5;
      }

      .bf41-levels {
        display:grid;
        grid-template-columns:repeat(3,1fr);
        gap:8px;
        margin:12px 0;
      }

      .bf41-levels button,
      .bf41-brands button {
        background:#F3F6FC;
        color:#17365D;
        border:1px solid #DCE5F0;
        border-radius:12px;
        padding:12px 8px;
        font:inherit;
        font-weight:700;
        cursor:pointer;
      }

      .bf41-levels button.selected,
      .bf41-brands button.selected {
        background:#164BC5;
        color:white;
        border-color:#164BC5;
      }

      .bf41-brands {
        display:flex;
        flex-wrap:wrap;
        gap:6px;
        justify-content:center;
        margin:12px 0;
      }

      .bf41-colors {
        display:grid;
        grid-template-columns:repeat(4,minmax(0,1fr));
        gap:8px;
        max-height:290px;
        overflow-y:auto;
        padding:5px;
      }

      .bf41-color {
        background:#fff;
        border:1px solid #DCE5F0;
        border-radius:12px;
        color:#17365D;
        padding:8px 3px;
        min-width:0;
        font:inherit;
        cursor:pointer;
      }

      .bf41-color.selected {
        background:#EDF4FF;
        border:2px solid #164BC5;
      }

      .bf41-color span {
        display:block;
        font-size:11px;
        overflow-wrap:anywhere;
        margin-top:5px;
      }

      .bf41-color img {
        width:54px;
        height:54px;
        object-fit:contain;
        border-radius:50%;
      }

      .bf41-collection {
        grid-column:1/-1;
        color:#164BC5;
        font-weight:700;
        font-size:13px;
        padding:10px 3px 3px;
      }

      .bf41-progress {
        display:grid;
        grid-template-columns:repeat(4,1fr);
        gap:5px;
        margin:14px 0;
      }

      .bf41-progress span {
        font-size:12px;
        text-align:center;
        padding:8px 2px;
        border-bottom:3px solid #DCE5F0;
        color:#64748B;
      }

      .bf41-progress span.selected {
        color:#164BC5;
        border-color:#164BC5;
        font-weight:700;
      }

      .bf41-face-toggle {
        width:100%;
        margin:8px 0;
        padding:10px;
        background:#F3F6FC;
        color:#164BC5;
        border:1px solid #DCE5F0;
        border-radius:12px;
        font:inherit;
        cursor:pointer;
      }

      #screen-category #categoryList {
        display:grid !important;
        grid-template-columns:repeat(3,minmax(0,1fr));
        gap:10px;
      }

      #screen-category #categoryList .category-card {
        min-width:0;
        min-height:160px;
        height:100%;
        border-radius:18px;
        border:1px solid #DCE5F0;
        background:#fff;
      }

      #screen-category .category-card h2 {
        font-size:17px;
      }

      #screen-category .category-card p {
        font-size:12px;
      }

      .bf41-icon {
        display:block;
        width:46px;
        height:46px;
        margin:8px auto;
        color:#164BC5;
      }

      @media(max-width:600px) {
        #contactExperience {
          padding:12px;
        }

        #contactProductList {
          grid-template-columns:repeat(2,minmax(0,1fr));
        }

        .bf41-colors {
          grid-template-columns:repeat(3,minmax(0,1fr));
        }

        #screen-category #categoryList .category-card {
          padding:8px 3px;
          min-height:145px;
        }

        #screen-category .category-card h2 {
          font-size:14px;
        }
      }
    `;

    document.head.appendChild(style);

    /* ==============================
       PRIVACY
       ============================== */

    const shield = `
      <svg class="bf41-shield"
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
      box.className = 'bf41-privacy';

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

    const glassesPrivacy =
      $('screen-camera')?.querySelector('.privacy-panel');

    if (glassesPrivacy) {

      const consent =
        glassesPrivacy.querySelector('.consent-label');

      glassesPrivacy.replaceChildren(privacyCard());

      if (consent) glassesPrivacy.append(consent);

    }

    const contactPrivacy =
      $('contactCameraPanel')?.querySelector('.privacy-panel');

    if (contactPrivacy) {

      const label = contactPrivacy.querySelector('.consent-label');
      const instructions = contactPrivacy.querySelector('p');

      contactPrivacy.replaceChildren(privacyCard());

      if (label) {

        const text = label.querySelector('span');

        if (text) {
          text.textContent =
            'أوافق على استخدام الكاميرا للتجربة الافتراضية.';
        }

        contactPrivacy.append(label);

      }

      if (instructions) {
        contactPrivacy.append(instructions);
      }

    }

    const summary = $('screen-summary');

    if (summary && $('selection')) {
      $('selection').after(privacyCard(true));
    }

    const finish = $('contactFinish');

    if (finish && $('contactSummary')) {
      $('contactSummary').after(privacyCard(true));
    }

    const approveGlasses = $('approveSelectionButton');

    if (approveGlasses) {

      const notice = privacyCard(true);

      approveGlasses.before(notice);

      function syncNotice() {
        notice.hidden = approveGlasses.hidden;
      }

      new MutationObserver(syncNotice).observe(
        approveGlasses,
        {
          attributes:true,
          attributeFilter:['hidden']
        }
      );

      syncNotice();

    }

    const approveContact = tryon.querySelector(
      'button[onclick="ContactAdvisor.approve()"]'
    );

    if (approveContact) {
      approveContact.before(privacyCard(true));
    }

    /* ==============================
       UNIFIED CATEGORY CARDS
       ============================== */

    const icons = {

      optical: `
        <svg class="bf41-icon" viewBox="0 0 48 48"
          fill="none" stroke="currentColor"
          stroke-width="2.5" stroke-linecap="round">
          <rect x="3" y="17" width="18" height="14" rx="5"/>
          <rect x="27" y="17" width="18" height="14" rx="5"/>
          <path d="M21 22Q24 18 27 22M3 20L1 15M45 20L47 15"/>
        </svg>
      `,

      sun: `
        <svg class="bf41-icon" viewBox="0 0 48 48"
          fill="none" stroke="currentColor"
          stroke-width="2.5" stroke-linecap="round">
          <path d="M3 18H21V24Q19 33 12 32Q3 32 3 18Z"
            fill="currentColor"/>
          <path d="M27 18H45Q45 32 36 32Q29 33 27 24Z"
            fill="currentColor"/>
          <path d="M21 22Q24 18 27 22"/>
        </svg>
      `,

      contact: `
        <svg class="bf41-icon" viewBox="0 0 48 48"
          fill="none" stroke="currentColor"
          stroke-width="2.5">
          <path d="M3 24Q24 3 45 24Q24 45 3 24Z"/>
          <circle cx="24" cy="24" r="9"/>
          <circle cx="24" cy="24" r="3"
            fill="currentColor"/>
        </svg>
      `

    };

    const categoryList = $('categoryList');
    const contactCategory = $('contactCategory');

    const contactButton =
      contactCategory?.querySelector('button');

    function syncCategories() {

      if (!categoryList || !contactButton) return;

      const cards = Array.from(
        categoryList.querySelectorAll('.category-card')
      );

      cards.forEach(card => {

        if (card === contactButton) return;

        const text = card.textContent;

        const type = text.includes('شمس')
          ? 'sun'
          : 'optical';

        if (!card.querySelector('.bf41-icon')) {

          const oldIcon = card.querySelector('.feature-icon');

          if (oldIcon) oldIcon.innerHTML = icons[type];

        }

      });

      const group = window.Advisor?.state?.group;

      const child =
        group === 'boys' || group === 'girls';

      if (!child && !categoryList.contains(contactButton)) {
        categoryList.append(contactButton);
      }

      contactButton.hidden = child;

      const oldIcon = contactButton.querySelector('.feature-icon');

      if (oldIcon && !oldIcon.querySelector('svg')) {
        oldIcon.innerHTML = icons.contact;
      }

      contactCategory.hidden = true;

      categoryList.style.setProperty(
        'grid-template-columns',
        child
          ? 'repeat(2,minmax(0,1fr))'
          : 'repeat(3,minmax(0,1fr))',
        'important'
      );

    }

    if (categoryList && contactButton) {

      new MutationObserver(syncCategories).observe(
        categoryList,
        {childList:true}
      );

      const categoryScreen = $('screen-category');

      if (categoryScreen) {

        new MutationObserver(syncCategories).observe(
          categoryScreen,
          {
            attributes:true,
            attributeFilter:['hidden','class']
          }
        );

      }

      syncCategories();

    }

    /* ==============================
       CONTACT PROGRESS
       ============================== */

    const progress = document.createElement('div');

    progress.className = 'bf41-progress';

    ['الماركة','التصوير','التجربة','الاختيار']
      .forEach(name => {

        const span = document.createElement('span');

        span.textContent = name;

        progress.append(span);

      });

    experience.querySelector('h1')?.after(progress);

    const panels = [
      'contactBrands',
      'contactProducts',
      'contactCameraPanel',
      'contactTryon',
      'contactFinish'
    ];

    function syncProgress() {

      let step = 0;

      if (!$('contactCameraPanel').hidden) step = 1;
      if (!tryon.hidden) step = 2;
      if (!finish.hidden) step = 3;

      Array.from(progress.children).forEach((el,index) => {
        el.classList.toggle('selected',index <= step);
      });

    }

    panels.forEach(id => {

      const panel = $(id);

      if (!panel) return;

      new MutationObserver(syncProgress).observe(
        panel,
        {
          attributes:true,
          attributeFilter:['hidden']
        }
      );

    });

    /* ==============================
       EYE PREVIEW FIRST
       ============================== */

    tryon.prepend(zoom);

    const toggle = document.createElement('button');

    toggle.type = 'button';
    toggle.className = 'bf41-face-toggle';
    toggle.textContent = 'عرض الإطلالة الكاملة';

    canvas.before(toggle);

    canvas.hidden = true;

    toggle.onclick = () => {

      canvas.hidden = !canvas.hidden;

      toggle.textContent = canvas.hidden
        ? 'عرض الإطلالة الكاملة'
        : 'إخفاء الإطلالة الكاملة';

    };

    /* ==============================
       EFFECT LEVELS
       ============================== */

    strength.min = '0.25';
    strength.max = '0.90';
    strength.step = '0.01';

    const levels = document.createElement('div');

    levels.className = 'bf41-levels';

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

      Array.from(levels.children).forEach((b,index) => {
        b.classList.toggle('selected',index === nearest);
      });

    }

    presets.forEach(([name,value]) => {

      const b = document.createElement('button');

      b.type = 'button';
      b.textContent = name;

      b.onclick = () => {

        strength.value = String(value);

        strength.dispatchEvent(
          new Event('input',{bubbles:true})
        );

        syncLevels();

      };

      levels.append(b);

    });

    strength.after(levels);

    strength.addEventListener('input',syncLevels);

    /* ==============================
       CATALOG IMAGES
       ============================== */

    function productImage(item) {

      const img = document.createElement('img');

      img.alt = item.name;
      img.loading = 'lazy';

      const fallback = library.createPreview(item,160);

      img.onerror = () => {
        img.onerror = null;
        img.src = fallback;
      };

      img.src = item.image || fallback;

      return img;

    }

    function decorateBrands() {

      const cards = $('contactBrandList')
        ?.querySelectorAll('.contact-card');

      if (!cards) return;

      library.getBrands().forEach((brand,index) => {

        const card = cards[index];

        if (
          !card ||
          !brand.enabled ||
          card.querySelector('img')
        ) return;

        const img = document.createElement('img');

        img.src = brand.image;
        img.alt = brand.name;
        img.loading = 'lazy';

        img.onerror = () => img.remove();

        card.prepend(img);

      });

    }

    function decorateProducts() {

      const list = $('contactProductList');

      if (!list) return;

      const brandName = $('contactBrandTitle').textContent;

      const brand = library.getBrands().find(
        item => item.name === brandName
      );

      if (!brand) return;

      const cards = Array.from(
        list.querySelectorAll('.contact-card')
      );

      let lastCollection = '';

      library.getProducts(brand.id).forEach((item,index) => {

        const card = cards[index];

        if (!card) return;

        if (!card.querySelector('img')) {

          const swatch = card.querySelector('.contact-swatch');

          if (swatch) {
            swatch.replaceWith(productImage(item));
          }

        }

        if (
          item.collection &&
          item.collection !== lastCollection &&
          !card.dataset.collectionHeading
        ) {

          const title = document.createElement('div');

          title.className = 'bf41-collection';
          title.textContent = item.collection;

          card.before(title);

          card.dataset.collectionHeading = 'yes';

        }

        lastCollection = item.collection || '';

      });

    }

    const originalBrands = advisor.showBrands;
    const originalProducts = advisor.showProducts;

    advisor.showBrands = function(...args) {

      const result = originalBrands.apply(this,args);

      decorateBrands();

      return result;

    };

    advisor.showProducts = function(...args) {

      const result = originalProducts.apply(this,args);

      decorateProducts();

      return result;

    };

    /* ==============================
       INSTANT COLOR SWITCHING
       ============================== */

    const quick = document.createElement('div');

    const quickTitle = document.createElement('h3');

    quickTitle.textContent = 'جرّب ألواناً أخرى';
    quickTitle.style.textAlign = 'center';

    const brandBar = document.createElement('div');

    brandBar.className = 'bf41-brands';

    const colorBar = document.createElement('div');

    colorBar.className = 'bf41-colors';

    quick.append(quickTitle,brandBar,colorBar);

    levels.after(quick);

    let quickBrand = null;
    let quickProduct = null;

    function selectedProduct() {

      const text = $('contactSelected').textContent;

      return library.getAllProducts().find(item => {

        const brand = library.getBrands().find(
          b => b.id === item.brand
        );

        return text.startsWith(
          brand.name+' - '+item.name+' |'
        );

      }) || null;

    }

    function switchProduct(item) {

      if (tryon.hidden) return;

      const savedScroll = window.scrollY;
      const savedStrength = strength.value;
      const savedFace = canvas.hidden;

      advisor.showBrands();

      const brands = library.getBrands();

      const brandIndex = brands.findIndex(
        b => b.id === item.brand
      );

      const brandCards = $('contactBrandList')
        .querySelectorAll('.contact-card');

      const brandButton = brandCards[brandIndex];

      if (!brandButton || brandButton.disabled) return;

      brandButton.click();

      const products = library.getProducts(item.brand);

      const productIndex = products.findIndex(
        p => p.id === item.id
      );

      const productCards = $('contactProductList')
        .querySelectorAll('.contact-card');

      const productButton = productCards[productIndex];

      if (!productButton) return;

      productButton.click();

      if (tryon.hidden) return;

      strength.value = savedStrength;

      strength.dispatchEvent(
        new Event('input',{bubbles:true})
      );

      canvas.hidden = savedFace;

      toggle.textContent = savedFace
        ? 'عرض الإطلالة الكاملة'
        : 'إخفاء الإطلالة الكاملة';

      quickBrand = item.brand;
      quickProduct = item.id;

      renderQuick();

      window.scrollTo(0,savedScroll);

    }

    function renderQuick() {

      if (tryon.hidden) return;

      const selected = selectedProduct();

      if (!selected) return;

      if (!quickBrand) quickBrand = selected.brand;

      quickProduct = selected.id;

      brandBar.replaceChildren();
      colorBar.replaceChildren();

      library.getBrands()
        .filter(brand => brand.enabled)
        .forEach(brand => {

          const b = document.createElement('button');

          b.type = 'button';
          b.textContent = brand.name;

          b.classList.toggle(
            'selected',
            brand.id === quickBrand
          );

          b.onclick = () => {

            quickBrand = brand.id;

            renderQuick();

          };

          brandBar.append(b);

        });

      let lastCollection = '';

      library.getProducts(quickBrand).forEach(item => {

        if (
          item.collection &&
          item.collection !== lastCollection
        ) {

          const title = document.createElement('div');

          title.className = 'bf41-collection';
          title.textContent = item.collection;

          colorBar.append(title);

        }

        lastCollection = item.collection || '';

        const b = document.createElement('button');

        b.type = 'button';
        b.className = 'bf41-color';

        b.classList.toggle(
          'selected',
          item.id === quickProduct
        );

        const name = document.createElement('span');

        name.textContent = item.name;

        b.append(productImage(item),name);

        b.onclick = () => switchProduct(item);

        colorBar.append(b);

      });

      syncLevels();

    }

    new MutationObserver(() => {

      if (!tryon.hidden) {

        const item = selectedProduct();

        if (item) {

          quickBrand = item.brand;
          quickProduct = item.id;

        }

        renderQuick();

      }

    }).observe(tryon,{
      attributes:true,
      attributeFilter:['hidden']
    });

    new MutationObserver(() => {

      if (!tryon.hidden) renderQuick();

    }).observe($('contactSelected'),{
      childList:true,
      characterData:true,
      subtree:true
    });

    /* ==============================
       SESSION CLEANUP
       ============================== */

    function clearVisibleImages() {

      [canvas,zoom].forEach(item => {

        item.width = 1;
        item.height = 1;
        item.hidden = true;

      });

      quickBrand = null;
      quickProduct = null;

      colorBar.replaceChildren();
      brandBar.replaceChildren();

      toggle.textContent = 'عرض الإطلالة الكاملة';

    }

    const originalApprove = advisor.approve;

    advisor.approve = function(...args) {

      const result = originalApprove.apply(this,args);

      if (!finish.hidden) {

        clearVisibleImages();

        $('contactSelected').textContent = '';

      }

      return result;

    };

    const originalHome = advisor.home;

    advisor.home = function(...args) {

      const result = originalHome.apply(this,args);

      clearVisibleImages();

      return result;

    };

    new MutationObserver(() => {

      if (experience.hidden) {
        clearVisibleImages();
      }

    }).observe(experience,{
      attributes:true,
      attributeFilter:['hidden']
    });

    window.addEventListener('pagehide',clearVisibleImages);

    syncProgress();
    syncLevels();

    console.info(
      'THE BLUE FRAME - V4.1 UI loaded'
    );

  }

  if (document.readyState === 'loading') {

    document.addEventListener('DOMContentLoaded',init);

  } else {

    init();

  }

})();

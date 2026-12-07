'use strict';

const Inventory = (() => {

  const categories = [
    {
      id:'optical',
      name:'نظارات طبية',
      enabled:true
    },
    {
      id:'sun',
      name:'نظارات شمسية',
      enabled:true
    },
    {
      id:'kids',
      name:'نظارات أطفال',
      enabled:true
    },
    {
      id:'reading',
      name:'نظارات قراءة',
      enabled:true
    },
    {
      id:'sport',
      name:'نظارات رياضية',
      enabled:true
    }
  ];

  const budgets = [
    {
      id:'economic',
      name:'اقتصادية',
      min:0,
      max:150,
      enabled:true
    },
    {
      id:'standard',
      name:'متوسطة',
      min:150.01,
      max:300,
      enabled:true
    },
    {
      id:'premium',
      name:'مميزة',
      min:300.01,
      max:500,
      enabled:true
    },
    {
      id:'luxury',
      name:'فاخرة',
      min:500.01,
      max:1000,
      enabled:true
    },
    {
      id:'exclusive',
      name:'فئات أعلى',
      min:1000.01,
      max:null,
      enabled:true
    }
  ];

  const settings = {
    branch:'غرناطة',
    mode:'manual',
    stockIntegration:false,
    currency:'SAR'
  };

  let lastUpdate = Date.now();

  async function load(force=false) {

    lastUpdate = Date.now();

    return getStatus();

  }

  function isFresh() {

    return true;

  }

  function getStatus() {

    return {
      connected:true,
      branch:settings.branch,
      mode:'manual',
      stockIntegration:false,
      productsAvailable:0,
      lastUpdate,
      categories:getCategories()
    };

  }

  function getCategories(group) {

    const child =
      group === 'boys' ||
      group === 'girls';

    return categories
      .filter(c => c.enabled)
      .filter(c => {

        if(child) {

          return [
            'kids',
            'sun',
            'sport'
          ].includes(c.id);

        }

        if(
          group === 'men' ||
          group === 'women'
        ) {

          return c.id !== 'kids';

        }

        return true;

      })
      .map(c => ({
        ...c,
        available:true,
        count:0,
        minPrice:null,
        maxPrice:null,
        manual:true,
        verified:false
      }));

  }

  function getProducts(filters={}) {

    return [];

  }

  function getPrices(category) {

    return [];

  }

  function getBudgetOptions(category) {

    const active = categories.some(c =>
      c.id === category &&
      c.enabled
    );

    if(!active) return [];

    return budgets
      .filter(b=>b.enabled)
      .map(b=>({
        ...b,
        available:true,
        count:0,
        manual:true,
        verified:false
      }));

  }

  function formatPrice(price) {

    if(
      price === null ||
      price === undefined ||
      !Number.isFinite(Number(price))
    ) {

      return 'يحددها البائع';

    }

    return new Intl.NumberFormat('ar-SA',{
      style:'currency',
      currency:'SAR',
      maximumFractionDigits:2
    }).format(Number(price));

  }

  function getPriceSummary(category) {

    return null;

  }

  function checkBudget(category,min,max) {

    const active = categories.some(c =>
      c.id === category &&
      c.enabled
    );

    const validBudget = budgets.some(b =>
      b.enabled &&
      b.min === Number(min) &&
      b.max === (
        max == null ? null : Number(max)
      )
    );

    if(!active || !validBudget) {

      return {
        available:false,
        verified:false,
        count:0,
        message:'يرجى اختيار نوع وميزانية متاحة.'
      };

    }

    return {
      available:true,
      verified:false,
      count:0,
      manual:true,
      message:
        'تم تحديد ميزانيتك المفضلة. يؤكد البائع السعر النهائي والتصميم المتوفر في الفرع.'
    };

  }

  function createSelection(options={}) {

    const category = categories.find(
      c=>c.id===options.category
    );

    return {
      branch:settings.branch,
      group:options.group || '',
      category:options.category || '',
      categoryName:category?
        category.name:'',
      shape:options.shape || '',
      material:options.material || '',
      color:options.color || '',
      colorName:options.colorName || '',
      finish:options.finish || '',
      thickness:options.thickness || '',
      lens:options.lens || '',
      size:options.size || '',
      budgetMin:options.budgetMin ?? null,
      budgetMax:options.budgetMax ?? null,
      virtual:true,
      mode:'manual',
      stockIntegration:false,
      stockVerified:false,
      stockReserved:false,
      priceConfirmed:false,
      submitted:false,
      createdAt:new Date().toISOString()
    };

  }

  function getSettings() {

    return {
      ...settings
    };

  }

  return {
    load,
    isFresh,
    getStatus,
    getCategories,
    getProducts,
    getPrices,
    getBudgetOptions,
    getPriceSummary,
    formatPrice,
    checkBudget,
    createSelection,
    getSettings
  };

})();

window.Inventory = Inventory;

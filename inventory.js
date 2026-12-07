'use strict';

const Inventory = (() => {

  const API =
    'https://optical-advisor-api.onrender.com/granada-stock';

  const categories = [
    {id:'optical',name:'نظارات طبية'},
    {id:'sun',name:'نظارات شمسية'},
    {id:'kids',name:'نظارات أطفال'},
    {id:'reading',name:'نظارات قراءة'},
    {id:'sport',name:'نظارات رياضية'}
  ];

  let products = [];
  let connected = false;
  let lastUpdate = null;
  let pending = null;

  const cacheDuration = 60000;

  async function load(force=false) {

    if(pending) return pending;

    if(
      !force &&
      connected &&
      lastUpdate &&
      Date.now()-lastUpdate < cacheDuration
    ) {
      return getStatus();
    }

    connected = false;

    pending = (async () => {

      try {

        const response = await fetch(API,{
          cache:'no-store',
          signal:AbortSignal.timeout(150000)
        });

        if(!response.ok) {
          throw new Error('تعذر الاتصال بالمخزون');
        }

        const data = await response.json();

        if(
          data.connected !== true ||
          !Array.isArray(data.products)
        ) {
          throw new Error('بيانات المخزون غير متاحة');
        }

        products = data.products
          .filter(p =>
            p.available === true &&
            Number.isFinite(Number(p.price)) &&
            Number(p.price)>0
          )
          .map(p => ({
            id:String(p.id),
            name:String(p.name || ''),
            code:String(p.code || ''),
            price:Number(p.price),
            category:String(p.category || ''),
            currency:'SAR',
            available:true
          }));

        connected = true;
        lastUpdate = Date.now();

        return getStatus();

      } catch(error) {

        connected = false;
        products = [];
        lastUpdate = null;

        return {
          connected:false,
          branch:'غرناطة',
          error:'تعذر تحديث المخزون. حاول مرة أخرى.',
          productsAvailable:0,
          categories:[]
        };

      } finally {

        pending = null;

      }

    })();

    return pending;

  }

  function isFresh() {

    return connected &&
      lastUpdate !== null &&
      Date.now()-lastUpdate < cacheDuration;

  }

  function getStatus() {

    const ready = isFresh();

    return {
      connected:ready,
      branch:'غرناطة',
      productsAvailable:ready?products.length:0,
      lastUpdate,
      categories:getCategories()
    };

  }

  function getCategories(group) {

    if(!isFresh()) return [];

    const child =
      group === 'boys' ||
      group === 'girls';

    return categories
      .filter(c => {

        if(child) {
          return ['kids','sun','sport'].includes(c.id);
        }

        if(group === 'men' || group === 'women') {
          return c.id !== 'kids';
        }

        return true;

      })
      .map(c => {

        const items = products.filter(
          p => p.category === c.id
        );

        const prices = items.map(p=>p.price);

        return {
          ...c,
          count:items.length,
          available:items.length>0,
          minPrice:prices.length?
            Math.min(...prices):null,
          maxPrice:prices.length?
            Math.max(...prices):null
        };

      })
      .filter(c=>c.available);

  }

  function getProducts(filters={}) {

    if(!isFresh()) return [];

    return products.filter(p=>{

      if(
        filters.category &&
        p.category !== filters.category
      ) return false;

      if(
        filters.minPrice != null &&
        p.price < Number(filters.minPrice)
      ) return false;

      if(
        filters.maxPrice != null &&
        p.price > Number(filters.maxPrice)
      ) return false;

      return true;

    });

  }

  function getPrices(category) {

    const items = getProducts({category});

    return [...new Set(
      items.map(p=>p.price)
    )].sort((a,b)=>a-b);

  }

  function getBudgetOptions(category) {

    const items = getProducts({category});

    const ranges = [
      {
        id:'economic',
        name:'اقتصادية',
        min:0,
        max:150
      },
      {
        id:'standard',
        name:'متوسطة',
        min:150.01,
        max:300
      },
      {
        id:'premium',
        name:'مميزة',
        min:300.01,
        max:500
      },
      {
        id:'luxury',
        name:'فاخرة',
        min:500.01,
        max:1000
      },
      {
        id:'exclusive',
        name:'فئات أعلى',
        min:1000.01,
        max:null
      }
    ];

    return ranges.map(r=>{

      const matches = items.filter(p=>
        p.price >= r.min &&
        (r.max === null || p.price <= r.max)
      );

      return {
        ...r,
        available:matches.length>0,
        count:matches.length
      };

    }).filter(r=>r.available);

  }

  function formatPrice(price) {

    return new Intl.NumberFormat('ar-SA',{
      style:'currency',
      currency:'SAR',
      maximumFractionDigits:2
    }).format(price);

  }

  function getPriceSummary(category) {

    const prices = getPrices(category);

    if(!prices.length) return null;

    return {
      min:prices[0],
      max:prices[prices.length-1],
      prices,
      currency:'SAR'
    };

  }

  function checkBudget(category,min,max) {

    if(!isFresh()) {

      return {
        available:false,
        verified:false,
        message:'يرجى تحديث بيانات المخزون أولاً.'
      };

    }

    const items = getProducts({
      category,
      minPrice:min,
      maxPrice:max
    });

    return {
      available:items.length>0,
      verified:true,
      count:items.length,
      message:items.length>0
        ? 'توجد مجموعات منتجات ضمن ميزانيتك. يؤكد البائع توفر الشكل والخامة والمقاس المطلوب.'
        : 'لا توجد مجموعات منتجات ضمن هذه الميزانية حالياً.'
    };

  }

  function createSelection(options={}) {

    const category = categories.find(
      c=>c.id===options.category
    );

    return {
      branch:'غرناطة',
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
      stockReserved:false,
      submitted:false,
      createdAt:new Date().toISOString()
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
    createSelection
  };

})();

window.Inventory = Inventory;

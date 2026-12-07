'use strict';

const FrameLibrary = (() => {

  const groups = [
    {id:'men',name:'رجالي'},
    {id:'women',name:'نسائي'},
    {id:'boys',name:'أطفال - أولاد'},
    {id:'girls',name:'أطفال - بنات'}
  ];

  const shapes = [
    {id:'rectangle',name:'مستطيلة',ratio:.65},
    {id:'square',name:'مربعة',ratio:.90},
    {id:'round',name:'دائرية',ratio:1},
    {id:'oval',name:'بيضاوية',ratio:.72},
    {id:'aviator',name:'طيار',ratio:1},
    {id:'hexagon',name:'سداسية',ratio:.85},
    {id:'octagon',name:'ثمانية الأضلاع',ratio:.90},
    {id:'oversized',name:'كبيرة الحجم',ratio:1.05},
    {id:'half',name:'نصف إطار',ratio:.75},
    {id:'rimless',name:'بدون إطار',ratio:.72},
    {id:'browline',name:'حاجب علوي',ratio:.80},
    {id:'wayfarer',name:'وايفارير',ratio:.85},
    {id:'panto',name:'بانتو',ratio:.95},
    {id:'sport',name:'رياضية',ratio:.60},
    {id:'navigator',name:'نافيجيتور',ratio:.85}
  ];

  const materials = [
    {id:'acetate',name:'أسيتات',thickness:.035},
    {id:'plastic',name:'بلاستيك',thickness:.030},
    {id:'metal',name:'معدن',thickness:.012},
    {id:'titanium',name:'تيتانيوم',thickness:.009},
    {id:'mixed',name:'مختلط',thickness:.025},
    {id:'flexible',name:'مرن',thickness:.040}
  ];

  const colors = [
    {name:'أسود',value:'#151515'},
    {name:'كحلي',value:'#081D36'},
    {name:'أزرق',value:'#0057FF'},
    {name:'فضي',value:'#B7BEC8'},
    {name:'ذهبي',value:'#C5A46D'},
    {name:'ذهبي وردي',value:'#B76E79'},
    {name:'بني',value:'#79543B'},
    {name:'عسلي',value:'#B77B42'},
    {name:'عنابي',value:'#702B42'},
    {name:'وردي',value:'#D6A0AD'},
    {name:'بنفسجي',value:'#7954A1'},
    {name:'رمادي',value:'#77818E'},
    {name:'شفاف',value:'#D4E2E8'},
    {name:'زيتي',value:'#596B48'},
    {name:'أخضر',value:'#287D52'},
    {name:'أحمر',value:'#B32635'},
    {name:'أبيض',value:'#F2F2F2'},
    {name:'بيج',value:'#D5C3A5'},
    {name:'برونزي',value:'#946D45'},
    {name:'نحاسي',value:'#B87333'},
    {name:'تركواز',value:'#219C9C'},
    {name:'سماوي',value:'#79BCE8'},
    {name:'برتقالي',value:'#E88B32'},
    {name:'شامبين',value:'#D8C6AA'}
  ];

  const thicknesses = [
    {name:'رفيع',value:.012},
    {name:'متوسط',value:.025},
    {name:'عريض',value:.045}
  ];

  const finishes = [
    {id:'glossy',name:'لامع'},
    {id:'matte',name:'مطفي'},
    {id:'clear',name:'شفاف'},
    {id:'tortoise',name:'نقشة السلحفاة'}
  ];

  const lenses = [
    {id:'clear',name:'شفافة'},
    {id:'sun',name:'شمسية'},
    {id:'gradient',name:'متدرجة'}
  ];

  const styles = [
    {id:'classic',name:'كلاسيكي'},
    {id:'modern',name:'عصري'},
    {id:'sport',name:'رياضي'},
    {id:'luxury',name:'فاخر'}
  ];

  const groupColors = {
    men:[0,1,3,4,6,7,11,13,18,19],
    women:[0,4,5,7,8,9,10,12,17,23],
    boys:[0,1,2,13,14,15,20,21,22],
    girls:[2,5,9,10,12,15,16,20,21,23],
    unisex:[0,1,3,4,6,11,12,17]
  };

  const recommendations = {
    round:{
      shapes:['rectangle','square','hexagon','wayfarer'],
      text:'الإطارات ذات الزوايا تمنح ملامح الوجه الدائري توازناً بصرياً.'
    },
    square:{
      shapes:['round','oval','panto','aviator'],
      text:'الإطارات الدائرية والبيضاوية تمنح الملامح مظهراً أكثر نعومة.'
    },
    oval:{
      shapes:['rectangle','square','hexagon','panto'],
      text:'الوجه البيضاوي يتناسب مع مجموعة واسعة من الإطارات.'
    },
    long:{
      shapes:['oversized','square','navigator','aviator'],
      text:'الإطارات ذات العدسات المرتفعة تمنح الوجه توازناً بصرياً.'
    },
    heart:{
      shapes:['oval','round','rimless','panto'],
      text:'الإطارات الخفيفة والناعمة قد تناسب ملامح الوجه القلبي.'
    }
  };

  function getRecommendation(face) {
    return recommendations[face] || {
      shapes:['rectangle','round','oval'],
      text:'جرب عدة تصاميم واختر ما يناسب ذوقك.'
    };
  }

  function allowedMaterials(shape,group) {

    const child = group === 'boys' ||
                  group === 'girls';

    if(shape === 'rimless' || shape === 'half') {
      return child ?
        ['metal','mixed'] :
        ['metal','titanium','mixed'];
    }

    if(shape === 'sport') {
      return ['plastic','flexible','mixed'];
    }

    if(shape === 'browline') {
      return ['mixed','acetate'];
    }

    return child ?
      ['flexible','plastic','acetate','metal','mixed'] :
      ['acetate','plastic','metal','titanium','mixed','flexible'];
  }

  const designs = [];

  function buildCollection(group,count) {

    const palette = groupColors[group];

    for(let i=0;i<count;i++) {

      const shape = shapes[i % shapes.length];

      const allowed = allowedMaterials(
        shape.id,group
      );

      const materialId = allowed[
        (Math.floor(i/shapes.length)+i) %
        allowed.length
      ];

      const material = materials.find(
        m => m.id === materialId
      );

      const color = colors[
        palette[(i*3+Math.floor(i/15)) %
        palette.length]
      ];

      const child = group === 'boys' ||
                    group === 'girls';

      const style = shape.id === 'sport' ?
        'sport' :
        styles[i % styles.length].id;

      designs.push({
        id:group+'-'+(i+1),
        group,
        name:shape.name+' - '+material.name,
        shape:shape.id,
        material:material.id,
        color:color.value,
        colorName:color.name,
        thickness:material.thickness,
        finish:material.id === 'flexible' ?
          'matte':'glossy',
        lens:'clear',
        style,
        sizeClass:child?'small':'adult',
        virtual:true
      });

    }
  }

  buildCollection('men',50);
  buildCollection('women',50);
  buildCollection('boys',30);
  buildCollection('girls',30);
  buildCollection('unisex',40);

  function getDesigns(filters={}) {

    return designs.filter(d => {

      if(filters.group &&
         d.group !== filters.group &&
         !(filters.includeUnisex &&
           d.group === 'unisex')) return false;

      if(filters.material &&
         d.material !== filters.material) return false;

      if(filters.shape &&
         d.shape !== filters.shape) return false;

      if(filters.style &&
         d.style !== filters.style) return false;

      return true;

    });

  }

  function recommend(group,face,material) {

    const preferred = getRecommendation(face).shapes;

    return getDesigns({
      group,
      material,
      includeUnisex:false
    }).sort((a,b) => {

      const score = d =>
        preferred.includes(d.shape)?10:0;

      return score(b)-score(a);

    });

  }

  function lensPath(ctx,shape,w,h,side) {

    ctx.beginPath();

    if(shape === 'round' || shape === 'oval') {

      ctx.ellipse(0,0,w/2,h/2,0,0,Math.PI*2);

    } else if(shape === 'aviator') {

      ctx.moveTo(-w/2,-h*.38);
      ctx.quadraticCurveTo(0,-h*.60,w/2,-h*.35);
      ctx.bezierCurveTo(w*.55,h*.15,w*.15,h*.65,-w*.15,h*.5);
      ctx.quadraticCurveTo(-w*.55,h*.25,-w/2,-h*.38);
      ctx.closePath();

    } else if(shape === 'hexagon') {

      ctx.moveTo(-w*.32,-h/2);
      ctx.lineTo(w*.32,-h/2);
      ctx.lineTo(w/2,0);
      ctx.lineTo(w*.32,h/2);
      ctx.lineTo(-w*.32,h/2);
      ctx.lineTo(-w/2,0);
      ctx.closePath();

    } else if(shape === 'octagon') {

      ctx.moveTo(-w*.30,-h/2);
      ctx.lineTo(w*.30,-h/2);
      ctx.lineTo(w/2,-h*.28);
      ctx.lineTo(w/2,h*.28);
      ctx.lineTo(w*.30,h/2);
      ctx.lineTo(-w*.30,h/2);
      ctx.lineTo(-w/2,h*.28);
      ctx.lineTo(-w/2,-h*.28);
      ctx.closePath();

    } else if(shape === 'wayfarer') {

      ctx.moveTo(-w/2,-h*.43);
      ctx.quadraticCurveTo(0,-h*.55,w/2,-h*.43);
      ctx.lineTo(w*.38,h*.32);
      ctx.quadraticCurveTo(0,h*.65,-w*.38,h*.32);
      ctx.closePath();

    } else if(shape === 'panto') {

      ctx.moveTo(-w/2,-h*.20);
      ctx.quadraticCurveTo(0,-h*.80,w/2,-h*.20);
      ctx.bezierCurveTo(w*.65,h*.65,-w*.65,h*.65,-w/2,-h*.20);
      ctx.closePath();

    } else {

      const radius = Math.min(w,h) *
        (shape === 'sport'?.35:.17);

      ctx.roundRect(-w/2,-h/2,w,h,radius);

    }

  }

  function shade(hex,amount) {

    const n = parseInt(hex.slice(1),16);

    const clamp = v =>
      Math.max(0,Math.min(255,v));

    const r = clamp((n>>16)+amount);
    const g = clamp(((n>>8)&255)+amount);
    const b = clamp((n&255)+amount);

    return `rgb(${r},${g},${b})`;

  }

  function frameGradient(ctx,color,h,finish) {

    const gradient = ctx.createLinearGradient(
      0,-h/2,0,h/2
    );

    gradient.addColorStop(0,shade(color,35));

    gradient.addColorStop(.22,
      finish === 'matte' ?
      color:shade(color,70)
    );

    gradient.addColorStop(.45,color);
    gradient.addColorStop(.78,shade(color,-25));
    gradient.addColorStop(1,shade(color,12));

    return gradient;

  }

  function draw(ctx,options={}) {

    const shape = options.shape || 'rectangle';

    const info = shapes.find(
      s => s.id === shape
    ) || shapes[0];

    const material = materials.find(
      m => m.id === options.material
    ) || materials[0];

    const color = /^#[0-9a-f]{6}$/i.test(
      options.color || ''
    ) ? options.color:'#151515';

    const finish = options.finish || 'glossy';
    const lens = options.lens || 'clear';

    const total = Math.max(
      10,Number(options.width)||200
    );

    const w = total*.43;
    const d = total*.54;

    const h = w*info.ratio*Math.max(
      .7,Math.min(1.3,
        Number(options.heightScale)||1)
    );

    const thickness = Math.max(
      .005,Math.min(.06,
        Number(options.thickness)||
        material.thickness)
    );

    const line = Math.max(1,total*thickness);

    ctx.save();

    ctx.translate(
      Number(options.x)||0,
      Number(options.y)||0
    );

    ctx.rotate(Number(options.angle)||0);

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Draw side arms behind the frame

    ctx.strokeStyle = shade(color,-25);
    ctx.lineWidth = line*.8;

    ctx.beginPath();

    ctx.moveTo(-d/2-w/2,-h*.20);
    ctx.lineTo(-total*.53,-h*.28);

    ctx.moveTo(d/2+w/2,-h*.20);
    ctx.lineTo(total*.53,-h*.28);

    ctx.stroke();

    for(const side of [-1,1]) {

      ctx.save();
      ctx.translate(side*d/2,0);

      lensPath(ctx,shape,w,h,side);

      // Lens shading

      const glass = ctx.createLinearGradient(
        0,-h/2,0,h/2
      );

      if(lens === 'sun') {

        glass.addColorStop(0,'rgba(20,28,38,.84)');
        glass.addColorStop(1,'rgba(35,40,50,.78)');

      } else if(lens === 'gradient') {

        glass.addColorStop(0,'rgba(30,35,48,.82)');
        glass.addColorStop(1,'rgba(60,65,80,.15)');

      } else {

        glass.addColorStop(0,'rgba(180,220,245,.08)');
        glass.addColorStop(1,'rgba(220,240,255,.015)');

      }

      ctx.fillStyle = glass;
      ctx.fill();

      // Frame depth and shadow

      ctx.shadowColor = 'rgba(0,0,0,.25)';
      ctx.shadowBlur = total*.012;
      ctx.shadowOffsetY = total*.008;

      ctx.lineWidth = line;
      ctx.strokeStyle = frameGradient(
        ctx,color,h,finish
      );

      if(shape === 'rimless') {

        ctx.shadowBlur = 0;
        ctx.lineWidth = Math.max(1,total*.003);
        ctx.strokeStyle = 'rgba(160,180,195,.65)';
        ctx.stroke();

      } else if(shape === 'half' ||
                shape === 'browline') {

        ctx.lineWidth = Math.max(1,total*.004);
        ctx.strokeStyle = 'rgba(150,165,180,.8)';
        ctx.stroke();

        ctx.save();

        ctx.beginPath();
        ctx.rect(-w,-h,w*2,h);
        ctx.clip();

        lensPath(ctx,shape,w,h,side);

        ctx.lineWidth = line;
        ctx.strokeStyle = frameGradient(
          ctx,color,h,finish
        );

        ctx.stroke();
        ctx.restore();

      } else {

        if(finish === 'clear') {
          ctx.globalAlpha = .65;
        }

        ctx.stroke();
        ctx.globalAlpha = 1;

      }

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Tortoiseshell surface pattern

      if(finish === 'tortoise' &&
         shape !== 'rimless') {

        ctx.save();

        ctx.strokeStyle = 'rgba(70,30,12,.7)';
        ctx.lineWidth = line*.65;
        ctx.setLineDash([line*2,line*3]);

        lensPath(ctx,shape,w,h,side);
        ctx.stroke();

        ctx.restore();

      }

      // Subtle lens reflection

      lensPath(ctx,shape,w,h,side);

      ctx.save();
      ctx.clip();

      ctx.strokeStyle = 'rgba(255,255,255,.20)';
      ctx.lineWidth = Math.max(1,total*.004);

      ctx.beginPath();
      ctx.moveTo(-w*.35,-h*.10);
      ctx.quadraticCurveTo(
        -w*.32,-h*.35,-w*.05,-h*.38
      );

      ctx.stroke();
      ctx.restore();

      // Hinge detail

      ctx.fillStyle = shade(color,60);

      ctx.beginPath();
      ctx.arc(
        side*w*.45,-h*.20,
        Math.max(1,total*.004),
        0,Math.PI*2
      );

      ctx.fill();

      ctx.restore();

    }

    // Nose bridge

    ctx.strokeStyle = frameGradient(
      ctx,color,h,finish
    );

    ctx.lineWidth = Math.max(1,line*.75);

    ctx.beginPath();
    ctx.moveTo(-d/2+w/2,-h*.10);

    ctx.quadraticCurveTo(
      0,-h*.32,
      d/2-w/2,-h*.10
    );

    ctx.stroke();

    // Double bridge

    if(shape === 'aviator' ||
       shape === 'navigator') {

      ctx.beginPath();

      ctx.moveTo(-d/2+w*.35,-h*.42);
      ctx.lineTo(d/2-w*.35,-h*.42);

      ctx.stroke();

    }

    // Nose pads for metal frames

    if(['metal','titanium','mixed'].includes(
      material.id
    ) || shape === 'rimless') {

      for(const side of [-1,1]) {

        ctx.save();

        ctx.translate(
          side*total*.075,h*.13
        );

        ctx.rotate(side*.3);

        ctx.fillStyle = 'rgba(220,230,235,.40)';
        ctx.beginPath();

        ctx.ellipse(
          0,0,total*.012,total*.025,
          0,0,Math.PI*2
        );

        ctx.fill();
        ctx.restore();

      }

    }

    ctx.restore();

  }

  function createPreview(options={}) {

    const canvas = document.createElement('canvas');

    canvas.width = 480;
    canvas.height = 260;

    const ctx = canvas.getContext('2d');

    draw(ctx,{
      ...options,
      x:240,
      y:125,
      width:390,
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
    styles,
    designs,
    getDesigns,
    getRecommendation,
    recommend,
    allowedMaterials,
    createPreview,
    draw
  };

})();

window.FrameLibrary = FrameLibrary;

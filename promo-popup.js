(function(){
  'use strict';
  var KEY='df_promo_seen_v4';
  /* until the end of 31.12.2026 (Israel time) the picture carries the year-end line; from 1.1.2027 the same picture without it */
  var YE=Date.now()<Date.parse('2027-01-01T00:00:00+02:00');
  var IMG='./assets/optimized/'+(YE?'promo-pp-2026.webp':'promo-pp-2027.webp');
  function seenRecently(){try{return sessionStorage.getItem(KEY)==='1';}catch(e){return false;}}
  function markSeen(){try{sessionStorage.setItem(KEY,'1');}catch(e){}}
  if(seenRecently())return;
  var WA='https://wa.me/972502858162?text='+encodeURIComponent('היי דור, ראיתי באתר את המבצע על חבילת Premium Plus. אשמח לבדוק זמינות. תאריך כולל שנה: __, מקום: __');
  var ALT='חבילת Premium Plus: כל החתונה, חבילה אחת. צלם סטילס משלב ההכנות, צלם וידאו DSLR משלב ההכנות, צלם סטילס נוסף באירוע, צילומי רחפן, מצלמת וידאו נוספת בחופה, 3 אלבומים מעוצבים, גלריה דיגיטלית עם זיהוי פנים, סרט חתונה מלא וסרט מקוצר, קליפ היילייט וריילסים לרשתות, מגנטים ללא הגבלה, ערכת מגנטים לזוג ואפליקציה אישית לזוג. 9,900 ₪ במקום 11,900 ₪, כולל מע״מ.'+(YE?' מחירי 2026 בתוקף עד 1.1.2027.':'')+' לבדיקת תאריך פנוי בוואטסאפ.';
  var css='.dfp-back{position:fixed;inset:0;background:rgba(10,8,6,.72);z-index:9998;display:flex;align-items:center;justify-content:center;padding:12px;opacity:0;transition:opacity .35s}'+
  '.dfp-back.on{opacity:1}'+
  '.dfp{position:relative;line-height:0;transform:translateY(24px) scale(.97);transition:transform .45s cubic-bezier(.2,.8,.2,1)}'+
  '.dfp-back.on .dfp{transform:none}'+
  '.dfp a{display:block;border-radius:12px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.45)}'+
  '.dfp img{display:block;width:auto;height:auto;max-width:min(92vw,560px);max-height:90vh}'+
  '.dfp-x{position:absolute;top:10px;left:10px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.95);font-size:24px;line-height:40px;cursor:pointer;color:#222;box-shadow:0 2px 8px rgba(0,0,0,.3);z-index:1}'+
  '@media (max-width:600px){.dfp img{max-width:94vw;max-height:88vh}}'+
  '@media (prefers-reduced-motion:reduce){.dfp-back,.dfp{transition:none}}';
  function open(){
    if(document.querySelector('.dfp-back'))return;
    markSeen();
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var last=document.activeElement;
    var back=document.createElement('div');back.className='dfp-back';
    back.innerHTML='<div class="dfp" role="dialog" aria-modal="true" aria-label="מבצע חבילת Premium Plus">'+
      '<button class="dfp-x" type="button" aria-label="סגירת החלון">×</button>'+
      '<a class="dfp-cta" data-lead="promo-popup" href="'+WA+'" target="_blank" rel="noopener">'+
      '<img src="'+IMG+'" width="1080" height="1350" alt="'+ALT+'"></a></div>';
    document.body.appendChild(back);
    requestAnimationFrame(function(){back.classList.add('on');});
    var x=back.querySelector('.dfp-x');x.focus();
    function close(){back.classList.remove('on');document.removeEventListener('keydown',key);setTimeout(function(){back.remove();if(last&&last.focus)last.focus();},350);}
    function key(e){if(e.key==='Escape')close();
      if(e.key==='Tab'){var f=back.querySelectorAll('a,button');var a=f[0],z=f[f.length-1];
        if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}
        else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}}
    x.addEventListener('click',close);
    back.querySelector('.dfp-cta').addEventListener('click',function(){try{if(typeof window.gtag==='function')window.gtag('event','wedding_whatsapp_click',{placement:'promo-popup',contact_method:'whatsapp'});}catch(e){}});
    back.addEventListener('click',function(e){if(e.target===back)close();});
    document.addEventListener('keydown',key);
  }
  setTimeout(open,10000);
})();

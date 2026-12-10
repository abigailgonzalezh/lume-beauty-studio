import { test } from "@playwright/test";
import a from "node:assert/strict";
import { base, demoButton, desktop as options, phone, withPage } from "./support.mjs";

const paths = ['inicio','servicios','nosotros','galeria','contacto'];
const ids = ['spa-manicure','gel-manicure','classic-lash-extensions','lash-lifting','brow-lamination','brow-design','hydrating-facial','deep-cleansing-facial'];

function audit(name, contextOptions, check) {
  test(name, ({ browser, browserName }, testInfo) =>
    withPage(browser, contextOptions, async (page, context) => {
      await page.clock.setFixedTime(new Date("2026-12-09T18:00:00Z"));
      await check(page, context, browserName);
    }, testInfo)
  );
}

async function eventually(fn, timeout=3500) {
const deadline = Date.now() + timeout;
let last;
do {
  try { return await fn(); } catch (e) { last=e; }
  await new Promise(r => setTimeout(r,60));
} while (Date.now() < deadline);
throw last;
}
async function home(page, suffix='') {
const resp = await page.goto(base + '/' + suffix, {waitUntil:'load'});
a.equal(resp.status(),200);
await page.locator('#booking-service').waitFor({state:'attached'});
}
async function section(page,id) {
  await eventually(async () => {
    a.equal(new URL(page.url()).hash, '#' + id);
    const bounds = await page.locator('#' + id).evaluate((el) => ({
      top: el.getBoundingClientRect().top,
      header: document.querySelector('header').getBoundingClientRect().bottom,
    }));
    a.ok(bounds.top >= bounds.header - 12 && bounds.top < bounds.header + 180, JSON.stringify(bounds));
  });
}

const control = (page, name) => page.getByRole('button', { name, exact: true });
const submit = (page) => control(page, 'Preparar solicitud').click();

async function prepare(page, notes = '  QA: ñ, &, + y perfume  ') {
  await page.locator('#booking-name').fill('  Ana QA  ');
  await page.locator('#booking-service').selectOption('spa-manicure');
  await page.locator('#booking-date').fill('2026-12-14');
  await page.locator('#booking-time').selectOption('morning');
  await page.locator('#booking-notes').fill(notes);
  await submit(page);
  await page.getByRole('heading', { name: 'Solicitud preparada' }).waitFor();
}

audit('Render SSR, hidratación, privacidad, 404',options,async (p,c)=>{
  for (const path of ['/','/?service=spa-manicure','/aviso-de-privacidad']) {
    const response=await c.request.get(base+path);
    a.equal(response.status(),200);
    const html=await response.text();
    a.match(html,/<html lang="es"/);
    a.match(html,/<h1/);
    a.equal((await p.goto(base+path)).status(),200);
    a.equal(await p.locator('h1').count(),1);
    if(path.startsWith('/?')) await eventually(async()=>a.equal(await p.locator('#booking-service').inputValue(),'spa-manicure'));
  }
  a.equal((await p.goto(base+'/ruta-inexistente')).status(),404);
  return 'SSR 200 en ambas rutas y en enlace profundo; 404 controlado';
});
audit('Escritorio: cinco secciones y CTA desde Inicio',options,async p=>{
  await home(p);
  const nav=p.getByRole('navigation',{name:'Navegación principal'});
  const links=nav.getByRole('link');
  a.equal(await links.count(),5);
  for(let i=paths.length-1;i>=0;i--){
    await links.nth(i).click();
    if(paths[i]==='inicio') await eventually(async()=>a.equal(new URL(p.url()).hash,'#inicio'));
    else await section(p,paths[i]);
  }
  await p.locator('header').getByRole('link',{name:'Reservar cita'}).click();
  await section(p,'contacto');
});
audit('Escritorio: CTA de reserva desde Aviso de privacidad',options,async p=>{
  await p.goto(base+'/aviso-de-privacidad');
  const cta=p.locator('header').getByRole('link',{name:'Reservar cita'});
  const href=await cta.getAttribute('href');
  await cta.click();
  await p.waitForURL(base + '/#contacto');
  const observed=new URL(p.url());
  a.equal(observed.pathname,'/','href='+href+'; observado '+observed.pathname+observed.hash);
  await section(p,'contacto');
});
audit('Escritorio: navegación y footer desde Aviso de privacidad',options,async p=>{
  await p.goto(base+'/aviso-de-privacidad');
  await p.getByRole('navigation',{name:'Navegación principal'}).getByRole('link',{name:'Servicios'}).click();
  await section(p,'servicios');
  await p.locator('footer').getByRole('link',{name:'Aviso de privacidad'}).click();
  await eventually(()=>a.equal(new URL(p.url()).pathname,'/aviso-de-privacidad'));
  await p.locator('footer').getByRole('link',{name:'Reservar cita'}).click();
  await section(p,'contacto');
});
audit('Móvil: menú, Escape, cierre, anclas y reserva desde privacidad',phone,async p=>{
  await home(p);
  const menu=p.locator('header button[aria-controls]');
  a.equal(await menu.getAttribute('aria-expanded'),'false');
  await menu.tap();
  a.equal(await menu.getAttribute('aria-expanded'),'true');
  const nav=p.getByRole('navigation',{name:'Navegación móvil'});
  a.equal(await nav.getByRole('link').count(),6);
  await p.keyboard.press('Escape');
  await eventually(async()=>{a.equal(await menu.getAttribute('aria-expanded'),'false');a.ok((await menu.evaluate(el=>el===document.activeElement)));});
  await nav.waitFor({state:'hidden'});
  for(const id of ['servicios','nosotros','galeria','contacto','inicio']){
    await menu.tap();
    await nav.getByRole('link',{name:{inicio:'Inicio',servicios:'Servicios',nosotros:'Nosotros',galeria:'Galería',contacto:'Contacto'}[id],exact:true}).tap();
    if(id==='inicio') await eventually(()=>a.equal(new URL(p.url()).hash,'#inicio')); else await section(p,id);
    await nav.waitFor({state:'hidden'});
  }
  await p.goto(base+'/aviso-de-privacidad');
  await menu.tap();
  await nav.getByRole('link',{name:'Reservar cita'}).tap();
  await eventually(()=>a.equal(new URL(p.url()).pathname,'/'));
  await section(p,'contacto');
});
audit('Catálogo: Todos y las cuatro categorías',options,async p=>{
  await home(p);
  const area=p.locator('#servicios');
  const filters=area.getByRole('group',{name:'Filtrar servicios por categoría'}).getByRole('button');
  const labels=await filters.allTextContents();
  a.equal(labels.length,5);
  const byCategory=[];
  for(let i=0;i<labels.length;i++){
    await filters.nth(i).click();
    a.equal(await filters.nth(i).getAttribute('aria-pressed'),'true');
    a.equal(await area.locator('[aria-pressed=true]').count(),1);
    const rows=await area.locator('article').count();
    a.equal(rows,i===0?8:2);
    a.match(await area.getByRole('status').innerText(),new RegExp('^'+rows+' servicios disponibles'));
    if(i) byCategory.push(...await area.locator('article a').evaluateAll(links=>links.map(link=>new URL(link.href).searchParams.get('service'))));
  }
  a.deepEqual(byCategory.sort(),[...ids].sort());
  await filters.first().focus();
  await p.keyboard.press('Enter');
  a.equal(await area.locator('article').count(),8);
  return labels.join(' | ');
});
audit('Galería: seis miniaturas, botones, flechas, ciclo, Escape, fondo y foco',options,async p=>{
  await home(p);
  const thumbs=p.getByRole('button',{name:/Ampliar imagen/});
  a.equal(await thumbs.count(),6);
  const box=p.locator('dialog');
  const index = n => eventually(async()=>a.match(await box.locator('[aria-live]').innerText(),new RegExp(n+' / 6')));
  await thumbs.first().click();
  await box.waitFor({state:'visible'});
  await eventually(async()=>a.equal(await p.evaluate(()=>document.activeElement?.getAttribute('aria-label')),'Cerrar galería'));
  await index(1);
  await p.keyboard.press('ArrowLeft');
  await index(6);
  await control(p,'Fotografía siguiente').click();
  await index(1);
  await p.keyboard.press('ArrowRight');
  await index(2);
  await control(p,'Fotografía anterior').click();
  await index(1);
  await p.keyboard.press('Escape');
  await box.waitFor({state:'hidden'});
  await eventually(async () => a.ok(await thumbs.first().evaluate(el=>el===document.activeElement)));
  await thumbs.nth(3).click();
  await index(4);
  await eventually(async()=>a.ok(await box.locator('img').evaluate(img=>img.complete&&img.naturalWidth>0)));
  await p.mouse.click(3,3);
  await box.waitFor({state:'hidden'});
  await thumbs.last().click();
  await index(6);
  await control(p,'Cerrar galería').click();
  await box.waitFor({state:'hidden'});
});
audit('Lightbox táctil: abrir, navegar y cerrar',phone,async p=>{
  await home(p);
  await p.getByRole('button',{name:/Ampliar imagen/}).nth(1).tap();
  const box=p.getByRole('dialog');
  await box.waitFor();
  const b=await box.boundingBox();
  a.ok(b.width<=412 && b.height<=915);
  await control(p,'Fotografía siguiente').tap();
  a.match(await box.locator('[aria-live]').innerText(),/3 \/ 6/);
  await control(p,'Cerrar galería').tap();
  await box.waitFor({state:'hidden'});
});
audit('URL: ocho preselecciones, enlace de catálogo, vacío y desconocido',options,async p=>{
  for(const id of ids){
    await home(p,'?service='+id+'#contacto');
    await eventually(async()=>a.equal(await p.locator('#booking-service').inputValue(),id));
  }
  for(const suffix of ['', '?service=no-existe#contacto','?service=#contacto']){
    await home(p,suffix);
    a.equal(await p.locator('#booking-service').inputValue(),'');
  }
  await p.locator('#servicios').getByRole('link',{name:'Reservar servicio: Manicure Spa'}).click();
  await eventually(async()=>a.equal(await p.locator('#booking-service').inputValue(),'spa-manicure'));
  await section(p,'contacto');
  return '8 enlaces profundos válidos y 3 casos sin selección';
});
audit('Reservaciones: requeridos, espacio, fecha pasada, domingo, edición y reinicio',options,async p=>{
  await home(p);
  const get=id=>p.locator('#booking-'+id);
  const min=await get('date').getAttribute('min');
  a.match(min,/^\d{4}-\d\d-\d\d$/);
  await submit(p);
  for (const field of ['name','service','date']) a.equal(await get(field).getAttribute('aria-invalid'),'true');
  await get('name').fill('  ');
  await get('service').selectOption('spa-manicure');
  await get('date').fill('2000-01-01');
  await submit(p);
  a.match(await get('date-error').innerText(),/anterior/);
  a.equal(await get('name').getAttribute('aria-invalid'),'true');
  await get('name').fill('Ana QA');
  await get('date').fill('2026-12-13');
  await submit(p);
  a.match(await get('date-error').innerText(),/domingos/);
  await prepare(p,'a'.repeat(497));
  a.equal(await get('notes-count').innerText(),'497/500');
  await get('notes').fill('');
  a.equal(await p.locator('pre').count(),0);
  await prepare(p,'');
  a.doesNotMatch(await p.locator('pre').innerText(),/Comentarios/);
  await control(p,'Preparar otra solicitud').click();
  for(const field of ['name','service','date','notes']) a.equal(await get(field).inputValue(),'');
  a.equal(await get('time').inputValue(),'any');
  return {min};
});
audit('WhatsApp Demo: formato, copia real y botón flotante interno',options,async (p,c,browserName)=>{
  if (browserName === "chromium") {
    await c.grantPermissions(["clipboard-read", "clipboard-write"]);
  } else if (browserName === "webkit") {
    await c.grantPermissions(["clipboard-read"]);
  }
  await home(p);
  await prepare(p);
  const message=await p.locator('pre').textContent();
  for (const frag of ['*Nombre:* Ana QA','*Servicio:* Manicure Spa','*Precio:*',' MXN','*Duración:*','*Fecha preferida:* 14 de diciembre de 2026','*Horario:* Por la mañana','*Comentarios:* QA: ñ, &, + y perfume']) a.ok(message.includes(frag),message);
  a.equal(await p.getByRole('link',{name:'Continuar en WhatsApp'}).count(),0);
  a.equal(await p.locator('a[href*="wa.me"],a[href^="whatsapp:"]').count(),0);
  await control(p,'Copiar mensaje').click();
  await control(p,'Mensaje copiado').waitFor();
  let copied;
  if (browserName !== "firefox") {
    copied = await p.evaluate(() => navigator.clipboard.readText());
  } else {
    await p.evaluate(() => {
      const target = document.createElement("textarea");
      target.id = "qa-clipboard-target";
      document.body.append(target);
      target.focus();
    });
    const target = p.locator("#qa-clipboard-target");
    await target.press(process.platform === "darwin" ? "Meta+v" : "Control+v");
    await eventually(async () => a.ok(await target.inputValue()));
    copied = await target.inputValue();
  }
  a.equal(copied.replace(/\r\n/g,'\n'),message);
  await p.getByRole('link',{name:demoButton,exact:true}).click();
  await section(p,'contacto');
});
audit('WhatsApp Demo: portapapeles denegado y mensaje recuperable',options,async(p,c)=>{
  await c.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(new DOMException('Denegado','NotAllowedError'))}}));
  await home(p);
  await prepare(p);
  await control(p,'Copiar mensaje').click();
  await p.getByText(/No se pudo copiar el mensaje\s+automáticamente/).waitFor();
  a.ok((await p.locator('pre').innerText()).includes('Ana QA'));
});
audit('Imágenes originales, optimizadas, anclas y protocolos',options,async(p,c)=>{
  await home(p);
  await p.locator('img').evaluateAll(imgs=>imgs.forEach(img=>{img.loading='eager'}));
  const images=await p.locator('img:visible').all();
  const collected=new Set();
  for (const image of images){
    const raw=await eventually(async()=>{
      const meta=await image.evaluate(el=>({current:el.currentSrc,loaded:el.complete&&el.naturalWidth>0,alt:el.alt}));
      a.ok(meta.loaded,JSON.stringify(meta));
      a.ok(meta.alt,JSON.stringify(meta));
      const url=new URL(meta.current);
      a.equal(url.pathname,'/_next/image');
      return url.searchParams.get('url');
    });
    collected.add(raw);
  }
  a.equal(collected.size,16);
  for(const raw of collected){
    const r=await c.request.get(base+raw);
    a.equal(r.status(),200,raw);
    a.match(r.headers()['content-type'],/image\/webp/);
  }
  const icon=await c.request.get(base+'/icon.svg');
  a.equal(icon.status(),200);
  const hrefs=await p.locator('a[href]').evaluateAll(a=>[...new Set(a.map(x=>x.getAttribute('href')))]);
  const external=hrefs.filter(h=>/^(?:https?:|mailto:|tel:|whatsapp:)/i.test(h));
  a.equal(external.length,0);
  const broken=[];
  for (const path of ['/','/aviso-de-privacidad']){
    if(path!=='/') await p.goto(base+path);
    const links=await p.locator('a[href]').evaluateAll(a=>[...new Set(a.map(x=>x.href))]);
    for(const link of links){
      const url=new URL(link);
      if(url.origin!==base) continue;
      const targets=url.pathname==='/'?paths:[];
      if(url.hash&&!targets.includes(url.hash.substring(1))) broken.push({page:path,link:url.pathname+url.hash});
    }
  }
  a.deepEqual(broken, []);
});
audit('Responsive: rejillas, navegación y ancho sin desbordamiento',options,async p=>{
  const layouts=[];
  for(const width of [320,390,639,640,767,768,1023,1024,1280,1440]){
    await p.setViewportSize({width,height:900});
    await home(p);
    const data=await p.evaluate(()=>({
      width:innerWidth,
      scroll:document.documentElement.scrollWidth,
      desktop:!!document.querySelector('header nav').getClientRects().length,
      cols:getComputedStyle(document.querySelector('#servicios article').parentElement).gridTemplateColumns.split(' ').length,
      gcols:getComputedStyle(document.querySelector('#galeria button').parentElement).gridTemplateColumns.split(' ').length,
      overflow:['#booking-service','#booking-date','#booking-notes'].filter(sel=>{const b=document.querySelector(sel).getBoundingClientRect();return b.left<0||b.right>innerWidth+1})
    }));
    layouts.push(data);
  }
  a.ok(layouts.every(x=>x.width===x.scroll && x.desktop===(x.width>=1024) && x.cols===(x.width>=1024?3:x.width>=640?2:1) && x.gcols===(x.width>=768?3:2) && !x.overflow.length),JSON.stringify(layouts));
  return layouts.map(x=>[x.width,x.cols,x.gcols]);
});
audit('Responsive: acceso a aviso en el footer con WhatsApp flotante',options,async p=>{
  const obstructed=[];
  for(const width of [320,390,768,820,1024,1280,1440]){
    await p.setViewportSize({width,height:900});
    await home(p);
    const data=await p.evaluate(async()=>{
      window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});
      await new Promise(r=>requestAnimationFrame(r));
      const link=document.querySelector('footer a[href="/aviso-de-privacidad"]');
      const box=link.getBoundingClientRect();
      const target=document.elementFromPoint((box.right+box.left)/2,(box.top+box.bottom)/2);
      return {width:innerWidth,hit:target?.closest('a')?.getAttribute('href')??null};
    });
    if(data.hit!=='/aviso-de-privacidad') obstructed.push(data);
  }
  a.deepEqual(obstructed,[]);
});
audit('Logo del encabezado desde Aviso de privacidad',options,async p=>{
  await p.goto(base+'/aviso-de-privacidad');
  const logo=p.locator('header').getByRole('link',{name:'Lumé Beauty Studio - Inicio'});
  const href=await logo.getAttribute('href');
  await logo.click(); await p.waitForURL(base + "/#inicio");
  const observed=new URL(p.url());
  a.equal(observed.pathname,'/','href='+href+'; observado '+observed.pathname+observed.hash);
});
audit('Hora límite de reserva: fecha local del estudio con visitante en Tokio', {...options,timezoneId:'Asia/Tokyo'}, async p=>{
  await p.clock.setFixedTime(new Date('2026-12-15T03:00:00Z'));
  await home(p);
  const min=await p.locator('#booking-date').getAttribute('min');
  const storeDate=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Mexico_City',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date('2026-12-15T03:00:00Z'));
  await p.locator('#booking-name').fill('Ana QA');
  await p.locator('#booking-service').selectOption('spa-manicure');
  await p.locator('#booking-date').fill(storeDate);
  await submit(p);
  const denied=await p.locator('#booking-date-error').allTextContents();
  a.equal(min,storeDate,'min='+min+', fecha de Villahermosa='+storeDate+', formulario='+denied); await p.getByRole('heading',{name:'Solicitud preparada'}).waitFor();
});
audit('Menú móvil: tabulación después de activar un enlace con teclado', {...options,viewport:{width:390,height:844}}, async p=>{
  await home(p);
  const trigger=p.locator('header button[aria-controls]');
  await trigger.focus();
  await p.keyboard.press('Enter');
  const nav=p.getByRole('navigation',{name:'Navegación móvil'});
  await nav.getByRole('link',{name:'Servicios',exact:true}).focus();
  await p.keyboard.press('Enter');
  await section(p,'servicios');
  await nav.waitFor({state:'hidden'});
  const focused=await p.evaluate(()=>({tag:document.activeElement?.tagName,id:document.activeElement?.id}));
  a.notEqual(focused.tag,'BODY',JSON.stringify(focused));
});

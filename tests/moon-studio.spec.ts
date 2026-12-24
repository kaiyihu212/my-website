import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {MOON_SAVE_KEY,defaultMoon,moonHistory,readMoonDesign,writeMoonDesign} from '../lib/moon-studio';
import {CLOCK_SAVE_KEY} from '../lib/clock-studio';

test('月映配置校验与历史分支保留有效的尺寸、盘色和晶石',()=>{
  const original=defaultMoon(),next={...original,size:'small',plate:'celadon',crystal:'rose'} as const;
  expect(readMoonDesign(writeMoonDesign(next))).toEqual(next);
  for(const raw of [null,'broken','null','{}',JSON.stringify({version:2,design:next}),JSON.stringify({version:1,design:{...next,size:'medium'}}),JSON.stringify({version:1,design:{...next,plate:'blue'}}),JSON.stringify({version:1,design:{...next,crystal:'plastic'}})])expect(readMoonDesign(raw)).toBeNull();
  const first={past:[],present:original,future:[]},edited=moonHistory(first,{type:'edit',design:next});
  expect(moonHistory(edited,{type:'edit',design:next})).toBe(edited);
  const undo=moonHistory(edited,{type:'undo'});expect(undo.present).toEqual(original);
  expect(moonHistory(undo,{type:'redo'}).present).toEqual(next);
  expect(moonHistory(undo,{type:'edit',design:{...original,plate:'ivory'}}).future).toHaveLength(0);
});

test('月映直接入口展示真实图层，盘色与晶石切换保留布局和大小',async({page,request})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/studio/moon');const art=page.getByRole('img',{name:'月映设计效果图',exact:true});
  await expect(art).toBeVisible();await expect(art).toHaveAttribute('data-diameter','22');await expect(art).toHaveAttribute('data-plate','moon-white');await expect(art).toHaveAttribute('data-crystal','citrine');
  const layout=await art.getAttribute('data-layout');
  for(const [name,id] of [['青瓷绿','celadon'],['暖米色','ivory'],['雾灰色','mist-gray'],['月白','moon-white']]){
    await page.getByLabel('月映材料选择',{exact:true}).getByRole('button',{name,exact:true}).click();await expect(art).toHaveAttribute('data-plate',id);await expect(art).toHaveAttribute('data-crystal','citrine');await expect(art).toHaveAttribute('data-layout',layout!);
  }
  await page.getByLabel('月映设计部件').getByRole('button',{name:/晶石颜色/}).click();
  for(const [name,id] of [['白水晶','clear'],['紫水晶','amethyst'],['粉晶','rose'],['绿萤石','fluorite'],['茶晶','smoky'],['黄水晶','citrine']]){
    await page.getByLabel('月映材料选择',{exact:true}).getByRole('button',{name:new RegExp(name)}).click();await expect(art).toHaveAttribute('data-crystal',id);await expect(art).toHaveAttribute('data-diameter','22');await expect(art).toHaveAttribute('data-layout',layout!);
  }
  for(const file of ['plates','crystals','stand']){const response=await request.get(`/moon-studio/${file}.webp`);expect(response.status()).toBe(200);expect(response.headers()['content-type']).toContain('image/webp');}
  expect(errors).toEqual([]);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('月映大小按比例切换，撤销、恢复和下载使用当前搭配',async({page})=>{
  await page.goto('/studio/moon');const art=page.getByRole('img',{name:'月映设计效果图',exact:true});
  await page.getByLabel('月映材料选择',{exact:true}).getByRole('button',{name:'青瓷绿',exact:true}).click();
  const largeTransform=await art.locator('[data-moon-object]').getAttribute('transform');
  await page.getByLabel('月映设计部件').getByRole('button',{name:/盘子大小/}).click();await page.getByRole('button',{name:'小号 · 直径 16 cm',exact:true}).click();
  await expect(art).toHaveAttribute('data-diameter','16');await expect(art).toHaveAttribute('data-plate','celadon');expect(await art.locator('[data-moon-object]').getAttribute('transform')).not.toBe(largeTransform);
  await expect(page.getByLabel('月映当前搭配')).toContainText('直径 16 cm');
  await page.getByRole('button',{name:'撤销月映修改',exact:true}).click();await expect(art).toHaveAttribute('data-diameter','22');
  await page.getByRole('button',{name:'重做月映修改',exact:true}).click();await expect(art).toHaveAttribute('data-diameter','16');
  await page.getByRole('button',{name:'放大月映预览',exact:true}).click();await expect(page.getByLabel('月映预览比例')).toHaveText('125%');
  const event=page.waitForEvent('download');await page.getByRole('button',{name:'下载月映效果图',exact:true}).click();const download=await event;
  expect(download.suggestedFilename()).toBe('月序-我的月映-16cm.png');expect(await download.failure()).toBeNull();const png=await readFile((await download.path())!);expect(png.subarray(1,4).toString()).toBe('PNG');expect(png.readUInt32BE(16)).toBe(1800);expect(png.readUInt32BE(20)).toBe(1800);expect(png.length).toBeGreaterThan(100000);
  await page.getByRole('button',{name:'恢复月映基础款',exact:true}).click();await expect(art).toHaveAttribute('data-diameter','22');await expect(art).toHaveAttribute('data-plate','moon-white');
  await page.getByRole('button',{name:'撤销月映修改',exact:true}).click();await expect(art).toHaveAttribute('data-diameter','16');await expect(art).toHaveAttribute('data-plate','celadon');
});

test('月映与年轮切换保留各自编辑，保存后互不覆盖',async({page})=>{
  await page.goto('/studio/clock');await page.getByLabel('材料选择',{exact:true}).getByRole('button',{name:'粉晶',exact:true}).click();await page.getByRole('button',{name:'保存我的设计',exact:true}).click();
  const clockSaved=await page.evaluate(key=>localStorage.getItem(key),CLOCK_SAVE_KEY);
  await page.getByRole('button',{name:'设计月映装饰',exact:true}).click();
  await page.getByLabel('月映材料选择',{exact:true}).getByRole('button',{name:'青瓷绿',exact:true}).click();
  await page.getByLabel('月映设计部件').getByRole('button',{name:/盘子大小/}).click();await page.getByRole('button',{name:'小号 · 直径 16 cm',exact:true}).click();
  await page.getByRole('button',{name:'保存月映设计',exact:true}).click();await expect(page.getByRole('status',{name:'月映设计状态'})).toContainText('已保存到此设备');
  expect(await page.evaluate(key=>localStorage.getItem(key),CLOCK_SAVE_KEY)).toBe(clockSaved);
  await page.getByRole('button',{name:'设计年轮时钟',exact:true}).click();await expect(page.getByLabel('时钟设计效果图',{exact:true})).toBeVisible();await expect(page.getByLabel('时钟设计效果图',{exact:true}).locator('[data-material="rose"]')).toHaveCount(4);
  await page.getByRole('button',{name:'设计月映装饰',exact:true}).click();await expect(page.getByRole('img',{name:'月映设计效果图',exact:true})).toHaveAttribute('data-plate','celadon');
  await page.goto('/studio/moon');await expect(page.getByRole('img',{name:'月映设计效果图',exact:true})).toHaveAttribute('data-diameter','16');await expect(page.getByRole('button',{name:'已保存月映设计',exact:true})).toBeVisible();
});

test('损坏记录和不可用存储仍可操作，键盘可选择盘色',async({page})=>{
  await page.addInitScript(key=>localStorage.setItem(key,'{"version":1,"design":{"size":"bad"}}'),MOON_SAVE_KEY);
  await page.goto('/studio/moon');const art=page.getByRole('img',{name:'月映设计效果图',exact:true});await expect(art).toHaveAttribute('data-diameter','22');
  const button=page.getByLabel('月映材料选择',{exact:true}).getByRole('button',{name:'青瓷绿',exact:true});await button.focus();await page.keyboard.press('Enter');await expect(art).toHaveAttribute('data-plate','celadon');
  await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new Error('Unavailable');};});await page.getByRole('button',{name:'保存月映设计',exact:true}).click();await expect(page.getByRole('status',{name:'月映设计状态'})).toContainText('无法保存');
  await page.getByLabel('月映材料选择',{exact:true}).getByRole('button',{name:'雾灰色',exact:true}).click();await expect(art).toHaveAttribute('data-plate','mist-gray');
});

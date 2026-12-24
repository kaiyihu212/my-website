import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {CLOCK_SAVE_KEY,clockHistory,clockMarkerIndices,defaultClock,editClockMarkers,readClockDesign,writeClockDesign} from '../lib/clock-studio';

test('设计数据验证、单颗隔离、撤销分支与历史长度',()=>{
  const original=defaultClock(),one=editClockMarkers(original,{material:'rose',shape:'triangle'},'single',3);
  expect(original.markers[3]).toEqual({material:'fluorite',shape:'raw'});
  expect(one.markers.filter((m,i)=>JSON.stringify(m)!==JSON.stringify(original.markers[i]))).toHaveLength(1);
  expect(readClockDesign(writeClockDesign(one))).toEqual(one);
  expect(clockMarkerIndices(original)).toEqual([0,3,6,9]);
  const {markerCount,...legacy}=original;
  expect(readClockDesign(JSON.stringify({version:1,design:legacy}))?.markerCount).toBe(12);
  expect(readClockDesign(JSON.stringify({version:1,design:{...original,markerCount:8}}))).toBeNull();
  const twelve=editClockMarkers({...original,markerCount:12},{material:'rose'},'single',1);
  const four=editClockMarkers({...twelve,markerCount:4},{material:'citrine'},'set',0);
  expect(four.markers[1]).toEqual(twelve.markers[1]);
  expect(clockMarkerIndices(four).every(i=>four.markers[i].material==='citrine')).toBe(true);
  for(const raw of ['broken','null','{}',JSON.stringify({version:2,design:one}),JSON.stringify({version:1,design:{...one,markers:[]}}),JSON.stringify({version:1,design:{...one,board:'invented'}}),JSON.stringify({version:1,design:{...one,markers:[null,...one.markers.slice(1)]}})])expect(readClockDesign(raw)).toBeNull();
  const initial={past:[],present:original,future:[]};
  const edited=clockHistory(initial,{type:'edit',design:one});
  expect(clockHistory(edited,{type:'edit',design:one})).toBe(edited);
  const undone=clockHistory(edited,{type:'undo'});expect(undone.present).toEqual(original);
  expect(clockHistory(undone,{type:'redo'}).present).toEqual(one);
  const fork=clockHistory(undone,{type:'edit',design:{...original,hands:'silver'}});
  expect(fork.future).toHaveLength(0);expect(clockHistory(fork,{type:'redo'})).toBe(fork);
  let state=edited;for(let i=0;i<75;i++)state=clockHistory(state,{type:'edit',design:{...original,hands:i%2?'black':'gold'}});
  expect(state.past).toHaveLength(60);
});

test('整套与单颗晶石实时更新，历史恢复跨部件，缩放不改设计',async({page})=>{
  await page.goto('/studio/clock');const art=page.getByLabel('时钟设计效果图',{exact:true}),materials=page.getByLabel('材料选择',{exact:true});
  await materials.getByRole('button',{name:'12 颗',exact:true}).click();
  await materials.getByRole('button',{name:'黄水晶',exact:true}).click();
  await expect(art.locator('[data-material="citrine"]')).toHaveCount(12);
  await art.getByRole('button',{name:'选择3点刻度',exact:true}).click();
  await expect(page.getByLabel('当前刻度')).toHaveValue('3');
  await materials.getByRole('button',{name:'紫水晶',exact:true}).click();
  await materials.getByRole('button',{name:'三角形',exact:true}).click();
  await expect(art.locator('[data-marker="3"]')).toHaveAttribute('data-material','amethyst');
  await expect(art.locator('[data-marker="3"]')).toHaveAttribute('data-shape','triangle');
  await expect(art.locator('[data-material="citrine"]')).toHaveCount(11);
  await expect(art.locator('[data-shape="raw"]')).toHaveCount(11);
  await page.getByRole('button',{name:'撤销',exact:true}).click();
  await expect(art.locator('[data-marker="3"]')).toHaveAttribute('data-shape','raw');
  await page.getByRole('button',{name:'重做',exact:true}).click();
  await expect(art.locator('[data-marker="3"]')).toHaveAttribute('data-shape','triangle');
  await page.getByLabel('设计部件').getByRole('button',{name:/底板/}).click();
  await materials.getByRole('button',{name:'方形',exact:true}).click();
  await materials.getByRole('button',{name:'墨黑色',exact:true}).click();
  await expect(art).toHaveAttribute('data-board','square');await expect(art).toHaveAttribute('data-finish','black');
  await page.getByLabel('设计部件').getByRole('button',{name:/指针/}).click();
  await materials.getByRole('button',{name:'满天星花饰',exact:true}).click();await expect(art).toHaveAttribute('data-hands','flowers');
  await page.getByRole('button',{name:'放大预览',exact:true}).click();await expect(page.getByLabel('预览比例',{exact:true})).toHaveText('125%');
  await page.getByRole('button',{name:'恢复基础款',exact:true}).click();await expect(art).toHaveAttribute('data-board','natural-a');await expect(art).toHaveAttribute('data-hands','gold');
  await expect(art.locator('[data-marker]')).toHaveCount(4);
  await page.getByRole('button',{name:'撤销',exact:true}).click();await expect(art).toHaveAttribute('data-board','square');await expect(art).toHaveAttribute('data-hands','flowers');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('保存后重新打开恢复设计，导出的 PNG 含有效图像',async({page})=>{
  await page.goto('/studio/clock');const materials=page.getByLabel('材料选择',{exact:true});
  await materials.getByRole('button',{name:'粉晶',exact:true}).click();await page.getByRole('button',{name:'保存我的设计',exact:true}).click();
  await expect(page.getByRole('status',{name:'设计状态'})).toContainText('已保存到此设备');
  await page.reload();await expect(page.getByLabel('时钟设计效果图',{exact:true}).locator('[data-material="rose"]')).toHaveCount(4);
  await expect(page.getByRole('button',{name:'已保存设计',exact:true})).toBeVisible();
  const downloadEvent=page.waitForEvent('download');await page.getByRole('button',{name:'下载效果图',exact:true}).click();const download=await downloadEvent;
  expect(download.suggestedFilename()).toBe('月序-我的年轮时钟.png');expect(await download.failure()).toBeNull();
  const bytes=await readFile((await download.path())!);expect(bytes.subarray(1,4).toString()).toBe('PNG');
  expect(bytes.readUInt32BE(16)).toBe(1800);expect(bytes.readUInt32BE(20)).toBe(1800);expect(bytes.length).toBeGreaterThan(100000);
});

test('损坏的保存数据与不可用的存储不会阻止搭配',async({page})=>{
  await page.addInitScript(key=>{localStorage.setItem(key,'{"version":1,"design":{"board":"bad"}}');},CLOCK_SAVE_KEY);
  await page.goto('/studio/clock');const art=page.getByLabel('时钟设计效果图',{exact:true});await expect(art).toHaveAttribute('data-board','natural-a');
  await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new Error('Unavailable');};});
  await page.getByLabel('材料选择',{exact:true}).getByRole('button',{name:'茶晶',exact:true}).click();
  await page.getByRole('button',{name:'保存我的设计',exact:true}).click();await expect(page.getByRole('status',{name:'设计状态'})).toContainText('无法保存');
  await expect(art.locator('[data-material="smoky"]')).toHaveCount(4);
});

test('键盘可选择单颗刻度，底板和材料图均成功加载',async({page,request})=>{
  await page.goto('/studio/clock');const marker=page.getByRole('button',{name:'选择12点刻度',exact:true});await marker.focus();await page.keyboard.press('Enter');
  await expect(page.getByLabel('当前刻度')).toHaveValue('0');await page.getByLabel('材料选择',{exact:true}).getByRole('button',{name:'绿萤石',exact:true}).click();
  await expect(page.getByLabel('时钟设计效果图',{exact:true}).locator('[data-material="fluorite"]')).toHaveCount(2);
  for(const file of ['boards','natural-walnut','stones','flowerhands']){const response=await request.get(`/clock-studio/${file}.webp`);expect(response.status()).toBe(200);expect(response.headers()['content-type']).toContain('image/webp');}
});

test('四颗只显示正点刻度，切换数量保留单颗设计，撤销和保存包含数量',async({page})=>{
  await page.goto('/studio/clock');const art=page.getByLabel('时钟设计效果图',{exact:true}),materials=page.getByLabel('材料选择',{exact:true});
  await expect(art).toHaveAttribute('data-marker-count','4');
  await expect(art.locator('[data-marker]')).toHaveCount(4);
  for(const hour of [12,3,6,9])await expect(art.getByRole('button',{name:`选择${hour}点刻度`,exact:true})).toBeVisible();
  await materials.getByRole('button',{name:'12 颗',exact:true}).click();
  await art.getByRole('button',{name:'选择1点刻度',exact:true}).click();
  await materials.getByRole('button',{name:'粉晶',exact:true}).click();
  await materials.getByRole('button',{name:'三角形',exact:true}).click();
  await materials.getByRole('button',{name:'4 颗',exact:true}).click();
  await expect(page.getByLabel('当前刻度')).toHaveValue('0');
  await expect(page.getByLabel('当前刻度').locator('option')).toHaveCount(4);
  await expect(art.getByRole('button',{name:'选择1点刻度',exact:true})).toHaveCount(0);
  await materials.getByRole('button',{name:'整套搭配',exact:true}).click();
  await materials.getByRole('button',{name:'白水晶',exact:true}).click();
  await expect(art.locator('[data-material="clear"]')).toHaveCount(4);
  await materials.getByRole('button',{name:'12 颗',exact:true}).click();
  await expect(art.locator('[data-marker]')).toHaveCount(12);
  await expect(art.locator('[data-marker="1"]')).toHaveAttribute('data-material','rose');
  await expect(art.locator('[data-marker="1"]')).toHaveAttribute('data-shape','triangle');
  await page.getByRole('button',{name:'撤销',exact:true}).click();await expect(art.locator('[data-marker]')).toHaveCount(4);
  await page.getByRole('button',{name:'重做',exact:true}).click();await expect(art.locator('[data-marker]')).toHaveCount(12);
  await page.getByRole('button',{name:'保存我的设计',exact:true}).click();await page.reload();
  await expect(art.locator('[data-marker]')).toHaveCount(12);await expect(art.locator('[data-marker="1"]')).toHaveAttribute('data-material','rose');
  await materials.getByRole('button',{name:'4 颗',exact:true}).click();await page.getByRole('button',{name:'保存我的设计',exact:true}).click();await page.reload();
  await expect(art.locator('[data-marker]')).toHaveCount(4);await expect(materials.getByRole('button',{name:'4 颗',exact:true})).toHaveAttribute('aria-pressed','true');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

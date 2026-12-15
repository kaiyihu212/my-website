import {test,expect} from '@playwright/test';
import {initialGarden,validGarden,materialList} from '../lib/photo-garden';

test('材料包校验拒绝损坏配置且清单汇总数量',()=>{
 const g=initialGarden();expect(validGarden(g)).toBe(true);
 expect(validGarden({...g,pot:'tea'})).toBe(false);
 expect(validGarden({...g,items:[{...g.items[0],x:Infinity}]})).toBe(false);
 expect(validGarden({...g,items:[g.items[0],g.items[0]]})).toBe(false);
 expect(materialList({...g,items:[g.items[0],{...g.items[0],id:'copy'}]}).at(-1)?.[1]).toBe('2件');
});

test('摄影设计台添加、拖动、撤回重做、保存及下载',async({page,isMobile})=>{
 await page.goto('/studio');
 await expect(page.getByRole('heading',{name:'我的晶石花园'})).toBeVisible();
 const shelf=page.getByRole('complementary',{name:'材料选择'}),bill=page.getByRole('complementary',{name:'搭配清单'});
 await shelf.getByRole('button',{name:'浅紫',exact:true}).click();
 await shelf.getByRole('button',{name:'添加一件'}).click();
 await expect(page.locator('[data-piece]')).toHaveCount(5);
 const item=page.locator('[data-piece]').last();await item.scrollIntoViewIfNeeded();
 const before=await item.getAttribute('style');const rect=(await item.boundingBox())!;
 if(isMobile){const session=await page.context().newCDPSession(page);await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:rect.x+rect.width/2,y:rect.y+rect.height*.7}]});await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:rect.x+rect.width/2+18,y:rect.y+rect.height*.7+5}]});await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 else {await page.mouse.move(rect.x+rect.width/2,rect.y+rect.height*.7);await page.mouse.down();await page.mouse.move(rect.x+rect.width/2+28,rect.y+rect.height*.7+5,{steps:5});await page.mouse.up();}
 await expect(item).not.toHaveAttribute('style',before!);
 await page.getByRole('button',{name:'保存我的搭配',exact:true}).click();
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('lunamoon-photo-garden-studio')!));expect(saved.items).toHaveLength(5);
 await page.reload();await expect(page.locator('[data-piece]')).toHaveCount(5);
 await expect(bill).toContainText('浅紫水晶柱');
 await page.getByRole('button',{name:'恢复初始搭配',exact:true}).click();await expect(page.locator('[data-piece]')).toHaveCount(4);
 await page.getByRole('button',{name:'↶ 撤回',exact:true}).click();await expect(page.locator('[data-piece]')).toHaveCount(5);
 await page.getByRole('button',{name:'↷ 重做',exact:true}).click();await expect(page.locator('[data-piece]')).toHaveCount(4);
 const downloaded=page.waitForEvent('download');await page.getByRole('button',{name:'下载搭配清单',exact:true}).click();expect((await downloaded).suggestedFilename()).toContain('.json');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('尺寸筛盆器、花草选择与晶砂九色',async({page})=>{
 await page.goto('/studio');const shelf=page.getByRole('complementary',{name:'材料选择'});
 await shelf.getByRole('button',{name:'盆器',exact:true}).click();await shelf.getByRole('group',{name:'盆景尺寸'}).getByRole('button',{name:'小号',exact:true}).click();
 await expect(shelf.getByRole('button',{name:'花鸟茶盏',exact:true})).toBeVisible();await expect(shelf.getByRole('button',{name:'曲线浅钵',exact:true})).toHaveCount(0);
 await shelf.getByRole('button',{name:'花草',exact:true}).click();await shelf.getByRole('button',{name:'空气凤梨',exact:true}).click();await shelf.getByRole('button',{name:'添加一件',exact:true}).click();
 await expect(page.getByRole('complementary',{name:'搭配清单'})).toContainText('空气凤梨');
 await shelf.getByRole('button',{name:'晶砂',exact:true}).click();await expect(shelf.locator('button[aria-pressed]')).toHaveCount(16);
 await shelf.getByRole('button',{name:'柔粉',exact:true}).click();await expect(page.getByRole('complementary',{name:'搭配清单'})).toContainText('柔粉晶砂');
});

test('商品重新搭配锁住位置，只替换选中件并独立保存',async({page})=>{
 await page.goto('/product/garden-5');await page.getByRole('button',{name:'重新搭配这一款 ↗',exact:true}).click();const modal=page.getByRole('dialog',{name:'重新搭配这一款'});await expect(modal).toBeVisible();
 const item=modal.locator('[data-piece="second"]');const before=await item.getAttribute('style');
 await item.click();await modal.getByRole('button',{name:'柔粉',exact:true}).click();await expect(item).toHaveAttribute('style',before!);
 await expect(modal.getByRole('complementary',{name:'搭配清单'})).toContainText('柔粉水晶柱');await expect(modal.getByRole('button',{name:'移除',exact:true})).toHaveCount(0);
 await modal.getByRole('button',{name:'保存我的搭配',exact:true}).click();
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('lunamoon-photo-garden-garden-5')!));expect(saved.items.find((p:{id:string})=>p.id==='second').tone).toBe('pink');
 await modal.getByRole('button',{name:'关闭 ×',exact:true}).click();await expect(modal).not.toBeVisible();
 await page.reload();await page.getByRole('button',{name:'重新搭配这一款 ↗',exact:true}).click();await expect(page.getByRole('dialog').getByRole('complementary',{name:'搭配清单'})).toContainText('柔粉水晶柱');
});

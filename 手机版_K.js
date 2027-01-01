/* CICIBELLA K 手机版（手机版_K.js，跟 K 的页面放同一个文件夹）
   由 K 的「手机版接口」读进来：打开时是手机宽度就读；电脑宽度打开、后来变窄也会读。
   手机版的东西全部在这个档：启动画面／登入画面的大小、顶栏、侧边菜单、首页、商品管理、弹窗、提示。其他页面照旧。
   画面宽度变了，手机版和电脑版会自己切换（档尾），不用重新整理。
   权限：只读线上模块算好的权限（EXT.perm.map），照着不画、变灰或正常画；不改线上模块。
   要拿掉手机版：删掉 K 里的「手机版接口」那一块，再删掉这个档。 */
if (!window.MB_DONE) {
window.MB_DONE = true;
const MB_MQ = matchMedia('(max-width:600px), (pointer:coarse) and (max-height:600px)');  // 手机直的，或手机横的
let MB_ON = false;  // 现在是不是手机版
const mbTk0 = wsTicketCut;
wsTicketCut = function () { if (MB_ON) return; return mbTk0.apply(this, arguments); };  // 手机不放电脑版的虚线票（连同那段打字的话、剪刀）
// 这一项权限现在是 ok（可用）／gray（变灰）／hide（不显示）。没连线上数据库时都当可用
const mbPerm = id => { try { const m = EXT.perm && EXT.perm.map; return !m ? 'ok' : (m[id] || 'hide'); } catch (e) { return 'ok'; } };
const mbGate = (id, el) => { const v = mbPerm(id); if (v === 'hide') return null; if (v === 'gray') el.classList.add('mb-off'); return el; };

/* ———————————————— 样式 */
const MB_CSS = `
/* 启动画面、登入画面：只放大，排法、像素字照原本；拿掉外框 */
html.mob .ws-pxs{inset:0!important;border:0!important;border-radius:0!important;gap:7vw!important}
html.mob .ws-pxs .ws-c-side .brand-l{font-size:12.5vw!important;letter-spacing:.12em!important;text-shadow:1.1vw 1.1vw 0 #f2b8cc!important}
html.mob .ws-pxs .ws-c-side .sub{font-size:3.8vw!important;margin:2.6vw 0 0!important}
html.mob .ws-pxs-ps{font-size:4.4vw!important}
html.mob .ws-pxs.ws-started .ws-c-act{margin-top:6vw!important;padding:2.8vw 4vw 2.6vw 8vw!important;min-width:68vw!important}
html.mob .ws-pxs .ws-c-act .btn{font-size:4.2vw!important;padding:2.2vw 2vw!important}
html.mob .ws-pxs .ws-c-act .btn::before{left:-4.6vw!important;width:2.4vw!important;height:2.9vw!important;margin-top:-1.45vw!important}
html.mob .ws-pxs .ws-c-main{width:86vw!important}
html.mob .ws-pxs .ws-c-big{padding:3.6vw 4.2vw!important}
html.mob .ws-pxs .ws-c-big p{font-size:3.9vw!important}
html.mob .ws-pxs-st{transform:scale(1.5)}
/* 登入画面：账号、密码两栏放大（登入、选择其他文件夹、黑色说明框不动） */
html.mob .perm-login .pl-row{grid-template-columns:auto 1fr!important;gap:3vw!important;margin-bottom:3.6vw!important}
html.mob .perm-login .pl-row label{font-size:4.2vw!important}
html.mob .perm-login .pl-row input{font-size:4.2vw!important;padding:2vw 2.5vw!important;width:100%!important;min-width:0!important;box-sizing:border-box!important}
html.mob .perm-login .pl-gap{height:1.6vw!important}
/* 登入画面、选单：框都收到画面的 76%，跟黑色说明框一样宽；输入框跟「登入」左右对齐；手机不能选文件夹，不放「选择其他文件夹」 */
html.mob .ws-pxs .ws-c-main{width:76vw!important}
html.mob .ws-pxs.ws-started .ws-c-act,html.mob .ws-pxs .perm-login{width:76vw!important;min-width:0!important;max-width:76vw!important;box-sizing:border-box!important}
html.mob .perm-login .pl-row{grid-template-columns:auto minmax(0,1fr)!important}
html.mob .perm-login .pl-row{margin-left:1.4vw!important;margin-right:6px!important}
html.mob .ws-pxs.ws-started .ws-c-act.perm-login,html.mob .ws-pxs .ws-c-act.perm-login{padding-top:5.4vw!important}
html.mob .ws-pxs.ws-started .ws-c-act.perm-login,html.mob .ws-pxs .ws-c-act.perm-login{padding-bottom:5.4vw!important}
html.mob .perm-login .pl-gap ~ .btn ~ .btn{display:none!important}
/* 账号、密码输入框连上下各 3px 的黑线，跟登入钮一样高（登入钮＝字高 6.72vw＋上下 4.4vw） */
html.mob .perm-login .pl-row input{height:calc(11.12vw - 6px)!important;padding-top:0!important;padding-bottom:0!important;box-sizing:border-box!important}
/* 登入画面黑框里第二行「线上数据库」手机不显示（只有一行的画面不受影响） */
html.mob .ws-pxs .ws-c-big p + p.muted{display:none!important}
/* 正在输入账号密码（键盘开着）：整组往上放，键盘不用推画面，密码栏和登入钮不会被挡 */
html.mob.mb-kb .ws-pxs{justify-content:flex-start!important;padding-top:16vw!important;box-sizing:border-box!important}
/* 手机不放：虚线票、光标小动物和脚印 */
html.mob .ws-tk2,html.mob canvas#cat,html.mob canvas#print{display:none!important}
html.mob,html.mob body{background:#e3d3d3!important}
html.mob body{margin:0!important;overflow-x:hidden!important}
/* 画面分上下两块：上面顶栏永远在最上面，只有下面内容（#main）自己上下滑 */
html.mob,html.mob body{height:100%!important;overflow:hidden!important}
/* iPhone、iPad 的 Safari：页面高度用程序量出来的屏幕高度（--mb-h），铺到屏幕最底；最下面留出「屏幕高度减 100dvh」。别的手机没有 --mb-h，高度就是 100dvh、留空是 0 */
html.mob{--mb-tb:calc(var(--mb-h,100dvh) - 100dvh)}
html.mob body{display:flex!important;flex-direction:column!important;height:var(--mb-h,100dvh)!important}
html.mob body #main::after{content:"";display:block;height:var(--mb-tb);background:var(--mb-tbc,transparent)}
html.mob header.top,html.mob .ws-deco{display:none!important}
html.mob #main{position:static!important;inset:auto!important;margin:0!important;padding:0!important;width:auto!important;max-width:none!important;height:auto!important;min-height:0!important;border:0!important;border-radius:0!important;background:none!important;overflow:visible!important;transform:none!important}
html.mob body #main{flex:1 1 0!important;min-height:0!important;height:auto!important;overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch}
.mb,.mb *,.mb-top,.mb-top *,.mb-dw,.mb-dw *{box-sizing:border-box}
.mb,.mb-top,.mb-dw{--bg:#e3d3d3;--box:#f1e9e8;--card:#fbf7f6;--acc:#f2b8cc;--tx:#535353;--berry:#9c555d;color:#000;font-family:var(--ws-mono),"Fusion Pixel 12px Monospaced SC",monospace;font-size:14px;letter-spacing:.02em;line-height:1.4;text-align:left}
.mb-top{position:static;flex:none;z-index:20;background:var(--bg);display:flex;align-items:center;gap:10px;padding:calc(14px + env(safe-area-inset-top)) 14px 10px}
.mb-off{opacity:.45;pointer-events:none}
.mb-dim{opacity:.5}
.mb-dim .mb-r,.mb-dim .mb-fb,.mb-dim canvas{pointer-events:none}
.mb-top .mb-menu{font-size:20px;width:28px;cursor:pointer;line-height:1}
.mb-top b{flex:1;text-align:center;letter-spacing:.3em;font-size:16px;font-weight:400}
.mb-top .mb-op{font-size:11px;border-radius:12px;padding:2px 8px;background:var(--card);white-space:nowrap}
.mb-top .mb-op:empty{visibility:hidden}
.mb{padding-bottom:16px}
.mb-notice{margin:0 10px 10px;padding:7px 12px;border-radius:12px;background:var(--card);font-size:12px;display:flex;gap:8px;align-items:center}
.mb-notice .mb-tag{background:var(--berry);color:#fff;padding:0 6px;border-radius:4px;font-size:11px;flex-shrink:0}
.mb-notice .mb-nt{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mb-car{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:24px 10px;margin:-24px 0;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.mb-car::-webkit-scrollbar{display:none}
.mb-slide{flex:0 0 100%;aspect-ratio:1/1;position:relative;scroll-snap-align:center;perspective:1600px}
/* 黑框在每一面自己身上：翻面时整张卡片连框一起转（照电脑版，0.7 秒） */
.mb-slide>.mb-room,.mb-slide>.mb-flip,.mb-slide>.mb-sl{border:2px solid #000;border-radius:16px;overflow:hidden;box-sizing:border-box}
.mb-slide>.mb-room,.mb-slide>.mb-flip{transition:transform .7s cubic-bezier(.4,.2,.2,1);backface-visibility:hidden;-webkit-backface-visibility:hidden}
.mb-room{position:absolute;inset:0;background:var(--card)}
.mb-slide.flip>.mb-room{transform:rotateY(-180deg);pointer-events:none}
.mb-room canvas{left:0;top:0;width:100%;height:100%;display:block;image-rendering:pixelated}
.mb-cap{position:absolute;left:12px;top:12px;background:#fff;border:2px solid #000;padding:2px 8px;font-size:12px;border-radius:4px;pointer-events:none}
.mb-cap b{color:var(--berry);font-weight:400}
.mb-sl{position:absolute;inset:0;display:flex;flex-direction:column;padding:14px 14px 10px;background:var(--card)}
.mb-sl .mb-t{text-align:center;font-size:16px;padding-bottom:8px;border-bottom:1.5px solid #000;margin-bottom:8px}
.mb-sl .mb-l{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;background:var(--box);border-radius:8px;padding:4px}
.mb-sl .mb-r{display:flex;justify-content:space-between;gap:8px;background:#fff;border-radius:6px;padding:8px 10px;margin-bottom:4px;font-size:12px;cursor:pointer}
.mb-sl .mb-r b{flex:1 1 auto;min-width:0;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mb-sl .mb-r span{flex:0 0 auto;max-width:45%;overflow:hidden;text-overflow:ellipsis;color:#888;font-family:monospace;font-size:10px;white-space:nowrap}
.mb-sl .mb-n{font-family:monospace;color:#888;font-size:11px;padding-top:6px}
.mb-sl.dk{background:#2a1818;color:#fff}.mb-sl.dk .mb-t{border-color:#5a4444}.mb-sl.dk .mb-l{background:#3a2626}.mb-sl.dk .mb-r{background:#fff;color:#000}
.mb-sl.pk{background:#f2b8cc;color:#535353}.mb-sl.pk .mb-t{border-color:#b7848e}.mb-sl.pk .mb-l{background:#f5d3de}.mb-sl.pk .mb-n{color:#535353}
.mb-fb{position:absolute;right:12px;bottom:12px;z-index:3;padding:7px;background:#fbf7f6;line-height:0;cursor:pointer;box-shadow:0 -3px 0 0 #9c555d,0 3px 0 0 #9c555d,-3px 0 0 0 #9c555d,3px 0 0 0 #9c555d}
.mb-fb svg{display:block;shape-rendering:crispEdges}
.mb-flip{position:absolute;inset:0;z-index:5;transform:rotateY(180deg);pointer-events:none}
.mb-slide.flip>.mb-flip{transform:rotateY(0);pointer-events:auto}
.mb-dots{display:flex;justify-content:center;gap:8px;margin:8px 0 12px}
.mb-dots i{width:8px;height:8px;border-radius:50%;border:1.5px solid #000;display:block;cursor:pointer}
.mb-dots i.on{background:#000}
.mb-stat{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 10px 12px}
.mb-st{border-radius:14px;background:var(--card);text-align:center;padding:8px 2px 6px;cursor:pointer}
.mb-st .mb-sn{font-size:22px;line-height:1.1}
.mb-st .mb-sl2{font-size:11px;color:var(--tx)}
.mb-st.hot{background:var(--acc)}
.mb-st.zero{opacity:.55}
.mb-card{margin:0 10px 12px;border-radius:18px;background:var(--card);padding:12px 14px}
.mb-card .mb-h3{margin:0 0 10px;font-size:14px;font-weight:400;display:flex;align-items:center;gap:8px}
.mb-card .mb-cnt{font-size:11px;border:1.5px solid #000;border-radius:10px;padding:0 6px}
.mb-btns{display:flex;gap:8px}
.mb-b{flex:1;text-align:center;padding:8px 0;border-radius:12px;background:var(--box);cursor:pointer;white-space:nowrap}
.mb-b.on{background:var(--berry);color:#fff}
.mb-in{display:flex;gap:8px}
.mb-in input{flex:1;min-width:0;border:0;border-radius:12px;background:var(--box);padding:8px 10px;font:inherit;font-size:13px;color:#000;outline:none;margin:0;height:auto;box-shadow:none}
.mb-in input::placeholder{color:#999}
.mb-memo{margin-top:10px;font-size:13px}
.mb-memo .mb-mi{display:flex;gap:8px;align-items:center;padding:6px 0;border-top:1px solid var(--box);cursor:pointer}
.mb-memo .mb-mi:first-child{border-top:0}
.mb-memo .mb-mi.done{color:#999;text-decoration:line-through}
.mb-ck{width:14px;height:14px;border:1.5px solid #000;border-radius:3px;flex-shrink:0;position:relative}
.mb-mi.done .mb-ck::after{content:"";position:absolute;left:3px;top:0;width:4px;height:8px;border:solid #000;border-width:0 2px 2px 0;transform:rotate(45deg)}
.mb-empty{color:#999;font-size:13px;padding:6px 0}
.mb-more{display:block;text-align:center;font-size:12px;color:var(--berry);margin-top:6px;cursor:pointer}
/* 商品管理 */
.mb-ph{display:flex;align-items:center;justify-content:space-between;margin:4px 12px 10px}
.mb-ph .mb-h2{margin:0;font-size:22px;font-weight:400}
.mb-ph .mb-a{font-size:13px;cursor:pointer}
.mb-ph .mb-a.done{color:var(--berry)}
.mb-flt{display:flex;gap:8px;margin:0 10px 8px}
.mb-flt select{flex:1;min-width:0;width:auto;appearance:none;-webkit-appearance:none;border:0;background:var(--card) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='6'%3E%3Cpath d='M0 0h8L4 6z'/%3E%3C/svg%3E") no-repeat right 10px center;border-radius:12px;padding:8px 22px 8px 10px;font:inherit;font-size:12px;color:#000;height:auto;margin:0;outline:none;box-shadow:none}
.mb-srch-w{margin:0 10px 8px}
.mb-srch{display:block;width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;margin:0!important;border:0;background:var(--card);border-radius:18px;padding:9px 14px;font:inherit;font-size:13px;color:#000;outline:none;height:auto;box-shadow:none;-webkit-appearance:none}
.mb-srch::placeholder{color:#999}
.mb-acts{display:flex;justify-content:space-between;margin:2px 12px 10px;font-size:11.5px;white-space:nowrap}
.mb-acts span{cursor:pointer}
.mb-acts .dim{color:#bbb;cursor:default}
.mb-lower{background:var(--box);min-height:0;padding-bottom:8px;margin-bottom:-16px}
.mb-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:14px 12px 8px}
.mb-tile{position:relative;background:#fff;border-radius:12px;overflow:hidden;padding:0 0 10px;cursor:pointer}
.mb-tile .mb-im{aspect-ratio:1/1;background-color:#fff;background-size:contain;background-repeat:no-repeat;background-position:center;background-origin:content-box;padding:30px 18px 6px}
.mb-tile .mb-im.none{display:flex;align-items:center;justify-content:center;color:#a48c92;font-size:12px}
.mb-tile .mb-tg{position:absolute;left:0;top:0;font-size:10px;padding:2px 10px;border-radius:12px 0 10px 0;font-weight:700}
.mb-tg.s-待生成{background:#fff;color:#000;box-shadow:inset 0 0 0 1px #dbcccb}
.mb-tg.s-待审核{background:#535353;color:#fff}
.mb-tg.s-待批示{background:#f2b8cc;color:#000}
.mb-tg.s-待修正{background:#e9dedd;color:#000}
.mb-tg.s-已批准{background:#fff;color:#999;box-shadow:inset 0 0 0 1px #dbcccb}
.mb-tile .mb-cb{position:absolute;right:10px;top:10px;width:20px;height:20px;border:1.5px solid #000;border-radius:5px;background:#fff}
.mb-tile.picked .mb-cb::after{content:"";position:absolute;left:5px;top:1px;width:5px;height:10px;border:solid #000;border-width:0 2px 2px 0;transform:rotate(45deg)}
.mb-tile .mb-nm{text-align:left;font-weight:700;font-size:12px;margin:8px 10px 0;line-height:1.45;height:2.9em;overflow:hidden;word-break:break-all}
.mb-tile .mb-sk{text-align:right;margin:4px 10px 0;color:#333;font-size:11px;font-family:monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mb-none{grid-column:1/-1;text-align:center;color:#999;padding:30px 0}
.mb-pg{display:flex;justify-content:space-between;align-items:center;margin:6px 14px 16px;font-size:12px}
.mb-pg .dim{color:#bbb}
.mb-pg span{cursor:pointer}
.mb-pg .mb-psz{position:relative;display:inline-block}
.mb-pg .mb-psz select{position:absolute;inset:0;opacity:0;width:100%;height:100%}
/* 弹窗：手机上所有弹窗同一个宽度——画面的 76%，最宽 300px；高度最多画面八成，内容超过就在弹窗里上下滑 */
html.mob .mask{padding:24px 14px!important;align-items:center!important}
html.mob .mask .dlg,html.mob .mask .dlg.wide{width:76vw!important;max-width:300px!important;max-height:80vh!important;display:flex!important;flex-direction:column!important}
html.mob .mask .dlg-h,html.mob .mask .dlg-f{flex:none!important}
html.mob .mask .dlg-b{flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;padding:14px 16px!important}
/* 弹窗下面的按钮：手机游戏那种大按钮，横着占满一整条，高 48px；两颗就一左一右各占一半 */
html.mob .mask .dlg-f,html.mob .ws-rc .dlg-f{display:flex!important;gap:10px!important;padding:10px 16px 16px!important}
html.mob .ws-rc .dlg-f{padding:14px 0 0!important}
html.mob .mask .dlg-f .btn,html.mob .ws-rc .dlg-f .btn{flex:1 1 0!important;min-width:0!important;height:48px!important;min-height:48px!important;line-height:48px!important;padding:0 26px!important;font-size:16px!important;text-align:center!important;justify-content:center!important;white-space:nowrap!important}
/* 商品卡片：手机上用没有 sku 的物品卡片那个版本——上面缩图、下面丝带上的商品名，资讯不放 */
html.mob .ws-ic.ws-g{flex-direction:column!important;align-items:stretch!important;gap:0!important}
html.mob .ws-ic.ws-g .ws-g-left{width:auto!important;align-items:stretch!important}
html.mob .ws-ic.ws-g .ws-ic-cv{width:100%!important;height:auto!important;aspect-ratio:1/1}  /* 缩图放大：撑满框里面的宽度 */
html.mob .ws-ic.ws-g .ws-ic-none{font-size:12px!important}
html.mob .ws-ic.ws-g .ws-g-rib{width:auto!important;min-width:136px!important;max-width:100%!important;align-self:center!important}
html.mob .ws-ic.ws-g .ws-g-right{display:none!important}
/* 弹窗按钮：字长放不下就上下排（每颗一整条） */
html.mob .mask .dlg-f.mb-stack{flex-direction:column-reverse!important;gap:10px!important}
html.mob .mask .dlg-f.mb-stack .btn{flex:none!important;width:100%!important}
/* 多行输入框：手机上不给拖拉改大小 */
html.mob textarea{resize:none!important}
/* 导入 AI 结果：贴上后输入框缩到四五行；认出的商品一个一格（商品名／sku／状态＋版本／说明） */
html.mob .mask .imp-prev > p.muted{display:none!important}
html.mob .mask .mb-imp textarea:not(:placeholder-shown){height:8.2em!important;min-height:0!important}
html.mob .mask .imp-prev .tw{overflow:visible!important}
html.mob .mask .imp-prev table,html.mob .mask .imp-prev tbody,html.mob .mask .imp-prev tr,html.mob .mask .imp-prev td{display:block!important;width:auto!important;border:0!important;padding:0!important}
html.mob .mask .imp-prev thead{display:none!important}
html.mob .mask .imp-prev tr{position:relative;padding:12px 0 12px 34px!important;border-top:1px dotted #999!important}
html.mob .mask .imp-prev td.cb{position:absolute;left:0;top:12px}
html.mob .mask .imp-prev td{white-space:normal!important;line-height:1.6!important}
html.mob .mask .imp-prev td:nth-child(n+5):nth-child(-n+8){display:none!important}
html.mob .mask .imp-prev td:nth-child(3),html.mob .mask .imp-prev td:nth-child(4){display:inline!important}
html.mob .mask .imp-prev td:nth-child(4)::before{content:"　"}
/* 已生成 AI资料包：「资料」栏只写名字、加宽、折行 */
html.mob .mask .mb-bun .dlg-b .tw table{table-layout:fixed!important;width:100%!important}
html.mob .mask .mb-bun .dlg-b .tw th:nth-child(1){width:50%}
html.mob .mask .mb-bun .dlg-b .tw th:nth-child(2){width:32%}
html.mob .mask .mb-bun .dlg-b .tw th:nth-child(3){width:18%}
html.mob .mask .mb-bun .dlg-b .tw th,html.mob .mask .mb-bun .dlg-b .tw td{padding-left:6px!important;padding-right:6px!important}
html.mob .mask .mb-bun .path-cell{word-break:break-all!important}
/* 提示：黑色说明框 */
.mb-toast{position:fixed;left:12vw;right:12vw;bottom:14vh;z-index:2147483600;box-sizing:border-box;background:#000;color:#fbf7f6;box-shadow:0 0 0 3px #fbf7f6,0 0 0 6px #000;padding:3.6vw 4.2vw;font-family:var(--ws-mono),"Fusion Pixel 12px Monospaced SC",monospace;font-size:3.9vw;line-height:1.7;letter-spacing:.02em;text-align:left;word-break:break-all}
/* 侧边菜单 */
.mb-ov{position:fixed;inset:0;background:rgba(42,24,24,.35);z-index:900;display:none}
.mb-dw{position:fixed;left:0;top:0;bottom:0;width:76%;background:var(--bg);z-index:901;display:none;flex-direction:column;overflow-y:auto}
html.mb-open .mb-ov{display:block}
html.mb-open .mb-dw{display:flex}
/* iPhone、iPad 的 Safari：固定定位的东西画不到浏览器工具列后面，菜单和暗色遮罩改成跟着页面高度；「登出」那一条留出工具列的高度 */
html.mob.mb-ios body{position:relative!important}
html.mb-ios,html.mb-ios body{overscroll-behavior:none}
html.mb-ios body #main{overscroll-behavior:contain}
html.mb-ios .mb-ov,html.mb-ios .mb-dw{position:absolute}
html.mb-ios .mb-dw .mb-ft2{padding-bottom:calc(20px + var(--mb-tb))!important}
.mb-dw .mb-hd{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 12px}
.mb-dw .mb-hd b{letter-spacing:.3em;font-size:15px;font-weight:400}
.mb-dw .mb-x{font-size:18px;cursor:pointer}
.mb-dw .mb-opc{margin:0 12px 12px;background:var(--card);border-radius:14px;padding:10px 14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;font-size:13px}
.mb-dw .mb-opc .mb-l{color:#777;font-size:11px;margin-bottom:2px}
.mb-dw .mb-opc input.op{display:block;border:0!important;background:transparent!important;padding:0!important;margin:0!important;font:inherit!important;font-size:13px!important;color:#000!important;width:100%!important;height:auto!important;box-shadow:none!important;outline:none;text-align:left!important}
.mb-dw .mb-opc input.op:disabled{color:#000!important;-webkit-text-fill-color:#000;opacity:1}
.mb-dw .mb-arw{cursor:pointer;white-space:nowrap}
.mb-opx{width:100%;border-top:1px solid var(--box);margin-top:10px;padding-top:6px;display:none}
.mb-opc.on .mb-opx{display:block}
.mb-opx div{padding:8px 0;font-size:13px;cursor:pointer}
.mb-opx .mb-l2{color:#888;font-size:11px;padding:4px 0 2px;cursor:default}
.mb-dw ul{list-style:none;margin:0;padding:0 12px 20px}
.mb-dw li{display:flex;align-items:center;gap:12px;padding:13px 12px;border-radius:12px;font-size:14px;cursor:pointer}
.mb-dw li i{width:12px;height:12px;border:1.5px solid #000;border-radius:50%;display:block;flex-shrink:0}
.mb-dw li.on{background:var(--card)}
.mb-dw li.on i{background:#000}
.mb-dw li.sub{padding:9px 12px 9px 36px;font-size:13px;color:#555}
.mb-dw li.sub i{width:8px;height:8px}
.mb-dw li.sub.hide{display:none}
.mb-dw li .mb-sa{margin-left:auto;padding:4px 6px;font-size:13px}
/* 菜单版型：粉色标题条、浅色底、人头图示、每项之间细线、子项跟上一行同一格、最下面固定一条放手动刷新／登出 */
.mb-dw{background:#fbf7f6!important}
.mb-dw .mb-hd{background:#e3d3d3;padding:16px 18px!important}
.mb-dw .mb-hd .mb-x{font-size:20px}
.mb-dw .mb-opc{margin:0 8px!important;background:transparent!important;border-radius:0!important;padding:16px 10px 18px!important;gap:0 14px;justify-content:flex-start!important}
.mb-dw .mb-av{width:52px;height:52px;border-radius:50%;background:#e3d3d3;flex-shrink:0;overflow:hidden;line-height:0}
.mb-dw .mb-opc .mb-arw{margin-left:auto}
.mb-dw .mb-opx{border-top:0!important;margin-top:8px!important;padding-left:66px}
.mb-dw ul{padding:0 8px 20px!important}
.mb-dw li{border-radius:0!important;padding:17px 14px!important;background:transparent!important}
.mb-dw li:not(.sub){border-top:1.5px solid #e3d3d3}
.mb-dw li.sub{padding:4px 14px 16px 40px!important}
.mb-dw ul::after{content:"";display:block;border-top:1.5px solid #e3d3d3}
.mb-dw li .mb-sa{font-size:15px!important;padding:6px 8px!important}
.mb-dw .mb-opc .mb-arw,.mb-dw .mb-opx{display:none!important}
.mb-dw .mb-ft2{margin-top:auto;background:#f1e9e8;padding:10px 26px 14px;font-size:13px}
.mb-dw .mb-ft2 div{padding:9px 0;cursor:pointer}
.mb-dw li{height:54px!important;padding:0 14px!important;box-sizing:border-box!important}
.mb-dw li.sub{height:38px!important;padding:0 14px 0 40px!important;margin-top:-6px;margin-bottom:10px}
.mb-dw li .mb-sa{padding:0 8px!important;line-height:1!important}
.mb-dw .mb-ft2{display:flex!important;flex-direction:column;gap:20px;padding:20px 26px!important;line-height:1}
.mb-dw .mb-ft2 div{padding:0!important}

/* ———————————————— 商品页（手机） */
/* 卡片上边不要圆角：顶栏下面直接接卡片的颜色；面包屑在卡片最上面 */
html.mob #main > .crumb{margin:0!important;padding:22px 20px 0!important;font-size:12px;background:#fbf7f6}
html.mob #main > section.prod-h{margin-top:0!important;padding:14px 20px 20px!important;border-top-left-radius:0!important;border-top-right-radius:0!important}
html.mob section.prod-h{display:block!important;height:auto!important;min-height:0!important}
/* 商品图：撑满宽度，照比例不裁切（跟上一版一样） */
html.mob section.prod-h > .pv{display:flex!important;justify-content:center!important;width:100%!important;height:auto!important;min-height:0!important}
html.mob section.prod-h > .pv img{display:block;width:100%!important;height:auto!important;max-width:none!important;max-height:none!important}
html.mob section.prod-h > .prod-info{display:block!important;width:auto!important;height:auto!important}
/* 标题（商品名＋状态） */
html.mob .prod-info > h1{margin:16px 0 0!important;flex-wrap:wrap;gap:8px;font-size:20px!important;line-height:1.35!important;word-break:break-all}
/* 其余资料和按钮 */
html.mob .prod-info > .name1{margin:10px 0 0!important;font-size:13px!important;line-height:1.6!important}
html.mob .prod-info > .kv{margin:16px 0 0!important;grid-template-columns:84px minmax(0,1fr)!important;row-gap:10px!important;column-gap:12px!important;font-size:13px!important}
html.mob .prod-info > .kv > *{min-width:0;word-break:break-all}
html.mob .prod-info > .kv > a.path{font-size:11px!important;line-height:1.5!important;width:auto!important}
html.mob .prod-info > .prod-acts{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important;margin:18px 0 0!important;justify-items:center}
html.mob .prod-info > .prod-acts .btn{height:44px!important;margin:0!important}
/* 四个按钮：平时不显示；按右上「管理商品」才出现，排成一排（样子跟商品管理页那一排一样） */
html.mob .prod-info > .prod-acts{display:none!important}
html.mob #main > .crumb{display:flex!important;align-items:center;justify-content:space-between;gap:10px}
html.mob #main > .crumb .mb-pa{font-size:13px;cursor:pointer;white-space:nowrap;flex:none}
html.mob #main > .crumb .mb-pa.done{color:var(--berry,#9c555d)}
html.mob #main > .crumb .mb-cr{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html.mob .mb-pacts{display:flex;justify-content:space-between;background:#fbf7f6;padding:14px 20px 0;font-size:11.5px;white-space:nowrap}
html.mob .mb-pacts span{cursor:pointer}
/* 上下都不要圆角：整块平的，用底色切开 */
html.mob #main > section.prod-h{border-radius:0!important;margin-bottom:0!important}
/* 四个小分页：底线款，颜色用 K 的（选中＝黑字＋莓色底线 #9c555d；没选＝灰字 #535353 淡一点；分隔线＝页面底色 #e3d3d3） */
html.mob .mb-tabs{display:flex;margin:12px 0 0;background:#fbf7f6;padding:0 8px;border-bottom:1px solid #e3d3d3}
html.mob .mb-tabs span{flex:1;text-align:center;padding:14px 0 11px;font-size:14px;color:#535353;opacity:.6;cursor:pointer;border-bottom:3px solid transparent;margin-bottom:-1px}
html.mob .mb-tabs span.on{color:#000;opacity:1}
/* 选中的分页：字后面一块实色粉色圆角块；点别的分页时，这一块被「吸」过去（形状整个跟着变，画在 svg 里） */
html.mob .mb-tabs{position:relative}
html.mob .mb-tabs span{position:relative;z-index:1;transition:color .15s,opacity .15s}
html.mob .mb-tabs svg.mb-blob{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:0;overflow:visible}
html.mob #main > section.panel.mb-tabp{margin:0!important;border-radius:0!important;min-height:60vh}
html.mob #main > section.panel.mb-tabp.mb-hide{display:none!important}
html.mob #main > section.panel.mb-tabp > .panel-h .panel-t{display:none!important}
html.mob #main > section.panel.mb-tabp > .panel-h.mb-nohead{display:none!important}
/* —— 分页里面的内容照手机宽度排 —— */
/* 文案：一栏，跟画面一样宽，长的档名和文字自己换行 */
html.mob .mb-tabp .copy-cols{grid-template-columns:minmax(0,1fr)!important}
html.mob .mb-tabp .copy-col,html.mob .mb-tabp .copy-sec,html.mob .mb-tabp .copy-cap{width:auto!important;min-width:0!important;max-width:100%!important;box-sizing:border-box}
html.mob .mb-tabp .copy-cap{white-space:normal!important}
html.mob .mb-tabp .copy-cap a.path{word-break:break-all}
html.mob .mb-tabp pre.copy-text{white-space:pre-wrap!important;word-break:break-all;overflow-wrap:anywhere}
/* 主档：栏位名在上、内容在下，各占整行 */
html.mob .mb-tabp .ws-win .tw{overflow:visible!important}
html.mob .mb-tabp table.kvt,html.mob .mb-tabp table.kvt tbody,html.mob .mb-tabp table.kvt tr{display:block!important;width:auto!important}
html.mob .mb-tabp table.kvt th{display:block!important;width:auto!important;padding:10px 0 2px!important;border:0!important;text-align:left;font-size:12px}
html.mob .mb-tabp table.kvt td{display:block!important;width:auto!important;padding:0 0 10px 0!important;word-break:break-all;overflow-wrap:anywhere}
html.mob .mb-tabp .panel-h .ph{flex-wrap:wrap;gap:8px}
html.mob .mb-tabp .panel-h .ph a.path{word-break:break-all}
/* 文件：文件夹清单在上，里面的档案在下，各占整行 */
html.mob .mb-tabp .skufiles{grid-template-columns:minmax(0,1fr)!important;row-gap:28px!important}
html.mob .mb-tabp .skufiles .ws-fls,html.mob .mb-tabp .skufiles .sf{width:auto!important;min-width:0!important;margin:0!important;box-sizing:border-box}
html.mob .mb-tabp .skufiles .sf-l a.path{word-break:break-all}
html.mob .mb-tabp .skufiles .ws-fls{grid-column:1!important;grid-row:1!important}
html.mob .mb-tabp .skufiles .sf{grid-column:1!important;grid-row:2!important;justify-self:stretch!important;align-self:start!important;left:auto!important;top:auto!important;transform:none!important}
html.mob .mb-tabp .skufiles .ws-fls > div{width:auto!important}
html.mob .mb-tabp .mb-btm .btn{min-width:58px!important;padding:0 16px!important;white-space:nowrap}
/* 里面的框左右留一样宽（原本是电脑版的固定宽度和右边留白，所以偏左） */
html.mob .mb-tabp > .panel-b{padding-left:16px!important;padding-right:16px!important}
html.mob .mb-tabp .copy-sec,html.mob .mb-tabp .ws-win,html.mob .mb-tabp .skufiles .sf{width:auto!important;max-width:none!important;margin-left:2px!important;margin-right:6px!important;box-sizing:border-box!important}
html.mob .mb-tabp .ws-wins,html.mob .mb-tabp .panel-b > .tw{width:auto!important;padding-left:0!important;padding-right:0!important;margin-left:0!important;margin-right:0!important}
html.mob .mb-tabp .cp-host.cp-box{width:auto!important;margin-right:0!important}
/* 手机不放复制钮（放不下就拿掉）：标签照原样，字排满整个框 */
html.mob .mb-tabp pre.copy-text{padding-right:0!important}
html.mob .mb-tabp .cpbtn{display:none!important}
/* 手机不放路径：文案的档名、主档和文件标题旁的档名都不显示 */
html.mob .mb-tabp .copy-cap a.path,html.mob .mb-tabp > .panel-h .ph a.path{display:none!important}
/* 那一行整行拿掉：文案的「已批准」行、主档的「编辑」行、文件的「上传」行 */
html.mob .mb-tabp .copy-cap,html.mob #main > section.panel.mb-tabp > .panel-h{display:none!important}
html.mob .mb-tabp > .panel-b{padding-top:22px!important}
/* 「编辑」「上传」不占最上面一行：移到这个分页内容的最下面，居中 */
html.mob #main > section.panel.mb-tabp:not(.mb-hide){display:flex!important;flex-direction:column!important}
html.mob #main > section.panel.mb-tabp > .panel-h{order:2;border:0!important;padding:4px 16px 24px!important;min-height:0!important;height:auto!important}
html.mob #main > section.panel.mb-tabp > .panel-h .ph{justify-content:center!important;width:100%}
html.mob #main > section.panel.mb-tabp > .panel-b{order:1}
/* 主档、文件：标题那一行不留（按钮移到这一页最下面、居中）；文案：写「已批准 v1.0」这种状态＋版本 */
html.mob #main > section.panel.mb-tabp > .panel-h{display:none!important}
html.mob .mb-tabp .mb-btm{display:flex;justify-content:center;padding:22px 0 6px}
html.mob .mb-tabp .copy-cap .mb-ver{margin-left:6px}
/* 记录：分类清单在上、内容在下；表格每一笔改成一段一段，短的栏位排在同一行，长的说明自己换行 */
html.mob .mb-tabp .ws-rec.ws-rx{display:block!important}
html.mob .mb-tabp .ws-rec .ws-fls{width:auto!important;margin:0 0 28px!important}
html.mob .mb-tabp .ws-rec .ws-fls > div{width:auto!important}
html.mob .mb-tabp .ws-rec .tw{overflow:visible!important;width:auto!important}
html.mob .mb-tabp .ws-rec table.t thead,html.mob .mb-tabp .ws-rec table.t td.cb,html.mob .mb-tabp .ws-rec table.t td:empty{display:none!important}
html.mob .mb-tabp .ws-rec table.t,html.mob .mb-tabp .ws-rec table.t tbody,html.mob .mb-tabp .ws-rec table.t tr{display:block!important;width:auto!important}
/* 记录每一笔：第一行左边时间（或单号）、右边结果；第二行说明；第三行小字写谁。路径、档名、商品名这些不放 */
html.mob .mb-tabp .ws-rec table.t tr{display:grid!important;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;row-gap:4px;padding:12px 0!important;border-bottom:1px dotted #e3d3d3}
html.mob .mb-tabp .ws-rec table.t tr:last-child{border-bottom:0}
html.mob .mb-tabp .ws-rec table.t td,html.mob .mb-tabp .ws-rec table.t td.nw{display:block!important;width:auto!important;border:0!important;padding:0!important;margin:0!important;white-space:normal!important;word-break:break-all;font-size:13px;line-height:1.5}
/* 分页那一条到内容之间收窄 */
html.mob .mb-tabp > .panel-b{padding-top:10px!important}
html.mob .mb-tabp .copy-cap{margin:0 0 4px!important;padding:0!important;line-height:1.4!important}
html.mob .mb-tabp .copy-col > .copy-sec:first-of-type,html.mob .mb-tabp .copy-cap + .copy-sec{margin-top:26px!important}
html.mob .mb-tabp .ws-wins{padding-top:0!important;margin-top:0!important}
html.mob .mb-tabp .ws-wins > .ws-win:first-child{margin-top:22px!important}
html.mob .mb-tabp .panel-b > .tw{padding-top:0!important;margin-top:0!important}
html.mob .mb-tabp .copy-cap{display:block!important}
/* 记录：每一笔三行——上：时间（左）＋结果／状态（右）；中：内容；下：谁、单号。路径、档名都不放 */
html.mob .mb-tabp .ws-rec .ws-win table.t{display:none!important}
html.mob .mb-tabp .ws-rec .mb-ri{padding:12px 0;border-bottom:1px dotted #e3d3d3}
html.mob .mb-tabp .ws-rec .mb-ri:first-child{padding-top:4px}
html.mob .mb-tabp .ws-rec .mb-ri:last-child{border-bottom:0;padding-bottom:2px}
html.mob .mb-tabp .ws-rec .mb-rh{display:flex;justify-content:space-between;gap:10px;font-size:12px;color:#535353;opacity:.75}
html.mob .mb-tabp .ws-rec .mb-rh b{font-weight:400;color:#000;opacity:1;white-space:nowrap}
html.mob .mb-tabp .ws-rec .mb-rb{font-size:13px;line-height:1.6;margin:4px 0 2px;word-break:break-all}
html.mob .mb-tabp .ws-rec .mb-rf{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12px;color:#535353;opacity:.75}
html.mob .mb-tabp .ws-rec .mb-rf a{margin-left:0}
/* 文件、记录：不要分类清单，每个分类一个框，直接由上往下排（跟主档分页一样） */
html.mob .mb-tabp .ws-rec .ws-fls{display:none!important}
html.mob .mb-tabp .ws-rec .ws-win{display:block!important;margin-top:14px!important;margin-bottom:30px!important}
html.mob .mb-tabp .skufiles .ws-fls{display:none!important}
html.mob .mb-tabp .skufiles{display:block!important}
/* 文件：文件夹用一行下拉选单来选（样子跟商品管理页的筛选框一样），一次看一个文件夹；「上传」只有一个，在框外面最下面 */
html.mob .mb-tabp .skufiles .mb-recsel{display:block;width:100%;box-sizing:border-box;appearance:none;-webkit-appearance:none;border:0;border-radius:12px;padding:8px 26px 8px 12px;margin:2px 0 26px;font:inherit;font-size:13px;color:#000;background:#f1e9e8 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='6'%3E%3Cpath d='M0 0h8L4 6z'/%3E%3C/svg%3E") no-repeat right 12px center}
/* 记录的页码：小小的「< 1/2 >」，接在这一页最后一笔的小字那一行最右边；各框自己翻页 */
html.mob .mb-tabp .ws-rec .mb-rf .mb-rpg{margin-left:auto;display:inline-flex;align-items:center;gap:8px;white-space:nowrap;color:#000}
html.mob .mb-tabp .ws-rec .mb-rpg span{cursor:pointer;padding:0 2px}
html.mob .mb-tabp .ws-rec .mb-rpg .dim{color:#bbb;cursor:default}
html.mob .mb-tabp .ws-rec .mb-rpg b{font-weight:400;cursor:default}
html.mob .mb-tabp .ws-rec .mb-ri.mb-end{border-bottom:0}
html.mob .mb-tabp .ws-rec .mb-ri.mb-end{padding-bottom:2px}
/* 翻到哪一页，那一页的第一笔上面都一样窄 */
html.mob .mb-tabp .ws-rec .mb-ri.mb-first{padding-top:4px}

/* 商品图不只一张时：左右滑着看，每张都是整个宽度 */
html.mob section.prod-h > .pv{justify-content:flex-start!important;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}
html.mob section.prod-h > .pv::-webkit-scrollbar{display:none}
html.mob section.prod-h > .pv img{flex:0 0 100%;scroll-snap-align:center}
html.mob section.prod-h > .pv .pv-none{width:100%}
/* 权限：变灰的照样画出来，按不了 */
html.mob .mb-pacts span.mb-off,html.mob .mb-tabp .mb-btm .btn.mb-off{opacity:.45;pointer-events:none}
.mb-dw li.mb-navoff{opacity:.45}
.mb-ft2 div.mb-off{opacity:.45;pointer-events:none}

/* —— 人工审核／主管批示（手机）—— */
html.mob .phead.mb-rvh{display:flex!important;align-items:baseline;justify-content:space-between;margin:4px 12px 10px!important;padding:0!important}
html.mob .phead.mb-rvh h1{margin:0!important;font-size:22px!important;font-weight:400!important}
html.mob .phead.mb-rvh .mb-qn{font-size:12px;color:#535353}
/* 待审核的商品：不再是一长列清单，改成一行下拉选单（样子跟商品管理页的筛选框一样），内容不会被挤下去 */
html.mob .qgrid.mb-rv .qlist{display:none!important}
html.mob .qgrid.mb-rv{display:block!important}
html.mob #main > select.mb-qsel{display:block;width:calc(100% - 20px);box-sizing:border-box;margin:0 10px 10px;appearance:none;-webkit-appearance:none;border:0;border-radius:12px;padding:9px 26px 9px 12px;font:inherit;font-size:13px;color:#000;background:#fbf7f6 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='6'%3E%3Cpath d='M0 0h8L4 6z'/%3E%3C/svg%3E") no-repeat right 12px center}
/* 商品那一块：平的，商品名＋状态，下面一行说明，再下面两个按钮 */
html.mob .qgrid.mb-rv .qmain > section.panel{margin:0!important;border-radius:0!important}
html.mob .qgrid.mb-rv .qmain > section.panel > .panel-h{display:block!important;height:auto!important;min-height:0!important;padding:16px 20px 14px!important;border:0!important}
html.mob .qgrid.mb-rv .qmain > section.panel > .panel-h .panel-t{display:inline!important;font-size:18px!important;line-height:1.4;margin-right:8px;word-break:break-all}
html.mob .qgrid.mb-rv .qmain > section.panel > .panel-h .st{display:inline-block!important;vertical-align:2px}
html.mob .qgrid.mb-rv .qmain > section.panel > .panel-h .muted{display:block!important;margin:6px 0 0!important;font-size:13px;line-height:1.6}
html.mob .qgrid.mb-rv .qmain > section.panel > .panel-h .sp{display:none!important}
html.mob .qgrid.mb-rv .qmain > section.panel > .panel-h .btn{margin:12px 16px 0 0!important;min-width:58px!important;padding:0 16px!important;white-space:nowrap}
/* 下面四块改成四个分页 */
html.mob .qgrid.mb-rv .rv-grid{display:block!important}
html.mob .qgrid.mb-rv .rv-main,html.mob .qgrid.mb-rv .rv-side{display:block!important;height:auto!important;max-height:none!important;position:static!important}
html.mob .qgrid.mb-rv section.panel.mb-tabp{display:block!important;margin:0!important;border-radius:0!important;min-height:60vh;height:auto!important;max-height:none!important;overflow:visible!important}
html.mob .qgrid.mb-rv section.panel.mb-tabp.mb-hide{display:none!important}
html.mob .qgrid.mb-rv section.panel.mb-tabp > .panel-h{display:none!important}
html.mob .qgrid.mb-rv section.panel.mb-tabp > .panel-b{display:block!important;height:auto!important;max-height:none!important;overflow:visible!important;padding:10px 16px 22px!important}
html.mob .qgrid.mb-rv .mb-cap{font-size:12px;color:#535353;opacity:.75;margin:0 0 4px;letter-spacing:.06em}
html.mob .qgrid.mb-rv .mb-cap + *{margin-top:0}
html.mob .qgrid.mb-rv .mb-tabp .copy-sec:first-of-type{margin-top:26px!important}
/* 框：都用同一种带标签的框 */
html.mob .qgrid.mb-rv .mb-tabp .ws-win{display:block!important;margin:26px 6px 0 2px!important;padding:22px 14px 12px!important}
html.mob .qgrid.mb-rv .mb-tabp .ws-win:first-child{margin-top:20px!important}
html.mob .qgrid.mb-rv .mb-tabp .tw{overflow:visible!important;width:auto!important;margin:0!important;padding:0!important}
html.mob .qgrid.mb-rv .mb-tabp table.kvt pre.copy-text{white-space:pre-wrap!important;word-break:break-all;padding:0!important;margin:0!important;font:inherit}
html.mob .qgrid.mb-rv .mb-tabp table.kvt tr{border-bottom:1px dotted #e3d3d3}
html.mob .qgrid.mb-rv .mb-tabp table.kvt tr:last-child{border-bottom:0}
/* 程序检查 */
html.mob .qgrid.mb-rv .mb-tabp .fmt{display:flex;align-items:flex-start;gap:8px;padding:6px 0;font-size:13px;line-height:1.5;word-break:break-all}
html.mob .qgrid.mb-rv .mb-tabp .fmt i{flex:none;margin-top:2px}
html.mob .qgrid.mb-rv .mb-tabp .mb-note{font-size:11px;color:#535353;opacity:.75;line-height:1.6;margin:16px 4px 0}
/* 检查清单：一项一行，勾选框在左、字在右自己换行；每一组一个框 */
html.mob .qgrid.mb-rv .mb-tabp .cl{display:block!important;height:auto!important;max-height:none!important;overflow:visible!important;flex:none!important}
html.mob .qgrid.mb-rv .mb-tabp label.chk{display:flex!important;align-items:flex-start;gap:10px;margin:0!important;padding:8px 0;font-size:13px;line-height:1.5;border-bottom:1px dotted #e3d3d3;word-break:break-all}
html.mob .qgrid.mb-rv .mb-tabp label.chk:last-child{border-bottom:0}
html.mob .qgrid.mb-rv .mb-tabp label.chk input{flex:none;width:18px;height:18px;margin:1px 0 0}
/* 审核人、意见、退回位置：栏位名在上、输入框整行 */
html.mob .qgrid.mb-rv .mb-tabp .mform{margin:26px 4px 0!important}
html.mob .qgrid.mb-rv .mb-tabp .mform .frow{display:block!important;margin:0 0 14px!important}
html.mob .qgrid.mb-rv .mb-tabp .mform .frow > label{display:block;font-size:12px;color:#535353;opacity:.75;margin:0 0 4px;width:auto!important}
html.mob .qgrid.mb-rv .mb-tabp .mform input,html.mob .qgrid.mb-rv .mb-tabp .mform textarea{width:100%!important;box-sizing:border-box!important;font-size:14px!important}
html.mob .qgrid.mb-rv .mb-tabp .rv-next{margin:4px 4px 0!important;font-size:12px!important;line-height:1.6}
html.mob .qgrid.mb-rv .mb-tabp .acts{display:flex!important;justify-content:center!important;gap:28px;margin:22px 0 4px!important}
html.mob .qgrid.mb-rv .mb-tabp .acts .btn{margin:0!important;height:44px!important}
html.mob .qgrid.mb-rv .mb-tabp .mb-cap{position:static!important;display:block!important;box-shadow:none!important;background:none!important;padding:0!important;border:0!important;width:auto!important;transform:none!important}
html.mob .qgrid.mb-rv .mb-tabp .fmt{display:block!important;position:relative;padding:6px 0 6px 30px!important;white-space:normal!important;overflow:visible!important}
html.mob .qgrid.mb-rv .mb-tabp .fmt i{position:absolute;left:0;top:7px;margin:0!important}
html.mob .qgrid.mb-rv .mb-tabp details summary{font-size:13px}
html.mob .qgrid.mb-rv .mb-tabp .hit{font-size:13px;line-height:1.6;word-break:break-all}
html.mob .qgrid.mb-rv .mb-tabp .mform{margin:26px 6px 0 2px!important;padding:0!important;width:auto!important}
html.mob .qgrid.mb-rv .mb-tabp .mform .frow > div{display:block!important;width:auto!important;padding:0!important;margin:0!important}
html.mob .qgrid.mb-rv .mb-tabp .rv-next{margin:4px 6px 0 2px!important}
html.mob .qgrid.mb-rv .mb-tabp .mform{margin:26px 12px 0 5px!important}
html.mob .qgrid.mb-rv .mb-tabp .mform input,html.mob .qgrid.mb-rv .mb-tabp .mform textarea{margin:0!important}
html.mob .qgrid.mb-rv .mb-tabp .rv-next{margin:4px 12px 0 5px!important}
/* 亚马逊专用：标签只留「亚马逊专用 商品特征＋通用」一行；字数那串（标题 110｜①47…）放进框里第一行小字，不再压到文案 */
html.mob .mb-tabp .copy-sec.mb-long .copy-sec-t{white-space:nowrap!important;height:auto!important}
html.mob .mb-tabp .copy-sec.mb-long .copy-sec-t .muted.sm{position:absolute;left:2px;top:calc(100% + 12px);white-space:nowrap;font-size:11px;margin:0!important}
html.mob .mb-tabp .copy-sec.mb-long > .cp-host{padding-top:26px!important}
html.mob .mb-tabp .copy-sec.mb-long pre.copy-text{padding-top:26px!important}
/* 没有待审核／待批示的商品：一整块平的浅色块，中间一行灰字 */
html.mob .qgrid.mb-rv.mb-empty > *:not(.mb-qempty){display:none!important}
html.mob .qgrid.mb-rv .mb-qempty{display:flex;align-items:center;justify-content:center;min-height:calc(100dvh - 94px);background:#fbf7f6;font-size:13px;color:rgba(83,83,83,.75)}
html.mob .qgrid.mb-rv.mb-empty{margin-bottom:0!important;padding-bottom:0!important}
/* 「AI 需确认事项」「AI 句式编号」：不另外开分页，排在检查分页里、规则库命中下面，各一个带标签的框；内容整段排出来，不在框里自己滚 */
html.mob .qgrid.mb-rv section.panel.mb-gone{display:none!important}
html.mob .qgrid.mb-rv .mb-tabp pre.need-box{max-height:none!important;overflow:visible!important}
html.mob .qgrid.mb-rv .mb-tabp .ws-win > pre.copy-text{white-space:pre-wrap!important;word-break:break-all;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;font-size:13px;line-height:1.7}
html.mob .qgrid.mb-rv .mb-tabp .ws-win > details.ai-basis{margin:12px 0 0;font-size:13px}
html.mob .qgrid.mb-rv .mb-tabp .ws-win > details.ai-basis pre.copy-text{white-space:pre-wrap!important;word-break:break-all;margin:8px 0 0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}
/* 草稿的「对照已批准版／只看草稿」切换：放在草稿分页最上面 */
html.mob .qgrid.mb-rv .mb-tabp .mb-mode{margin:6px 0 2px}
html.mob .qgrid.mb-rv .mb-tabp .mb-mode select{width:100%;box-sizing:border-box;font-size:13px}
/* 分页多到五、六个的时候字小一点 */
html.mob .mb-tabs.mb-many span{font-size:12.5px}
/* 浏览器自己的点击高亮（点东西时盖上的那层蓝色）：手机版关掉 */
html.mob,html.mob *{-webkit-tap-highlight-color:transparent}
/* 系列管理的系列列表、系列商品：浅色那块下面不留空 */
html.mob #main > .mb.mb-srs,html.mob #main > .mb.mb-srl{padding-bottom:0!important}
/* 人工审核、主管批示没有商品时：月亮扫帚当背景（图的中心对着这一块的中心，宽度跟着画面），字压在上面；有商品时没有这一块，图也不出现 */
html.mob .qgrid.mb-rv.mb-empty > .mb-qempty{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 94 780 1688'%3E%3Cpath fill='%23F6F0EF' fill-rule='evenodd' d='M554.24 1506.41C553.74 1505.89 553.33 1505.30 553.33 1505.10C553.33 1504.89 552.76 1504.00 552.06 1503.11C551.36 1502.23 550.23 1500.62 549.54 1499.55C548.36 1497.70 548.24 1497.61 547.23 1497.80C543.76 1498.45 543.95 1498.50 542.40 1496.53C540.90 1494.63 538.23 1489.74 534.35 1481.75C533.08 1479.14 531.64 1476.48 531.15 1475.85C530.06 1474.41 527.48 1472.67 526.44 1472.67C525.64 1472.67 523.25 1474.60 522.58 1475.80C522.32 1476.26 522.18 1478.63 522.16 1482.67C522.14 1486.06 522.02 1489.08 521.88 1489.38C521.60 1489.99 520.51 1490.38 519.85 1490.13C519.61 1490.04 519.02 1489.11 518.53 1488.07C516.56 1483.89 516.10 1483.17 515.36 1483.06C513.70 1482.81 513.60 1483.27 513.81 1490.23C513.91 1493.77 514.03 1496.78 514.07 1496.92C514.10 1497.05 514.01 1498.18 513.87 1499.42C513.60 1501.81 513.07 1502.67 511.89 1502.67C510.80 1502.67 508.77 1500.83 508.31 1499.42C508.08 1498.74 507.15 1496.61 506.24 1494.68C504.64 1491.30 500.03 1481.66 499.24 1480.06C498.68 1478.91 497.33 1477.67 496.65 1477.67C496.32 1477.67 495.74 1478.06 495.36 1478.54C494.78 1479.28 494.67 1479.89 494.67 1482.26C494.67 1483.81 494.49 1485.67 494.28 1486.37C493.43 1489.20 491.62 1489.37 490.12 1486.75C489.62 1485.88 488.84 1484.72 488.38 1484.17C487.93 1483.62 486.69 1481.33 485.63 1479.08C483.80 1475.22 483.65 1475.00 482.72 1475.00C481.37 1475.00 480.99 1476.16 481.44 1478.87C481.80 1481.05 481.65 1481.90 480.84 1482.21C478.90 1482.95 477.32 1480.73 472.43 1470.41C472.15 1469.81 471.47 1468.98 470.93 1468.57C467.23 1465.80 466.29 1464.61 463.91 1459.67C462.64 1457.01 461.28 1454.50 460.90 1454.08C459.95 1453.04 458.89 1453.14 457.85 1454.37C456.42 1456.08 456.05 1457.08 455.50 1460.78C454.83 1465.29 453.87 1469.65 453.01 1472.08C452.64 1473.12 452.33 1474.34 452.33 1474.78C452.33 1475.86 451.18 1478.40 450.13 1479.65C449.17 1480.79 448.20 1480.93 447.04 1480.12C446.19 1479.53 446.19 1479.62 446.96 1474.71C447.18 1473.35 447.18 1471.61 446.99 1469.87C446.74 1467.75 446.79 1466.52 447.23 1464.17C447.96 1460.16 447.94 1460.01 446.45 1457.95C445.75 1456.97 444.52 1454.88 443.73 1453.32C442.37 1450.63 442.26 1450.19 441.82 1445.82C441.56 1443.26 441.34 1439.95 441.34 1438.47C441.33 1435.92 441.24 1435.59 439.69 1432.42C437.92 1428.79 437.15 1428.12 435.98 1429.19C435.55 1429.57 435.33 1430.21 435.33 1431.07C435.33 1431.79 435.19 1433.00 435.03 1433.77C434.86 1434.54 434.54 1436.29 434.33 1437.67C433.55 1442.62 432.92 1445.54 432.13 1447.81C431.69 1449.08 431.33 1450.62 431.33 1451.25C431.33 1452.90 430.81 1453.67 429.68 1453.67C428.86 1453.67 428.56 1453.39 427.64 1451.79C426.67 1450.08 426.55 1449.57 426.31 1445.88C426.17 1443.65 425.89 1440.26 425.70 1438.33C425.51 1436.41 425.13 1432.36 424.84 1429.33C424.56 1426.31 424.18 1422.97 423.99 1421.92C422.41 1412.68 422.35 1412.07 421.83 1400.33C421.24 1387.05 421.21 1383.57 421.69 1380.83C422.10 1378.48 421.77 1377.29 420.19 1375.42C418.60 1373.53 417.00 1374.35 417.00 1377.05C417.00 1381.08 414.58 1383.91 412.72 1382.06C412.15 1381.48 412.12 1380.76 412.27 1369.47C412.36 1362.89 412.41 1356.83 412.40 1356.00C412.38 1355.17 412.57 1353.15 412.83 1351.50C413.10 1349.85 413.39 1345.35 413.48 1341.50C413.75 1330.59 414.02 1324.66 414.36 1322.64C414.65 1320.95 415.07 1314.63 415.02 1312.74C415.01 1312.32 414.78 1311.54 414.50 1311.01C413.91 1309.86 413.86 1308.28 414.36 1306.66C414.84 1305.14 414.79 1295.46 414.30 1292.64C413.94 1290.61 413.97 1290.34 414.70 1288.81C415.56 1286.99 415.46 1289.21 415.81 1264.33C416.00 1250.23 416.22 1244.83 416.63 1243.42C416.81 1242.82 417.05 1238.69 417.17 1234.25C417.28 1229.80 417.54 1223.69 417.74 1220.67C417.94 1217.64 418.12 1212.39 418.14 1209.00C418.15 1205.61 418.27 1202.67 418.41 1202.46C418.87 1201.75 421.00 1187.89 421.00 1185.57C421.00 1182.76 421.52 1179.75 422.37 1177.63C422.70 1176.78 423.35 1174.21 423.81 1171.92C424.66 1167.66 425.43 1165.19 426.18 1164.38C426.53 1164.00 427.01 1163.99 428.89 1164.30C432.64 1164.93 435.05 1165.05 436.14 1164.65C436.70 1164.44 438.74 1164.13 440.67 1163.97C446.51 1163.46 450.43 1162.87 458.33 1161.30C464.47 1160.08 469.32 1158.29 472.88 1155.92C473.64 1155.41 474.34 1155.00 474.44 1155.00C474.67 1155.00 479.85 1151.62 481.05 1150.69C481.54 1150.31 482.04 1150.00 482.16 1150.00C482.29 1150.00 483.51 1149.02 484.89 1147.82C486.27 1146.61 487.57 1145.69 487.78 1145.76C487.99 1145.83 488.21 1146.26 488.27 1146.71C488.36 1147.53 490.75 1150.24 493.67 1152.83C495.26 1154.25 501.61 1160.85 506.32 1165.98C508.09 1167.90 509.67 1170.04 510.56 1171.71C511.95 1174.31 512.93 1175.59 515.33 1177.95C516.85 1179.44 520.00 1183.39 520.00 1183.80C520.00 1184.41 522.17 1187.53 524.19 1189.83C525.31 1191.12 526.78 1192.99 527.44 1194.00C528.11 1195.01 528.94 1196.21 529.30 1196.67C531.25 1199.20 537.06 1207.83 538.15 1209.83C538.85 1211.12 539.62 1212.39 539.85 1212.67C540.09 1212.94 541.09 1214.59 542.08 1216.33C543.07 1218.08 544.22 1220.02 544.63 1220.67C545.63 1222.23 548.35 1226.81 550.47 1230.50C551.42 1232.15 552.50 1233.95 552.88 1234.50C553.94 1236.03 556.27 1240.14 558.18 1243.83C559.13 1245.67 560.36 1247.92 560.92 1248.83C563.13 1252.44 564.74 1255.39 567.30 1260.50C568.77 1263.43 571.36 1268.56 573.07 1271.89C574.77 1275.22 576.50 1278.67 576.91 1279.55C579.14 1284.37 580.55 1287.23 582.47 1290.83C583.64 1293.03 585.60 1296.71 586.81 1299.00C590.02 1305.04 591.29 1307.42 593.31 1311.17C594.31 1313.00 595.66 1315.55 596.32 1316.83C597.65 1319.40 600.36 1324.17 601.52 1326.00C602.54 1327.62 606.00 1333.96 606.00 1334.22C606.00 1334.34 606.49 1335.20 607.08 1336.12C610.35 1341.21 610.94 1342.69 611.39 1346.77C611.81 1350.64 611.62 1351.33 610.17 1351.33C609.18 1351.33 608.96 1351.03 607.45 1347.50C605.49 1342.94 602.87 1339.33 601.50 1339.33C600.31 1339.33 600.00 1339.99 600.00 1342.52C600.00 1344.85 600.04 1344.98 601.78 1347.59C602.76 1349.06 603.91 1351.14 604.33 1352.21C605.17 1354.35 605.26 1354.57 607.48 1359.62C608.31 1361.52 609.14 1363.62 609.32 1364.29C610.21 1367.62 612.10 1378.44 612.13 1380.38C612.16 1382.36 612.28 1382.74 613.26 1383.96C613.87 1384.71 614.57 1385.91 614.82 1386.62C615.07 1387.32 616.05 1389.52 617.00 1391.50C618.07 1393.72 618.85 1395.88 619.05 1397.13C619.22 1398.25 619.50 1400.07 619.66 1401.17C619.83 1402.27 620.12 1404.09 620.32 1405.22C620.72 1407.53 620.43 1408.75 619.35 1409.32C618.05 1410.02 616.42 1408.42 614.90 1404.95C613.53 1401.84 612.17 1400.92 611.18 1402.43C610.77 1403.06 610.74 1403.57 611.03 1405.35C611.47 1408.03 611.63 1410.62 611.82 1417.93C611.96 1423.32 611.93 1423.74 611.32 1424.35C610.47 1425.20 609.79 1425.16 608.17 1424.16C606.46 1423.11 605.20 1423.11 604.15 1424.15C602.98 1425.32 603.06 1426.77 604.34 1427.72C605.41 1428.52 606.00 1430.05 606.00 1432.10C606.00 1432.80 606.14 1434.00 606.31 1434.77C606.48 1435.54 606.78 1437.07 606.98 1438.17C607.18 1439.27 607.62 1441.74 607.97 1443.67C608.79 1448.17 609.43 1454.36 609.16 1455.06C608.85 1455.87 608.01 1456.08 607.19 1455.55C606.79 1455.28 605.81 1453.57 604.99 1451.68C602.79 1446.64 601.30 1445.36 599.62 1447.04C598.95 1447.71 598.92 1447.97 599.14 1451.33C599.27 1453.50 599.21 1456.08 598.98 1457.87C598.77 1459.50 598.56 1462.06 598.52 1463.56C598.43 1466.72 597.84 1468.00 596.45 1468.00C595.56 1468.00 593.33 1466.02 593.33 1465.22C593.33 1465.00 592.95 1464.25 592.47 1463.56C591.74 1462.48 591.46 1462.31 590.56 1462.40L589.50 1462.50L589.56 1465.00C589.70 1470.81 589.65 1472.13 589.15 1474.91C588.86 1476.52 588.40 1479.17 588.13 1480.81C587.85 1482.44 587.47 1484.09 587.27 1484.47C587.07 1484.85 585.82 1486.30 584.50 1487.70L582.10 1490.22L581.85 1492.70C581.58 1495.43 581.29 1496.00 580.14 1496.00C579.22 1496.00 579.06 1495.74 577.73 1492.00C577.18 1490.44 576.18 1487.89 575.50 1486.33C574.83 1484.77 574.01 1482.75 573.68 1481.83C572.06 1477.35 571.19 1477.09 568.55 1480.27C566.93 1482.22 566.69 1483.24 566.29 1490.00C566.01 1494.87 565.85 1495.94 565.35 1496.45C564.40 1497.42 563.45 1496.87 562.37 1494.73C561.85 1493.68 561.31 1492.46 561.17 1492.00C560.84 1490.89 559.69 1489.67 558.98 1489.67C557.66 1489.67 557.55 1490.36 557.79 1497.76C557.98 1504.12 557.95 1504.95 557.42 1506.00C556.64 1507.55 555.48 1507.71 554.24 1506.41Z M372.00 1254.33C359.65 1253.59 351.20 1252.74 340.83 1251.20C332.83 1250.00 320.74 1247.73 316.67 1246.65C316.03 1246.48 313.03 1245.73 310.00 1244.97C301.41 1242.83 301.21 1242.77 289.50 1239.19C288.77 1238.96 287.74 1238.61 287.23 1238.39C286.71 1238.18 286.03 1238.00 285.71 1238.00C285.39 1238.00 284.99 1237.87 284.82 1237.72C284.64 1237.57 283.45 1237.11 282.17 1236.70C279.86 1235.97 278.16 1235.34 276.12 1234.45C275.54 1234.20 274.83 1234.00 274.55 1234.00C274.27 1234.00 273.96 1233.87 273.86 1233.70C273.76 1233.54 273.26 1233.31 272.75 1233.19C272.25 1233.08 270.71 1232.52 269.33 1231.95C267.96 1231.38 266.31 1230.70 265.67 1230.44C265.03 1230.17 264.20 1229.82 263.83 1229.66C263.47 1229.50 262.22 1228.98 261.07 1228.50C259.91 1228.03 257.89 1227.14 256.57 1226.53C255.25 1225.91 253.42 1225.08 252.50 1224.67C248.13 1222.72 233.07 1215.00 231.00 1213.65C230.72 1213.48 230.28 1213.23 230.00 1213.10C229.72 1212.97 228.41 1212.22 227.07 1211.43C225.74 1210.64 224.58 1210.00 224.51 1210.00C224.43 1210.00 223.72 1209.57 222.93 1209.04C222.15 1208.51 220.97 1207.79 220.33 1207.45C218.97 1206.71 218.42 1206.35 210.67 1201.23C202.62 1195.92 200.65 1194.54 194.51 1189.91C168.77 1170.53 147.37 1149.01 127.89 1122.91C123.11 1116.51 113.66 1102.48 111.56 1098.67C111.21 1098.02 110.49 1096.85 109.96 1096.07C109.43 1095.28 109.00 1094.57 109.00 1094.49C109.00 1094.35 106.26 1089.56 105.66 1088.67C105.48 1088.39 105.23 1087.94 105.11 1087.67C104.98 1087.39 104.14 1085.82 103.22 1084.17C101.41 1080.90 96.01 1070.18 94.36 1066.58C93.80 1065.35 92.89 1063.36 92.34 1062.18C91.80 1060.99 90.96 1059.08 90.49 1057.93C90.01 1056.78 89.40 1055.31 89.12 1054.67C88.85 1054.02 88.50 1053.20 88.35 1052.83C86.40 1048.11 85.99 1047.03 85.81 1046.25C85.69 1045.74 85.46 1045.24 85.30 1045.14C85.13 1045.04 85.00 1044.73 85.00 1044.45C85.00 1044.17 84.80 1043.46 84.55 1042.88C83.66 1040.84 83.03 1039.14 82.30 1036.83C81.89 1035.55 81.43 1034.36 81.28 1034.18C81.13 1034.01 81.00 1033.61 81.00 1033.29C81.00 1032.97 80.82 1032.29 80.61 1031.77C80.39 1031.26 80.04 1030.23 79.81 1029.50C76.23 1017.79 76.17 1017.59 74.03 1009.00C73.27 1005.98 72.52 1002.98 72.35 1002.33C70.79 996.43 68.15 981.45 66.80 970.83C65.38 959.67 64.02 939.46 64.02 929.50C64.02 919.54 65.38 899.33 66.80 888.17C68.15 877.55 70.79 862.57 72.35 856.67C72.52 856.02 73.27 853.02 74.03 850.00C76.17 841.41 76.23 841.21 79.81 829.50C80.04 828.77 80.39 827.74 80.61 827.23C80.82 826.71 81.00 826.03 81.00 825.71C81.00 825.39 81.13 824.99 81.28 824.82C81.43 824.64 81.89 823.45 82.30 822.17C83.03 819.86 83.66 818.16 84.55 816.12C84.80 815.54 85.00 814.83 85.00 814.55C85.00 814.27 85.13 813.96 85.30 813.86C85.46 813.76 85.69 813.26 85.81 812.75C85.92 812.25 86.48 810.71 87.05 809.33C87.62 807.96 88.30 806.31 88.56 805.67C88.83 805.02 89.18 804.20 89.34 803.83C89.50 803.47 90.02 802.22 90.49 801.07C90.97 799.92 91.80 798.01 92.34 796.82C92.89 795.64 93.80 793.65 94.36 792.42C96.79 787.11 103.98 773.09 105.35 771.00C105.52 770.73 105.77 770.27 105.90 770.00C106.03 769.73 106.78 768.41 107.57 767.07C108.36 765.74 109.00 764.58 109.00 764.51C109.00 764.43 109.43 763.72 109.96 762.93C110.49 762.15 111.21 760.98 111.56 760.33C113.66 756.52 123.11 742.49 127.89 736.09C135.89 725.37 144.16 715.46 152.16 707.01C170.79 687.33 188.58 672.36 210.67 657.77C218.42 652.65 218.97 652.29 220.33 651.55C220.97 651.21 222.15 650.49 222.93 649.96C223.72 649.43 224.43 649.00 224.51 649.00C224.65 649.00 229.44 646.26 230.33 645.66C230.61 645.48 231.06 645.23 231.33 645.11C231.61 644.98 233.18 644.14 234.83 643.22C237.99 641.47 249.66 635.60 252.50 634.33C253.42 633.92 255.25 633.09 256.57 632.47C257.89 631.86 259.91 630.97 261.07 630.49C262.22 630.01 263.69 629.40 264.33 629.12C264.97 628.85 265.80 628.50 266.17 628.35C270.89 626.40 271.97 625.99 272.75 625.81C273.26 625.69 273.76 625.46 273.86 625.30C273.96 625.13 274.27 625.00 274.55 625.00C274.83 625.00 275.54 624.80 276.12 624.55C277.72 623.85 279.65 623.11 281.56 622.47C283.66 621.76 284.07 621.99 284.66 624.26C285.27 626.57 285.88 628.76 286.95 632.50C287.48 634.33 288.16 636.73 288.46 637.83C288.76 638.93 289.39 641.18 289.86 642.83C290.93 646.58 291.66 649.20 291.99 650.50C292.13 651.05 293.08 654.35 294.09 657.83C295.11 661.32 296.49 666.19 297.17 668.67C297.85 671.14 298.75 674.37 299.18 675.83C299.60 677.30 300.50 680.52 301.18 683.00C301.86 685.48 303.05 689.75 303.83 692.50C304.61 695.25 305.32 697.80 305.42 698.17C305.52 698.53 306.37 701.61 307.32 705.00C308.27 708.39 309.25 711.92 309.49 712.83C309.96 714.61 311.45 719.93 313.82 728.33C314.62 731.18 316.13 736.57 317.18 740.33C318.22 744.09 319.19 747.39 319.34 747.66C319.79 748.49 318.87 749.71 315.45 752.81C311.19 756.67 301.57 766.30 297.98 770.30C296.43 772.02 295.02 773.59 294.83 773.80C289.23 779.98 278.38 794.60 272.76 803.52C271.60 805.38 267.09 812.90 266.89 813.33C266.77 813.61 266.34 814.36 265.94 815.00C265.00 816.51 258.12 830.19 256.88 833.00C254.40 838.61 253.27 841.28 252.53 843.25C252.24 844.03 251.76 845.30 251.47 846.08C251.18 846.86 250.75 847.95 250.52 848.50C249.98 849.80 249.63 850.82 247.64 856.83C245.19 864.29 243.86 868.87 242.51 874.50C242.21 875.78 241.75 877.66 241.51 878.67C237.02 897.10 234.72 921.85 235.61 942.27C236.19 955.53 237.22 964.78 239.53 977.67C240.57 983.43 242.83 993.10 244.55 999.17C245.72 1003.27 246.12 1004.58 246.51 1005.67C246.74 1006.31 247.24 1007.81 247.62 1009.00C248.82 1012.83 249.47 1014.65 251.49 1020.00C251.81 1020.82 252.26 1021.95 252.49 1022.50C252.73 1023.05 253.41 1024.70 254.01 1026.17C257.25 1034.14 263.93 1047.76 267.16 1053.00C267.56 1053.64 267.99 1054.39 268.11 1054.67C268.24 1054.94 268.64 1055.62 269.00 1056.17C269.36 1056.72 269.81 1057.47 270.00 1057.83C270.19 1058.20 270.64 1058.95 271.00 1059.50C271.36 1060.05 271.76 1060.72 271.89 1060.98C273.05 1063.39 283.01 1077.45 288.59 1084.54C298.19 1096.75 314.25 1112.81 326.46 1122.41C333.55 1127.99 347.61 1137.95 350.02 1139.11C350.28 1139.24 350.95 1139.64 351.50 1140.00C352.05 1140.36 352.80 1140.81 353.17 1141.00C353.53 1141.19 354.28 1141.64 354.83 1142.00C355.38 1142.36 356.06 1142.76 356.33 1142.89C356.61 1143.01 357.36 1143.44 358.00 1143.84C360.12 1145.15 364.43 1147.43 370.00 1150.20C375.37 1152.86 376.38 1153.34 380.50 1155.15C381.60 1155.64 382.95 1156.23 383.50 1156.48C384.05 1156.72 385.18 1157.18 386.00 1157.50C386.82 1157.82 387.95 1158.28 388.50 1158.51C389.05 1158.75 390.14 1159.18 390.92 1159.47C391.70 1159.76 392.97 1160.24 393.75 1160.54C396.48 1161.57 398.80 1162.37 402.00 1163.38C403.19 1163.76 404.69 1164.25 405.33 1164.48C407.70 1165.33 409.94 1166.00 410.40 1166.00C410.67 1166.00 411.24 1166.38 411.67 1166.84L412.46 1167.67L411.59 1170.59C410.74 1173.43 410.25 1175.47 409.79 1178.17C409.67 1178.90 409.29 1180.16 408.94 1180.96C408.11 1182.90 407.26 1187.87 407.51 1189.35C407.71 1190.59 407.68 1190.82 406.01 1200.50C404.41 1209.80 404.34 1210.55 404.68 1213.31C404.92 1215.19 404.88 1216.67 404.52 1219.16C404.25 1221.00 404.03 1224.52 404.02 1227.00C404.01 1229.48 403.92 1232.55 403.83 1233.83C403.73 1235.12 403.59 1238.64 403.50 1241.67C403.42 1244.69 403.20 1247.77 403.02 1248.50C402.83 1249.23 402.68 1250.69 402.67 1251.74C402.66 1254.76 402.78 1254.72 391.75 1254.85C385.47 1254.92 379.13 1254.75 372.00 1254.33Z M552.76 1208.08C552.20 1207.21 551.50 1205.98 551.22 1205.33C550.94 1204.69 550.10 1203.34 549.36 1202.33C548.62 1201.33 547.76 1200.05 547.46 1199.50C547.16 1198.95 546.42 1197.89 545.82 1197.14C545.21 1196.39 544.03 1194.78 543.19 1193.55C540.01 1188.90 539.16 1187.76 537.03 1185.29C535.82 1183.89 534.19 1181.57 533.41 1180.12C532.42 1178.28 531.12 1176.61 529.08 1174.55L526.17 1171.61L526.93 1170.99C527.35 1170.65 528.40 1170.27 529.26 1170.15C530.13 1170.04 531.58 1169.74 532.50 1169.49C533.42 1169.24 535.22 1168.79 536.50 1168.48C539.69 1167.73 544.83 1166.33 547.50 1165.50C548.23 1165.27 550.41 1164.60 552.33 1164.01C555.87 1162.92 557.60 1162.31 559.59 1161.47C560.20 1161.21 560.90 1161.00 561.15 1161.00C561.40 1161.00 562.04 1160.79 562.56 1160.53C563.43 1160.09 564.44 1159.69 567.83 1158.43C569.11 1157.96 569.92 1157.63 572.51 1156.52C573.15 1156.24 574.20 1155.79 574.84 1155.52C575.48 1155.24 576.50 1154.81 577.09 1154.55C579.38 1153.55 593.27 1146.60 595.17 1145.51C596.27 1144.87 597.39 1144.24 597.67 1144.11C598.10 1143.90 605.69 1139.36 607.48 1138.24C616.34 1132.66 631.07 1121.72 637.20 1116.17C637.41 1115.98 638.98 1114.57 640.70 1113.02C644.74 1109.39 654.31 1099.82 658.38 1095.33C667.18 1085.64 676.88 1072.83 683.61 1062.00C684.58 1060.44 685.51 1058.94 685.69 1058.67C686.63 1057.16 689.94 1051.31 690.51 1050.17C690.87 1049.43 691.34 1048.68 691.56 1048.50C691.77 1048.32 691.99 1047.88 692.06 1047.53C692.19 1046.76 693.00 1046.40 693.00 1047.12C693.00 1047.39 692.77 1047.84 692.50 1048.12C692.23 1048.39 692.00 1048.93 692.00 1049.31C692.00 1049.70 691.86 1050.27 691.68 1050.59C691.50 1050.91 691.04 1051.92 690.66 1052.83C690.28 1053.75 689.83 1054.80 689.66 1055.17C689.50 1055.53 688.98 1056.78 688.51 1057.93C688.03 1059.08 687.20 1060.99 686.66 1062.18C686.11 1063.36 685.20 1065.35 684.64 1066.58C682.21 1071.89 675.02 1085.91 673.65 1088.00C673.48 1088.27 673.23 1088.73 673.10 1089.00C672.97 1089.27 672.22 1090.59 671.43 1091.93C670.64 1093.26 670.00 1094.42 670.00 1094.49C670.00 1094.57 669.57 1095.28 669.04 1096.07C668.51 1096.85 667.79 1098.02 667.44 1098.67C665.34 1102.48 655.89 1116.51 651.11 1122.91C643.11 1133.63 634.84 1143.54 626.84 1151.99C608.20 1171.68 590.30 1186.74 568.33 1201.22C565.12 1203.34 561.86 1205.51 561.07 1206.04C560.29 1206.57 559.58 1207.00 559.50 1207.00C559.41 1207.00 558.36 1207.60 557.17 1208.33C555.97 1209.07 554.72 1209.67 554.38 1209.67C554.03 1209.67 553.36 1209.02 552.76 1208.08Z M424.06 1152.83C423.68 1152.34 423.27 1151.62 423.15 1151.22C423.04 1150.83 422.37 1149.15 421.67 1147.50C420.96 1145.85 420.15 1143.34 419.86 1141.92C419.55 1140.42 418.92 1138.67 418.36 1137.75C417.20 1135.86 416.85 1134.97 414.85 1128.72C413.36 1124.10 413.32 1123.85 413.53 1121.05C413.70 1118.79 413.59 1117.42 413.04 1114.67C412.65 1112.74 412.18 1110.42 412.01 1109.50C411.83 1108.58 411.44 1106.71 411.14 1105.33C409.74 1098.76 409.47 1089.05 410.54 1082.95C411.15 1079.46 411.62 1078.74 413.04 1079.11C413.90 1079.33 419.99 1078.78 421.75 1078.32C422.53 1078.12 424.07 1077.72 425.17 1077.44C426.27 1077.15 427.84 1076.73 428.67 1076.50C429.49 1076.27 431.14 1075.81 432.33 1075.49C435.49 1074.63 439.62 1073.24 444.15 1071.52C446.34 1070.68 448.26 1070.00 448.41 1070.00C448.56 1070.00 449.27 1069.63 449.99 1069.17C450.72 1068.71 452.25 1068.03 453.40 1067.64C454.56 1067.26 456.30 1066.62 457.28 1066.23C459.03 1065.53 459.07 1065.53 459.53 1066.16C459.79 1066.51 460.00 1067.11 460.00 1067.49C460.00 1068.33 461.27 1070.27 463.31 1072.52C464.77 1074.14 465.40 1075.37 468.85 1083.33C470.68 1087.57 471.17 1089.11 473.02 1096.63C475.44 1106.43 478.11 1116.04 479.88 1121.30C481.08 1124.85 481.40 1126.28 481.38 1127.91C481.35 1130.52 482.03 1132.82 483.21 1134.05L484.13 1135.00L482.98 1136.20C481.66 1137.57 478.89 1139.47 477.67 1139.84C477.21 1139.98 476.27 1140.45 475.59 1140.88C474.91 1141.31 473.78 1141.87 473.09 1142.12C472.40 1142.37 470.66 1143.05 469.23 1143.64C467.80 1144.22 464.88 1145.22 462.73 1145.85C460.59 1146.48 458.08 1147.21 457.17 1147.48C452.56 1148.83 449.96 1149.54 442.33 1151.52C441.14 1151.83 439.42 1152.32 438.50 1152.62C437.26 1153.03 435.48 1153.17 431.50 1153.18C428.57 1153.19 425.85 1153.32 425.46 1153.46C424.92 1153.66 424.60 1153.52 424.06 1152.83Z M409.21 1070.38C408.93 1070.07 408.15 1068.62 407.49 1067.16C406.82 1065.70 405.57 1063.08 404.70 1061.33C403.83 1059.59 402.92 1057.64 402.68 1057.00C402.13 1055.56 399.19 1048.65 398.34 1046.83C397.80 1045.66 397.26 1043.25 396.00 1036.33C395.82 1035.33 395.47 1033.45 395.22 1032.17C394.61 1029.00 395.02 1025.09 396.18 1023.11C397.35 1021.11 397.99 1020.84 400.33 1021.33C402.81 1021.86 403.28 1021.60 404.99 1018.73C406.45 1016.26 406.67 1014.70 406.00 1011.44C405.82 1010.56 405.35 1007.90 404.97 1005.53C404.58 1003.16 403.73 999.34 403.09 997.03C402.45 994.72 401.81 992.38 401.66 991.83C401.40 990.80 389.56 947.66 388.81 945.00C388.58 944.18 388.17 942.68 387.89 941.67C385.17 931.65 382.56 922.22 382.18 921.00C381.92 920.18 381.16 917.48 380.48 915.00C379.80 912.52 378.59 908.18 377.79 905.33C376.99 902.49 376.09 899.27 375.79 898.17C375.49 897.07 375.06 895.57 374.82 894.83C374.59 894.10 374.14 892.52 373.83 891.33C373.51 890.14 373.06 888.49 372.83 887.67C372.60 886.84 372.17 885.27 371.87 884.17C371.57 883.07 370.94 880.82 370.47 879.17C369.48 875.70 368.71 872.93 368.33 871.50C368.00 870.24 364.28 856.80 362.02 848.71C361.08 845.34 360.03 841.74 359.70 840.71C359.36 839.68 358.75 837.71 358.34 836.33C357.93 834.96 356.95 831.94 356.16 829.63C355.37 827.31 354.47 824.16 354.16 822.63C353.85 821.09 351.65 812.71 349.27 804.00C346.89 795.29 344.65 787.04 344.28 785.67C343.92 784.29 343.24 781.82 342.77 780.17C342.30 778.52 341.80 776.72 341.66 776.17C341.53 775.62 341.08 773.97 340.67 772.50C339.52 768.32 338.95 766.25 338.66 765.17C338.52 764.62 338.01 762.82 337.53 761.17C336.17 756.45 335.39 753.65 334.87 751.67C334.61 750.66 333.62 747.06 332.67 743.67C331.71 740.27 330.26 735.10 329.43 732.17C328.61 729.23 327.26 724.43 326.44 721.50C325.61 718.57 324.74 715.42 324.49 714.50C324.25 713.58 323.50 710.88 322.83 708.50C321.63 704.24 320.86 701.48 320.33 699.50C320.18 698.95 319.50 696.55 318.83 694.17C317.40 689.10 316.69 686.55 316.34 685.17C316.20 684.62 315.68 682.74 315.19 681.00C314.69 679.26 313.62 675.43 312.80 672.50C311.98 669.57 311.07 666.34 310.79 665.33C310.50 664.32 310.06 662.75 309.80 661.83C309.34 660.17 308.43 656.98 306.90 651.67C306.45 650.11 306.01 648.53 305.91 648.17C305.81 647.80 305.34 646.15 304.87 644.50C304.39 642.85 303.76 640.60 303.46 639.50C303.16 638.40 302.50 636.07 301.99 634.33C301.49 632.59 301.00 630.87 300.91 630.50C300.82 630.13 300.41 628.63 300.00 627.17C299.59 625.70 299.14 624.05 299.00 623.50C298.86 622.95 298.19 620.55 297.51 618.17C296.83 615.78 296.16 613.38 296.01 612.83C295.86 612.28 294.88 608.76 293.83 605.00C292.78 601.24 291.80 597.72 291.66 597.17C291.51 596.62 290.83 594.22 290.16 591.83C289.48 589.45 288.81 587.05 288.66 586.50C288.30 585.10 286.74 579.71 286.36 578.50C286.19 577.95 285.42 575.25 284.66 572.50C282.55 564.89 277.41 546.71 276.83 544.83C276.33 543.21 274.78 537.84 274.42 536.50C274.33 536.13 273.88 534.56 273.43 533.00C272.97 531.44 272.41 529.42 272.17 528.50C271.93 527.58 271.18 524.88 270.50 522.50C269.82 520.12 269.14 517.72 269.00 517.17C268.85 516.62 268.35 514.82 267.87 513.17C267.39 511.52 266.78 509.34 266.50 508.33C266.22 507.32 265.61 505.15 265.14 503.50C264.14 499.99 263.44 497.50 263.13 496.33C263.01 495.88 262.54 494.22 262.09 492.67C261.64 491.11 261.19 489.53 261.09 489.17C260.99 488.80 259.79 484.60 258.42 479.83C257.05 475.07 255.81 470.72 255.67 470.17C255.52 469.62 254.57 466.25 253.54 462.68C251.86 456.87 251.67 455.87 251.67 453.09C251.67 451.17 251.84 449.57 252.13 448.91C253.02 446.85 258.32 442.55 261.00 441.72C263.08 441.08 266.17 440.89 267.50 441.33C268.19 441.56 269.33 442.27 270.04 442.91C271.33 444.07 273.67 447.56 273.67 448.32C273.67 448.71 275.39 452.95 276.00 454.06C277.21 456.26 279.52 463.14 280.23 466.67C282.44 477.64 283.79 483.61 285.18 488.50C286.89 494.54 287.96 498.37 288.33 499.83C288.66 501.11 292.19 513.94 292.85 516.25C293.12 517.21 293.59 518.86 293.88 519.91C294.17 520.97 294.60 522.51 294.83 523.33C295.06 524.16 295.51 525.81 295.83 527.00C296.15 528.19 296.60 529.84 296.83 530.67C297.06 531.49 297.50 533.07 297.79 534.17C298.09 535.27 298.99 538.49 299.79 541.33C300.59 544.18 301.32 546.80 301.42 547.17C302.65 551.87 309.58 576.60 312.53 586.83C313.01 588.48 313.52 590.28 313.66 590.83C313.80 591.38 314.26 593.03 314.67 594.50C315.08 595.97 315.53 597.62 315.67 598.17C315.81 598.72 316.48 601.12 317.15 603.50C317.83 605.88 318.60 608.66 318.87 609.67C319.14 610.68 319.49 611.95 319.64 612.50C320.24 614.60 324.75 630.88 325.01 631.83C325.16 632.38 325.83 634.78 326.51 637.17C327.19 639.55 327.86 641.95 328.00 642.50C328.15 643.05 328.65 644.85 329.13 646.50C329.61 648.15 330.24 650.40 330.54 651.50C330.83 652.60 331.29 654.18 331.54 655.00C332.21 657.14 334.34 664.63 335.00 667.17C335.14 667.72 335.81 670.12 336.49 672.50C337.17 674.88 337.84 677.28 337.99 677.83C338.14 678.38 339.34 682.73 340.67 687.50C341.99 692.27 343.15 696.47 343.25 696.83C343.34 697.20 344.08 699.82 344.88 702.67C345.68 705.51 346.57 708.73 346.87 709.83C347.17 710.93 347.53 712.21 347.68 712.67C347.83 713.12 348.26 714.62 348.64 716.00C349.02 717.38 350.07 721.12 350.98 724.33C353.56 733.48 356.16 742.76 357.51 747.67C358.19 750.14 359.41 754.49 360.21 757.33C361.01 760.18 361.91 763.40 362.21 764.50C362.51 765.60 363.17 767.93 363.68 769.67C364.18 771.41 364.67 773.13 364.76 773.50C364.85 773.87 365.26 775.37 365.67 776.83C366.08 778.30 366.53 779.95 366.67 780.50C366.81 781.05 367.26 782.70 367.67 784.17C368.08 785.63 368.53 787.28 368.67 787.83C368.81 788.38 369.93 792.43 371.16 796.83C372.39 801.23 373.52 805.28 373.66 805.83C375.08 811.23 378.13 822.10 378.52 823.09C378.78 823.78 379.00 824.71 379.00 825.14C379.00 825.58 379.45 826.89 380.00 828.05C380.55 829.22 381.00 830.69 381.00 831.32C381.00 831.96 381.21 833.08 381.47 833.82C381.72 834.56 382.42 836.89 383.01 839.00C383.60 841.11 384.27 843.51 384.50 844.33C384.73 845.16 385.18 846.81 385.50 848.00C385.82 849.19 386.27 850.84 386.50 851.67C386.73 852.49 387.16 854.07 387.46 855.17C387.76 856.27 388.45 858.74 388.98 860.67C389.52 862.59 390.26 865.29 390.62 866.67C391.81 871.20 395.36 884.15 395.64 885.00C395.80 885.46 396.18 886.81 396.50 888.00C396.82 889.19 397.27 890.84 397.50 891.67C397.73 892.49 398.16 894.07 398.46 895.17C398.76 896.27 399.39 898.52 399.87 900.17C400.35 901.82 400.85 903.62 400.99 904.17C401.14 904.72 402.04 907.94 402.99 911.33C404.88 918.01 407.09 925.97 411.34 941.33C412.83 946.74 414.29 951.99 414.56 953.00C414.84 954.01 415.19 955.28 415.33 955.83C415.47 956.38 415.92 958.03 416.33 959.50C416.74 960.97 417.20 962.62 417.34 963.17C417.48 963.72 417.99 965.52 418.46 967.17C418.94 968.82 419.57 971.07 419.88 972.17C420.18 973.27 420.84 975.59 421.34 977.33C421.85 979.07 422.82 982.52 423.50 985.00C424.17 987.48 424.92 990.10 425.16 990.83C425.64 992.28 425.90 994.33 426.17 998.50C426.37 1001.73 427.17 1003.51 430.97 1009.22C433.43 1012.91 435.07 1014.67 436.06 1014.67C436.30 1014.67 437.24 1014.37 438.16 1014.02C439.08 1013.66 440.25 1013.28 440.75 1013.18C441.38 1013.05 441.85 1012.61 442.25 1011.77C442.99 1010.24 443.79 1009.70 444.58 1010.20C445.25 1010.62 445.25 1010.62 448.02 1016.83C450.34 1022.06 450.50 1022.55 451.00 1025.83C451.20 1027.12 451.51 1029.07 451.69 1030.17C451.88 1031.27 452.24 1033.74 452.51 1035.67C453.01 1039.31 453.37 1041.68 454.01 1045.33C454.23 1046.58 454.30 1048.59 454.17 1050.06C453.93 1052.94 454.22 1053.82 455.97 1055.48L457.00 1056.46L456.25 1057.27C455.30 1058.29 451.81 1061.00 451.44 1061.00C451.28 1061.00 450.63 1061.35 449.99 1061.79C449.01 1062.46 445.11 1063.66 435.67 1066.23C434.66 1066.50 433.16 1066.92 432.33 1067.16C430.85 1067.59 428.43 1068.28 425.17 1069.19C421.64 1070.19 418.23 1070.69 414.06 1070.82C410.28 1070.94 409.67 1070.89 409.21 1070.38Z M700.22 835.44C700.10 835.32 700.00 834.89 700.00 834.49C700.00 834.08 699.77 833.56 699.50 833.33C699.23 833.11 699.00 832.76 699.00 832.56C699.00 832.18 692.11 818.30 690.94 816.33C690.56 815.69 689.89 814.49 689.44 813.67C689.00 812.84 688.49 811.94 688.32 811.67C688.15 811.39 687.17 809.74 686.14 808.00C681.09 799.47 674.06 789.36 667.71 781.50C654.42 765.04 639.85 750.91 623.50 738.63C618.35 734.76 610.67 729.50 606.27 726.84C605.20 726.19 600.18 723.16 599.51 722.76C599.14 722.54 598.53 722.20 598.17 722.01C597.80 721.81 596.60 721.14 595.50 720.53C590.85 717.91 577.27 711.26 573.33 709.67C572.32 709.26 571.05 708.73 570.50 708.49C569.95 708.26 568.82 707.81 568.00 707.50C567.18 707.19 566.21 706.78 565.86 706.59C565.50 706.40 564.83 706.13 564.36 705.98C563.89 705.82 562.00 705.16 560.17 704.49C558.33 703.83 556.38 703.16 555.83 703.00C555.28 702.85 554.31 702.54 553.67 702.32C553.02 702.09 551.98 701.72 551.33 701.50C549.62 700.90 544.42 699.40 541.00 698.52C539.81 698.22 538.14 697.75 537.29 697.48C536.44 697.22 535.48 697.00 535.15 697.00C534.83 697.00 533.80 696.79 532.86 696.53C528.80 695.39 519.41 693.64 511.50 692.53C493.21 689.98 471.61 689.60 453.33 691.52C438.18 693.11 425.61 695.52 411.33 699.56C407.36 700.68 397.49 703.91 394.67 705.01C393.66 705.40 392.46 705.84 392.00 705.99C391.54 706.13 390.79 706.41 390.33 706.59C389.88 706.78 388.82 707.19 388.00 707.51C387.18 707.82 386.01 708.29 385.42 708.55C384.83 708.81 383.82 709.24 383.18 709.52C380.49 710.67 379.69 711.03 376.83 712.35C375.18 713.11 372.03 714.63 369.83 715.73C364.60 718.35 364.05 718.51 363.69 717.56C363.42 716.88 362.16 712.51 360.88 707.83C360.58 706.73 359.94 704.48 359.47 702.83C358.47 699.35 357.70 696.58 357.33 695.17C357.19 694.62 356.30 691.39 355.35 688.00C352.28 677.05 349.27 666.19 349.01 665.17C348.87 664.62 347.97 661.47 347.00 658.17C346.04 654.87 345.14 651.72 345.01 651.17C344.74 650.08 342.41 641.88 341.09 637.33C340.64 635.77 340.15 634.05 340.00 633.50C339.86 632.95 338.73 628.90 337.51 624.50C336.28 620.10 334.92 615.23 334.49 613.67C334.05 612.11 333.60 610.51 333.49 610.12C333.37 609.73 333.43 609.31 333.61 609.20C334.58 608.60 345.53 606.99 356.67 605.82C363.01 605.14 383.53 604.02 389.50 604.02C399.46 604.02 419.67 605.38 430.83 606.80C441.45 608.15 456.43 610.79 462.33 612.35C462.97 612.52 465.97 613.27 469.00 614.03C477.59 616.17 477.79 616.23 489.50 619.81C490.23 620.04 491.26 620.39 491.77 620.61C492.29 620.82 492.97 621.00 493.29 621.00C493.61 621.00 494.01 621.13 494.18 621.28C494.36 621.43 495.55 621.89 496.83 622.30C499.14 623.03 500.84 623.66 502.88 624.55C503.46 624.80 504.17 625.00 504.45 625.00C504.73 625.00 505.04 625.13 505.14 625.30C505.24 625.46 505.74 625.69 506.25 625.81C506.75 625.92 508.29 626.48 509.67 627.05C511.04 627.62 512.69 628.30 513.33 628.56C513.98 628.83 514.80 629.18 515.17 629.34C515.53 629.50 516.78 630.02 517.93 630.50C519.09 630.97 521.11 631.86 522.43 632.47C523.75 633.09 525.58 633.92 526.50 634.33C530.87 636.28 545.93 644.00 548.00 645.35C548.27 645.52 548.73 645.77 549.00 645.90C549.27 646.03 550.59 646.78 551.93 647.57C553.26 648.36 554.42 649.00 554.49 649.00C554.57 649.00 555.28 649.43 556.07 649.96C556.85 650.49 558.02 651.21 558.67 651.55C560.03 652.29 560.58 652.65 568.33 657.77C576.38 663.08 578.35 664.46 584.49 669.09C610.23 688.47 631.63 709.99 651.11 736.09C655.89 742.49 665.34 756.52 667.44 760.33C667.79 760.98 668.51 762.15 669.04 762.93C669.57 763.72 670.00 764.43 670.00 764.51C670.00 764.65 672.74 769.44 673.34 770.33C673.52 770.61 673.77 771.06 673.89 771.33C674.02 771.61 674.86 773.18 675.78 774.83C677.59 778.10 682.99 788.82 684.64 792.42C685.20 793.65 686.11 795.64 686.66 796.82C687.20 798.01 688.04 799.92 688.51 801.07C688.99 802.22 689.60 803.69 689.88 804.33C690.15 804.98 690.50 805.80 690.65 806.17C692.60 810.89 693.01 811.97 693.19 812.75C693.31 813.26 693.54 813.76 693.70 813.86C693.87 813.96 694.00 814.27 694.00 814.55C694.00 814.83 694.20 815.54 694.45 816.12C695.42 818.36 695.75 819.25 696.53 821.66C696.97 823.04 697.47 824.47 697.63 824.83C697.80 825.20 698.26 826.55 698.65 827.83C699.05 829.12 699.50 830.47 699.66 830.83C700.07 831.82 701.00 834.90 701.00 835.31C701.00 835.71 700.56 835.78 700.22 835.44Z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:center;background-size:100% auto}
/* —— 修正记录页（手机）—— */
html.mob .phead.mb-rvh .phead-r{display:flex!important;position:static!important}
html.mob .phead.mb-rvh .phead-r .btn{margin:0!important;min-width:58px!important;padding:0 14px!important;white-space:nowrap;font-size:12px!important}
html.mob .req-grid.mb-rq{display:block!important}
html.mob .req-grid.mb-rq .req-side,html.mob .req-grid.mb-rq .req-side-in{display:block!important;height:auto!important;max-height:none!important;position:static!important}
html.mob section.panel.mb-rqp{display:block!important;margin:0!important;border-radius:0!important;min-height:calc(100dvh - 146px);height:auto!important;max-height:none!important;overflow:visible!important}
html.mob section.panel.mb-rqp.mb-hide{display:none!important}
html.mob section.panel.mb-rqp > .panel-h{display:none!important}
html.mob section.panel.mb-rqp > .panel-b{display:block!important;height:auto!important;max-height:none!important;overflow:visible!important;padding:14px 16px 22px!important}
html.mob section.panel.mb-rqp .fit-b,html.mob section.panel.mb-rqp .fit-b > div{display:block!important;height:auto!important;max-height:none!important;overflow:visible!important;flex:none!important}
/* 新建修正单：栏位名在上、输入框整行，跟画面两边对齐 */
html.mob .mb-rqp .mform{margin:0 4px 0 5px!important;padding:0!important;width:auto!important}
html.mob .mb-rqp .mform .frow{display:block!important;margin:0 0 14px!important}
html.mob .mb-rqp .mform .frow > label{display:block;font-size:12px;color:#535353;opacity:.75;margin:0 0 4px;width:auto!important;height:auto!important;line-height:1.5}
html.mob .mb-rqp .mform .frow > div{display:block!important;width:auto!important;padding:0!important;margin:0!important}
html.mob .mb-rqp .mform select,html.mob .mb-rqp .mform input[type=text],html.mob .mb-rqp .mform textarea{width:100%!important;box-sizing:border-box!important;margin:0!important;font-size:14px!important}
html.mob .mb-rqp .mform .radio-g{flex-wrap:wrap;gap:6px 14px}
html.mob .mb-rqp .mform .hint{font-size:12px!important;line-height:1.6;margin-top:6px}
html.mob .mb-rqp .acts{display:flex!important;justify-content:center!important;margin:22px 0 4px!important}
html.mob .mb-rqp .acts .btn{margin:0!important;height:44px!important}
/* 清单上面的工具：筛选／搜索整行，说明小字 */
html.mob .mb-rqp .mb-tools{margin:0 6px 14px 2px}
html.mob .mb-rqp .mb-tools select,html.mob .mb-rqp .mb-tools input{display:block;width:100%!important;box-sizing:border-box!important;margin:0!important;appearance:none;-webkit-appearance:none;border:0!important;border-radius:12px!important;padding:8px 26px 8px 12px!important;height:auto!important;font:inherit;font-size:13px!important;color:#000;background:#f1e9e8!important;box-shadow:none!important}
html.mob .mb-rqp .mb-tools select{background:#f1e9e8 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='6'%3E%3Cpath d='M0 0h8L4 6z'/%3E%3C/svg%3E") no-repeat right 12px center!important}
html.mob .mb-rqp .mb-tools > div{width:auto!important}
html.mob .mb-rqp .mb-tools .mb-tip{font-size:11px;color:#535353;opacity:.75;line-height:1.6;margin:8px 2px 0}
/* 清单：一个白框，里面一笔三行（跟商品页的记录同一种） */
html.mob .mb-rqp .tw{overflow:visible!important;width:auto!important}
html.mob .mb-rqp table.t{display:none!important}
html.mob .mb-rqp .mb-rl{background:#fff;margin:0 6px 0 2px;padding:6px 14px 10px;box-shadow:0 0 0 1.5px #dacbcb,4px 4px 0 0 #e9dedd}
html.mob .mb-rqp .mb-ri{display:flex;gap:10px;align-items:flex-start;padding:12px 0;border-bottom:1px dotted #e3d3d3}
html.mob .mb-rqp .mb-ri:last-child{border-bottom:0;padding-bottom:4px}
html.mob .mb-rqp .mb-ri > input[type=checkbox]{flex:none;width:18px;height:18px;margin:1px 0 0}
html.mob .mb-rqp .mb-rc{flex:1;min-width:0}
html.mob .mb-rqp .mb-rh{display:flex;justify-content:space-between;gap:10px;font-size:12px;color:#535353;opacity:.75}
html.mob .mb-rqp .mb-rh b{font-weight:400;color:#000;opacity:1;white-space:nowrap}
html.mob .mb-rqp .mb-rb{font-size:13px;line-height:1.6;margin:4px 0 0;word-break:break-all}
html.mob .mb-rqp .mb-rb2{font-size:13px;line-height:1.6;margin:2px 0 0;word-break:break-all;color:#535353}
html.mob .mb-rqp .mb-rf{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12px;color:#535353;opacity:.75;margin-top:2px}
html.mob .mb-rqp .mb-rf .mb-rpg{margin-left:auto;display:inline-flex;align-items:center;gap:8px;white-space:nowrap;color:#000}
html.mob .mb-rqp .mb-rpg span{cursor:pointer;padding:0 2px}
html.mob .mb-rqp .mb-rpg .dim{color:#bbb;cursor:default}
html.mob .mb-rqp .mb-rpg b{font-weight:400}
html.mob section.panel.mb-rqp .pager,html.mob section.panel.mb-rqp .fit-b .pager.fit{display:none!important}
html.mob .mb-rqp .mb-none{font-size:13px;color:#535353;opacity:.75;text-align:center;padding:40px 0}
html.mob .mb-rqp .mb-btm{display:flex;justify-content:center;padding:22px 0 6px}
html.mob .mb-rqp .mb-btm .btn{min-width:58px!important;padding:0 16px!important;white-space:nowrap}
html.mob .mb-rqp .mb-btm .btn:disabled{opacity:.45}

html.mob section.panel.mb-rqp .fit-b.mb-src{display:none!important}
html.mob section.panel.mb-rqp .tw{display:none!important}
html.mob .mb-rqp .empty{font-size:13px;color:#535353;text-align:center;padding:40px 0}
/* —— 档案总览（手机）—— */
html.mob .phead.mb-rvh .mb-pa{font-size:13px;cursor:pointer;white-space:nowrap}
html.mob .phead.mb-rvh .mb-pa.done,html.mob .mb-flc .mb-pa.done{color:var(--berry,#9c555d)}
html.mob .phead.mb-flh{display:none!important}
html.mob #main > .mb-flc{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0;padding:22px 20px 0;font-size:12px;background:#fbf7f6}
html.mob #main > .mb-flc .mb-cr{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
html.mob #main > .mb-flc .mb-cr u{text-decoration:underline;text-underline-offset:3px}
html.mob #main > .mb-flc .mb-pa{font-size:13px;cursor:pointer;white-space:nowrap;flex:none}
html.mob #main > .mb-pacts.mb-fla{justify-content:flex-start;gap:14px}
html.mob #main > .mb-pacts.mb-fla.mb-5{justify-content:space-between;gap:0;padding-left:16px;padding-right:16px;font-size:11px}
html.mob #main > .mb-pacts.mb-fla.mb-t{background:transparent;padding:0 12px 12px}
html.mob .split.mb-fl{display:block!important}
html.mob .split.mb-fl > .tree{display:block!important;position:static!important;max-height:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:#fbf7f6!important;margin:0!important;min-height:calc(100dvh - 97px)}
html.mob .split.mb-fl > .viewer{margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:#fbf7f6!important;min-height:calc(100dvh - 86px)}
html.mob .split.mb-fl.mb-file > .tree{display:none!important}
html.mob .split.mb-fl.mb-tree > .viewer{display:none!important}
/* 搜索、当前文件夹 */
html.mob .split.mb-fl .tree-h{padding:14px 16px 0!important;border:0!important}
html.mob .split.mb-fl .tree-h input{display:block;width:100%!important;box-sizing:border-box!important;margin:0!important;appearance:none;-webkit-appearance:none;border:0!important;border-radius:12px!important;padding:8px 12px!important;height:auto!important;font:inherit;font-size:13px!important;color:#000;background:#f1e9e8!important;box-shadow:none!important}
html.mob .split.mb-fl .tree-tools{display:block!important;padding:10px 18px 6px!important;border:0!important}
html.mob .split.mb-fl .tree-tools .btn,html.mob .split.mb-fl .tree-tools .cur{display:none!important}
html.mob .split.mb-fl .tree-tools .mb-cur{font-size:11px;color:#535353;opacity:.75;line-height:1.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* 清单：一行够手指点 */
html.mob .split.mb-fl .tree-list{overflow:visible!important;padding:0 8px 24px!important}
html.mob .split.mb-fl .node{padding:11px 12px 11px calc(12px + var(--d,0) * 16px)!important;font-size:14px!important;line-height:1.5}
html.mob .split.mb-fl .node .tw-i{width:16px}
html.mob .split.mb-fl .node.flat{padding:9px 12px!important}
/* 打开的文件 */
html.mob .split.mb-fl > .viewer .fv-h{padding:16px 20px 10px!important}
html.mob .split.mb-fl > .viewer .fv-path{display:none!important}
html.mob .split.mb-fl > .viewer .mb-fname{font-size:15px;font-weight:600;line-height:1.5;word-break:break-all}
html.mob .split.mb-fl > .viewer .fv-meta{margin-top:2px}
html.mob .split.mb-fl > .viewer .fv-acts{padding:0 20px!important;border-bottom:1px solid #e3d3d3!important;gap:0!important}
html.mob .split.mb-fl > .viewer .fv-acts > .btn{display:none!important}
html.mob .split.mb-fl > .viewer .fv-acts > :not(.btn){margin:0 0 10px}
html.mob .split.mb-fl > .viewer .fv-b{padding:16px 20px 32px!important;overflow-x:auto}
html.mob .split.mb-fl > .viewer .fv-b img{max-width:100%;height:auto}
html.mob .split.mb-fl > .viewer .fv-b .md h1{font-size:18px!important;line-height:1.5}
html.mob .split.mb-fl > .viewer .fv-b a.path code{word-break:break-all;white-space:normal}
html.mob .split.mb-fl .node.on .tw-i{color:#535353!important}
/* 文件内容：每个小节一个带标签的框（跟人工审核页的框同一种） */
html.mob .split.mb-fl > .viewer .fv-b{padding:16px 16px 36px!important}
html.mob .split.mb-fl > .viewer .fv-b .md{font-size:13px!important;line-height:1.7!important}
html.mob .split.mb-fl > .viewer .fv-b .md > h1{margin:0 4px 8px!important}
html.mob .split.mb-fl > .viewer .fv-b .md > p{margin:6px 4px!important;color:#535353}
html.mob .split.mb-fl > .viewer .md .ws-win{display:block!important;width:auto!important;max-width:none!important;box-sizing:border-box!important;margin:26px 6px 0 2px!important;padding:22px 14px 12px!important}
html.mob .split.mb-fl > .viewer .md .ws-win > .ws-win-t + *{margin-top:0!important}
html.mob .split.mb-fl > .viewer .md .ws-win > :last-child{margin-bottom:0!important}
html.mob .split.mb-fl > .viewer .md .ws-win h3{font-size:13px!important;margin:16px 0 6px!important}
html.mob .split.mb-fl > .viewer .md .ws-win ul,html.mob .split.mb-fl > .viewer .md .ws-win ol{margin:6px 0 6px 18px!important}
html.mob .split.mb-fl > .viewer .md .ws-win li{margin:4px 0!important}
html.mob .split.mb-fl > .viewer .md table{display:block;max-width:100%;overflow-x:auto;font-size:12px!important;min-width:0!important}
html.mob .split.mb-fl > .viewer .md pre{font-size:12px!important}
/* 打开文件时：最上面（档案总览 / 文件夹、档名、大小日期）跟顶栏同一个底色，下面内容才是浅色那一块 */
html.mob #main > .mb-flc{background:transparent!important;padding:10px 12px 0!important}
html.mob #main > .mb-pacts.mb-fla{background:transparent!important;padding:12px 12px 0!important}
html.mob #main > .mb-pacts.mb-fla.mb-t{padding:0 12px 12px!important}
html.mob .split.mb-fl > .viewer{background:transparent!important;min-height:0!important}
html.mob .split.mb-fl > .viewer .fv-h{padding:12px 12px 12px!important}
html.mob .split.mb-fl > .viewer .fv-acts{border-bottom:0!important;padding:0 12px!important}
html.mob .split.mb-fl > .viewer .fv-b{background:#fbf7f6;min-height:calc(100dvh - 150px);box-sizing:border-box}
/* —— 系列管理（手机）：三层——系列列表 → 系列商品 → 用词分配表 —— */
html.mob .phead.mb-rvh .phead-r{display:flex!important;position:static!important}
html.mob .phead.mb-rvh .phead-r .btn{margin:0!important;min-width:58px!important;padding:0 14px!important;white-space:nowrap;font-size:12px!important}
html.mob .qgrid.mb-sr{display:block!important}
html.mob .qgrid.mb-sr .qlist,html.mob .qgrid.mb-sr .qmain > section.panel{display:block!important;position:static!important;width:auto!important;max-height:none!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:#fbf7f6!important;min-height:calc(100dvh - 97px)}
html.mob .qgrid.mb-sr .qmain{display:block!important;width:auto!important}
html.mob .qgrid.mb-sr.mb-l1 .qmain,html.mob .qgrid.mb-sr.mb-l2 .qlist,html.mob .qgrid.mb-sr.mb-l3 .qlist{display:none!important}
html.mob .qgrid.mb-sr .qmain > section.panel.mb-hide{display:none!important}
html.mob .qgrid.mb-sr .qmain > section.panel > .panel-h,html.mob .qgrid.mb-sr .qlist > .panel-h{display:none!important}
/* 第一层：系列列表 */
html.mob .qgrid.mb-sr .qlist > div{padding:8px 8px 24px}
html.mob .qgrid.mb-sr .qlist .q-i{padding:13px 14px!important;border-bottom:1px dotted #e3d3d3!important;border-radius:0!important;background:none!important;color:#000!important;display:flex;align-items:baseline;justify-content:space-between;gap:12px}
html.mob .qgrid.mb-sr .qlist .q-i b{font-size:14px!important;font-weight:400!important;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html.mob .qgrid.mb-sr .qlist .q-i small{font-size:11px!important;color:#535353!important;opacity:.75;white-space:nowrap;flex:none}
/* 第二、三层最上面：跟顶栏同一个底色 */
html.mob #main > .mb-srh{padding:12px 12px 12px}
html.mob #main > .mb-srh .mb-fname{font-size:15px;font-weight:600;line-height:1.5;word-break:break-all}
html.mob #main > .mb-srh .mb-meta{font-size:11px;color:#535353;opacity:.75;line-height:1.6;margin-top:2px}
html.mob #main > .mb-flc .mb-cr u{cursor:pointer}
html.mob #main > .mb-pacts.mb-sra{justify-content:flex-start;gap:18px;background:transparent;padding:0 12px 12px;font-size:12px}
/* 第二层：系列商品 */
html.mob .qgrid.mb-sr .qmain > section.panel > .panel-b{display:block!important;height:auto!important;max-height:none!important;overflow:visible!important;padding:16px 16px 28px!important}
html.mob .qgrid.mb-sr .sr-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:8px!important}
html.mob .qgrid.mb-sr .sr-c{background:#fff;border:0!important;box-shadow:0 0 0 1.5px #dacbcb;padding:9px 12px!important;font-size:13px!important}
html.mob .qgrid.mb-sr .sr-c .lk{font-weight:400!important;text-decoration:none!important;color:#000!important}
html.mob .qgrid.mb-sr .sr-c .muted{font-size:11px!important}
/* 第三层：用词分配表——一个商品一个带标签的框，栏位名在上 */
html.mob .qgrid.mb-sr .tw{overflow:visible!important;margin:0!important;width:auto!important}
html.mob .qgrid.mb-sr table.sr-plan,html.mob .qgrid.mb-sr table.sr-plan tbody{display:block!important;width:auto!important;min-width:0!important}
html.mob .qgrid.mb-sr table.sr-plan thead,html.mob .qgrid.mb-sr table.sr-plan colgroup{display:none!important}
html.mob .qgrid.mb-sr table.sr-plan tr{display:block!important;position:relative;background:#fff!important;margin:30px 6px 0 2px;padding:22px 14px 14px;box-shadow:0 0 0 1.5px #dacbcb,4px 4px 0 0 #e9dedd}
html.mob .qgrid.mb-sr table.sr-plan tr:first-child{margin-top:20px}
html.mob .qgrid.mb-sr table.sr-plan td{display:block!important;width:auto!important;padding:0!important;border:0!important;background:none!important}
html.mob .qgrid.mb-sr table.sr-plan td:first-child > a.lk{position:absolute;top:-16px;left:12px;padding:3px 12px;background:#f1e9e8;color:#000!important;box-shadow:0 0 0 1.5px #dacbcb;letter-spacing:.04em;font-size:12px;font-weight:400!important;text-decoration:none!important;max-width:calc(100% - 48px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html.mob .qgrid.mb-sr table.sr-plan td:first-child > a.lk::before{content:"▶ ";font-size:10px}
html.mob .qgrid.mb-sr table.sr-plan td:first-child .muted{font-size:11px!important}
html.mob .qgrid.mb-sr table.sr-plan td:nth-child(n+2)::before{display:block;font-size:12px;color:#535353;opacity:.75;margin:12px 0 4px;line-height:1.5}
html.mob .qgrid.mb-sr table.sr-plan td:nth-child(2)::before{content:"主打肌印象"}
html.mob .qgrid.mb-sr table.sr-plan td:nth-child(3)::before{content:"标题第一区块"}
html.mob .qgrid.mb-sr table.sr-plan td:nth-child(4)::before{content:"【特徴】・【ポイント】"}
html.mob .qgrid.mb-sr table.sr-plan select{display:block;width:100%!important;box-sizing:border-box!important;margin:0!important;font-size:13px!important}
html.mob .qgrid.mb-sr table.sr-plan .wd-c{display:flex!important;flex-wrap:wrap;align-items:center;gap:8px 16px}
html.mob .qgrid.mb-sr table.sr-plan .wd-c label.chk{font-size:13px;white-space:nowrap;margin:0!important}
html.mob .qgrid.mb-sr .mb-btm{display:flex;justify-content:center;padding:26px 0 6px}
html.mob .qgrid.mb-sr .mb-btm .btn{min-width:58px!important;padding:0 16px!important;white-space:nowrap}
html.mob .qgrid.mb-sr .mb-btm .btn:disabled{opacity:.45}

/* 第二层：跟商品管理页一样 */
html.mob #main > .mb-srh.mb-big{padding:8px 12px 10px}
html.mob #main > .mb-srh.mb-big .mb-fname{font-size:22px;font-weight:400;line-height:1.4;color:#000}
html.mob #main > .mb-pacts.mb-sra{font-size:11.5px;padding:2px 12px 12px}
html.mob #main > .mb.mb-srl > .mb-lower{min-height:calc(100dvh - 190px);margin-bottom:0}
html.mob .qgrid.mb-sr.mb-l2{display:none!important}

/* 第二层的两颗按钮：跟左上「系列管理」同一排，靠右，不另外占一排 */
html.mob #main > .mb-flc > .mb-srb{display:flex;gap:12px;flex:none;font-size:11.5px;white-space:nowrap}
html.mob #main > .mb-flc > .mb-srb span{cursor:pointer}
html.mob #main > .mb-flc > .mb-srb span.mb-off{opacity:.45;pointer-events:none}
html.mob #main > .mb.mb-srl > .mb-lower{min-height:calc(100dvh - 160px)}
/* —— 系列管理第一层：一个系列一张卡（跟商品管理页的商品卡同一种）—— */
html.mob .qgrid.mb-sr.mb-l1{display:none!important}
html.mob #main > .mb.mb-srs > .mb-lower{min-height:calc(100dvh - 97px);margin-bottom:0}
html.mob .mb-srs .mb-slist{display:grid;gap:12px;padding:14px 12px 8px}
html.mob .mb-srs .mb-scard{position:relative;background:#fff;border-radius:12px;overflow:hidden;padding:0 0 12px;cursor:pointer}
html.mob .mb-srs .mb-scard .mb-tg{position:absolute;left:0;top:0;font-size:10px;padding:2px 10px;border-radius:12px 0 10px 0;font-weight:700;background:#f2b8cc;color:#000}
html.mob .mb-srs .mb-sth{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding:32px 14px 0}
html.mob .mb-srs .mb-sim{aspect-ratio:1/1;border-radius:8px;background-color:#fbf7f6;background-size:contain;background-repeat:no-repeat;background-position:center}
html.mob .mb-srs .mb-sft{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:12px 14px 0}
html.mob .mb-srs .mb-sft b{font-weight:700;font-size:13px;line-height:1.45;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html.mob .mb-srs .mb-sft span{flex:none;color:#333;font-size:11px;font-family:monospace;white-space:nowrap}
html.mob .mb-srs .mb-none{text-align:center;font-size:13px;color:#535353;opacity:.75;padding:60px 0}
/* 批示、审核页：检查清单的框和下面的表单，跟草稿、检查页的框一样宽（左 18、右 22） */
html.mob .qgrid.mb-rv .mb-tabp .cl{padding:0!important}
html.mob .qgrid.mb-rv .mb-tabp .mform{margin:26px 6px 0 2px!important}
html.mob .qgrid.mb-rv .mb-tabp .rv-next{margin:4px 6px 0 2px!important}
/* 没有商品时：标题下面一个锁住的下拉选单（跟有商品时同一个样子，按不了）；浅色那块相应矮一点 */
html.mob #main > select.mb-qsel.mb-qlk{opacity:.55}
html.mob .qgrid.mb-rv.mb-empty .mb-qempty{min-height:calc(100dvh - 140px)}
/* 没有商品时：画面最底一个对话框（黑底、白线加黑线的双框），字一个一个打出来，打完右下角的 ▼ 开始闪；点一下回上一页 */
@keyframes mbBlink{0%,49%{opacity:1}50%,100%{opacity:0}}
.mb-say{position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:890;box-sizing:border-box;min-height:17vh;background:#000;color:#fbf7f6;box-shadow:0 0 0 3px #fbf7f6,0 0 0 6px #000;padding:16px 18px 30px;font-family:var(--ws-mono),"Fusion Pixel 12px Monospaced SC",monospace;font-size:15px;line-height:1.8;letter-spacing:.02em;text-align:left;word-break:break-all;cursor:pointer}
.mb-say > span{white-space:pre-line}
.mb-say .mb-nx{position:absolute;right:16px;bottom:10px;font-size:12px;font-style:normal;animation:mbBlink 1s steps(1) infinite}
`;
const mbStyle = document.createElement('style'); mbStyle.id = 'mb-css'; mbStyle.textContent = MB_CSS; document.head.appendChild(mbStyle);

/* ———————————————— 提示：手机上是黑色说明框，几秒后自己消失，点一下也会关 */
const mbToast0 = toast;
toast = function (msg, ms = 2400) {
  if (!MB_ON) return mbToast0.apply(this, arguments);
  for (const old of document.querySelectorAll('.mb-toast')) old.remove();
  const t = document.createElement('div'); t.className = 'mb-toast'; t.setAttribute('role', 'status'); t.textContent = String(msg);
  document.body.append(t);
  const close = () => t.remove();
  t.addEventListener('click', close);
  setTimeout(close, Math.max(ms, 2400));
};

/* ———————————————— 物品卡片（手机，没有 sku 的物件）：跟商品卡片同一个弹窗、同样大小——上面图、下面丝带写名字、最下面关闭 */
function mbThingCard(t) {
  const name = String(t.file || '').replace(/\.[^.]+$/, '');
  const svgEl = (cls, html) => { const e = h('span', {class: cls}); e.innerHTML = html; return e; };
  const slot = h('div', {class: 'ws-g-slot'}, t.u ? h('img', {src: t.u, class: 'ws-ic-cv', alt: ''}) : h('div', {class: 'ws-ic-cv ws-ic-none'}, '（无图片）'), ...['tl', 'tr', 'bl', 'br'].map(k => svgEl('ws-g-cn ' + k, WS_G_CN)));
  const left = h('div', {class: 'ws-g-left'}, slot, h('div', {class: 'ws-g-rib'}, svgEl('ws-g-tl', WS_G_TL), svgEl('ws-g-tr', WS_G_TR), h('span', null, name)));
  let cl = null;
  modal({title: '物品卡片', body: h('div', {class: 'ws-ic ws-g'}, left), wide: true, onOpen: (b, close) => { wsIcNoX(b); cl = close; WS_IC_OPEN.add(close); }}).then(() => { WS_IC_OPEN.delete(cl); });
}

/* ———————————————— 弹窗：打开之后照手机的样子整理（按钮上下排、导入弹窗和资料包弹窗的字缩短） */
const mbModal0 = modal;
modal = function () {
  const r = mbModal0.apply(this, arguments);
  if (!MB_ON) return r;
  try {
    const masks = document.querySelectorAll('.mask'), d = masks.length ? masks[masks.length - 1].querySelector('.dlg') : null;
    if (d && !d.dataset.mb) {
      d.dataset.mb = '1';
      const f = d.querySelector('.dlg-f'), bs = f ? [...f.querySelectorAll('.btn')] : [], ti = d.querySelector('.dlg-h span'), title = ti ? ti.textContent : '';
      if (bs.length > 1 && bs.some(b => b.textContent.trim().length > 5)) f.classList.add('mb-stack');
      const p0 = d.querySelector('.dlg-b p');
      if (d.querySelector('.imp-prev')) { d.classList.add('mb-imp'); if (p0) p0.textContent = '贴上 AI 回复的代码块，或上传 .md／.txt 文件。'; }
      if (d.querySelector('.path-cell') && /^已生成/.test(title)) {
        d.classList.add('mb-bun'); ti.textContent = '已生成 AI资料包';
        const m = p0 && /^(.*?个文件，[^。]*)。/.exec(p0.textContent); if (m) p0.textContent = m[1] + '，已下载。把整个 zip 交给 AI。';
        for (const c of d.querySelectorAll('.path-cell')) c.textContent = c.textContent.replace(/\/+$/, '').split('/').pop();
      }
      // 选任务的弹窗：右边只写数字（会打包几个商品；不能打包的写 0）
      if (/^生成AI资料包/.test(title)) for (const t of d.querySelectorAll('.task')) {
        const sm = t.querySelector('small'); if (!sm) continue;
        const m = /^(\d+)\s*个商品/.exec(sm.textContent.trim());
        sm.textContent = t.classList.contains('off') ? '0' : m ? m[1] : '1';
      }
      // 简易生成的确认：缩成两句
      if (title === '内含简易生成商品') {
        const b = d.querySelector('.dlg-b'), e = b && (b.querySelector('p') || b);
        const m = e && /^这次有\s*(\d+)\s*个商品设为「简易生成」：(.*?)。/.exec(e.textContent.trim());
        if (m) e.textContent = '有 ' + m[1] + ' 个商品是「简易生成」：' + m[2] + '。照这样生成资料包？';
      }
    }
  } catch (e) { console.warn('手机版弹窗', e); }
  return r;
};

/* ———————————————— 小工具 */
const mbEl = (tag, cls, ...ch) => { const e = document.createElement(tag); if (cls) e.className = cls; for (const c of ch) if (c != null) e.append(c); return e; };
const mbRole = () => { try { const s = JSON.parse(localStorage.getItem('cicibella-online-session|' + EXT.online.url + '|' + EXT.ver) || 'null'); return (s && s.role && s.role.name) || ''; } catch (e) { return ''; } };
const mbHeart = () => { const m = {X: '#9c555d', P: '#f2b8cc', W: '#fff'}; let r = ''; WS_HG.forEach((row, y) => [...row].forEach((c, x) => { if (m[c]) r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${m[c]}"/>`; })); return `<svg width="27" height="24" viewBox="0 0 9 8">${r}</svg>`; };
const mbLeave = async href => { if (S.dirty && !(await confirmBox('尚未保存', '当前修改还没有保存，确定离开？', '离开'))) return; S.dirty = false; location.hash = href; };

/* ———————————————— 顶栏、侧边菜单（画好原本的顶栏之后加上去） */
const mbShell0 = shell;
shell = function () {
  const r = mbShell0.apply(this, arguments);
  if (!MB_ON) return r;
  const top = mbEl('div', 'mb-top'), menu = mbEl('span', 'mb-menu', '☰'), role = mbEl('span', 'mb-op', mbRole());
  top.append(menu, mbEl('b', null, 'CICIBELLA'), role);
  const ov = mbEl('div', 'mb-ov'), dw = mbEl('div', 'mb-dw');
  const open = on => document.documentElement.classList.toggle('mb-open', on);
  menu.onclick = () => { mbDrawMenu(); open(true); };
  ov.onclick = () => open(false);
  document.body.prepend(top);
  document.body.append(ov, dw);
  return r;
};
function mbDrawMenu() {
  const dw = document.querySelector('.mb-dw'); if (!dw) return;
  const close = () => document.documentElement.classList.remove('mb-open');
  const x = mbEl('span', 'mb-x', '✕'); x.onclick = close;
  // 操作人：用原本顶栏的那个输入框（权限设定的变灰、必填照旧）
  const opc = mbEl('div', 'mb-opc'), inp = document.querySelector('header.top input.op') || document.querySelector('.mb-opc input.op');
  const opBox = mbEl('div', null, mbEl('div', 'mb-l', '操作人')); opBox.style.flex = '1'; opBox.style.minWidth = '0';
  if (inp) opBox.append(inp);
  const av = mbEl('div', 'mb-av'); av.innerHTML = '<svg viewBox="0 0 52 52" width="52" height="52"><circle cx="26" cy="20" r="10" fill="#fbf7f6"/><path d="M6 52c0-13 9-20 20-20s20 7 20 20z" fill="#fbf7f6"/></svg>';
  opc.append(av, opBox);
  // 最下面固定一条：手动刷新、登出（用原本顶栏选单里的那几项；手机没有光标，不放「光标设置」）
  const ft = mbEl('div', 'mb-ft2'), pop = document.querySelector('header.top .tpop');
  if (pop) for (const c of pop.children) {
    if (c.tagName !== 'A' || c.textContent.trim() === '光标设置') continue;
    const off = c.classList.contains('perm-gray');  // 电脑版变灰的（例如手动刷新），手机也变灰、按不了
    const d = mbEl('div', off ? 'mb-off' : null, '{ ' + c.textContent.trim() + ' }'); if (!off) d.onclick = () => { close(); c.click(); }; ft.append(d);
  }
  const {page} = route(), k = NAV_OF[page] || page;
  const ul = mbEl('ul');
  const subKeys = MENU.flatMap(m => (m[2] || []).map(x => x[0]));
  const li = (key, label, sub) => { const l = mbEl('li', (sub ? 'sub' : '') + ((sub ? key === page : key === k && !subKeys.includes(page)) ? ' on' : ''), mbEl('i'), label); l.onclick = () => { close(); mbLeave('#/' + key); }; return l; };
  // 权限：这个账号不能开的页面，菜单不列（跟电脑版一样；有子项的主项目不能开时只是点不了，子项照样能开）
  const can = kk => { try { const pid = EXT.perm && EXT.perm.page && EXT.perm.page[kk]; return !pid || mbPerm(pid) === 'ok'; } catch (e) { return true; } };
  for (const [key, label, subs0] of MENU) {
    const subs = subs0 ? subs0.filter(([sk]) => can(sk)) : null;
    if (!can(key) && !(subs && subs.length)) continue;
    const row = li(key, label); if (!can(key)) { row.onclick = null; row.classList.add('mb-navoff'); } ul.append(row);
    if (!subs || !subs.length) continue;
    // 子项平时收起来，按右边的 ▾ 才展开；现在就在子项那一页的话，自动展开
    let open = subs.some(([sk]) => sk === page);
    const rows = subs.map(([sk, st]) => li(sk, st, true)), arw = mbEl('span', 'mb-sa');
    const show = () => { arw.textContent = open ? '▴' : '▾'; rows.forEach(r => r.classList.toggle('hide', !open)); };
    arw.onclick = e => { e.stopPropagation(); open = !open; show(); };
    row.append(arw); ul.append(...rows); show();
  }
  dw.replaceChildren(mbEl('div', 'mb-hd', mbEl('b', null, '文案生成系统'), x), opc, ul, ...(ft.children.length ? [ft] : []));
}

/* ———————————————— 首页 */
const MB_TARGET = {'待生成': s => go('product', s.path), '待修正': s => go('revise', s.path), '待审核': s => go('review', s.path), '待批示': s => go('approve', s.path)};
let MB_TIMER = 0;
const mbHome0 = PAGES.home;
PAGES.home = async el => {
  if (!MB_ON) return mbHome0(el);
  clearInterval(MB_TIMER);
  const root = mbEl('div', 'mb');
  // 最新：最后一个批示好的商品
  let last = null;
  for (const [p, e] of Object.entries(S.data.skus || {})) for (const g of (e.log || [])) if (g.to === '已批准' && (!last || g.time > last.time)) last = {p, time: g.time};
  if (last) { const s = skuBy(last.p); if (s) root.append(mbEl('div', 'mb-notice', mbEl('span', 'mb-tag', '最新'), mbEl('span', 'mb-nt', `${s.short}　已批示　${String(last.time).slice(0, 10).replace(/-/g, '/')}`))); }
  // 轮播：待生成、小房间（翻面是待修正）、待审核、待批示——跟下面四个数字同一个顺序；进来停在第二张小房间
  const listOf = st => S.skus.filter(s => stOf(s) === st);
  const listSlide = (st, cls) => {
    const list = listOf(st), l = mbEl('div', 'mb-l');
    for (const s of list) { const r = mbEl('div', 'mb-r', mbEl('b', null, s.short), mbEl('span', null, oneline(s.code))); r.onclick = e => { e.stopPropagation(); MB_TARGET[st](s); }; l.append(r); }
    return mbEl('div', 'mb-sl' + (cls ? ' ' + cls : ''), mbEl('div', 'mb-t', st), l, mbEl('div', 'mb-n', String(list.length)));
  };
  const car = mbEl('div', 'mb-car');
  const s0 = mbEl('div', 'mb-slide'), room = mbEl('div', 'mb-room ws-room'), cv = document.createElement('canvas');
  const nFix = listOf('待修正').length;
  const cap = mbEl('span', 'mb-cap', '待修正 ', mbEl('b', null, String(nFix)));
  room.append(cv, cap);
  const flip = mbEl('div', 'mb-flip', listSlide('待修正', 'pk'));
  const fb = mbEl('div', 'mb-fb'); fb.innerHTML = mbHeart(); flip.append(fb);
  const fa = mbEl('div', 'mb-fb'); fa.innerHTML = mbHeart(); room.append(fa);  // 跟电脑版一样：按爱心翻到待修正
  fa.onclick = e => { e.stopPropagation(); s0.classList.add('flip'); };
  let IT = [], GEO = null;  // 房间里的物件：点了打开商品卡片（系统里找不到这个 sku 的，开物品卡片）
  cv.addEventListener('click', e => {
    if (!GEO || !IT.length) return;
    const r = cv.getBoundingClientRect(); if (!r.width) return;
    const k = cv.width / r.width, ix = ((e.clientX - r.left) * k - GEO.x0) / GEO.u, iy = ((e.clientY - r.top) * k - GEO.y0) / GEO.u;
    for (let i = IT.length - 1; i >= 0; i--) { const t = IT[i], x = Math.floor(ix - t.x), y = Math.floor(iy - t.y);
      if (x >= 0 && y >= 0 && x < t.img.width && y < t.img.height && t.a && t.a[y * t.img.width + x] > 128) { if (t.sku && wsFindSku(t.sku)) wsItemCard(t.sku); else mbThingCard(t); return; } }
  });
  fb.onclick = e => { e.stopPropagation(); s0.classList.remove('flip'); };
  s0.append(room, flip);
  const [sA, sC, sD] = [['待生成'], ['待审核', 'dk'], ['待批示']].map(([st, c]) => { const d = mbEl('div', 'mb-slide'); d.append(listSlide(st, c)); return d; });
  const slides = [sA, s0, sC, sD], HOME_I = 1;
  const cl0 = slides[0].cloneNode(true), clN = slides[slides.length - 1].cloneNode(true);  // 头尾各接一张复制的，让最后一张往前接回第一张（一直照顺序转）
  car.append(clN, ...slides, cl0);
  const dots = mbEl('div', 'mb-dots'), dl = slides.map((_, i) => { const d = mbEl('i'); d.onclick = () => goSlide(i); return d; }); dots.append(...dl);
  let cur = 0, hold = false, settle = 0;
  const step = () => slides[0].offsetWidth + 20, N = slides.length;
  const mark = i => { cur = i; dl.forEach((d, j) => d.classList.toggle('on', j === cur)); };
  const jump = pos => { car.style.scrollSnapType = 'none'; car.scrollLeft = pos * step(); car.offsetWidth; car.style.scrollSnapType = ''; };
  const goSlide = i => { const pos = i + 1; mark((i + N) % N); car.scrollTo({left: pos * step(), behavior: 'smooth'}); };
  mark(HOME_I);
  car.addEventListener('scroll', () => {
    if (!step()) return;
    const pos = Math.round(car.scrollLeft / step()); mark(((pos - 1) % N + N) % N);
    clearTimeout(settle); settle = setTimeout(() => { const p2 = Math.round(car.scrollLeft / step()); if (p2 === 0) jump(N); else if (p2 === N + 1) jump(1); }, 140);
  }, {passive: true});
  car.addEventListener('touchstart', () => { hold = true; }, {passive: true});
  car.addEventListener('touchend', () => { hold = false; }, {passive: true});
  let idle = 0;  // 每秒数一次，数满 10 秒才换；手指按着、翻到待修正、弹窗开着的时候不数，之后重新从 0 数
  MB_TIMER = setInterval(() => { if (!document.body.contains(car)) { clearInterval(MB_TIMER); return; } if (hold || s0.classList.contains('flip') || document.hidden || document.querySelector('.mask')) { idle = 0; return; } if (++idle >= 10) { idle = 0; goSlide(cur + 1); } }, 1000);
  let tries = 0; const init = () => { if (slides[0].offsetWidth) { jump(HOME_I + 1); return; } if (++tries < 120) requestAnimationFrame(init); }; requestAnimationFrame(init);
  const pBoard = mbPerm('home.board');  // 状态看板的权限：不显示就不画轮播和数字；变灰就只能看、不能点
  if (pBoard === 'gray') car.classList.add('mb-dim');
  if (pBoard !== 'hide') root.append(car, dots);
  // 四个数字
  const stat = mbEl('div', 'mb-stat');
  [['待生成', 0], ['待修正', 1], ['待审核', 2], ['待批示', 3]].forEach(([st, idx]) => {
    const n = listOf(st).length, d = mbEl('div', 'mb-st' + (n === 0 ? ' zero' : st === '待批示' ? ' hot' : ''), mbEl('div', 'mb-sn', String(n)), mbEl('div', 'mb-sl2', st));
    d.onclick = () => { goSlide(idx); if (st === '待修正') s0.classList.add('flip'); };
    stat.append(d);
  });
  if (pBoard === 'gray') stat.classList.add('mb-off');
  if (pBoard !== 'hide') root.append(stat);
  // 复制提示词
  const pcard = mbGate('home.prompt', mbEl('div', 'mb-card', mbEl('div', 'mb-h3', '复制提示词'), mbEl('div', 'mb-btns', ...COPY_PROMPTS.map(([k, t]) => { const b = mbEl('span', 'mb-b' + (k === '生成' ? ' on' : ''), `｛ ${k} ｝`); b.onclick = () => navigator.clipboard.writeText(t).then(() => toast(`已复制「${k}」提示词`), () => toast('复制失败')); return b; }))));
  if (pcard) root.append(pcard);
  // 备忘录
  const memo = mbEl('div', 'mb-card');
  let all = false;
  const drawMemo = () => {
    const inp = document.createElement('input'); inp.type = 'text'; inp.placeholder = '新增待办，回车保存';
    const add = act(async () => { const t = inp.value.trim(); if (!t) return; S.data.memos.unshift({id: Date.now().toString(36), text: t, done: false, created: fmtTime()}); await saveData(); drawMemo(); });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) add(); });
    const ab = mbEl('span', 'mb-b', '｛新增｝'); ab.style.flex = '0 0 70px'; ab.onclick = add;
    const items = [...S.data.memos.filter(m => !m.done), ...S.data.memos.filter(m => m.done)];
    const list = mbEl('div', 'mb-memo');
    const pDone = mbPerm('home.memo.done');
    for (const m of (all ? items : items.slice(0, 3))) { const r = mbEl('div', 'mb-mi' + (m.done ? ' done' : ''), pDone === 'hide' ? null : mbEl('span', 'mb-ck' + (pDone === 'gray' ? ' mb-off' : '')), m.text); if (pDone === 'ok') r.onclick = act(async () => { m.done = !m.done; m.doneAt = m.done ? fmtTime() : ''; await saveData(); drawMemo(); }); list.append(r); }
    if (!items.length) list.append(mbEl('div', 'mb-empty', '没有待办事项'));
    memo.replaceChildren(...[mbEl('div', 'mb-h3', '备忘录 ', mbEl('span', 'mb-cnt', String(S.data.memos.filter(m => !m.done).length))), mbGate('home.memo.add', mbEl('div', 'mb-in', inp, ab)), list].filter(Boolean));
    if (items.length > 3) { const mo = mbEl('span', 'mb-more', all ? '收起 〈' : '展开全部 〉'); mo.onclick = () => { all = !all; drawMemo(); }; memo.append(mo); }
  };
  drawMemo();
  if (mbGate('home.memo', memo)) root.append(memo);
  el.append(root);
  // 小房间：房间图＋物件，画成正方形。先贴上一次画好的画面（不留空白），新的画好再整张换上去
  const putAll = src => { for (const c of car.querySelectorAll('canvas')) { if (c.width !== src.width || c.height !== src.height) { c.width = src.width; c.height = src.height; } c.getContext('2d').drawImage(src, 0, 0); } };
  if (window.MB_ROOM_C) putAll(window.MB_ROOM_C);
  const draw = async () => {
    let img = window.MB_ROOM_I;
    if (!img) {
      try { const u = await objURL(WS_ROOM_PATH); img = await new Promise((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ng; i.src = u; }); }
      catch (e) { img = await new Promise((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ng; i.src = WS_ROOM_IMG; }); }
      window.MB_ROOM_I = img;
    }
    let items = [];
    try { items = window.WS_IT_LAST ? WS_IT_LAST.r : await wsLoadItems(); } catch (e) {}
    const paint = () => {
      const w = room.clientWidth; if (!w) return false;
      const dpr = window.devicePixelRatio || 1, W = Math.round(w * dpr), oc = document.createElement('canvas'); oc.width = W; oc.height = W;
      const g = oc.getContext('2d'); g.imageSmoothingEnabled = false;
      const s = Math.max(W / img.width, W / img.height), iw = img.width * s, ih = img.height * s, x0 = (W - iw) / 2, y0 = (W - ih) / 2;
      g.drawImage(img, x0, y0, iw, ih);
      const u = iw / (img.src === WS_ROOM_IMG ? 1002 : img.width);
      IT = items; GEO = {x0, y0, u};
      for (const t of items) { if (t.sh) g.drawImage(t.sh, x0 + t.x * u, y0 + (t.y + 10) * u, t.sh.width * u, t.sh.height * u); g.drawImage(t.img, x0 + t.x * u, y0 + t.y * u, t.img.width * u, t.img.height * u); }
      window.MB_ROOM_C = oc; putAll(oc);
      return true;
    };
    let n = 0; const tryPaint = () => { if (!paint() && ++n < 120) requestAnimationFrame(tryPaint); }; tryPaint();
  };
  requestAnimationFrame(() => draw().catch(() => {}));
};

/* ———————————————— 商品管理 */
const mbProd0 = PAGES.products;
PAGES.products = async el => {
  if (!MB_ON) return mbProd0(el);
  const f = S.pf = S.pf || {cat: '', st: '', q: '', size: 10, page: 1};
  f.type = f.type || ''; f.size = f.size || 10; f.page = f.page || 1;
  const sel = S.psel = S.psel || new Set();
  for (const p of [...sel]) if (!skuBy(p)) sel.delete(p);
  const typeOf = s => { const it = mfind(s.master, /^商品类别/); return it && !isBlank(it.value) ? oneline(it.value) : ''; };
  const opt = (v, t, on) => { const o = document.createElement('option'); o.value = v; o.textContent = t; if (on) o.selected = true; return o; };
  const catSel = document.createElement('select'); catSel.append(opt('', '全部分类'), ...[...new Set(S.skus.map(s => s.cat))].map(c => opt(c, catOf(c).label, f.cat === c)));
  const typeSel = document.createElement('select');
  const fillTypes = () => {
    const types = [...new Set(S.skus.filter(s => !catSel.value || s.cat === catSel.value).map(typeOf).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ja'));
    const series = [...new Set(S.skus.filter(s => !catSel.value || s.cat === catSel.value).flatMap(s => s.sharedDirs))].sort((a, b) => seriesName(a).localeCompare(seriesName(b), 'ja'));
    if (f.type && !types.includes(f.type) && !series.some(p => 'series:' + p === f.type)) f.type = '';
    typeSel.innerHTML = ''; typeSel.append(opt('', '全部类别'), ...types.map(x => opt(x, x, x === f.type)));
    if (series.length) { const g = document.createElement('optgroup'); g.label = '系列'; g.append(...series.map(p => opt('series:' + p, seriesName(p), 'series:' + p === f.type))); typeSel.append(g); }
  };
  const stSel = document.createElement('select'); stSel.append(opt('', '全部状态'), ...STATUSES.map(s => opt(s, s, f.st === s)));
  const q = document.createElement('input'); q.type = 'search'; q.className = 'mb-srch'; q.placeholder = '搜索商品名、SKU、JAN'; q.value = f.q;
  const mg = mbEl('span', 'mb-a'), acts = mbEl('div', 'mb-acts'), grid = mbEl('div', 'mb-grid'), pg = mbEl('div', 'mb-pg');
  const bb = mbEl('span'), nw = mbEl('span', null, '{ 新增商品 }'), im = mbEl('span', null, '{ 导入AI结果 }');
  nw.onclick = () => go('new'); im.onclick = () => importDialog();
  bb.onclick = act(async () => { const list = S.skus.filter(s => sel.has(s.path)); if (!list.length) return; await bundleMenu(list); });
  // 权限：新增商品、生成AI资料包、导入AI结果、勾选商品——不显示的不画，变灰的画出来但按不了
  const pPick = mbPerm('products.pick');
  for (const [id, e] of [['products.new', nw], ['products.bundle', bb], ['products.import', im]]) { const g = mbGate(id, e); if (g) acts.append(g); else e.remove(); }
  const canManage = acts.children.length > 0 || pPick !== 'hide';
  const manage = () => canManage && !!S.mbManage;
  const upd = () => {
    mg.textContent = manage() ? '{ 完成 }' : '{ 商品管理 }'; mg.classList.toggle('done', manage());
    acts.style.display = manage() ? '' : 'none';
    bb.textContent = sel.size ? `{ 生成AI资料包（已选 ${sel.size}）}` : '{ 生成AI资料包（先勾选商品）}';
    bb.classList.toggle('dim', !sel.size);
  };
  mg.onclick = () => { S.mbManage = !manage(); draw(); };
  const draw = () => {
    f.cat = catSel.value; f.st = stSel.value; f.q = q.value.trim(); f.type = typeSel.value;
    const inType = s => !f.type || (f.type.startsWith('series:') ? s.sharedDirs.includes(f.type.slice(7)) : typeOf(s) === f.type);
    const list = sortProducts(S.skus.filter(s => (!f.cat || s.cat === f.cat) && inType(s) && (!f.st || stOf(s) === f.st) && (!f.q || hitQ(s, f.q))));
    const pages = Math.max(1, Math.ceil(list.length / f.size)); if (f.page > pages) f.page = pages; if (f.page < 1) f.page = 1;
    const shown = list.slice((f.page - 1) * f.size, f.page * f.size);
    grid.innerHTML = '';
    for (const s of shown) {
      const st = stOf(s), pic = mbEl('div', 'mb-im');
      const noPic = () => { pic.classList.add('none'); pic.textContent = '无预览图'; };
      if (s.previews[0]) objURL(s.previews[0]).then(u => { pic.style.backgroundImage = `url("${u}")`; }).catch(noPic); else noPic();
      const t = mbEl('div', 'mb-tile' + (sel.has(s.path) ? ' picked' : ''), pic, mbEl('span', 'mb-tg s-' + st, st), manage() && pPick !== 'hide' ? mbEl('span', 'mb-cb' + (pPick === 'gray' ? ' mb-off' : '')) : null, mbEl('div', 'mb-nm', s.short), mbEl('div', 'mb-sk', oneline(s.code)));
      t.onclick = () => { if (!manage()) { go('product', s.path); return; } if (pPick !== 'ok') return; if (sel.has(s.path)) sel.delete(s.path); else sel.add(s.path); t.classList.toggle('picked', sel.has(s.path)); upd(); };
      grid.append(t);
    }
    if (!list.length) grid.append(mbEl('div', 'mb-none', '没有符合条件的商品'));
    // 分页
    pg.innerHTML = '';
    const sz = document.createElement('select'); sz.append(...[10, 20, 50, 100].map(n => opt(String(n), String(n), n === f.size)));
    sz.onchange = () => { f.size = +sz.value; f.page = 1; draw(); };
    const szw = mbEl('span', 'mb-psz', `每页 ${f.size} 条 ▾`, sz);
    const prev = mbEl('span', f.page > 1 ? '' : 'dim', '{上一页}'), next = mbEl('span', f.page < pages ? '' : 'dim', '{下一页}');
    const toTop = () => { const m = document.querySelector('#main'); if (m) m.scrollTop = 0; };
    prev.onclick = () => { if (f.page > 1) { f.page--; draw(); toTop(); } };
    next.onclick = () => { if (f.page < pages) { f.page++; draw(); toTop(); } };
    pg.append(mbEl('span', null, `共 ${list.length} 条 · `, szw), mbEl('span', null, prev, `　${f.page} / ${pages}　`, next));
    pg.style.display = list.length ? '' : 'none';
    upd();
    requestAnimationFrame(() => { try { mbFill(grid.parentElement); } catch (e) {} });  // 商品少时浅色那块刚好到画面最底，不多出空白
  };
  fillTypes();
  catSel.onchange = () => { fillTypes(); f.page = 1; draw(); };
  typeSel.onchange = stSel.onchange = () => { f.page = 1; draw(); };
  q.addEventListener('input', () => { f.page = 1; draw(); });
  const pFilter = mbPerm('products.filter');  // 筛选和搜索的权限
  if (pFilter === 'gray') for (const e of [catSel, typeSel, stSel, q]) e.disabled = true;
  const flt = pFilter === 'hide' ? null : mbEl('div', 'mb-flt' + (pFilter === 'gray' ? ' mb-off' : ''), catSel, typeSel, stSel);
  const srch = pFilter === 'hide' ? null : mbEl('div', 'mb-srch-w' + (pFilter === 'gray' ? ' mb-off' : ''), q);
  el.append(mbEl('div', 'mb', mbEl('div', 'mb-ph', mbEl('div', 'mb-h2', '商品管理'), canManage ? mg : null), flt, srch, acts, mbEl('div', 'mb-lower', grid, pg)));
  draw();
};

/* ———————————————— 商品页（手机）：电脑版画好之后，照手机的样子整理。重复执行不会重复加东西
   上半：面包屑＋{ 管理商品 }（按了才出现四个按钮）；下半：文案／主档／文件／记录四个分页，一次只看一块 */
let mbPKey = '', mbPOpen = false, mbPTab = '', mbPT = 0;
const MB_P_ACT = {'生成AI资料包': 'product.bundle', '登记AI结果': 'product.draft', '编辑主档': 'product.edit', '提出修正': 'product.req'};
const MB_P_TAB = {'文案': '文案', '商品主档': '主档', '文件': '文件', '记录': '记录'};
const MB_REC_PER = {'修正单': 2, '审核记录': 3, '状态变更': 3, '修正记录': 5};  // 记录每一页最多几笔
const mbGrayEl = e => !!(e.disabled || e.classList.contains('perm-gray') || e.closest('.perm-gray'));
const mbWinName = w => { const t = w.querySelector('.ws-win-t'); return t ? t.textContent.replace(/^[▶\s]+/, '').trim() : ''; };
function mbRecList(w) {
  const name = mbWinName(w), tb = w.querySelector('table.t'); if (!tb) return;
  const rows = [...tb.querySelectorAll('tbody tr')], old = w.querySelector('.mb-rl');
  if (old && old.dataset.n === String(rows.length)) return;
  if (old) old.remove();
  const mk = (c, ...k) => { const e = document.createElement('div'); e.className = c; for (const x of k) if (x != null && x !== '') e.append(x); return e; };
  const sp = (t, tag) => { if (!t || t === '–' || t === '—' || t === '-') return null; const e = document.createElement(tag || 'span'); e.textContent = t; return e; };
  const list = mk('mb-rl'); list.dataset.n = String(rows.length);
  for (const tr of rows) {
    const td = [...tr.children].filter(c => !c.classList.contains('cb')), tx = i => td[i] ? td[i].textContent.trim() : '', lk = i => td[i] ? [...td[i].querySelectorAll('a.lk, a:not(.path)')] : [];
    let hd, bd, ft;
    if (name === '修正单') { hd = mk('mb-rh', sp(tx(5)), sp(tx(6), 'b')); bd = mk('mb-rb', tx(3)); ft = mk('mb-rf', sp(tx(4)), sp(tx(0)), ...lk(7)); }
    else if (name === '审核记录') { hd = mk('mb-rh', sp(tx(0)), sp(tx(2), 'b')); bd = mk('mb-rb', tx(4)); ft = mk('mb-rf', sp(tx(3)), sp(tx(1))); }
    else if (name === '状态变更') { hd = mk('mb-rh', sp(tx(0)), sp(tx(1), 'b')); bd = tx(3) ? mk('mb-rb', tx(3)) : null; ft = mk('mb-rf', sp(tx(2))); }
    else { hd = mk('mb-rh', sp(tx(0)), sp(tx(1), 'b')); bd = tx(3) ? mk('mb-rb', tx(3)) : null; ft = mk('mb-rf', sp(tx(5)), sp(tx(4)), ...lk(6)); }
    list.append(mk('mb-ri', hd, bd, ft));
  }
  tb.after(list);
  // 翻页：小小的「< 1/2 >」，接在这一页最后一笔的小字那一行最右边；每个框自己翻
  const per = MB_REC_PER[name] || 5, items = [...list.children], pages = Math.ceil(items.length / per); if (pages < 2) return;
  let cur = 1;
  const pg = document.createElement('span'); pg.className = 'mb-rpg';
  const prev = document.createElement('span'), next = document.createElement('span'), num = document.createElement('b'); prev.textContent = '<'; next.textContent = '>'; pg.append(prev, num, next);
  const show = () => {
    let last = null, first = null;
    items.forEach((it, i) => { const on = i >= (cur - 1) * per && i < cur * per; it.style.display = on ? '' : 'none'; it.classList.remove('mb-end', 'mb-first'); if (on) { last = it; if (!first) first = it; } });
    if (first) first.classList.add('mb-first');
    if (last) { last.classList.add('mb-end'); let f = last.querySelector('.mb-rf'); if (!f) { f = mk('mb-rf'); last.append(f); } f.append(pg); }
    num.textContent = cur + '/' + pages; prev.className = cur > 1 ? '' : 'dim'; next.className = cur < pages ? '' : 'dim';
  };
  prev.onclick = () => { if (cur > 1) { cur--; show(); } }; next.onclick = () => { if (cur < pages) { cur++; show(); } };
  show();
}
// —— 分页的粉色块：平时是圆角块；t 从 0 到 1 是从第 i 个分页被吸到第 j 个分页（整个轮廓一笔画成，不用滤镜，iPhone 上不走样）
const mbBlobBox = (bar, sp) => { const rg = document.createRange(); rg.selectNodeContents(sp); const r = rg.getBoundingClientRect(), b = bar.getBoundingClientRect(); return {cx: r.left + r.width / 2 - b.left, cy: r.top + r.height / 2 - b.top, w: r.width + 24, h: 30}; };
function mbBlobPath(t, A0, B0) {
  const R0 = 10, cl = x => Math.max(0, Math.min(1, x)), lerp = (a, b, k) => a + (b - a) * k, eo = k => 1 - Math.pow(1 - k, 3), eio = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, back = k => { const c = 1.70158; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
  const rr = (l, r, cy, h, rad) => { const tp = cy - h / 2, b = cy + h / 2, q = Math.min(rad, h / 2, (r - l) / 2); return `M${l},${tp + q}A${q},${q} 0 0 1 ${l + q},${tp}L${r - q},${tp}A${q},${q} 0 0 1 ${r},${tp + q}L${r},${b - q}A${q},${q} 0 0 1 ${r - q},${b}L${l + q},${b}A${q},${q} 0 0 1 ${l},${b - q}Z`; };
  if (t <= 0) return {d: rr(A0.cx - A0.w / 2, A0.cx + A0.w / 2, A0.cy, A0.h, R0), flip: false};
  if (t >= 1) return {d: rr(B0.cx - B0.w / 2, B0.cx + B0.w / 2, B0.cy, B0.h, R0), flip: false};
  const dir = B0.cx > A0.cx ? 1 : -1, A = {...A0, cx: A0.cx * dir}, B = {...B0, cx: B0.cx * dir};  // 往左的时候整个镜像来算
  const cy = A.cy, h = A.h, p1 = eo(cl(t / 0.3)), p2 = eio(cl((t - 0.14) / 0.46)), p3 = eio(cl((t - 0.46) / 0.38)), p4 = cl((t - 0.84) / 0.16), m = cl(Math.sin(Math.PI * cl(t / 0.84)) * 1.8);
  const wob = p4 > 0 ? Math.sin(p4 * Math.PI * 2) * (1 - p4) * 0.08 : 0;
  // 头：从原来那块的边上冒出来的一滴，飞到目标，长成整块，到位晃一下
  const hc = lerp(A.cx + A.w / 2, B.cx, p1), hw = lerp(9, B.w, cl(back(p2))) * (1 + wob), hh = lerp(h * 0.3, B.h, p2) * (1 - wob * 1.3);
  let r1 = hc - hw / 2; const r2 = hc + hw / 2;
  // 尾巴：原来那块，变矮变短，最后被扯进头里
  const hl = h * (1 - 0.4 * p2) * (1 - 0.55 * p3), l1 = lerp(A.cx - A.w / 2, r1, p3), l2 = lerp(A.cx + A.w / 2, r1, p3);
  if (t > 0.84 || l2 - l1 < 3) return {d: rr(Math.min(l1, r1), r2, cy, hh, lerp(R0, hh / 2, m)), flip: dir < 0};
  if (r1 < l2) r1 = l2;
  const G = r1 - l2, nh = Math.min(hl, hh) * lerp(0.75, 0.28, cl(G / 60)), mx = (l2 + r1) / 2, g = G * 0.3;
  const ql = Math.min(lerp(R0, hl / 2, m), hl / 2, (l2 - l1) / 2), qr = Math.min(lerp(R0, hh / 2, m), hh / 2, (r2 - r1) / 2);
  const tl = cy - hl / 2, bl = cy + hl / 2, tr = cy - hh / 2, br = cy + hh / 2, tn = cy - nh / 2, bn = cy + nh / 2;
  const top = G > 1 ? `C${l2 + g},${tl} ${mx - g},${tn} ${mx},${tn}C${mx + g},${tn} ${r1 - g},${tr} ${r1},${tr}` : `L${r1},${tr}`;
  const bot = G > 1 ? `C${r1 - g},${br} ${mx + g},${bn} ${mx},${bn}C${mx - g},${bn} ${l2 + g},${bl} ${l2},${bl}` : `L${l2},${bl}`;
  return {d: `M${l1},${tl + ql}A${ql},${ql} 0 0 1 ${l1 + ql},${tl}L${l2},${tl}${top}L${r2 - qr},${tr}A${qr},${qr} 0 0 1 ${r2},${tr + qr}L${r2},${br - qr}A${qr},${qr} 0 0 1 ${r2 - qr},${br}L${r1},${br}${bot}L${l1 + ql},${bl}A${ql},${ql} 0 0 1 ${l1},${bl - ql}Z`, flip: dir < 0};
}
function mbBlobDraw(bar, t, i, j) {
  const sps = [...bar.querySelectorAll(':scope > span')]; if (!sps[i] || !sps[j] || !bar.offsetWidth) return;
  let svg = bar.querySelector(':scope > svg.mb-blob');
  if (!svg) { const NS = 'http://www.w3.org/2000/svg'; svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'mb-blob'); const pe = document.createElementNS(NS, 'path'); pe.setAttribute('fill', '#e3d3d3'); svg.append(pe); bar.append(svg); }
  const pe = svg.firstChild, r = mbBlobPath(t, mbBlobBox(bar, sps[i]), mbBlobBox(bar, sps[j]));
  if (pe.getAttribute('d') !== r.d) pe.setAttribute('d', r.d);
  if (r.flip) pe.setAttribute('transform', 'scale(-1,1)'); else pe.removeAttribute('transform');
}
let mbPSel = '', mbPAnim = null;  // mbPSel：哪个分页的字是黑的；mbPAnim：正在吸过去的那一次
function mbTabGo(name) {
  const bar = document.querySelector('#main .mb-tabs'); if (!bar) return;
  const names = [...bar.querySelectorAll(':scope > span')].map(x => x.textContent);
  if (mbPAnim) { mbPTab = mbPSel = mbPAnim.to; mbPAnim = null; }
  const i = names.indexOf(mbPTab), j = names.indexOf(name);
  if (j < 0 || i === j) return;
  if (i < 0 || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { mbPTab = mbPSel = name; mbPageFix(); return; }
  const an = mbPAnim = {to: name, t0: performance.now()}, D = 300;
  mbPTab = name; mbPageFix();  // 下面的内容一点就换，不等粉色块到位
  const step = now => {
    if (mbPAnim !== an) return;
    const b = document.querySelector('#main .mb-tabs'); if (!b) { mbPAnim = null; return; }
    const t = Math.max(0, Math.min(1, (now - an.t0) / D));
    mbBlobDraw(b, t, i, j);
    if (t >= 0.55 && mbPSel !== name) { mbPSel = name; [...b.querySelectorAll(':scope > span')].forEach(x => x.classList.toggle('on', x.textContent === name)); }
    if (t < 1) requestAnimationFrame(step); else { mbPAnim = null; mbPTab = mbPSel = name; mbPageFix(); }
  };
  requestAnimationFrame(step);
}
function mbProductFix() {
  if (!MB_ON) return;
  let page = ''; try { page = route().page; } catch (e) {}
  if (page !== 'product') return;
  const main = document.querySelector('#main'), cr = main && main.querySelector(':scope > .crumb'), head = main && main.querySelector(':scope > section.prod-h');
  if (!cr || !head) return;
  if (location.hash !== mbPKey) { mbPKey = location.hash; mbPOpen = false; mbPTab = ''; mbPSel = ''; mbPAnim = null; }
  // —— 面包屑、{ 管理商品 }、四个按钮（权限：不显示的不画，变灰的画出来但按不了）
  let wrap = cr.querySelector(':scope > .mb-cr');
  if (!wrap) { wrap = mbEl('span', 'mb-cr'); wrap.append(...cr.childNodes); cr.append(wrap); }
  let row = main.querySelector(':scope > .mb-pacts');
  if (!row) { row = mbEl('div', 'mb-pacts'); cr.after(row); }
  const acts = [...head.querySelectorAll('.prod-acts .btn')].map(b => { const t = b.textContent.trim(), id = MB_P_ACT[t], v = id ? mbPerm(id) : 'ok'; return {b, t, st: v === 'hide' ? 'hide' : (v === 'gray' || mbGrayEl(b)) ? 'gray' : 'ok'}; }).filter(a => a.st !== 'hide');
  const sig = acts.map(a => a.t + ':' + a.st).join('|');
  if (row.dataset.sig !== sig) {
    row.dataset.sig = sig;
    row.replaceChildren(...acts.map(a => { const sp = mbEl('span', a.st === 'gray' ? 'mb-off' : null, '{ ' + a.t + ' }'); if (a.st === 'ok') sp.onclick = () => a.b.click(); return sp; }));
  }
  let tg = cr.querySelector(':scope > .mb-pa');
  if (!acts.length) { if (tg) tg.remove(); mbPOpen = false; }
  else {
    if (!tg) { tg = mbEl('span', 'mb-pa'); tg.onclick = () => { mbPOpen = !mbPOpen; mbProductFix(); }; cr.append(tg); }
    const txt = mbPOpen ? '{ 完成 }' : '{ 管理商品 }'; if (tg.textContent !== txt) tg.textContent = txt; tg.classList.toggle('done', mbPOpen);
  }
  const disp = mbPOpen && acts.length ? '' : 'none'; if (row.style.display !== disp) row.style.display = disp;
  // —— 四个分页
  const secs = [...main.querySelectorAll(':scope > section.panel:not(.prod-h)')].map(sec => { const t = sec.querySelector(':scope > .panel-h .panel-t'), title = t ? t.textContent.trim() : ''; return {sec, title, name: MB_P_TAB[title] || title}; });
  let bar = main.querySelector(':scope > .mb-tabs');
  if (!secs.length) { if (bar) bar.remove(); return; }
  if (!bar) { bar = mbEl('div', 'mb-tabs'); secs[0].sec.before(bar); }
  const tsig = secs.map(x => x.name).join('|');
  if (bar.dataset.sig !== tsig) {
    bar.dataset.sig = tsig;
    bar.replaceChildren(...secs.map(x => { const sp = mbEl('span', null, x.name); sp.onclick = () => mbTabGo(x.name); return sp; }));
  }
  if (!secs.some(x => x.name === mbPTab)) { mbPTab = secs[0].name; mbPAnim = null; }
  if (!mbPAnim) mbPSel = mbPTab;
  const tabSp = [...bar.querySelectorAll(':scope > span')];
  secs.forEach((x, i) => { x.sec.classList.add('mb-tabp'); x.sec.classList.toggle('mb-hide', x.name !== mbPTab); if (tabSp[i]) tabSp[i].classList.toggle('on', x.name === mbPSel); });
  if (!mbPAnim) { const k = secs.findIndex(x => x.name === mbPTab); mbBlobDraw(bar, 0, k, k); }
  for (const {sec} of secs) {
    const pb = sec.querySelector(':scope > .panel-b'); if (!pb) continue;
    // 主档的「编辑」、文件的「上传」：放到这一页最下面、居中（按的是原本那一颗；权限、有没有这颗都照原本那一颗）
    const orig = sec.querySelector(':scope > .panel-h .ph .btn'); let btm = pb.querySelector(':scope > .mb-btm');
    if (!orig) { if (btm) btm.remove(); }
    else {
      if (!btm) { const nb = document.createElement('button'); nb.type = 'button'; nb.className = 'btn ghost sm'; nb.textContent = orig.textContent.trim(); nb.onclick = () => { const o = sec.querySelector(':scope > .panel-h .ph .btn'); if (o) o.click(); }; btm = mbEl('div', 'mb-btm', nb); pb.append(btm); }
      if (btm.parentElement.lastElementChild !== btm) pb.append(btm);
      const nb = btm.querySelector('.btn'), off = mbGrayEl(orig); nb.classList.toggle('mb-off', off); if (nb.disabled !== off) nb.disabled = off;
      const hid = orig.style.display === 'none' || orig.classList.contains('perm-hide') ? 'none' : ''; if (btm.style.display !== hid) btm.style.display = hid;  // 这个文件夹不能上传（或没有上传权限）就不出现
    }
    // 文件：文件夹改用一行下拉选单来选（选了以后按的是原本清单里的那一项）
    const sk = pb.querySelector('.skufiles');
    if (sk) {
      const ls = [...sk.querySelectorAll(':scope > .ws-fls > div')], osig = ls.map(d => d.textContent).join('|');
      let sel = sk.querySelector(':scope > select.mb-recsel');
      if (!ls.length) { if (sel) sel.remove(); }
      else {
        if (!sel) { sel = document.createElement('select'); sel.className = 'mb-recsel'; sel.onchange = () => { const d = sk.querySelectorAll(':scope > .ws-fls > div')[+sel.value]; if (d) d.click(); }; sk.prepend(sel); }
        if (sel.dataset.sig !== osig) { sel.dataset.sig = osig; sel.replaceChildren(...ls.map((d, i) => { const o = document.createElement('option'), nm = d.querySelector('span'), n = d.querySelector('small'); o.value = String(i); o.textContent = (nm ? nm.textContent : d.textContent) + (n ? '（' + n.textContent + '）' : ''); return o; })); }
        const on = ls.findIndex(d => d.classList.contains('on')); if (on >= 0 && sel.value !== String(on)) sel.value = String(on);
      }
    }
    // 记录：每一笔改成三行，各框自己翻页
    for (const w of pb.querySelectorAll('.ws-rec .ws-win')) mbRecList(w);
    mbLongLabel(pb);
    // 文案：状态后面写版本（从文案档名里的 _v1.0_ 取）
    for (const c of pb.querySelectorAll('.copy-cap')) { if (c.querySelector('.mb-ver')) continue; const a = c.querySelector('a.path'), m = a && /_v(\d+(?:\.\d+)*)_/.exec(a.textContent); if (m) c.append(mbEl('span', 'mb-ver', 'v' + m[1])); }
  }
}
// 标签太长排成两行的（亚马逊专用）：标签只留一行，字数那串放进框里第一行
function mbLongLabel(root) { for (const t of root.querySelectorAll('.copy-sec > .copy-sec-t')) { if (t.offsetHeight > 34 && t.querySelector('.muted.sm')) t.parentElement.classList.add('mb-long'); } }
/* ———————————————— 人工审核／主管批示（手机）：两页同一套版面
   商品清单改成一行下拉选单；下面几块改成分页（草稿、主档、检查、〔需确认〕、〔句式〕、审核／批示）；每一组放进带标签的框 */
const MB_Q_TAB = {'程序检查': '检查', '商品主档要点': '主档'};
const MB_Q_RANK = {'草稿': 0, '主档': 1, '检查': 2};
function mbWrapGroups(root, headCls) {  // 把「小标题＋后面的内容」一组一组放进带标签的框
  if (!root || ![...root.children].some(k => k.classList.contains(headCls))) return;
  let w = null;
  for (const k of [...root.children]) {
    if (k.classList.contains(headCls)) { w = mbEl('div', 'ws-win'); k.before(w); w.append(mbEl('div', 'ws-win-t', k.textContent.trim())); k.remove(); continue; }
    if (k.classList.contains('ws-win')) { w = null; continue; }
    if (w) { if (k.classList.contains('muted') && k.classList.contains('sm')) { k.className = 'mb-note'; k.removeAttribute('style'); w = null; continue; } w.append(k); }
  }
}
function mbBtmProxy(sec, orig, text) {  // 在这一页最下面居中放一颗，按的是原本那一颗；权限、有没有这颗都照原本那一颗
  const pb = sec.querySelector(':scope > .panel-b'); if (!pb) return; let btm = pb.querySelector(':scope > .mb-btm');
  if (!orig) { if (btm) btm.remove(); return; }
  if (!btm) { const nb = document.createElement('button'); nb.type = 'button'; nb.className = 'btn ghost sm'; nb.textContent = text || orig.textContent.trim(); btm = mbEl('div', 'mb-btm', nb); pb.append(btm); }
  const nb = btm.querySelector('.btn'); nb.onclick = () => orig.click();
  if (pb.lastElementChild !== btm) pb.append(btm);
  const off = mbGrayEl(orig); nb.classList.toggle('mb-off', off); if (nb.disabled !== off) nb.disabled = off;
  const hid = orig.style.display === 'none' || orig.classList.contains('perm-hide') ? 'none' : ''; if (btm.style.display !== hid) btm.style.display = hid;
}
/* ———————————————— 人工审核、主管批示没有商品时：画面最底的对话框 */
let mbSayDone = '';  // 这一页的对话框已经点掉了（没有上一页可回时不再重出）
function mbSayOff() { for (const o of document.querySelectorAll('.mb-say')) o.remove(); }
function mbSay(stName) {
  if (mbSayDone === location.hash) return;
  const old = document.querySelector('.mb-say'); if (old && old.dataset.k === stName) return; if (old) old.remove();
  const t = mbEl('div', 'mb-say'), tx = document.createElement('span'), n = mbEl('i', 'mb-nx', '▼'); t.dataset.k = stName; n.style.visibility = 'hidden'; t.append(tx, n);
  const full = '扫帚巡逻完毕——\n这一带没有' + stName + '的商品。'; let k = 0;
  const tick = () => { if (!t.isConnected) return; k++; tx.textContent = full.slice(0, k); if (k < full.length) setTimeout(tick, 45); else n.style.visibility = ''; };
  t.onclick = () => { if (k < full.length) { k = full.length - 1; return; } mbSayDone = location.hash; t.remove(); history.back(); };  // 字还在打：先打完；打完了：回上一页
  document.body.append(t); tick();
}
window.addEventListener('hashchange', () => { mbSayDone = ''; mbSayOff(); });  // 换页：对话框跟着消失（回到没有商品的那一页会再出来）
function mbQueueFix() {
  if (!MB_ON) return;
  let page = ''; try { page = route().page; } catch (e) {}
  if (page !== 'review' && page !== 'approve') return;
  const main = document.querySelector('#main'), grid = main && main.querySelector(':scope > .qgrid'), ph = main && main.querySelector(':scope > .phead');
  if (!grid || !ph) return;
  const ql = grid.querySelector('.qlist'), items = ql ? [...ql.querySelectorAll('.q-i')] : [];
  let sel = main.querySelector(':scope > select.mb-qsel');
  const qt0 = ql && ql.querySelector('.panel-h .panel-t'), stName = qt0 ? qt0.textContent.trim() : (page === 'review' ? '待审核' : '待批示');
  let emp = grid.querySelector(':scope > .mb-qempty');
  if (!items.length) {  // 没有待处理的商品：也是手机排法——标题右边写「待审核 0」，下面一整块平的，中间一行灰字
    grid.classList.add('mb-rv', 'mb-empty'); ph.classList.add('mb-rvh');
    if (sel && !sel.classList.contains('mb-qlk')) { sel.remove(); sel = null; }
    if (!sel) { sel = document.createElement('select'); sel.className = 'mb-qsel mb-qlk'; sel.disabled = true; const o = document.createElement('option'); o.textContent = '没有商品'; sel.append(o); ph.after(sel); }
    mbSay(stName);
    const bar0 = grid.querySelector('.mb-tabs'); if (bar0) bar0.remove();
    let c0 = ph.querySelector(':scope > .mb-qn'); if (!c0) { c0 = mbEl('span', 'mb-qn'); ph.append(c0); } const z = stName + ' 0'; if (c0.textContent !== z) c0.textContent = z;
    const et = '没有' + stName + '的商品'; if (!emp) { emp = mbEl('div', 'mb-qempty'); grid.append(emp); } if (emp.textContent !== et) emp.textContent = et;
    return;
  }
  grid.classList.remove('mb-empty'); if (emp) emp.remove();
  mbSayOff(); if (sel && sel.classList.contains('mb-qlk')) { sel.remove(); sel = null; }
  if (location.hash !== mbPKey) { mbPKey = location.hash; mbPTab = ''; mbPSel = ''; mbPAnim = null; }
  grid.classList.add('mb-rv'); ph.classList.add('mb-rvh');
  // 标题右边写「待审核 8」
  const qt = ql.querySelector('.panel-h .panel-t'), qn = ql.querySelector('.panel-h .muted'), ntxt = (qt ? qt.textContent.trim() : '') + ' ' + (qn ? qn.textContent.trim() : items.length);
  let cnt = ph.querySelector(':scope > .mb-qn'); if (!cnt) { cnt = mbEl('span', 'mb-qn'); ph.append(cnt); } if (cnt.textContent !== ntxt) cnt.textContent = ntxt;
  // 一行下拉选单选商品（选了以后按的是原本清单里的那一项）
  if (!sel) { sel = document.createElement('select'); sel.className = 'mb-qsel'; sel.onchange = () => { const d = document.querySelectorAll('#main .qlist .q-i')[+sel.value]; if (d) d.click(); }; ph.after(sel); }
  const osig = items.map(d => { const b = d.querySelector('b'); return b ? b.textContent : d.textContent; }).join('|');
  if (sel.dataset.sig !== osig) { sel.dataset.sig = osig; sel.replaceChildren(...items.map((d, i) => { const o = document.createElement('option'), b = d.querySelector('b'); o.value = String(i); o.textContent = b ? b.textContent : d.textContent; return o; })); }
  const on = items.findIndex(d => d.classList.contains('on')); if (on >= 0 && sel.value !== String(on)) sel.value = String(on);
  // 分页
  const rvg = grid.querySelector('.rv-grid'); let bar = grid.querySelector('.mb-tabs');
  const all = rvg ? [...rvg.querySelectorAll('.rv-main > section.panel')].map((sec, i) => { const t = sec.querySelector(':scope > .panel-h .panel-t'), title = t ? t.textContent.trim() : ''; return {sec, title, name: MB_Q_TAB[title] || (i === 0 ? '草稿' : title), side: false}; }).concat([...rvg.querySelectorAll('.rv-side > section.panel')].map(sec => ({sec, title: '', name: page === 'review' ? '审核' : '批示', side: true}))) : [];
  if (!all.length) { if (bar) bar.remove(); return; }
  const ai = all.filter(x => !x.side && /^AI /.test(x.title));  // 「AI 需确认事项」「AI 句式编号」不开分页
  const secs = all.filter(x => !ai.includes(x)).map((x, i) => ({...x, k: x.side ? 9 : (x.name in MB_Q_RANK ? MB_Q_RANK[x.name] : 5), i})).sort((a, b) => a.k - b.k || a.i - b.i);
  if (!bar) { bar = mbEl('div', 'mb-tabs'); rvg.before(bar); }
  const tsig = secs.map(x => x.name).join('|');
  if (bar.dataset.sig !== tsig) { bar.dataset.sig = tsig; bar.replaceChildren(...secs.map(x => { const sp = mbEl('span', null, x.name); sp.onclick = () => mbTabGo(x.name); return sp; })); bar.classList.toggle('mb-many', secs.length > 4); }
  if (!secs.some(x => x.name === mbPTab)) { mbPTab = secs[0].name; mbPAnim = null; }
  if (!mbPAnim) mbPSel = mbPTab;
  const tabSp = [...bar.querySelectorAll(':scope > span')];
  secs.forEach((x, i) => { x.sec.classList.add('mb-tabp'); x.sec.classList.toggle('mb-hide', x.name !== mbPTab); if (tabSp[i]) tabSp[i].classList.toggle('on', x.name === mbPSel); });
  if (!mbPAnim) { const k = secs.findIndex(x => x.name === mbPTab); mbBlobDraw(bar, 0, k, k); }
  for (const x of secs) {
    const sec = x.sec, pb = sec.querySelector(':scope > .panel-b'), hd = sec.querySelector(':scope > .panel-h'); if (!pb) continue;
    if (x.name === '草稿') {
      // 最上面写「待审核草稿 v1.0」；对照／只看草稿的切换放在它下面；「修改」放最下面
      const t = hd && hd.querySelector('.panel-t'), a = hd && hd.querySelector('a.path'), m = a && /_v(\d+(?:\.\d+)*)_/.exec(a.textContent), ctxt = (t ? t.textContent.trim() : '') + (m ? ' v' + m[1] : '');
      let cap = pb.querySelector(':scope > .mb-cap'); if (!cap) { cap = mbEl('div', 'mb-cap'); pb.prepend(cap); } if (cap.textContent !== ctxt) cap.textContent = ctxt;
      const ms = hd && hd.querySelector('select'); if (ms) { let box = pb.querySelector(':scope > .mb-mode'); if (!box) { box = mbEl('div', 'mb-mode'); cap.after(box); } box.replaceChildren(ms); }
      mbBtmProxy(sec, hd && hd.querySelector('.btn'));
      mbLongLabel(pb);
    } else if (x.name === '主档') {
      const tw = pb.querySelector(':scope > .tw'), t = hd && hd.querySelector('.panel-t');
      if (tw) { const w = mbEl('div', 'ws-win', mbEl('div', 'ws-win-t', t ? t.textContent.trim() : '')); tw.before(w); w.append(tw); }
      mbBtmProxy(sec, hd && hd.querySelector('a.path'), '看全部主档');
    } else if (x.side) {
      mbWrapGroups(pb.querySelector('.cl'), 'cl-g');
    } else {
      const st = pb.querySelector('.sub-t'); if (st) mbWrapGroups(st.parentElement, 'sub-t');
    }
  }
  // 「AI 需确认事项」「AI 句式编号」：排进检查分页（没有检查分页时排在草稿最下面），各一个带标签的框；权限照电脑版那一块
  const hostTab = secs.find(x => x.name === '检查') || secs.find(x => x.name === '草稿');
  for (const x of ai) {
    x.sec.classList.add('mb-gone');
    const host = hostTab && hostTab.sec.querySelector(':scope > .panel-b'), spb = x.sec.querySelector(':scope > .panel-b'); if (!host) continue;
    const key = x.title.replace(/（.*$/, ''), id = /需确认/.test(key) ? page + '.need' : /句式/.test(key) ? page + '.kus' : '', v = id ? mbPerm(id) : 'ok';
    let box = [...host.querySelectorAll('.ws-win[data-ai]')].find(b => b.dataset.ai === key);
    if (v === 'hide') { if (box) box.remove(); continue; }
    if (spb && spb.childNodes.length) {
      if (!box) { box = mbEl('div', 'ws-win'); box.dataset.ai = key; const first = host.querySelector('.ws-win'), cont = first ? first.parentElement : host; cont.insertBefore(box, cont.querySelector(':scope > .mb-note') || cont.querySelector(':scope > .mb-btm') || null); }
      box.replaceChildren(mbEl('div', 'ws-win-t', key), ...spb.childNodes);
    }
    if (box) box.classList.toggle('mb-off', v === 'gray' || x.sec.classList.contains('perm-gray'));
  }
}
/* ———————————————— 修正记录页：四个分页（新建修正单／修正单／状态变更／修正记录），清单一笔三行 */
const MB_RQ_PER = 5;  // 修正单、状态变更：手机上一页几笔（修正记录沿用系统自己的每页笔数）
const mbRqSig = new WeakMap();
function mbReqList(sec) {
  const tb = sec.querySelector('table.t'), fit = sec.querySelector('.fit-b'), pg = fit ? null : sec.querySelector('.pager'), pn = pg && pg.querySelector('.pg-n');
  const sig = tb ? tb.innerText + '|' + [...tb.querySelectorAll('tbody input[type=checkbox]')].map(c => (c.checked ? 1 : 0) + (c.disabled ? 'd' : '')).join('') + '|' + [...tb.querySelectorAll('a.lk')].map(a => mbGrayEl(a) ? 1 : 0).join('') + '|' + (pn ? pn.textContent : '') : '';
  let list = sec.querySelector('.mb-rl');
  const rows = tb ? [...tb.querySelectorAll('tbody tr')] : [], old = mbRqSig.get(sec);
  if (old && old.sig === sig && (!tb || list) && old.rows.length === rows.length && old.rows.every((r, i) => r === rows[i])) return;  // 表格没重画、内容没变：不动
  mbRqSig.set(sec, {sig, rows});
  if (list) list.remove();
  if (!tb) return;
  const sp = (t, tag) => { if (!t || t === '—' || t === '–' || t === '-') return null; const e = document.createElement(tag || 'span'); e.textContent = t; return e; };
  const base = t => t.includes('/') ? t.replace(/\/+$/, '').split('/').pop() : t;  // 手机版不写路径，只留档名
  const hs = [...tb.querySelectorAll('thead th')].map(x => x.classList.contains('cb') ? 'cb' : x.textContent.trim()), ix = n => hs.indexOf(n), items = [];
  list = mbEl('div', 'mb-rl');
  for (const tr of tb.querySelectorAll('tbody tr')) {
    const td = [...tr.children], tx = n => { const i = ix(n); return i >= 0 && td[i] ? td[i].textContent.trim() : ''; };
    // 勾选框、去修正／查看／恢复：按的是表格里原本那一个，权限照原本那一个
    const cb0 = ix('cb') >= 0 && td[ix('cb')] ? td[ix('cb')].querySelector('input') : null;
    const links = td.filter((c, i) => hs[i] === '旧版' || hs[i] === '').flatMap(c => [...c.querySelectorAll('a.lk')]).filter(a0 => a0.style.display !== 'none' && !a0.classList.contains('perm-hide')).map(a0 => { const a = document.createElement('a'); a.className = 'lk'; a.textContent = a0.textContent; const off = mbGrayEl(a0); if (off) a.classList.add('perm-gray'); a.onclick = () => { if (!mbGrayEl(a0)) a0.click(); }; return a; });
    let cb = null; if (cb0) { cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = cb0.checked; cb.disabled = mbGrayEl(cb0); cb.onchange = () => { if (cb0.checked !== cb.checked) cb0.click(); }; }
    let h, b, b2 = null, f;
    if (hs.includes('修正说明')) { h = mbEl('div', 'mb-rh', sp(tx('时间')), sp(tx('操作'), 'b')); b = mbEl('div', 'mb-rb', base(tx('对象'))); b2 = tx('修正说明') ? mbEl('div', 'mb-rb2', tx('修正说明')) : null; f = mbEl('div', 'mb-rf', sp(tx('操作人')), sp(tx('修正单')), ...links); }
    else if (hs.includes('变更')) { h = mbEl('div', 'mb-rh', sp(tx('时间')), sp(tx('变更'), 'b')); b = mbEl('div', 'mb-rb', tx('商品')); b2 = tx('说明') ? mbEl('div', 'mb-rb2', tx('说明')) : null; f = mbEl('div', 'mb-rf', sp(tx('操作人'))); }
    else { h = mbEl('div', 'mb-rh', sp(tx('日期')), sp(tx('状态'), 'b')); b = mbEl('div', 'mb-rb', base(tx('商品／文件'))); f = mbEl('div', 'mb-rf', sp(tx('提出人')), sp(tx('修正单')), ...links); }
    items.push(mbEl('div', 'mb-ri', cb, mbEl('div', 'mb-rc', h, b, b2, f)));
  }
  if (!items.length) return;
  // 页码：小小的「< 1/2 >」，接在最后一笔小字那行最右边
  const pgEl = (cur, pages, onPrev, onNext) => { const g = mbEl('span', 'mb-rpg'), a = sp('<'), n = document.createElement('b'), c = sp('>'); n.textContent = cur + '/' + pages; a.className = onPrev ? '' : 'dim'; c.className = onNext ? '' : 'dim'; if (onPrev) a.onclick = onPrev; if (onNext) c.onclick = onNext; g.append(a, n, c); return g; };
  if (fit) {
    const pages = Math.ceil(items.length / MB_RQ_PER); let cur = Math.min(+sec.dataset.pg || 1, pages);
    const show = () => { sec.dataset.pg = cur; list.replaceChildren(...items.slice((cur - 1) * MB_RQ_PER, cur * MB_RQ_PER)); for (const o of list.querySelectorAll('.mb-rpg')) o.remove(); if (pages > 1) list.lastElementChild.querySelector('.mb-rf').append(pgEl(cur, pages, cur > 1 ? () => { cur--; show(); if (mbObs) mbObs.takeRecords(); } : null, cur < pages ? () => { cur++; show(); if (mbObs) mbObs.takeRecords(); } : null)); };
    show(); fit.after(list);
  } else {
    list.append(...items); tb.closest('.tw').after(list);
    if (pg && pn) { const bs = [...pg.querySelectorAll('button')], prev = bs.find(x => x.textContent.trim() === '上一页'), next = bs.find(x => x.textContent.trim() === '下一页'), m = /(\d+)\s*\/\s*(\d+)/.exec(pn.textContent), cur = m ? +m[1] : 1, pages = m ? +m[2] : 1;
      if (pages > 1) list.lastElementChild.querySelector('.mb-rf').append(pgEl(cur, pages, prev && !prev.disabled ? () => prev.click() : null, next && !next.disabled ? () => next.click() : null)); }
  }
}
function mbReqFix() {
  if (!MB_ON) return;
  let page = ''; try { page = route().page; } catch (e) {}
  if (page !== 'requests') return;
  const main = document.querySelector('#main'), ph = main && main.querySelector(':scope > .phead'), grid = main && main.querySelector(':scope > .req-grid');
  if (!grid || !ph) return;
  if (location.hash !== mbPKey) { mbPKey = location.hash; mbPTab = ''; mbPSel = ''; mbPAnim = null; }
  ph.classList.add('mb-rvh'); grid.classList.add('mb-rq');
  const secs = [grid.querySelector(':scope > section.panel'), ...grid.querySelectorAll('.req-side-in > section.panel'), main.querySelector(':scope > section.panel')].filter(Boolean).map(sec => { const t = sec.querySelector(':scope > .panel-h .panel-t'); return {sec, name: t ? t.textContent.trim() : ''}; }).filter(x => x.name && x.sec.style.display !== 'none' && !x.sec.classList.contains('perm-hide'));
  let bar = main.querySelector(':scope > .mb-tabs');
  if (!secs.length) { if (bar) bar.remove(); return; }
  if (!bar) { bar = mbEl('div', 'mb-tabs mb-many'); grid.before(bar); }
  const tsig = secs.map(x => x.name).join('|');
  if (bar.dataset.sig !== tsig) { bar.dataset.sig = tsig; bar.replaceChildren(...secs.map(x => { const sp = mbEl('span', null, x.name); sp.onclick = () => mbTabGo(x.name); return sp; })); }
  if (!secs.some(x => x.name === mbPTab)) { mbPTab = secs[0].name; mbPAnim = null; }
  if (!mbPAnim) mbPSel = mbPTab;
  const tabSp = [...bar.querySelectorAll(':scope > span')];
  secs.forEach((x, i) => { x.sec.classList.add('mb-rqp'); x.sec.classList.toggle('mb-hide', x.name !== mbPTab); if (tabSp[i]) tabSp[i].classList.toggle('on', x.name === mbPSel); });
  if (!mbPAnim) { const k = secs.findIndex(x => x.name === mbPTab); mbBlobDraw(bar, 0, k, k); }
  secs.forEach((x, i) => {
    const sec = x.sec, hd = sec.querySelector(':scope > .panel-h'), pb = sec.querySelector(':scope > .panel-b');
    if (!hd || !pb || !(sec.querySelector('.fit-b') || sec.querySelector('table.t') || sec.querySelector('.pager') || hd.querySelector('input[type=search]'))) return;  // 新建修正单：只靠样式排
    // 筛选／搜索放清单上面；说明小字（手机版不写路径）；删除所选记录放最下面居中
    let tools = pb.querySelector(':scope > .mb-tools');
    if (!tools) {
      tools = mbEl('div', 'mb-tools'); const sel = hd.querySelector('select'), inp = hd.querySelector('input[type=search]'), tip = hd.querySelector('.muted.sm');
      if (sel) { tools.append(sel); sel.addEventListener('change', () => { sec.dataset.pg = 1; }); }
      if (inp) { tools.append(inp.parentElement); inp.addEventListener('input', () => { sec.dataset.pg = 1; }); }
      if (tip) tools.append(mbEl('div', 'mb-tip', tip.textContent.replace(/保存在\s*\S+?，/, '').trim()));
      if (tools.childNodes.length) pb.prepend(tools); else tools = null;
    }
    const fit = sec.querySelector('.fit-b'); if (fit) fit.classList.add('mb-src');
    mbReqList(sec);
    mbBtmProxy(sec, hd.querySelector('.btn'));
  });
}
/* ———————————————— 档案总览：清单一整块；点文件换成文件内容；按钮按「{ 管理文件夹 }／{ 管理文件 }」才出现一排 */
let mbFOpen = false, mbFKey = '';
const MB_FILE_PAGES = ['files', 'rules', 'legal'];  // 档案总览、文案规则、平台法规是同一个页面做出来的，排法一样
function mbFilesFix() {
  if (!MB_ON) return;
  let page = ''; try { page = route().page; } catch (e) {}
  if (!MB_FILE_PAGES.includes(page)) return;
  const main = document.querySelector('#main'), ph = main && main.querySelector(':scope > .phead'), split = main && main.querySelector(':scope > .split');
  if (!ph || !split) return;
  const tree = split.querySelector(':scope > .tree'), viewer = split.querySelector(':scope > .viewer'), h1 = ph.querySelector('h1'); if (!tree || !viewer || !h1) return;
  const bn = p => p.replace(/\/+$/, '').split('/').pop();
  let path = ''; try { path = decodeURIComponent(location.hash.replace(/^#\/[^/]+\/?/, '')); } catch (e) {}
  const isFile = !!path && !S._treeIsDir && !!viewer.querySelector('.fv-h');
  const k = page + (isFile ? ':f:' : ':t:') + path; if (k !== mbFKey) { mbFKey = k; mbFOpen = false; }
  ph.classList.add('mb-rvh'); ph.classList.toggle('mb-flh', isFile); split.classList.add('mb-fl'); split.classList.toggle('mb-file', isFile); split.classList.toggle('mb-tree', !isFile);
  // 按钮：按的是原本那一颗；不显示的不画，变灰的画出来但按不了
  const btns = [...(isFile ? viewer.querySelectorAll('.fv-acts > .btn') : tree.querySelectorAll('.tree-tools > .btn'))].filter(b => b.style.display !== 'none' && !b.classList.contains('perm-hide'));
  let cr = main.querySelector(':scope > .mb-flc');
  if (isFile) {  // 左上「档案总览 / 文件夹名」，点了回清单
    if (!cr) { cr = mbEl('div', 'mb-flc', mbEl('span', 'mb-cr')); ph.after(cr); }
    const c = cr.querySelector('.mb-cr'), dir = path.includes('/') ? path.replace(/\/[^/]*$/, '') : '', title = ((MENU.flatMap(m => [m, ...(m[2] || [])]).find(m => m[0] === page) || [])[1]) || h1.textContent.trim(), sig = title + ' / ' + (dir ? bn(dir) : '');
    if (c.dataset.sig !== sig) { c.dataset.sig = sig; const u = document.createElement('u'); u.textContent = title; c.replaceChildren(u, dir ? ' / ' + bn(dir) : ''); }
    c.onclick = () => { S._treeIsDir = true; go(page, dir); };
  } else if (cr) { cr.remove(); cr = null; }
  const host = isFile ? cr : ph; for (const o of main.querySelectorAll('.mb-pa')) if (o.parentElement !== host) o.remove();
  let tg = host.querySelector(':scope > .mb-pa');
  if (!btns.length) { if (tg) tg.remove(); }
  else {
    if (!tg) { tg = mbEl('span', 'mb-pa'); host.append(tg); }
    const t = mbFOpen ? '{ 完成 }' : isFile ? '{ 管理文件 }' : '{ 管理文件夹 }'; if (tg.textContent !== t) tg.textContent = t;
    tg.classList.toggle('done', mbFOpen); tg.onclick = () => { mbFOpen = !mbFOpen; mbFixNow(); };
  }
  let row = main.querySelector(':scope > .mb-pacts');
  if (!mbFOpen || !btns.length) { if (row) row.remove(); }
  else {
    if (!row) row = mbEl('div', 'mb-pacts mb-fla'); if (host.nextElementSibling !== row) host.after(row);
    row.classList.toggle('mb-t', !isFile); row.classList.toggle('mb-5', btns.length >= 5);
    const sig = btns.map(b => b.textContent.trim() + (mbGrayEl(b) ? ':g' : '')).join('|');
    if (row.dataset.sig !== sig || row._btns !== btns[0]) { row.dataset.sig = sig; row._btns = btns[0]; row.replaceChildren(...btns.map(b => { const off = mbGrayEl(b), sp = mbEl('span', off ? 'mb-off' : null, '{ ' + b.textContent.trim() + ' }'); if (!off) sp.onclick = () => b.click(); return sp; })); }
  }
  // 当前文件夹：只写文件夹名，不写整串路径
  const cur = tree.querySelector('.tree-tools .cur');
  if (cur) { let m = tree.querySelector('.tree-tools .mb-cur'); if (!m) { m = mbEl('div', 'mb-cur'); cur.after(m); } const t = cur.textContent.replace(/：(.*)$/, (a, p) => '：' + bn(p)); if (m.textContent !== t) m.textContent = t; }
  // 文件内容：每个小节（小标题＋后面的内容）放进带标签的框
  const md = viewer.querySelector('.fv-b .md');
  if (md && !md.dataset.mb) {
    md.dataset.mb = '1'; const lv = md.querySelector(':scope > h2') ? 'H2' : md.querySelector(':scope > h3') ? 'H3' : '';
    if (lv) { let w = null; for (const el of [...md.children]) { if (el.tagName === lv) { w = mbEl('div', 'ws-win', mbEl('div', 'ws-win-t', el.textContent.trim())); el.before(w); el.remove(); continue; } if (el.tagName === 'H1') { w = null; continue; } if (w) w.append(el); } }
  }
  // 打开的文件：只写档名
  const fp = viewer.querySelector('.fv-h .fv-path');
  if (fp) { let n = viewer.querySelector('.fv-h .mb-fname'); if (!n) { n = mbEl('div', 'mb-fname'); fp.after(n); } const t = bn(fp.textContent.trim()); if (n.textContent !== t) n.textContent = t; }
}
/* ———————————————— 系列管理：三层——系列列表 → 系列商品（跟商品管理页一样的商品卡）→ 用词分配表 */
let mbSrWords = false, mbSrKey = '', mbSrLv = 0, mbSrSize = 10;
function mbSeriesFix() {
  if (!MB_ON) return;
  let page = ''; try { page = route().page; } catch (e) {}
  if (page !== 'series') return;
  const main = document.querySelector('#main'), ph = main && main.querySelector(':scope > .phead'), grid = main && main.querySelector(':scope > .qgrid');
  if (!ph || !grid) return;
  const qm = grid.querySelector('.qmain'), ps = qm ? [...qm.querySelectorAll(':scope > section.panel')] : [], p1 = ps[0];
  const T = s => { const t = s && s.querySelector(':scope > .panel-h .panel-t'); return t ? t.textContent.trim() : ''; }, p2 = ps.find((s, i) => i > 0 && /^用词分配表/.test(T(s)));
  const shown = e => !!e && e.style.display !== 'none' && !e.classList.contains('perm-hide');
  let arg = ''; try { arg = decodeURIComponent(location.hash.replace(/^#\/series\/?/, '')); } catch (e) {}
  if (location.hash !== mbSrKey) { mbSrKey = location.hash; mbSrWords = false; }
  const lv = !arg || !p1 || !T(p1) ? 1 : (mbSrWords && shown(p2)) ? 3 : 2;
  ph.classList.add('mb-rvh'); ph.classList.toggle('mb-flh', lv > 1); grid.classList.add('mb-sr'); for (const n of [1, 2, 3]) grid.classList.toggle('mb-l' + n, lv === n);
  if (p1) p1.classList.add('mb-hide'); for (const sc of ps) if (sc !== p1) sc.classList.toggle('mb-hide', !(lv === 3 && sc === p2));
  // 左上：系列管理（回系列列表）／系列名（回系列商品）
  let cr = main.querySelector(':scope > .mb-flc'), hd = main.querySelector(':scope > .mb-srh'), row = main.querySelector(':scope > .mb-flc > .mb-srb');
  const top = () => { main.scrollTop = 0; };
  if (lv === 1) { if (cr) cr.remove(); if (hd) hd.remove(); }
  else {
    const name = T(p1).replace(/（\d+）$/, ''), h1 = ph.querySelector('h1'), title = ((MENU.flatMap(m => [m, ...(m[2] || [])]).find(m => m[0] === 'series') || [])[1]) || (h1 ? h1.textContent.trim() : '');
    if (!cr) { cr = mbEl('div', 'mb-flc', mbEl('span', 'mb-cr')); ph.after(cr); row = null; }
    const c = cr.querySelector('.mb-cr'), sig = lv + '|' + name;
    if (c.dataset.sig !== sig) {
      c.dataset.sig = sig; const u = document.createElement('u'); u.textContent = title; u.onclick = () => go('series'); c.replaceChildren(u);
      if (lv === 3) { const u2 = document.createElement('u'); u2.textContent = name; u2.onclick = () => { mbSrWords = false; mbFixNow(); top(); }; c.append(' / ', u2); }
    }
    if (!hd) { hd = mbEl('div', 'mb-srh', mbEl('div', 'mb-fname'), mbEl('div', 'mb-meta')); cr.after(hd); }
    hd.classList.toggle('mb-big', lv === 2);
    const src = lv === 3 ? p2 : p1, mt = src.querySelector(':scope > .panel-h .muted'), t1 = T(src), t2 = mt ? mt.textContent.replace(/替换词来自\s*\S+$/, '').trim() : '';  // 手机版不写路径
    if (hd.firstChild.textContent !== t1) hd.firstChild.textContent = t1; if (hd.lastChild.textContent !== t2) hd.lastChild.textContent = t2;
    // 第二层的按钮：{ 管理商品 }（按的是原本那一颗，权限照原本那一颗）、{ 用词分配表 }（进第三层）——跟「系列管理」同一排，靠右
    if (lv === 2) {
      const b = p1.querySelector(':scope > .panel-h .btn'), acts = [];
      if (shown(b)) acts.push([b.textContent.trim(), mbGrayEl(b), () => b.click()]);
      if (shown(p2)) acts.push(['用词分配表', false, () => { mbSrWords = true; mbFixNow(); top(); }]);
      if (!acts.length) { if (row) row.remove(); }
      else {
        if (!row || !row.isConnected) { row = mbEl('span', 'mb-srb'); cr.append(row); }
        const sg = acts.map(a => a[0] + (a[1] ? ':g' : '')).join('|');
        if (row.dataset.sig !== sg || row._b !== b) { row.dataset.sig = sg; row._b = b; row.replaceChildren(...acts.map(a => { const sp = mbEl('span', a[1] ? 'mb-off' : null, '{ ' + a[0] + ' }'); if (!a[1]) sp.onclick = a[2]; return sp; })); }
      }
    } else if (row) row.remove();
    // 第三层：{ 保存用词分配表 } 放最下面居中，按的是原本那一颗
    if (lv === 3) {
      const sb = p2.querySelector(':scope > .panel-h .btn'), pb = p2.querySelector(':scope > .panel-b'); let btm = pb && pb.querySelector(':scope > .mb-btm');
      if (pb) {
        if (!shown(sb)) { if (btm) btm.remove(); }
        else {
          if (!btm) { const nb = mbEl('button', 'btn', sb.textContent.trim()); nb.type = 'button'; btm = mbEl('div', 'mb-btm', nb); pb.append(btm); }
          const nb = btm.querySelector('.btn'); nb.onclick = () => sb.click(); const off = mbGrayEl(sb); if (nb.disabled !== off) nb.disabled = off; if (pb.lastElementChild !== btm) pb.append(btm);
        }
      }
    }
  }
  // 第二层：系列商品排成跟商品管理页一样——两栏的商品卡（预览图、状态、简称、SKU），下面是页码；点商品卡进商品页
  let low = main.querySelector(':scope > .mb.mb-srl');
  if (lv !== 2) { if (low) low.remove(); }
  else {
    const ms = seriesMembers(arg), sg = arg + '|' + ms.map(x => x.path + ':' + stOf(x)).join(',');
    if (!low) { low = mbEl('div', 'mb mb-srl', mbEl('div', 'mb-lower', mbEl('div', 'mb-grid'), mbEl('div', 'mb-pg'))); grid.after(low); }
    if (low.dataset.sig !== sg) {
      low.dataset.sig = sg; const g = low.querySelector('.mb-grid'), pg = low.querySelector('.mb-pg'); let pn = 1;
      const draw = () => {
        const pages = Math.max(1, Math.ceil(ms.length / mbSrSize)); if (pn > pages) pn = pages; g.innerHTML = '';
        for (const x of ms.slice((pn - 1) * mbSrSize, pn * mbSrSize)) {
          const st = stOf(x), pic = mbEl('div', 'mb-im'), noPic = () => { pic.classList.add('none'); pic.textContent = '无预览图'; };
          if (x.previews && x.previews[0]) objURL(x.previews[0]).then(u => { pic.style.backgroundImage = `url("${u}")`; }).catch(noPic); else noPic();
          const t = mbEl('div', 'mb-tile', pic, mbEl('span', 'mb-tg s-' + st, st), mbEl('div', 'mb-nm', x.short), mbEl('div', 'mb-sk', x.form === '组合链接' ? '组合链接' : oneline(x.code)));
          t.onclick = () => go('product', x.path); g.append(t);
        }
        if (!ms.length) g.append(mbEl('div', 'mb-none', '这个系列没有商品。'));
        pg.innerHTML = ''; const sz = document.createElement('select');
        for (const n of [10, 20, 50, 100]) { const o = document.createElement('option'); o.value = String(n); o.textContent = String(n); if (n === mbSrSize) o.selected = true; sz.append(o); }
        sz.onchange = () => { mbSrSize = +sz.value; pn = 1; draw(); if (mbObs) mbObs.takeRecords(); };
        const prev = mbEl('span', pn > 1 ? '' : 'dim', '{上一页}'), next = mbEl('span', pn < pages ? '' : 'dim', '{下一页}');
        prev.onclick = () => { if (pn > 1) { pn--; draw(); top(); if (mbObs) mbObs.takeRecords(); } }; next.onclick = () => { if (pn < pages) { pn++; draw(); top(); if (mbObs) mbObs.takeRecords(); } };
        pg.append(mbEl('span', null, `共 ${ms.length} 条 · `, mbEl('span', 'mb-psz', `每页 ${mbSrSize} 条 ▾`, sz)), mbEl('span', null, prev, `　${pn} / ${pages}　`, next)); pg.style.display = ms.length ? '' : 'none';
      };
      draw();
    }
  }
  // 第一层：一个系列一张卡（跟商品管理页的商品卡同一种）——左上角分类，四格是这个系列前四件商品的预览图，下面系列名和件数；点卡片进系列商品
  let box = main.querySelector(':scope > .mb.mb-srs');
  if (lv !== 1) { if (box) box.remove(); }
  else {
    const sg = S.shared.map(x => x.path + ':' + seriesMembers(x.path).map(m => (m.previews && m.previews[0]) || '').join(',')).join('|');
    if (!box) { box = mbEl('div', 'mb mb-srs', mbEl('div', 'mb-lower', mbEl('div', 'mb-slist'))); grid.after(box); }
    if (box.dataset.sig !== sg) {
      box.dataset.sig = sg; const list = box.querySelector('.mb-slist'); list.innerHTML = '';
      for (const x of S.shared) {
        const ms = seriesMembers(x.path), one = ms.filter(m => m.form !== '组合链接'), th = mbEl('div', 'mb-sth');
        for (let i = 0; i < 4; i++) { const m = one[i], im = mbEl('div', 'mb-sim'); if (m && m.previews && m.previews[0]) objURL(m.previews[0]).then(u => { im.style.backgroundImage = `url("${u}")`; }).catch(() => {}); th.append(im); }
        const c = mbEl('div', 'mb-scard', mbEl('span', 'mb-tg', catOf(x.cat).label), th, mbEl('div', 'mb-sft', mbEl('b', null, seriesName(x.path)), mbEl('span', null, `${one.length} 件${ms.some(m => m.form === '组合链接') ? '＋组合链接' : ''}`)));
        c.onclick = () => go('series', x.path); list.append(c);
      }
      if (!S.shared.length) list.append(mbEl('div', 'mb-none', '还没有系列'));
    }
  }
  if (lv !== mbSrLv) { mbSrLv = lv; top(); }
}
// 只有 iPhone、iPad 的 Safari 才量屏幕高度（微信、Chrome、加到主屏幕、安卓都不量）
const MB_IOS = (() => { try { const u = navigator.userAgent; return CSS.supports('-webkit-touch-callout', 'none') && /Safari\//.test(u) && !/CriOS|FxiOS|EdgiOS|OPiOS|MicroMessenger|QQ\//.test(u) && !navigator.standalone; } catch (e) { return false; } })();
// 屏幕高度：100lvh 和 window.outerHeight 里大的那个（Safari 的样式拿不到浮动工具列后面那一段）
function mbScreenH() {
  const de = document.documentElement;
  const on = MB_IOS && de.classList.contains('mob') && !!document.body; de.classList.toggle('mb-ios', on);
  if (!on) { de.style.removeProperty('--mb-h'); return; }
  const p = document.createElement('div'); p.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100lvh;visibility:hidden;pointer-events:none';
  document.body.appendChild(p); const l = p.getBoundingClientRect().height; p.remove();
  // 真机上 window.outerHeight 不到屏幕最底（菜单、空白页底部都停在 100lvh 那条线），再跟屏幕本身的高度比，取最大的
  const sc = window.screen ? (window.matchMedia('(orientation: portrait)').matches ? Math.max(screen.height, screen.width) : Math.min(screen.height, screen.width)) : 0;
  de.style.setProperty('--mb-h', Math.max(l, window.outerHeight || 0, sc || 0).toFixed(2) + 'px');
}
// 页面加高以后整份文档会被滑动（顶栏被推到状态栏后面）：一滑就归零；正在打字、放大画面时不管
window.addEventListener('scroll', () => {
  if (!document.documentElement.classList.contains('mb-ios') || !window.scrollY) return;
  const a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
  if (window.visualViewport && visualViewport.scale > 1.01) return;
  window.scrollTo(0, 0);
}, {passive: true});
window.addEventListener('resize', mbScreenH); window.addEventListener('orientationchange', () => setTimeout(mbScreenH, 300));
// 最下面留给浏览器工具列的那一段：颜色跟着页面最下面那一块；回传这一段的高度
function mbTbTint(el) {
  const main = document.querySelector('#main'); if (!main) return 0;
  if (el) main.style.setProperty('--mb-tbc', getComputedStyle(el).backgroundColor); else main.style.removeProperty('--mb-tbc');
  return parseFloat(getComputedStyle(main, '::after').height) || 0;
}
// 内容不满一页时，让浅色那块刚好铺到画面最底（不露出页面底色）
function mbFill(el) {
  const main = document.querySelector('#main'); if (!el || !main) return;
  const tb = mbTbTint(el);
  if (el.style.minHeight) el.style.minHeight = '';
  if (main.scrollHeight > main.clientHeight + 1) return;
  const r = el.getBoundingClientRect(), mr = main.getBoundingClientRect(), gap = mr.top + main.clientHeight - tb - r.bottom; if (gap <= 0.2) return;
  const cs = getComputedStyle(el); let h = r.height + gap;
  if (cs.boxSizing !== 'border-box') h -= parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
  el.style.minHeight = h.toFixed(2) + 'px';
}
function mbFillPage(page) {
  const q = s => document.querySelector(s);
  if (page === 'review' || page === 'approve') mbFill(q('#main .qgrid.mb-rv:not(.mb-empty) section.panel.mb-tabp:not(.mb-hide)') || q('#main .qgrid.mb-rv.mb-empty > .mb-qempty'));
  else if (page === 'requests') mbFill(q('#main section.panel.mb-rqp:not(.mb-hide)'));
  else if (MB_FILE_PAGES.includes(page)) mbFill(q('#main .split.mb-fl.mb-tree > .tree') || q('#main .split.mb-fl.mb-file > .viewer .fv-b'));
  else if (page === 'series') mbFill(q('#main > .mb.mb-srs > .mb-lower') || q('#main > .mb.mb-srl > .mb-lower') || q('#main .qgrid.mb-sr.mb-l3 .qmain > section.panel:not(.mb-hide)'));
}
function mbPageFix() { let page = ''; try { page = route().page; } catch (e) {} if (page === 'product') mbProductFix(); else if (page === 'review' || page === 'approve') mbQueueFix(); else if (page === 'requests') mbReqFix(); else if (MB_FILE_PAGES.includes(page)) mbFilesFix(); else if (page === 'series') mbSeriesFix(); try { mbFillPage(page); if (page === 'product') mbTbTint([...document.querySelectorAll('#main > *')].filter(e => e.getClientRects().length).pop()); else if (!page || page === 'home') mbTbTint(null); } catch (e) {} }
let mbObs = null;
const mbFixNow = () => { try { mbPageFix(); } catch (e) { console.warn('手机版页面整理', e); } if (mbObs) mbObs.takeRecords(); };  // 自己排版造成的变动不算数，免得一直重排
// 系统画面有变动：在这一格画面画出来之前就排好（用 requestAnimationFrame，不再隔 60 毫秒，电脑版的样子不会闪出来）
const mbProductSoon = () => { if (mbPT) return; mbPT = requestAnimationFrame(() => { mbPT = 0; mbFixNow(); }); };
for (const pgName of ['review', 'approve', 'requests', 'files', 'rules', 'legal', 'series']) { const f0 = PAGES[pgName]; if (f0) PAGES[pgName] = async function () { const r = await f0.apply(this, arguments); if (MB_ON) { mbFixNow(); mbProductSoon(); } return r; }; }
const mbProd1 = PAGES.product;
PAGES.product = async function () { const r = await mbProd1.apply(this, arguments); if (MB_ON) { mbFixNow(); mbProductSoon(); } return r; };
// 电脑版自己之后还会再整理（主档的框、文件和记录的清单、权限的变灰），整理完手机版再排一次
mbObs = new MutationObserver(() => { if (MB_ON && /^#\/(product\/|review|approve|requests|files|rules|legal|series)/.test(location.hash)) mbProductSoon(); });
mbObs.observe(document.documentElement, {childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'disabled']});
window.addEventListener('resize', () => { if (!MB_ON) return; if (/^#\/(review|approve|requests|files|rules|legal|series)/.test(location.hash)) mbProductSoon(); else if (/^#\/products/.test(location.hash)) { try { mbFill(document.querySelector('#main .mb > .mb-lower')); } catch (e) {} } });

/* ———————————————— 手机版 ⇄ 电脑版：画面宽度变了自己切换，不用重新整理（登入状态、所在页面都留着） */
let mbBusy = false;
const mbApply = async () => {
  const want = MB_MQ.matches;
  if (want === MB_ON || mbBusy) return;
  try { if (S && S.dirty) return; } catch (e) {}  // 有还没保存的修改：先不切，保存或离开那一页之后再切
  mbBusy = true; MB_ON = want;
  const de = document.documentElement; de.classList.toggle('mob', want); de.classList.remove('mb-open', 'mb-kb');
  if (want) { const vp = document.querySelector('meta[name=viewport]'); if (vp && !/viewport-fit/.test(vp.content)) vp.content += ', viewport-fit=cover'; }  // 页面铺到浏览器工具列后面
  mbScreenH();
  for (const t of document.querySelectorAll('.mb-toast')) t.remove();
  try {
    if (document.querySelector('header.top')) {  // 已经进到系统里才要重画；启动、登入画面只换样式
      shell(); await render();
      if (!want && !document.querySelector('.ws-tk2')) mbTk0();
    }
  } catch (e) { console.warn('手机版切换', e); }
  mbBusy = false;
  if (MB_MQ.matches !== MB_ON) mbApply();
};
/* ———————————————— 登入画面的键盘：输入时整组放上面；键盘收起来把页面位置归零（iPhone 键盘推过画面后，看到的按钮和点得到的位置会错开） */
let mbKbT = 0, mbTouchIn = 0, mbTouchInp = 0;
const mbInLogin = e => !!(e && e.closest && e.closest('.perm-login'));
const mbZero = () => { try { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch (e) {} };
document.addEventListener('touchstart', e => { if (MB_ON && mbInLogin(e.target)) { mbTouchIn = Date.now(); if (e.target.matches('input')) mbTouchInp = mbTouchIn; } }, {passive: true, capture: true});
document.addEventListener('focusin', e => { if (!MB_ON || !mbInLogin(e.target) || !e.target.matches('input')) return; if (Date.now() - mbTouchInp > 1500 && !document.documentElement.classList.contains('mb-kb')) return;  /* 登入框一打开自动选中账号栏时键盘还没出来：不移位；手指点了输入框才移 */ clearTimeout(mbKbT); document.documentElement.classList.add('mb-kb'); });
document.addEventListener('click', e => { if (MB_ON && mbInLogin(e.target) && e.target.matches('input')) { clearTimeout(mbKbT); document.documentElement.classList.add('mb-kb'); } }, true);  // 账号栏本来就选中时，点它不会再有「选中」事件，所以点击也算
document.addEventListener('focusout', e => {
  if (!MB_ON || !mbInLogin(e.target)) return;
  clearTimeout(mbKbT);
  mbKbT = setTimeout(function chk() {
    if (mbInLogin(document.activeElement) && document.activeElement.matches('input')) return;  // 换到另一个输入框：不动
    if (Date.now() - mbTouchIn < 700) { mbZero(); mbKbT = setTimeout(chk, 700); return; }  // 手指正点在登入框里（例如点登入）：先别移位，免得按钮从手指底下跑掉
    document.documentElement.classList.remove('mb-kb'); mbZero(); setTimeout(mbZero, 300);
  }, 120);
});
if (MB_MQ.addEventListener) MB_MQ.addEventListener('change', mbApply); else MB_MQ.addListener(mbApply);
{ const off = () => { if (!MB_MQ.matches) mbSayOff(); }; if (MB_MQ.addEventListener) MB_MQ.addEventListener('change', off); else MB_MQ.addListener(off); }
window.addEventListener('hashchange', () => { if (MB_ON) { const m = document.querySelector('#main'); if (m) m.scrollTop = 0; } mbApply(); });
mbApply();
}

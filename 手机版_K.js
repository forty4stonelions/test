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
html.mob body{display:flex!important;flex-direction:column!important;height:100dvh!important}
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
.mb-lower{background:var(--box);min-height:100vh;padding-bottom:8px;margin-bottom:-16px}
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
html.mob .mb-tabp .ws-wins > .ws-win:first-child{margin-top:14px!important}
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
  dw.replaceChildren(mbEl('div', 'mb-hd', mbEl('b', null, 'CICIBELLA'), x), opc, ul, ...(ft.children.length ? [ft] : []));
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
  // 轮播：小房间（翻面是待修正）、待生成、待审核、待批示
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
  const slides = [s0, ...[['待生成'], ['待审核', 'dk'], ['待批示']].map(([st, c]) => { const d = mbEl('div', 'mb-slide'); d.append(listSlide(st, c)); return d; })];
  const cl0 = slides[0].cloneNode(true), clN = slides[slides.length - 1].cloneNode(true);  // 头尾各接一张复制的，让最后一张往前接回第一张（一直照顺序转）
  car.append(clN, ...slides, cl0);
  const dots = mbEl('div', 'mb-dots'), dl = slides.map((_, i) => { const d = mbEl('i'); d.onclick = () => goSlide(i); return d; }); dots.append(...dl);
  let cur = 0, hold = false, settle = 0;
  const step = () => slides[0].offsetWidth + 20, N = slides.length;
  const mark = i => { cur = i; dl.forEach((d, j) => d.classList.toggle('on', j === cur)); };
  const jump = pos => { car.style.scrollSnapType = 'none'; car.scrollLeft = pos * step(); car.offsetWidth; car.style.scrollSnapType = ''; };
  const goSlide = i => { const pos = i + 1; mark((i + N) % N); car.scrollTo({left: pos * step(), behavior: 'smooth'}); };
  mark(0);
  car.addEventListener('scroll', () => {
    if (!step()) return;
    const pos = Math.round(car.scrollLeft / step()); mark(((pos - 1) % N + N) % N);
    clearTimeout(settle); settle = setTimeout(() => { const p2 = Math.round(car.scrollLeft / step()); if (p2 === 0) jump(N); else if (p2 === N + 1) jump(1); }, 140);
  }, {passive: true});
  car.addEventListener('touchstart', () => { hold = true; }, {passive: true});
  car.addEventListener('touchend', () => { hold = false; }, {passive: true});
  let idle = 0;  // 每秒数一次，数满 10 秒才换；手指按着、翻到待修正、弹窗开着的时候不数，之后重新从 0 数
  MB_TIMER = setInterval(() => { if (!document.body.contains(car)) { clearInterval(MB_TIMER); return; } if (hold || s0.classList.contains('flip') || document.hidden || document.querySelector('.mask')) { idle = 0; return; } if (++idle >= 10) { idle = 0; goSlide(cur + 1); } }, 1000);
  let tries = 0; const init = () => { if (slides[0].offsetWidth) { jump(1); return; } if (++tries < 120) requestAnimationFrame(init); }; requestAnimationFrame(init);
  const pBoard = mbPerm('home.board');  // 状态看板的权限：不显示就不画轮播和数字；变灰就只能看、不能点
  if (pBoard === 'gray') car.classList.add('mb-dim');
  if (pBoard !== 'hide') root.append(car, dots);
  // 四个数字
  const stat = mbEl('div', 'mb-stat');
  [['待生成', 1], ['待修正', 0], ['待审核', 2], ['待批示', 3]].forEach(([st, idx]) => {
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
  if (!svg) { const NS = 'http://www.w3.org/2000/svg'; svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'mb-blob'); const pe = document.createElementNS(NS, 'path'); pe.setAttribute('fill', '#f2b8cc'); svg.append(pe); bar.append(svg); }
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
  const an = mbPAnim = {to: name, t0: performance.now()}, D = 420;
  const step = now => {
    if (mbPAnim !== an) return;
    const b = document.querySelector('#main .mb-tabs'); if (!b) { mbPAnim = null; return; }
    const t = Math.max(0, Math.min(1, (now - an.t0) / D));
    mbBlobDraw(b, t, i, j);
    if (t >= 0.55 && mbPSel !== name) { mbPSel = name; [...b.querySelectorAll(':scope > span')].forEach(x => x.classList.toggle('on', x.textContent === name)); }
    if (t < 1) requestAnimationFrame(step); else { mbPAnim = null; mbPTab = mbPSel = name; mbPageFix(); }  // 吸到位了才换下面的内容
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
    grid.classList.add('mb-rv', 'mb-empty'); ph.classList.add('mb-rvh'); if (sel) sel.remove();
    const bar0 = grid.querySelector('.mb-tabs'); if (bar0) bar0.remove();
    let c0 = ph.querySelector(':scope > .mb-qn'); if (!c0) { c0 = mbEl('span', 'mb-qn'); ph.append(c0); } const z = stName + ' 0'; if (c0.textContent !== z) c0.textContent = z;
    const et = '没有' + stName + '的商品'; if (!emp) { emp = mbEl('div', 'mb-qempty'); grid.append(emp); } if (emp.textContent !== et) emp.textContent = et;
    return;
  }
  grid.classList.remove('mb-empty'); if (emp) emp.remove();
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
function mbFilesFix() {
  if (!MB_ON) return;
  let page = ''; try { page = route().page; } catch (e) {}
  if (page !== 'files') return;
  const main = document.querySelector('#main'), ph = main && main.querySelector(':scope > .phead'), split = main && main.querySelector(':scope > .split');
  if (!ph || !split) return;
  const tree = split.querySelector(':scope > .tree'), viewer = split.querySelector(':scope > .viewer'), h1 = ph.querySelector('h1'); if (!tree || !viewer || !h1) return;
  const bn = p => p.replace(/\/+$/, '').split('/').pop();
  let path = ''; try { path = decodeURIComponent(location.hash.replace(/^#\/[^/]+\/?/, '')); } catch (e) {}
  const isFile = !!path && !S._treeIsDir && !!viewer.querySelector('.fv-h');
  const k = (isFile ? 'f:' : 't:') + path; if (k !== mbFKey) { mbFKey = k; mbFOpen = false; }
  ph.classList.add('mb-rvh'); ph.classList.toggle('mb-flh', isFile); split.classList.add('mb-fl'); split.classList.toggle('mb-file', isFile); split.classList.toggle('mb-tree', !isFile);
  // 按钮：按的是原本那一颗；不显示的不画，变灰的画出来但按不了
  const btns = [...(isFile ? viewer.querySelectorAll('.fv-acts > .btn') : tree.querySelectorAll('.tree-tools > .btn'))].filter(b => b.style.display !== 'none' && !b.classList.contains('perm-hide'));
  let cr = main.querySelector(':scope > .mb-flc');
  if (isFile) {  // 左上「档案总览 / 文件夹名」，点了回清单
    if (!cr) { cr = mbEl('div', 'mb-flc', mbEl('span', 'mb-cr')); ph.after(cr); }
    const c = cr.querySelector('.mb-cr'), dir = path.includes('/') ? path.replace(/\/[^/]*$/, '') : '', title = h1.textContent.trim(), sig = title + ' / ' + (dir ? bn(dir) : '');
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
function mbPageFix() { let page = ''; try { page = route().page; } catch (e) {} if (page === 'product') mbProductFix(); else if (page === 'review' || page === 'approve') mbQueueFix(); else if (page === 'requests') mbReqFix(); else if (page === 'files') mbFilesFix(); }
let mbObs = null;
const mbFixNow = () => { try { mbPageFix(); } catch (e) { console.warn('手机版页面整理', e); } if (mbObs) mbObs.takeRecords(); };  // 自己排版造成的变动不算数，免得一直重排
// 系统画面有变动：在这一格画面画出来之前就排好（用 requestAnimationFrame，不再隔 60 毫秒，电脑版的样子不会闪出来）
const mbProductSoon = () => { if (mbPT) return; mbPT = requestAnimationFrame(() => { mbPT = 0; mbFixNow(); }); };
for (const pgName of ['review', 'approve', 'requests', 'files']) { const f0 = PAGES[pgName]; if (f0) PAGES[pgName] = async function () { const r = await f0.apply(this, arguments); if (MB_ON) { mbFixNow(); mbProductSoon(); } return r; }; }
const mbProd1 = PAGES.product;
PAGES.product = async function () { const r = await mbProd1.apply(this, arguments); if (MB_ON) { mbFixNow(); mbProductSoon(); } return r; };
// 电脑版自己之后还会再整理（主档的框、文件和记录的清单、权限的变灰），整理完手机版再排一次
mbObs = new MutationObserver(() => { if (MB_ON && /^#\/(product\/|review|approve|requests|files)/.test(location.hash)) mbProductSoon(); });
mbObs.observe(document.documentElement, {childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'disabled']});

/* ———————————————— 手机版 ⇄ 电脑版：画面宽度变了自己切换，不用重新整理（登入状态、所在页面都留着） */
let mbBusy = false;
const mbApply = async () => {
  const want = MB_MQ.matches;
  if (want === MB_ON || mbBusy) return;
  try { if (S && S.dirty) return; } catch (e) {}  // 有还没保存的修改：先不切，保存或离开那一页之后再切
  mbBusy = true; MB_ON = want;
  const de = document.documentElement; de.classList.toggle('mob', want); de.classList.remove('mb-open', 'mb-kb');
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
window.addEventListener('hashchange', () => { if (MB_ON) { const m = document.querySelector('#main'); if (m) m.scrollTop = 0; } mbApply(); });
mbApply();
}

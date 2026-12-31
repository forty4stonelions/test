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
/* 账号、密码输入框跟登入钮一样高（登入钮＝字高 6.72vw＋上下 4.4vw） */
html.mob .perm-login .pl-row input{height:11.12vw!important;padding-top:0!important;padding-bottom:0!important;box-sizing:border-box!important}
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
    const d = mbEl('div', null, '{ ' + c.textContent.trim() + ' }'); d.onclick = () => { close(); c.click(); }; ft.append(d);
  }
  const {page} = route(), k = NAV_OF[page] || page;
  const ul = mbEl('ul');
  const subKeys = MENU.flatMap(m => (m[2] || []).map(x => x[0]));
  const li = (key, label, sub) => { const l = mbEl('li', (sub ? 'sub' : '') + ((sub ? key === page : key === k && !subKeys.includes(page)) ? ' on' : ''), mbEl('i'), label); l.onclick = () => { close(); mbLeave('#/' + key); }; return l; };
  for (const [key, label, subs] of MENU) {
    const row = li(key, label); ul.append(row);
    if (!subs) continue;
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

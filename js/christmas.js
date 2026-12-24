(() => {
  "use strict";
  const core = window.XmasCore;
  if (!core) return;
  const $ = (id) => document.getElementById(id);
  const ASSET = {
    snowman: "assets/snowman.png", santa: "assets/santa_sleigh.png",
    apple: "assets/apple_red.png", gold: "assets/apple_gold.png",
    gift: "assets/gift.png", ginger: "assets/gingerbread.png", starCandy: "assets/star_candy.png",
    bell: "assets/bell.png", stocking: "assets/stocking.png",
    cane: "assets/candy_cane.png", star: "assets/star_ornament.png"
  };
  const CATALOG = [
    { id: "gift", badge: "01 · 惊喜收集", name: "拆礼物盲盒", desc: "拆开 12 份圣诞礼物，收集装饰、祝福与隐藏款。" },
    { id: "card", badge: "02 · 创作分享", name: "圣诞贺卡工坊", desc: "自由拼贴贴纸与祝福语，导出专属圣诞贺卡。" },
    { id: "seek", badge: "03 · 观察解谜", name: "雪夜寻物", desc: "90 秒内从雪夜场景里找出 10 件藏起来的圣诞小物。" },
    { id: "tree", badge: "04 · 自由布置", name: "装扮圣诞树", desc: "挑选彩灯与挂饰，亲手装扮圣诞树并保存作品。" },
    { id: "rhythm", badge: "05 · 节奏演奏", name: "铃儿响叮当", desc: "四轨音符下落，踩准节拍奏响 Jingle Bells。" },
    { id: "delivery", badge: "06 · 派送挑战", name: "圣诞老人送礼", desc: "看准冒烟的烟囱，把礼物准确投进去。" },
    { id: "snowball", badge: "07 · 瞄准射击", name: "雪球大战", desc: "点击发射雪球，击中树后探头的小雪人。" }
  ];

  const style = document.createElement("style");
  style.textContent = `
  .act-head { display:flex; align-items:center; gap:14px; z-index:3; flex-wrap:wrap; width:100%; }
  .act-back { border:1px solid var(--panel-border); background:var(--panel); color:var(--cream); border-radius:999px; padding:8px 16px; cursor:pointer; font-size:13px; backdrop-filter:blur(8px); }
  .act-back:hover { border-color:var(--gold); }
  .act-title h2 { margin:0; font-size:20px; color:var(--gold); font-family:"Noto Serif SC","Songti SC",serif; }
  .act-title span { font-size:12px; color:rgba(255,244,221,.75); }
  .act-stats { margin-left:auto; display:flex; gap:8px; flex-wrap:wrap; }
  .act-stat { background:var(--panel); border:1px solid var(--panel-border); border-radius:999px; padding:6px 13px; font-size:13px; backdrop-filter:blur(8px); }
  .act-stat strong { color:var(--gold); font-variant-numeric:tabular-nums; }
  .act-body { position:relative; flex:1; min-height:0; width:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; }
  .act-btn { border:1px solid var(--panel-border); background:var(--panel); color:var(--cream); border-radius:999px; padding:9px 18px; font-size:13px; cursor:pointer; backdrop-filter:blur(8px); }
  .act-btn:hover { border-color:var(--gold); }
  .act-btn.primary { background:linear-gradient(180deg,#f2615e,#b3262b); border-color:transparent; font-weight:700; }
  .act-panel { background:rgba(14,22,48,.8); border:1px solid var(--panel-border); border-radius:18px; backdrop-filter:blur(10px); box-shadow:0 18px 44px rgba(0,0,0,.35); }
  .gift-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; width:min(92vw,640px); }
  @media(max-width:520px){ .gift-grid { grid-template-columns:repeat(3,1fr); gap:10px; } }
  .gift-box { position:relative; aspect-ratio:1; border-radius:16px; border:1px solid rgba(255,236,196,.25); background:rgba(255,255,255,.06); cursor:pointer; display:grid; place-items:center; transition:transform .15s,border-color .15s; }
  .gift-box:hover { transform:translateY(-3px) rotate(-2deg); border-color:var(--gold); }
  .gift-box img { width:66%; height:66%; object-fit:contain; filter:drop-shadow(0 8px 12px rgba(0,0,0,.35)); }
  .gift-box .num { position:absolute; top:7px; left:10px; font-size:11px; color:var(--gold); opacity:.8; }
  .gift-box.shake { animation:giftShake .42s ease-in-out; }
  @keyframes giftShake { 0%,100%{transform:rotate(0)} 20%{transform:rotate(-9deg) scale(1.08)} 50%{transform:rotate(8deg) scale(1.08)} 80%{transform:rotate(-4deg)} }
  .gift-box.opened { opacity:.35; cursor:default; transform:none; }
  .gift-box.opened img { filter:grayscale(.7); }
  .gift-bar { margin-top:14px; font-size:13px; color:var(--cream); background:var(--panel); border:1px solid var(--panel-border); border-radius:999px; padding:8px 18px; }
  .gift-bar strong { color:var(--gold); }
  .gift-reward { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:min(86vw,340px); padding:24px; text-align:center; z-index:6; }
  .gift-reward.hidden { display:none; }
  .gift-reward img { width:96px; height:96px; object-fit:contain; filter:drop-shadow(0 8px 16px rgba(0,0,0,.4)); }
  .gift-reward h3 { margin:10px 0 6px; color:var(--gold); font-size:20px; }
  .gift-reward p { margin:0 0 14px; font-size:13px; color:rgba(255,244,221,.8); }
  .card-studio { display:flex; gap:18px; width:min(94vw,860px); align-items:stretch; justify-content:center; flex-wrap:wrap; }
  .card-preview { position:relative; width:min(44vw,320px); aspect-ratio:3/4; border-radius:16px; overflow:hidden; border:2px solid rgba(255,236,196,.5); box-shadow:0 20px 50px rgba(0,0,0,.45); flex-shrink:0; }
  .card-bg { position:absolute; inset:0; background:url("assets/background.jpg") center/cover; }
  .card-bg.warm { filter:sepia(.28) saturate(1.25) brightness(1.08); }
  .card-bg.aurora { filter:hue-rotate(35deg) saturate(1.3); }
  .card-stickers { position:absolute; inset:0; }
  .card-sticker { position:absolute; width:64px; height:64px; object-fit:contain; cursor:grab; touch-action:none; filter:drop-shadow(0 5px 8px rgba(0,0,0,.4)); }
  .card-sticker:active { cursor:grabbing; }
  .card-text { position:absolute; left:8%; right:8%; bottom:6%; padding:10px 12px; border-radius:12px; background:rgba(14,22,48,.72); color:var(--cream); font-size:13px; line-height:1.6; text-align:center; white-space:pre-wrap; }
  .card-tools { flex:1; min-width:250px; padding:16px; }
  .tool-label { font-size:12px; color:var(--gold); margin:10px 0 7px; }
  .tool-label:first-child { margin-top:0; }
  .tool-row { display:flex; gap:7px; flex-wrap:wrap; }
  .tool-chip { border:1px solid rgba(255,236,196,.25); background:rgba(255,255,255,.06); color:var(--cream); border-radius:10px; padding:6px 10px; font-size:12px; cursor:pointer; }
  .tool-chip:hover, .tool-chip.on { border-color:var(--gold); background:rgba(255,214,122,.16); }
  .tool-chip img { width:26px; height:26px; object-fit:contain; vertical-align:middle; }
  .card-tools textarea { width:100%; border-radius:10px; border:1px solid var(--panel-border); background:rgba(255,255,255,.07); color:var(--cream); padding:8px 10px; font-size:13px; font-family:inherit; resize:none; }
  .seek-stage { position:relative; width:min(96vw,1100px); height:min(72vh,620px); }
  .seek-item { position:absolute; object-fit:contain; cursor:pointer; transition:transform .2s,filter .2s; filter:drop-shadow(0 3px 6px rgba(0,0,0,.4)); }
  .seek-item:hover { transform:scale(1.15) rotate(0deg) !important; }
  .seek-item.found { opacity:.3; cursor:default; filter:grayscale(.8); }
  .seek-item.hint { animation:seekHint .6s ease-in-out 3; }
  @keyframes seekHint { 0%,100%{filter:drop-shadow(0 0 0 transparent)} 50%{filter:drop-shadow(0 0 18px #ffd67a) brightness(1.5)} }
  .seek-list { display:flex; gap:6px; flex-wrap:wrap; justify-content:center; margin-top:10px; }
  .seek-list span { font-size:11px; padding:4px 10px; border-radius:999px; background:var(--panel); border:1px solid var(--panel-border); color:rgba(255,244,221,.65); }
  .seek-list span.found { color:var(--gold); border-color:var(--gold); }
  .deco-layer { position:absolute; inset:0; pointer-events:none; }
  .deco-item { position:absolute; pointer-events:auto; cursor:grab; touch-action:none; filter:drop-shadow(0 5px 10px rgba(0,0,0,.4)); }
  .deco-item:active { cursor:grabbing; }
  .deco-lamp { width:12px; height:12px; margin:-6px 0 0 -6px; border-radius:50%; background:var(--lc); box-shadow:0 0 10px 4px var(--lc),0 0 20px 8px var(--lc); }
  .deco-bar { display:flex; gap:7px; flex-wrap:wrap; justify-content:center; margin-top:10px; padding:10px 14px; }
  .deco-chip { border:1px solid rgba(255,236,196,.25); background:rgba(255,255,255,.06); border-radius:10px; padding:5px 9px; cursor:pointer; font-size:12px; color:var(--cream); display:flex; align-items:center; gap:5px; }
  .deco-chip.on { border-color:var(--gold); background:rgba(255,214,122,.18); }
  .deco-chip .swatch { width:12px; height:12px; border-radius:50%; background:var(--lc); box-shadow:0 0 6px var(--lc); }
  .deco-chip img { width:24px; height:24px; object-fit:contain; }
  .rhythm-wrap { width:min(96vw,640px); height:min(72vh,560px); position:relative; display:flex; gap:6px; justify-content:center; }
  .rhythm-lane { position:relative; flex:1; border-radius:12px; background:rgba(14,22,48,.55); border:1px solid rgba(255,236,196,.18); overflow:hidden; cursor:pointer; }
  .rhythm-lane .key { position:absolute; bottom:10px; left:50%; transform:translateX(-50%); width:42px; height:42px; border-radius:50%; background:rgba(255,255,255,.1); border:1px solid var(--panel-border); display:grid; place-items:center; font-size:16px; color:var(--cream); z-index:2; }
  .rhythm-lane.hit .key { background:var(--gold); color:#221833; }
  .rhythm-line { position:absolute; left:0; right:0; bottom:74px; height:3px; background:var(--gold); box-shadow:0 0 12px var(--gold); z-index:1; }
  .rnote { position:absolute; left:50%; width:52px; height:28px; margin-left:-26px; border-radius:8px; background:linear-gradient(180deg,#ffd67a,#f2615e); border:1px solid rgba(255,255,255,.6); box-shadow:0 4px 12px rgba(0,0,0,.35); z-index:3; }
  .rjudge { position:absolute; top:16%; left:50%; transform:translateX(-50%); font-size:20px; font-weight:700; color:var(--gold); text-shadow:0 2px 8px rgba(0,0,0,.7); pointer-events:none; }
  .delivery-stage { position:relative; width:min(96vw,900px); height:min(70vh,520px); }
  .santa-flyer { position:absolute; width:150px; top:4%; left:10%; filter:drop-shadow(0 8px 14px rgba(0,0,0,.4)); transition:left .5s linear; }
  .house { position:absolute; bottom:6%; width:130px; height:150px; cursor:pointer; }
  .house .body { position:absolute; bottom:0; left:8px; right:8px; height:100px; border-radius:8px 8px 0 0; background:linear-gradient(180deg,#7d4a4a,#5b333e); border:2px solid rgba(255,236,196,.25); }
  .house .roof { position:absolute; bottom:92px; left:0; right:0; height:40px; background:#f4f7ff; clip-path:polygon(50% 0,100% 100%,0 100%); }
  .house .chimney { position:absolute; bottom:112px; right:20px; width:22px; height:34px; background:#8c4a4a; border:2px solid rgba(255,255,255,.3); border-radius:3px; }
  .house .window { position:absolute; bottom:34px; left:50%; transform:translateX(-50%); width:32px; height:30px; border-radius:6px; background:#ffd67a; box-shadow:0 0 14px rgba(255,214,122,.7); }
  .house.want .chimney { box-shadow:0 0 16px 5px var(--gold); animation:chimneyPulse .7s infinite alternate; }
  .house.want .smoke { position:absolute; bottom:146px; right:20px; width:22px; height:22px; border-radius:50%; background:rgba(255,255,255,.8); animation:smokeRise 1.2s ease-out infinite; }
  @keyframes chimneyPulse { from{box-shadow:0 0 8px 2px var(--gold)} to{box-shadow:0 0 24px 8px var(--gold)} }
  @keyframes smokeRise { 0%{transform:translateY(0) scale(.5);opacity:.9} 100%{transform:translateY(-48px) scale(1.6);opacity:0} }
  .throw-gift { position:absolute; width:42px; height:42px; pointer-events:none; z-index:5; }
  .snow-stage { position:relative; width:min(96vw,900px); height:min(70vh,520px); cursor:crosshair; }
  .snow-target { position:absolute; width:74px; height:104px; object-fit:contain; transform-origin:50% 100%; filter:drop-shadow(0 8px 12px rgba(0,0,0,.4)); transition:bottom .25s; }
  .snow-target.hit { animation:targetHit .35s ease-out forwards; }
  @keyframes targetHit { 0%{transform:scale(1) rotate(0)} 50%{transform:scale(1.2) rotate(18deg)} 100%{transform:scale(.2) rotate(60deg);opacity:0} }
  .snow-ball { position:absolute; width:24px; height:24px; border-radius:50%; background:#fff; box-shadow:0 0 10px rgba(255,255,255,.8),0 4px 8px rgba(0,0,0,.3); pointer-events:none; z-index:6; }
  .act-result { position:absolute; inset:0; display:grid; place-items:center; background:rgba(8,12,30,.72); backdrop-filter:blur(6px); z-index:8; }
  .act-result .box { width:min(86vw,380px); text-align:center; padding:26px; }
  .act-result h3 { margin:0 0 8px; color:var(--gold); font-size:24px; font-family:"Noto Serif SC",serif; }
  .act-result p { margin:0 0 16px; font-size:13px; color:rgba(255,244,221,.8); line-height:1.7; }
  .act-result .btn-row { display:flex; gap:10px; justify-content:center; }
  `;
  document.head.appendChild(style);

  let active = null;
  function createCtx() {
    const root = core.activityOverlay;
    const ctx = { root, dead: false, timers: [], rafs: [], listeners: [] };
    ctx.setTimeout = (fn, ms) => { const t = setTimeout(fn, ms); ctx.timers.push(t); return t; };
    ctx.setInterval = (fn, ms) => { const t = setInterval(fn, ms); ctx.timers.push(t); return t; };
    ctx.raf = (fn) => {
      let id = 0;
      const step = (now) => { if (ctx.dead) return; id = requestAnimationFrame(step); fn(now); };
      id = requestAnimationFrame(step); ctx.rafs.push(id);
    };
    ctx.on = (el, ev, fn, opts) => { el.addEventListener(ev, fn, opts); ctx.listeners.push([el, ev, fn, opts]); };
    ctx.destroy = () => {
      ctx.dead = true;
      ctx.timers.forEach(clearTimeout); ctx.timers.forEach(clearInterval);
      ctx.rafs.forEach(cancelAnimationFrame);
      ctx.listeners.forEach(([el, ev, fn, opts]) => el.removeEventListener(ev, fn, opts));
      root.innerHTML = ""; root.classList.add("hidden");
      document.body.classList.remove("activity-mode");
      if (active === ctx) active = null;
    };
    return ctx;
  }
  function shell(ctx, title, subtitle) {
    const root = ctx.root;
    root.innerHTML = '<div class="act-head"><button class="act-back" id="actBack">‹ 返回菜单</button>' +
      '<div class="act-title"><h2>' + title + '</h2><span>' + subtitle + '</span></div>' +
      '<div class="act-stats" id="actStats"></div></div>' +
      '<div class="act-body" id="actBody"></div>';
    ctx.on($("actBack"), "click", () => core.showXmasMenu());
    return { body: $("actBody"), stats: $("actStats") };
  }
  function stat(label, id, init = "0") {
    return '<span class="act-stat">' + label + ' <strong id="' + id + '">' + init + '</strong></span>';
  }
  function resultPanel(ctx, title, desc, score) {
    core.addScore(score);
    const el = document.createElement("div");
    el.className = "act-result";
    el.innerHTML = '<div class="box act-panel"><h3>' + title + '</h3><p>' + desc + '</p>' +
      '<div class="btn-row"><button class="act-btn primary" id="resAgain">再玩一次</button>' +
      '<button class="act-btn" id="resMenu">返回菜单</button></div></div>';
    ctx.root.appendChild(el);
    ctx.on($("resAgain"), "click", () => start(ctx.actId));
    ctx.on($("resMenu"), "click", () => core.showXmasMenu());
  }
  function loadImg(src) {
    return new Promise((resolve, reject) => {
      const im = new Image(); im.onload = () => resolve(im); im.onerror = reject; im.src = src;
    });
  }

  // ---------- 1. 拆礼物盲盒 ----------
  function actGift(ctx) {
    const ui = shell(ctx, "拆礼物盲盒", "点开礼物，收集圣诞装饰、祝福与隐藏款");
    ui.stats.innerHTML = stat("已拆", "gOpen", "0/12") + stat("图鉴", "gCol", "0/10") + stat("积分", "gScore");
    const pool = [
      { src: ASSET.bell, name: "金色铃铛" }, { src: ASSET.stocking, name: "圣诞袜" },
      { src: ASSET.cane, name: "拐杖糖" }, { src: ASSET.star, name: "圣诞金星" },
      { src: ASSET.ginger, name: "姜饼人" }, { src: ASSET.starCandy, name: "星星糖" },
      { src: ASSET.gold, name: "金苹果" }, { src: ASSET.gift, name: "礼物盒" },
      { src: ASSET.apple, name: "红苹果" }, { src: ASSET.santa, name: "隐藏款 · 圣诞老人" }
    ];
    const collected = new Set(); let opened = 0, score = 0;
    ui.body.innerHTML = '<div class="gift-grid" id="giftGrid"></div>' +
      '<div class="gift-bar">收藏图鉴 <strong id="gBar">0 / 10</strong> · 每拆一份都有惊喜</div>' +
      '<div class="gift-reward act-panel hidden" id="gReward"></div>';
    const grid = $("giftGrid"), reward = $("gReward");
    for (let i = 0; i < 12; i++) {
      const b = document.createElement("div");
      b.className = "gift-box"; b.innerHTML = '<span class="num">' + String(i + 1).padStart(2, "0") + '</span><img src="' + ASSET.gift + '" alt="礼物">';
      grid.appendChild(b);
      ctx.on(b, "click", () => {
        if (b.classList.contains("opened") || b.classList.contains("shake")) return;
        b.classList.add("shake");
        ctx.setTimeout(() => {
          b.classList.add("opened"); opened++;
          const r = Math.random();
          let item;
          if (r < 0.10) item = pool[9];
          else item = pool[Math.floor(Math.random() * 9)];
          collected.add(item.name);
          const pts = item === pool[9] ? 80 : 20 + Math.floor(Math.random() * 31);
          score += pts; core.addScore(pts);
          const rect = b.getBoundingClientRect();
          core.burst(rect.left + rect.width / 2, rect.top + rect.height / 2,
            ["#ffd67a", "#ff7b7b", "#7ee2b8", "#ffffff"], 26, 4.5);
          core.sfx.gift();
          reward.innerHTML = '<img src="' + item.src + '" alt=""><h3>' + item.name + '</h3>' +
            '<p>获得 ' + pts + ' 积分 · 图鉴 ' + collected.size + '/10</p>' +
            '<button class="act-btn primary" id="gClose">收下礼物</button>';
          reward.classList.remove("hidden");
          ctx.on($("gClose"), "click", () => reward.classList.add("hidden"));
          $("gOpen").textContent = opened + "/12"; $("gCol").textContent = collected.size + "/10";
          $("gBar").textContent = collected.size + " / 10"; $("gScore").textContent = score;
          if (opened === 12) {
            core.sfx.jingle();
            ctx.setTimeout(() => resultPanel(ctx, "十二份礼物全部拆完！", "收集了 " + collected.size + " 种圣诞小物，圣诞快乐～", 100), 600);
          }
        }, 420);
      });
    }
  }

  // ---------- 2. 圣诞贺卡工坊 ----------
  function actCard(ctx) {
    const ui = shell(ctx, "圣诞贺卡工坊", "挑背景、贴贴纸、写祝福，导出专属贺卡");
    ui.stats.innerHTML = stat("贴纸", "cCount", "0");
    const stickers = [ASSET.snowman, ASSET.santa, ASSET.gift, ASSET.ginger, ASSET.starCandy,
      ASSET.bell, ASSET.stocking, ASSET.cane, ASSET.star, ASSET.apple];
    const preset = "圣诞快乐！\n愿这个冬天有热可可、有甜苹果，也有人在乎你。";
    ui.body.innerHTML = '<div class="card-studio"><div class="card-preview" id="cardPreview">' +
      '<div class="card-bg" id="cardBg"></div><div class="card-stickers" id="cardStickers"></div>' +
      '<div class="card-text" id="cardText">' + preset + '</div></div>' +
      '<div class="card-tools act-panel"><div class="tool-label">背景主题</div><div class="tool-row" id="cBg">' +
      '<button class="tool-chip on" data-bg="">雪夜原色</button><button class="tool-chip" data-bg="warm">暖光圣诞</button>' +
      '<button class="tool-chip" data-bg="aurora">极光幻彩</button></div>' +
      '<div class="tool-label">贴纸（点击添加，可在贺卡内拖动）</div><div class="tool-row" id="cStickers"></div>' +
      '<div class="tool-label">祝福语</div><textarea id="cInput" rows="3">' + preset + '</textarea>' +
      '<div class="tool-label">操作</div><div class="tool-row">' +
      '<button class="act-btn primary" id="cExport">导出贺卡 PNG</button>' +
      '<button class="act-btn" id="cCopy">复制祝福</button>' +
      '<button class="act-btn" id="cClear">清空贴纸</button></div></div></div>';
    const preview = $("cardPreview"), layer = $("cardStickers"), bgEl = $("cardBg");
    const placed = [];
    $("cStickers").innerHTML = stickers.map((s) => '<button class="tool-chip" data-src="' + s + '"><img src="' + s + '" alt=""></button>').join("");
    ctx.on($("cBg"), "click", (e) => {
      const b = e.target.closest("[data-bg]"); if (!b) return;
      $("cBg").querySelectorAll(".tool-chip").forEach((x) => x.classList.remove("on"));
      b.classList.add("on"); bgEl.className = "card-bg " + b.dataset.bg;
    });
    ctx.on($("cStickers"), "click", (e) => {
      const b = e.target.closest("[data-src]"); if (!b) return;
      const im = document.createElement("img");
      im.className = "card-sticker"; im.src = b.dataset.src;
      const x = 20 + Math.random() * 55, y = 14 + Math.random() * 55;
      im.style.left = x + "%"; im.style.top = y + "%";
      const item = { el: im, src: b.dataset.src, x, y };
      placed.push(item); layer.appendChild(im);
      $("cCount").textContent = placed.length;
      makeDraggable(ctx, im, preview, (nx, ny) => { item.x = nx; item.y = ny; });
      core.sfx.gift();
    });
    ctx.on($("cInput"), "input", () => { $("cardText").textContent = $("cInput").value || " "; });
    ctx.on($("cClear"), "click", () => { placed.length = 0; layer.innerHTML = ""; $("cCount").textContent = "0"; });
    ctx.on($("cCopy"), "click", () => {
      const txt = $("cInput").value.replace(/\n/g, " ");
      const done = () => core.showToast("祝福语已复制！");
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done); else done();
    });
    ctx.on($("cExport"), "click", async () => {
      try {
        const W = 900, H = 1200, c = document.createElement("canvas");
        c.width = W; c.height = H; const g = c.getContext("2d");
        const bg = await loadImg("assets/background.jpg");
        const s = Math.max(W / bg.width, H / bg.height);
        g.drawImage(bg, (W - bg.width * s) / 2, (H - bg.height * s) / 2, bg.width * s, bg.height * s);
        const cls = bgEl.className.replace("card-bg", "").trim();
        if (cls === "warm") { g.fillStyle = "rgba(255,196,120,.18)"; g.fillRect(0, 0, W, H); }
        if (cls === "aurora") { g.fillStyle = "rgba(126,226,184,.15)"; g.fillRect(0, 0, W, H); }
        for (const it of placed) {
          const im = await loadImg(it.src);
          const sw = 150, sh = 150;
          g.drawImage(im, it.x / 100 * W - sw / 2, it.y / 100 * H - sh / 2, sw, sh);
        }
        g.fillStyle = "rgba(14,22,48,.78)";
        roundRect(g, 60, H - 250, W - 120, 190, 24); g.fill();
        g.fillStyle = "#fff4dd"; g.font = "500 30px 'Microsoft YaHei',sans-serif";
        g.textAlign = "center";
        const lines = $("cInput").value.split("\n");
        lines.forEach((ln, i) => g.fillText(ln, W / 2, H - 185 + i * 46));
        g.fillStyle = "#ffd67a"; g.font = "500 22px 'Microsoft YaHei',sans-serif";
        g.fillText("圣诞快乐 · 来自小雪人的祝福", W / 2, H - 82);
        const a = document.createElement("a"); a.download = "圣诞快乐贺卡.png"; a.href = c.toDataURL("image/png"); a.click();
        core.addScore(30); core.showToast("贺卡已导出，快发给朋友吧！"); core.sfx.jingle();
      } catch (err) { core.showToast("导出失败，请通过本地服务打开后再试"); }
    });
  }
  function roundRect(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function makeDraggable(ctx, el, bound, onMove) {
    let dragging = false, ox = 0, oy = 0;
    const down = (e) => {
      dragging = true; const r = el.getBoundingClientRect(), b = bound.getBoundingClientRect();
      ox = e.clientX - r.left; oy = e.clientY - r.top;
      e.preventDefault();
    };
    const move = (e) => {
      if (!dragging) return;
      const b = bound.getBoundingClientRect();
      const x = Math.max(0, Math.min(100, (e.clientX - b.left - ox) / b.width * 100));
      const y = Math.max(0, Math.min(100, (e.clientY - b.top - oy) / b.height * 100));
      el.style.left = x + "%"; el.style.top = y + "%"; onMove(x, y);
    };
    const up = () => { dragging = false; };
    ctx.on(el, "pointerdown", down); ctx.on(window, "pointermove", move); ctx.on(window, "pointerup", up);
  }

  // ---------- 3. 雪夜寻物 ----------
  function actSeek(ctx) {
    const ui = shell(ctx, "雪夜寻物", "在雪夜场景里找出 10 件藏起来的圣诞小物");
    ui.stats.innerHTML = stat("找到", "sFound", "0/10") + stat("剩余", "sTime", "90s") + stat("提示", "sHint", "3");
    const HIDDEN = [
      { src: ASSET.bell, name: "金色铃铛", x: 16, y: 38, r: -18, s: 38 },
      { src: ASSET.stocking, name: "圣诞袜", x: 30, y: 66, r: 14, s: 40 },
      { src: ASSET.cane, name: "拐杖糖", x: 44, y: 28, r: -25, s: 38 },
      { src: ASSET.star, name: "圣诞金星", x: 74, y: 30, r: 10, s: 38 },
      { src: ASSET.ginger, name: "姜饼人", x: 60, y: 72, r: -8, s: 42 },
      { src: ASSET.starCandy, name: "星星糖", x: 84, y: 60, r: 20, s: 36 },
      { src: ASSET.gift, name: "礼物盒", x: 70, y: 52, r: -12, s: 38 },
      { src: ASSET.apple, name: "红苹果", x: 24, y: 24, r: 16, s: 32 },
      { src: ASSET.gold, name: "金苹果", x: 52, y: 50, r: -20, s: 32 },
      { src: ASSET.santa, name: "迷你雪橇", x: 38, y: 46, r: 8, s: 54 }
    ];
    let found = 0, timeLeft = 90, hints = 3, misses = 0;
    ui.body.innerHTML = '<div class="seek-stage" id="seekStage"></div><div class="seek-list" id="seekList"></div>' +
      '<div class="tool-row" style="margin-top:8px"><button class="act-btn" id="sHintBtn">使用提示（剩余 3）</button></div>';
    const stage = $("seekStage"), list = $("seekList");
    list.innerHTML = HIDDEN.map((h, i) => '<span id="sl' + i + '">' + h.name + '</span>').join("");
    HIDDEN.forEach((h, i) => {
      const im = document.createElement("img");
      im.className = "seek-item"; im.src = h.src; im.alt = h.name;
      im.style.left = h.x + "%"; im.style.top = h.y + "%";
      im.style.width = h.s + "px"; im.style.height = h.s + "px";
      im.style.transform = "rotate(" + h.r + "deg)";
      stage.appendChild(im);
      ctx.on(im, "click", (e) => {
        e.stopPropagation();
        if (im.classList.contains("found")) return;
        im.classList.add("found"); $("sl" + i).classList.add("found");
        found++; core.addScore(50); core.sfx.gift();
        const r = im.getBoundingClientRect();
        core.burst(r.left + r.width / 2, r.top + r.height / 2, ["#ffd67a", "#ffffff"], 16, 3);
        $("sFound").textContent = found + "/10";
        if (found === 10) finish(true);
      });
    });
    ctx.on(stage, "click", () => { misses++; });
    ctx.on($("sHintBtn"), "click", () => {
      if (hints <= 0) return;
      const target = stage.querySelector(".seek-item:not(.found)");
      if (!target) return;
      hints--; $("sHint").textContent = hints; $("sHintBtn").textContent = "使用提示（剩余 " + hints + "）";
      target.classList.add("hint");
      ctx.setTimeout(() => target.classList.remove("hint"), 1900);
    });
    let done = false;
    function finish(win) {
      if (done) return; done = true;
      const bonus = Math.max(0, Math.round(timeLeft) * 5 - misses * 5);
      resultPanel(ctx, win ? "全部找到啦！" : "时间到", "找到 " + found + "/10 件 · 时间奖励 " + bonus + " 分", bonus);
    }
    ctx.setInterval(() => {
      if (done) return;
      timeLeft -= 0.25; $("sTime").textContent = Math.max(0, Math.ceil(timeLeft)) + "s";
      if (timeLeft <= 0) finish(false);
    }, 250);
  }

  // ---------- 4. 装扮圣诞树 ----------
  function actTree(ctx) {
    const ui = shell(ctx, "装扮圣诞树", "选装饰后点击画面挂上，双击装饰可移除");
    ui.stats.innerHTML = stat("挂饰", "dCount", "0");
    const palette = [
      { lamp: core.LAMP_COLORS[0], label: "暖黄灯" }, { lamp: core.LAMP_COLORS[1], label: "红灯" },
      { lamp: core.LAMP_COLORS[2], label: "绿灯" }, { lamp: core.LAMP_COLORS[3], label: "蓝灯" },
      { src: ASSET.star, label: "金星", size: 48 }, { src: ASSET.bell, label: "铃铛", size: 46 },
      { src: ASSET.stocking, label: "袜子", size: 46 }, { src: ASSET.cane, label: "拐杖糖", size: 46 },
      { src: ASSET.gift, label: "礼物", size: 46 }, { src: ASSET.ginger, label: "姜饼人", size: 46 }
    ];
    let pick = 0, count = 0;
    const decoLayer = document.createElement("div");
    decoLayer.className = "deco-layer";
    core.bg.appendChild(decoLayer);
    ctx.onCleanup = () => decoLayer.remove();
    ui.body.innerHTML = '<div class="deco-bar act-panel" id="dPalette"></div>' +
      '<div class="tool-row" style="margin-top:8px"><button class="act-btn" id="dClear">清空装饰</button>' +
      '<button class="act-btn primary" id="dSave">保存作品 PNG</button></div>';
    const pal = $("dPalette");
    pal.innerHTML = palette.map((p, i) => '<button class="deco-chip' + (i === 0 ? " on" : "") + '" data-i="' + i + '">' +
      (p.lamp ? '<span class="swatch" style="--lc:' + p.lamp + '"></span>' : '<img src="' + p.src + '" alt="">') +
      p.label + '</button>').join("");
    ctx.on(pal, "click", (e) => {
      const b = e.target.closest("[data-i]"); if (!b) return;
      pick = Number(b.dataset.i);
      pal.querySelectorAll(".deco-chip").forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
    });
    const placed = [];
    function addDecor(x, y, p) {
      const el = document.createElement("div");
      el.className = "deco-item" + (p.lamp ? " deco-lamp" : "");
      if (p.lamp) el.style.setProperty("--lc", p.lamp);
      else { el.innerHTML = '<img src="' + p.src + '" style="width:' + p.size + 'px;height:' + p.size + 'px;object-fit:contain">'; }
      el.style.left = x + "px"; el.style.top = y + "px";
      decoLayer.appendChild(el);
      const item = { el, x, y, p, w: p.lamp ? 12 : p.size, h: p.lamp ? 12 : p.size };
      placed.push(item); count++; $("dCount").textContent = count;
      ctx.setTimeout(() => core.burst(window.innerWidth / 2 + x - core.bg.getBoundingClientRect().left,
        window.innerHeight / 2 + y - core.bg.getBoundingClientRect().top, ["#ffd67a", "#ffffff"], 6, 2), 1);
      ctx.on(el, "dblclick", (e) => {
        e.stopPropagation(); el.remove(); const i = placed.indexOf(item); if (i >= 0) placed.splice(i, 1);
        count--; $("dCount").textContent = count;
      });
      makeDraggable(ctx, el, core.bg, (nx, ny) => {
        item.x = nx / 100 * core.bg.getBoundingClientRect().width;
        item.y = ny / 100 * core.bg.getBoundingClientRect().height;
        el.style.left = item.x + "px"; el.style.top = item.y + "px";
      });
      core.sfx.gift();
      return item;
    }
    ctx.on(ctx.root, "pointerdown", (e) => {
      if (e.target.closest(".act-head,.deco-bar,.tool-row,.deco-item")) return;
      const br = core.bg.getBoundingClientRect();
      addDecor(e.clientX - br.left, e.clientY - br.top, palette[pick]);
    });
    ctx.on($("dClear"), "click", () => { placed.length = 0; decoLayer.innerHTML = ""; count = 0; $("dCount").textContent = "0"; });
    ctx.on($("dSave"), "click", async () => {
      try {
        const W = 1600, H = 914, c = document.createElement("canvas");
        c.width = W; c.height = H; const g = c.getContext("2d");
        const bg = await loadImg("assets/background.jpg");
        g.drawImage(bg, 0, 0, W, H);
        const br = core.bg.getBoundingClientRect();
        const scale = Math.max(br.width / W, br.height / H);
        const ox = (br.width - W * scale) / 2, oy = (br.height - H * scale) / 2;
        for (const it of placed) {
          const ix = (it.x - ox) / scale, iy = (it.y - oy) / scale;
          if (it.p.lamp) {
            g.beginPath(); g.arc(ix, iy, 7, 0, Math.PI * 2); g.fillStyle = it.p.lamp; g.fill();
            g.beginPath(); g.arc(ix, iy, 13, 0, Math.PI * 2); g.fillStyle = it.p.lamp + "55"; g.fill();
          } else {
            const im = await loadImg(it.p.src);
            g.drawImage(im, ix - it.w / 2, iy - it.h / 2, it.w, it.h);
          }
        }
        g.fillStyle = "#ffd67a"; g.font = "500 34px 'Microsoft YaHei',sans-serif"; g.textAlign = "center";
        g.fillText("我的圣诞树 · 圣诞快乐", W / 2, 80);
        const a = document.createElement("a"); a.download = "我的圣诞树.png"; a.href = c.toDataURL("image/png"); a.click();
        core.addScore(20); core.showToast("圣诞树作品已保存！"); core.sfx.jingle();
      } catch (err) { core.showToast("保存失败，请通过本地服务打开后再试"); }
    });
  }

  // ---------- 5. 铃儿响叮当 ----------
  function actRhythm(ctx) {
    const ui = shell(ctx, "铃儿响叮当", "按 D F J K 或点击轨道，踩准节拍演奏");
    ui.stats.innerHTML = stat("分数", "rScore", "0") + stat("连击", "rCombo", "0") + stat("评级", "rRank", "—");
    const KEYS = ["D", "F", "J", "K"];
    const NOTE_FREQ = [523, 587, 659, 784];
    // Jingle Bells chorus mapped to 4 lanes (time in seconds)
    const SEQ = [
      [0,0],[0.5,0],[1.0,0],[1.5,0],[2.0,0],[3.0,0],[3.5,0],[4.0,1],[4.5,2],[5.0,3],[5.5,0],
      [6.5,1],[7.0,1],[7.5,1],[8.0,1],[8.5,1],[9.0,0],[9.5,0],[10.0,1],[10.5,2],[11.0,0],
      [12.0,3],[12.5,3],[13.0,3],[13.5,3],[14.0,2],[14.5,2],[15.0,1],[15.5,2],[16.0,0],[16.5,3],[17.0,0],
      [18.0,0],[18.5,0],[19.0,0],[19.5,0],[20.0,0],[21.0,0],[21.5,0],[22.0,1],[22.5,2],[23.0,3],[23.5,0]
    ];
    const notes = SEQ.map(([t, lane]) => ({ t, lane, judged: false, el: null }));
    let score = 0, combo = 0, maxCombo = 0, perfect = 0, good = 0, miss = 0, startAt = performance.now(), done = false;
    ui.body.innerHTML = '<div class="rhythm-wrap" id="rWrap"><div class="rhythm-line"></div><div class="rjudge" id="rJudge"></div></div>';
    const wrap = $("rWrap"), lanes = [];
    for (let i = 0; i < 4; i++) {
      const lane = document.createElement("div"); lane.className = "rhythm-lane";
      lane.innerHTML = '<div class="key">' + KEYS[i] + '</div>';
      wrap.appendChild(lane); lanes.push(lane);
      ctx.on(lane, "pointerdown", () => hit(i));
    }
    ctx.on(window, "keydown", (e) => {
      const k = e.key.toUpperCase(), i = KEYS.indexOf(k);
      if (i >= 0) { e.preventDefault(); hit(i); }
    });
    for (const n of notes) {
      const el = document.createElement("div"); el.className = "rnote";
      lanes[n.lane].appendChild(el); n.el = el;
    }
    function judge(text, color) {
      const j = $("rJudge"); j.textContent = text; j.style.color = color;
      j.style.opacity = "1";
      ctx.setTimeout(() => { j.style.opacity = "0"; }, 450);
    }
    function hit(lane) {
      if (done) return;
      const el = lanes[lane]; el.classList.add("hit"); ctx.setTimeout(() => el.classList.remove("hit"), 120);
      const now = (performance.now() - startAt) / 1000;
      let target = null, best = 999;
      for (const n of notes) {
        if (n.judged || n.lane !== lane) continue;
        const d = Math.abs(n.t - now);
        if (d < best) { best = d; target = n; }
      }
      if (target && best < 0.24) {
        target.judged = true; target.el.remove();
        if (best < 0.10) { perfect++; score += 100 + Math.min(combo, 20) * 5; judge("PERFECT!", "#ffd67a"); }
        else { good++; score += 50 + Math.min(combo, 20) * 2; judge("GOOD", "#7ee2b8"); }
        combo++; maxCombo = Math.max(maxCombo, combo);
        core.tone(NOTE_FREQ[lane], 0.28, "triangle", 0.16);
      } else {
        combo = 0; miss++; core.sfx.miss(); judge("MISS", "#ff9aa2");
      }
      $("rScore").textContent = score; $("rCombo").textContent = combo;
    }
    const approach = 1.7;
    ctx.raf(() => {
      if (done) return;
      const now = (performance.now() - startAt) / 1000;
      for (const n of notes) {
        if (n.judged) continue;
        const dt = n.t - now;
        const y = (1 - dt / approach) * (wrap.clientHeight - 74);
        n.el.style.top = y + "px";
        if (dt < -0.24) { n.judged = true; n.el.remove(); combo = 0; miss++; $("rCombo").textContent = "0"; }
      }
      if (now > 26) finish();
    });
    function finish() {
      if (done) return; done = true;
      const total = notes.length, acc = (perfect + good * 0.6) / total;
      const rank = acc >= 0.85 ? "S" : acc >= 0.65 ? "A" : acc >= 0.4 ? "B" : "C";
      $("rRank").textContent = rank;
      resultPanel(ctx, "演奏结束 · 评级 " + rank,
        "PERFECT " + perfect + " · GOOD " + good + " · MISS " + miss + " · 最高连击 " + maxCombo, score);
    }
  }

  // ---------- 6. 圣诞老人送礼 ----------
  function actDelivery(ctx) {
    const ui = shell(ctx, "圣诞老人送礼", "烟囱冒烟发亮时，点击小屋把礼物投进去");
    ui.stats.innerHTML = stat("送达", "dlSent", "0") + stat("连击", "dlCombo", "0") + stat("剩余", "dlTime", "45s");
    const houseX = [8, 30, 52, 74];
    let score = 0, sent = 0, combo = 0, maxCombo = 0, missed = 0, timeLeft = 45, done = false;
    let currentHouse = -1, expireAt = 0;
    ui.body.innerHTML = '<div class="delivery-stage" id="dStage"><img class="santa-flyer" id="dSanta" src="' + ASSET.santa + '" alt=""></div>';
    const stage = $("dStage"), santa = $("dSanta");
    const houses = houseX.map((x, i) => {
      const h = document.createElement("div"); h.className = "house"; h.style.left = x + "%";
      h.innerHTML = '<div class="chimney"></div><div class="smoke"></div><div class="roof"></div><div class="body"></div><div class="window"></div>';
      stage.appendChild(h);
      ctx.on(h, "click", () => choose(i));
      return h;
    });
    function spawn() {
      houses.forEach((h) => h.classList.remove("want"));
      currentHouse = Math.floor(Math.random() * 4);
      houses[currentHouse].classList.add("want");
      const life = Math.max(1.8, 3.4 - sent * 0.07);
      expireAt = performance.now() + life * 1000;
    }
    function choose(i) {
      if (done || i !== currentHouse) { if (!done) { combo = 0; $("dlCombo").textContent = "0"; core.sfx.miss(); } return; }
      houses[i].classList.remove("want"); currentHouse = -1;
      const santaRect = santa.getBoundingClientRect(), hRect = houses[i].getBoundingClientRect();
      const from = { x: santaRect.left + santaRect.width * 0.45, y: santaRect.top + santaRect.height * 0.6 };
      const to = { x: hRect.left + hRect.width * 0.72, y: hRect.top + 22 };
      const im = document.createElement("img"); im.className = "throw-gift"; im.src = ASSET.gift;
      stage.appendChild(im);
      const t0 = performance.now(); let landed = false;
      ctx.raf((now) => {
        if (landed || done) return;
        const t = Math.min(1, (now - t0) / 420);
        const x = from.x + (to.x - from.x) * t;
        const y = from.y + (to.y - from.y) * t - Math.sin(Math.PI * t) * 90;
        const br = stage.getBoundingClientRect();
        im.style.left = (x - br.left - 21) + "px"; im.style.top = (y - br.top - 21) + "px";
        if (t >= 1) {
          landed = true;
          im.remove(); sent++; combo++; maxCombo = Math.max(maxCombo, combo);
          const pts = 60 + Math.min(combo, 12) * 10; score += pts;
          $("dlSent").textContent = sent; $("dlCombo").textContent = combo;
          core.burst(to.x, to.y, ["#ffd67a", "#ff7b7b", "#ffffff"], 20, 3.5);
          core.sfx.gift(); core.floatScore(to.x, to.y - 20, "+" + pts, "#ffd67a");
          spawn();
        }
      });
    }
    spawn();
    let santaPhase = 0;
    ctx.raf((now) => {
      if (done) return;
      santaPhase += 0.012;
      santa.style.left = (18 + Math.sin(santaPhase) * 18) + "%";
      if (currentHouse >= 0 && now > expireAt) {
        houses[currentHouse].classList.remove("want"); currentHouse = -1;
        combo = 0; missed++; $("dlCombo").textContent = "0";
        core.sfx.miss(); spawn();
      }
    });
    ctx.setInterval(() => {
      if (done) return;
      timeLeft -= 0.25; $("dlTime").textContent = Math.max(0, Math.ceil(timeLeft)) + "s";
      if (timeLeft <= 0) {
        done = true;
        resultPanel(ctx, "送礼结束", "成功送达 " + sent + " 份礼物 · 漏送 " + missed + " 份 · 最高连击 " + maxCombo, score);
      }
    }, 250);
  }

  // ---------- 7. 雪球大战 ----------
  function actSnowball(ctx) {
    const ui = shell(ctx, "雪球大战", "点击画面发射雪球，击中探头的小雪人");
    ui.stats.innerHTML = stat("命中", "sbHit", "0") + stat("连击", "sbCombo", "0") + stat("剩余", "sbTime", "40s");
    let score = 0, hits = 0, combo = 0, maxCombo = 0, timeLeft = 40, done = false, lastShot = 0;
    const targets = [];
    ui.body.innerHTML = '<div class="snow-stage" id="sbStage"></div>';
    const stage = $("sbStage");
    function spawnTarget() {
      const el = document.createElement("img");
      el.className = "snow-target"; el.src = ASSET.snowman; el.alt = "目标";
      const x = 8 + Math.random() * 80;
      el.style.left = x + "%"; el.style.bottom = "-110px";
      stage.appendChild(el);
      const t = { el, born: performance.now(), life: 1650 - Math.min(500, hits * 20), dead: false };
      targets.push(t);
      ctx.setTimeout(() => { el.style.bottom = "10px"; }, 20);
    }
    function shoot(e) {
      if (done || performance.now() - lastShot < 170) return;
      lastShot = performance.now();
      const sr = stage.getBoundingClientRect();
      const tx = e.clientX - sr.left, ty = e.clientY - sr.top;
      const fx = sr.width / 2, fy = sr.height + 10;
      const ball = document.createElement("div"); ball.className = "snow-ball";
      stage.appendChild(ball);
      const t0 = performance.now(); let landed = false;
      ctx.raf((now) => {
        if (landed || done) return;
        const t = Math.min(1, (now - t0) / 320);
        const x = fx + (tx - fx) * t;
        const y = fy + (ty - fy) * t - Math.sin(Math.PI * t) * 60;
        ball.style.left = (x - 12) + "px"; ball.style.top = (y - 12) + "px";
        if (t >= 1) {
          landed = true;
          ball.remove();
          let hitTarget = null;
          for (const t of targets) {
            if (t.dead) continue;
            const r = t.el.getBoundingClientRect();
            const cx = r.left + r.width / 2 - sr.left, cy = r.top + r.height / 2 - sr.top;
            if (Math.hypot(cx - tx, cy - ty) < Math.max(48, r.width * 0.6)) { hitTarget = t; break; }
          }
          if (hitTarget) {
            hitTarget.dead = true; hitTarget.el.classList.add("hit");
            ctx.setTimeout(() => hitTarget.el.remove(), 360);
            hits++; combo++; maxCombo = Math.max(maxCombo, combo);
            const pts = 50 + Math.min(combo, 15) * 10; score += pts;
            $("sbHit").textContent = hits; $("sbCombo").textContent = combo;
            core.burst(e.clientX, e.clientY, ["#ffffff", "#8fd3ff", "#ffd67a"], 22, 4);
            core.sfx.crunch(); core.floatScore(e.clientX, e.clientY - 16, "+" + pts);
          } else {
            core.burst(e.clientX, e.clientY, ["#ffffff"], 8, 2);
            combo = 0; $("sbCombo").textContent = "0";
          }
        }
      });
    }
    ctx.on(stage, "pointerdown", shoot);
    ctx.setInterval(() => {
      if (done) return;
      const now = performance.now();
      for (let i = targets.length - 1; i >= 0; i--) {
        const t = targets[i];
        if (!t.dead && now - t.born > t.life) {
          t.dead = true; t.el.remove(); combo = 0; $("sbCombo").textContent = "0";
        }
        if (t.dead && !t.el.isConnected) targets.splice(i, 1);
      }
      const want = Math.min(3, 1 + Math.floor(hits / 5));
      while (targets.filter((t) => !t.dead).length < want) spawnTarget();
    }, 420);
    ctx.setInterval(() => {
      if (done) return;
      timeLeft -= 0.25; $("sbTime").textContent = Math.max(0, Math.ceil(timeLeft)) + "s";
      if (timeLeft <= 0) {
        done = true;
        resultPanel(ctx, "雪球大战结束", "命中 " + hits + " 次 · 最高连击 " + maxCombo, score);
      }
    }, 250);
  }

  const ACTS = { gift: actGift, card: actCard, seek: actSeek, tree: actTree, rhythm: actRhythm, delivery: actDelivery, snowball: actSnowball };
  function start(id) {
    if (!ACTS[id]) return;
    if (active) active.destroy();
    const sub = $("submenuOverlay"), hub = $("hubOverlay");
    if (sub) sub.classList.add("hidden");
    if (hub) hub.classList.add("hidden");
    const ctx = createCtx();
    ctx.actId = id;
    active = ctx;
    document.body.classList.add("activity-mode");
    ctx.root.classList.remove("hidden");
    ACTS[id](ctx);
  }
  function stop() {
    if (active) active.destroy();
  }
  function renderMenu(grid) {
    grid.innerHTML = CATALOG.map((c) =>
      '<div class="sub-card" data-act="' + c.id + '"><div class="badge">' + c.badge + '</div>' +
      '<h3>' + c.name + '</h3><p>' + c.desc + '</p></div>').join("");
    grid.querySelectorAll("[data-act]").forEach((el) =>
      el.addEventListener("click", () => start(el.dataset.act)));
  }
  window.XmasActivities = { start, stop, renderMenu, catalog: CATALOG };
})();

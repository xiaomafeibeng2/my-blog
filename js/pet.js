/* ============================================================
   电子宠物「喵」— 逻辑
   零依赖 · 数据存 localStorage · 离线也会随时间衰减
   在 pet.html 上是完整养成页；在其他页面引入本文件会显示右下角小挂件
   ============================================================ */
(function () {
  "use strict";

  var KEY = "moji.pet.v1";
  var HOUR = 3600000;
  var MAX_OFFLINE_HOURS = 72; // 最多按 3 天结算，避免回来直接归零到"死掉"

  var LEVELS = [
    { xp: 0, name: "奶猫" },
    { xp: 60, name: "小奶猫" },
    { xp: 150, name: "幼猫" },
    { xp: 300, name: "少年猫" },
    { xp: 520, name: "大猫" },
    { xp: 800, name: "老饕" },
    { xp: 1200, name: "猫仙人" }
  ];

  var LINES = {
    happy: ["喵呜～今天也是好天气", "你来啦，我等到尾巴都酸了", "呼噜呼噜……", "再摸一下也不是不行", "今天的阳光晒得我想打滚"],
    hungry: ["肚子空空……有小鱼干吗", "喵。（盯着碗）", "我已经三天没吃到像样的东西了", "闻起来不错，是我的吗"],
    sad: ["你最近来得好少", "喵……", "逗猫棒呢？", "我自己玩了一下，不好玩"],
    sleepy: ["Zzz……别吵", "再睡五分钟", "（耳朵动了动，没睁眼）"],
    dirty: ["毛打结了，帮我梳梳嘛", "痒痒的，梳一下好不好"],
    angry: ["喵嗷！！", "尾巴是不能拉的！", "我生气了，三分钟内不理你"],
    greet: ["喵？你来了", "认出你了，你身上有外面的味道", "（小跑过来）"],
    feed: ["咔滋咔滋……还要", "小鱼干！是最爱", "一口一个，很敬业"],
    play: ["接住了！不对，是我跑了", "再晃一下我就能抓到", "扑——"],
    groom: ["呼噜呼噜……好舒服", "梳完毛我蓬松了一圈", "下巴那里，对，就是那里"],
    levelup: ["我感觉自己长大了一点", "好像……变强了？"]
  };

  /* ---------------- 数据 ---------------- */
  function now() { return Date.now(); }

  function fresh() {
    return {
      name: "团子",
      hunger: 72, happy: 68, energy: 80, clean: 85,
      xp: 0, level: 0, born: now(), lastSeen: now(),
      visits: 1, mood: "idle", asleep: false,
      angryUntil: 0, lastTalk: 0
    };
  }

  function load() {
    var raw;
    try { raw = localStorage.getItem(KEY); } catch (e) { raw = null; }
    if (!raw) return fresh();
    var s;
    try { s = JSON.parse(raw); } catch (e) { return fresh(); }
    if (!s || typeof s.hunger !== "number") return fresh();
    return s;
  }

  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* 隐私模式忽略 */ }
  }

  var state = load();

  /* 离线衰减：按真实经过的时间扣状态 */
  function applyOffline(s) {
    var elapsed = Math.min((now() - (s.lastSeen || now())) / HOUR, MAX_OFFLINE_HOURS);
    if (elapsed < 0.05) return s;
    if (s.asleep) {
      s.energy = clamp(s.energy + elapsed * 9);
      if (s.energy >= 96) { s.energy = 96; s.asleep = false; }
    } else {
      s.hunger = clamp(s.hunger - elapsed * 2.6);
      s.energy = clamp(s.energy - elapsed * 1.4);
    }
    s.happy = clamp(s.happy - elapsed * (s.hunger < 25 ? 2.2 : 1.1));
    s.clean = clamp(s.clean - elapsed * 0.9);
    if (elapsed > 24) s.visits += 1;
    s.lastSeen = now();
    return s;
  }

  function clamp(v) { return Math.max(0, Math.min(100, v)); }

  state = applyOffline(state);

  /* 每次打开算一次到访 */
  state.visits = (state.visits || 0) + (state._counted ? 0 : 1);
  state._counted = true;
  save(state);

  function levelOf(xp) {
    var i = 0;
    for (var k = 0; k < LEVELS.length; k++) if (xp >= LEVELS[k].xp) i = k;
    return i;
  }
  function xpNeed(level) {
    var cur = LEVELS[level].xp;
    var next = LEVELS[level + 1] ? LEVELS[level + 1].xp : cur + 500;
    return { cur: cur, next: next };
  }

  function gainXp(s, n) {
    var before = levelOf(s.xp);
    s.xp = Math.max(0, s.xp + n);
    var after = levelOf(s.xp);
    if (after > before) { s.level = after; return true; }
    s.level = after;
    return false;
  }

  /* ---------------- 心情判定 ---------------- */
  function moodOf(s) {
    if (s.asleep) return "sleepy";
    if (s.angryUntil > now()) return "angry";
    if (s.hunger < 25) return "hungry";
    if (s.happy < 25) return "sad";
    if (s.clean < 30) return "dirty";
    if (s.happy > 70 && s.hunger > 60) return "happy";
    return "idle";
  }

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function say(text) {
    if (!els.bubble) return;
    els.bubble.textContent = text;
    els.bubble.classList.add("show");
    clearTimeout(say._t);
    say._t = setTimeout(function () { els.bubble.classList.remove("show"); }, 2600);
  }

  function autoLine(s) {
    var m = moodOf(s);
    var pool = LINES[m] || LINES.greet;
    return pick(pool);
  }

  /* ---------------- DOM ---------------- */
  var els = {};
  var isPage = !!document.getElementById("cat");

  function $(id) { return document.getElementById(id); }

  if (isPage) {
    els.scene = $("petScene");
    els.cat = $("cat");
    els.bubble = $("petBubble");
    els.fx = $("petFx");
    els.name = $("petName");
    els.level = $("petLevel");
    els.meta = $("petMeta");
    els.reset = $("petReset");
    els.bars = {
      hunger: $("barHunger"), happy: $("barHappy"),
      energy: $("barEnergy"), clean: null, xp: $("barXp")
    };
    els.nums = {
      hunger: $("numHunger"), happy: $("numHappy"),
      energy: $("numEnergy"), xp: $("numXp")
    };
  }

  /* ---------------- 特效 ---------------- */
  function burst(glyphs, count) {
    if (!els.fx) return;
    var box = els.scene.getBoundingClientRect();
    for (var i = 0; i < (count || 5); i++) {
      var el = document.createElement("span");
      el.className = "fx";
      el.textContent = Array.isArray(glyphs) ? pick(glyphs) : glyphs;
      el.style.left = (box.width * 0.5 + (Math.random() - 0.5) * box.width * 0.42) + "px";
      el.style.top = (box.height * (0.42 + Math.random() * 0.2)) + "px";
      el.style.animationDelay = (i * 0.09) + "s";
      els.fx.appendChild(el);
      /* 用 CSS 动画结束后清理 */
      (function (node) {
        node.addEventListener("animationend", function () { node.remove(); });
        setTimeout(function () { if (node.parentNode) node.remove(); }, 2000);
      })(el);
    }
  }

  /* ---------------- 渲染 ---------------- */
  function render() {
    var s = state;
    var m = moodOf(s);

    if (isPage) {
      var c = els.cat;
      c.classList.remove("idle", "walk", "hop", "pet", "eat", "sleep", "angry", "sad", "dirty", "happy");
      if (s.asleep) c.classList.add("sleep");
      else if (m === "angry") c.classList.add("angry");
      else if (m === "sad" || m === "hungry") c.classList.add("sad");
      else {
        c.classList.add("idle");
        if (m === "happy") c.classList.add("happy");
      }
      if (m === "dirty") c.classList.add("dirty");

      var need = xpNeed(s.level);
      var pct = Math.round(((s.xp - need.cur) / (need.next - need.cur)) * 100);

      setBar("hunger", s.hunger);
      setBar("happy", s.happy);
      setBar("energy", s.energy);
      els.bars.xp.style.width = clamp(pct) + "%";
      els.nums.xp.textContent = s.xp;

      els.name.value = s.name;
      els.level.textContent = LEVELS[s.level].name + " · Lv." + (s.level + 1);
      els.meta.textContent = "已陪伴 " + daysTogether(s) + " 天 · 来看过它 " + s.visits + " 次 · 状态存在你的浏览器里";

      Array.prototype.forEach.call(document.querySelectorAll(".pet-actions button"), function (b) {
        var act = b.getAttribute("data-act");
        if (act === "sleep") b.textContent = s.asleep ? "⏰ 叫醒" : "💤 睡觉";
        b.disabled = !s.asleep && act !== "sleep" && act !== "feed" && s.energy < 5 && act === "play";
        if (s.asleep && act !== "sleep" && act !== "groom") b.disabled = true;
        if (s.asleep && act === "groom") b.disabled = true;
      });
    } else {
      renderWidget(m);
    }
  }

  function setBar(k, v) {
    var bar = els.bars[k], num = els.nums[k];
    if (bar) {
      bar.style.width = v + "%";
      bar.parentNode.classList.toggle("low", v < 25);
    }
    if (num) num.textContent = Math.round(v);
  }

  function daysTogether(s) {
    return Math.max(1, Math.round((now() - s.born) / 86400000) + 1);
  }

  /* ---------------- 行为 ---------------- */
  function act(kind, silent) {
    var s = state;
    var leveled = false;
    var bellyLucky = false;

    if (kind === "feed") {
      if (s.asleep) return;
      s.hunger = clamp(s.hunger + 22);
      s.happy = clamp(s.happy + 5);
      s.clean = clamp(s.clean - 3);
      leveled = gainXp(s, 6);
      anim("eat");
      burst(["🐟", "✨"], 4);
      if (!silent) say(pick(LINES.feed));
    } else if (kind === "play") {
      if (s.asleep) return;
      if (s.energy < 12) { if (!silent) say("累得动不了了……先睡一会"); return; }
      if (s.hunger < 15) { if (!silent) say("饿得没力气玩，先给点吃的"); return; }
      s.happy = clamp(s.happy + 18);
      s.energy = clamp(s.energy - 14);
      s.hunger = clamp(s.hunger - 8);
      s.clean = clamp(s.clean - 5);
      leveled = gainXp(s, 10);
      anim("hop");
      burst(["💛", "🪶", "✨"], 5);
      if (!silent) say(pick(LINES.play));
    } else if (kind === "groom") {
      if (s.asleep) return;
      s.clean = clamp(s.clean + 26);
      s.happy = clamp(s.happy + 7);
      leveled = gainXp(s, 5);
      anim("pet");
      burst(["🧹", "✨"], 3);
      if (!silent) say(pick(LINES.groom));
    } else if (kind === "sleep") {
      s.asleep = !s.asleep;
      if (s.asleep) { if (!silent) say("Zzz……"); }
      else { s.energy = clamp(s.energy); if (!silent) say("喵……睡饱了"); }
    } else if (kind === "pet") {
      if (s.asleep) { s.asleep = false; s.happy = clamp(s.happy - 6); anim("angry"); say(pick(LINES.angry)); }
      else if (moodOf(s) === "angry") { s.happy = clamp(s.happy - 3); anim("angry"); say(pick(LINES.angry)); }
      else {
        s.happy = clamp(s.happy + 6);
        leveled = gainXp(s, 2);
        anim("pet");
        burst(["💗", "💗", "✨"], 3);
        say(pick(LINES.happy));
      }
    } else if (kind === "belly") {
      bellyLucky = !(Math.random() < 0.45 || moodOf(s) === "angry");
      if (!bellyLucky) {
        s.angryUntil = now() + 20000;
        s.happy = clamp(s.happy - 8);
        anim("angry");
        burst(["💢", "💢"], 4);
        say(pick(LINES.angry));
      } else {
        s.happy = clamp(s.happy + 10);
        leveled = gainXp(s, 3);
        anim("hop");
        burst(["💗"], 4);
        say("咕噜咕噜……肚子不能一直挠！");
      }
    } else if (kind === "tail") {
      s.angryUntil = now() + 25000;
      s.happy = clamp(s.happy - 10);
      anim("angry");
      burst(["💢", "💢", "💢"], 5);
      say(pick(LINES.angry));
    }

    if (leveled) {
      setTimeout(function () {
        say(pick(LINES.levelup)); burst(["🌟", "✨"], 6);
        emit("levelup");
      }, 700);
    }
    s.lastSeen = now();
    save(s);
    render();
    emit(kind, kind === "belly" ? { lucky: bellyLucky } : null);
  }

  /* 通知 3D 层（js/pet3d.js）；无 3D 时事件没人监听，不影响 */
  function emit(kind, extra) {
    try {
      var d = { kind: kind, state: state, mood: moodOf(state) };
      if (extra) for (var k in extra) d[k] = extra[k];
      window.dispatchEvent(new CustomEvent("pet:act", { detail: d }));
    } catch (e) { /* 老浏览器忽略 */ }
  }

  /* 暴露给 3D 层读取实时状态 */
  window.PetAPI = {
    state: function () { return state; },
    mood: function () { return moodOf(state); },
    act: act,
    say: say
  };

  function anim(cls) {
    if (!els.cat) return;
    var c = els.cat;
    c.classList.remove("idle", "happy", "sad", "angry", "pet", "eat", "hop", "sleep");
    void c.offsetWidth; /* 重启动画 */
    c.classList.add(cls);
    if (cls === "hop" || cls === "pet" || cls === "eat" || cls === "angry") {
      clearTimeout(anim._t);
      anim._t = setTimeout(render, cls === "pet" ? 2000 : 900);
    }
  }

  /* ---------------- 页面绑定 ---------------- */
  if (isPage) {
    Array.prototype.forEach.call(document.querySelectorAll(".pet-actions button"), function (b) {
      b.addEventListener("click", function () { act(b.getAttribute("data-act")); });
    });

    if (els.name) {
      els.name.addEventListener("change", function () {
        state.name = (els.name.value || "团子").trim().slice(0, 8) || "团子";
        save(state);
        els.name.value = state.name;
      });
    }

    if (els.reset) {
      els.reset.addEventListener("click", function () {
        if (!confirm("要重新养一只吗？现在的成长记录会清空。")) return;
        state = fresh();
        state._counted = true;
        save(state);
        render();
        say("喵？（新的开始）");
      });
    }

    if (els.scene) {
      els.scene.addEventListener("click", function (e) {
        if (e.target.closest(".pet-bubble")) return;
        var r = els.cat.getBoundingClientRect();
        var y = (e.clientY - r.top) / r.height;
        var x = (e.clientX - r.left) / r.width;
        if (e.clientY > r.top + r.height * 0.9 || e.clientY < r.top) return;
        if (y < 0.42) act("pet");
        else if (y > 0.66 && x > 0.72) act("tail");
        else if (y > 0.55) act("belly");
        else act("pet");
      });
    }

    var yEl = $("petYear");
    if (yEl) yEl.textContent = new Date().getFullYear();

    render();
    say(pick(LINES.greet));

    /* 状态随时间自然衰减 */
    setInterval(function () {
      var s = state;
      if (s.asleep) {
        s.energy = clamp(s.energy + 0.9);
        if (s.energy >= 96) { s.asleep = false; render(); }
      } else {
        s.hunger = clamp(s.hunger - 0.16);
        s.energy = clamp(s.energy - 0.07);
        s.happy = clamp(s.happy - 0.11);
        s.clean = clamp(s.clean - 0.05);
      }
      s.lastSeen = now();
      save(s);
      render();
    }, 5000);

    /* 偶尔自己嘟囔一句 */
    setInterval(function () {
      if (document.hidden) return;
      if (Math.random() < 0.5) say(autoLine(state));
    }, 26000);

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) { state = applyOffline(state); save(state); render(); }
    });
  }

  /* ---------------- 其他页面的小挂件 ---------------- */
  var WKEY = "moji.pet.widget.off";
  var widget = null; // { host, card, wrap, mini }

  function renderWidget(m) {
    var card = widget ? widget.card : $("petWidgetCard");
    var wrap = widget ? widget.wrap : $("petWidgetWrap");
    if (!card || !wrap) return;
    var need = m === "hungry" || m === "sad" || m === "dirty" || m === "angry";
    wrap.className = "pet-widget-wrap " + (need ? "need" : "ok");
    card.innerHTML = "<b>" + esc(state.name) + "</b> · " + LEVELS[state.level].name +
      "<br>" + esc(widgetLine(m)) +
      '<br><a href="pet.html">去陪它 →</a>';
  }

  function widgetLine(m) {
    if (m === "sleepy") return "正在睡觉 Zzz";
    if (m === "hungry") return "肚子饿了，想吃饭";
    if (m === "sad") return "有点想你";
    if (m === "dirty") return "毛有点打结";
    if (m === "angry") return "在生气，别惹它";
    if (m === "happy") return "心情很好，尾巴翘着";
    return "状态不错";
  }

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* 挂件 SVG：复用同一只猫的简化版 */
  var MINI = '' +
    '<svg viewBox="0 0 260 300" aria-hidden="true">' +
    '<defs>' +
    '<radialGradient id="mgFur" cx="42%" cy="28%" r="74%"><stop offset="0%" stop-color="#d3c5b7"/><stop offset="100%" stop-color="#9a8879"/></radialGradient>' +
    '<radialGradient id="mgEye" cx="42%" cy="30%" r="76%"><stop offset="0%" stop-color="#c6f2e2"/><stop offset="45%" stop-color="#5fc7a3"/><stop offset="100%" stop-color="#1d6a51"/></radialGradient>' +
    '</defs>' +
    '<path fill="url(#mgFur)" d="M86 84 L72 32 L120 60 Z"/><path fill="url(#mgFur)" d="M174 84 L188 32 L140 60 Z"/>' +
    '<path fill="#e8a9a2" opacity=".85" d="M89 79 L80 45 L109 62 Z"/><path fill="#e8a9a2" opacity=".85" d="M171 79 L180 45 L151 62 Z"/>' +
    '<ellipse fill="url(#mgFur)" cx="130" cy="120" rx="70" ry="66"/>' +
    '<ellipse fill="#fffbf4" cx="90" cy="140" rx="24" ry="19"/><ellipse fill="#fffbf4" cx="170" cy="140" rx="24" ry="19"/>' +
    '<path fill="none" stroke="#8d7c6d" stroke-width="8" stroke-linecap="round" opacity=".55" d="M112 58 q3 20 -1 32"/>' +
    '<path fill="none" stroke="#8d7c6d" stroke-width="8" stroke-linecap="round" opacity=".55" d="M130 54 q0 20 -1 32"/>' +
    '<path fill="none" stroke="#8d7c6d" stroke-width="8" stroke-linecap="round" opacity=".55" d="M148 58 q-3 20 1 32"/>' +
    '<ellipse fill="url(#mgEye)" cx="104" cy="116" rx="17" ry="19"/><ellipse fill="url(#mgEye)" cx="156" cy="116" rx="17" ry="19"/>' +
    '<ellipse fill="#171717" cx="104" cy="117" rx="8" ry="12"/><ellipse fill="#171717" cx="156" cy="117" rx="8" ry="12"/>' +
    '<circle fill="#fff" cx="98" cy="108" r="5"/><circle fill="#fff" cx="150" cy="108" r="5"/>' +
    '<path fill="#e08a7c" d="M130 136 c-7 0 -10 -5 -6 -8 c2 -2 5 -1 6 1 c1 -2 4 -3 6 -1 c4 3 1 8 -6 8 Z"/>' +
    '<path fill="none" stroke="#7d6a5c" stroke-width="3" stroke-linecap="round" d="M130 142 q-9 9 -18 3"/><path fill="none" stroke="#7d6a5c" stroke-width="3" stroke-linecap="round" d="M130 142 q9 9 18 3"/>' +
    '<g fill="none" stroke="#fff" stroke-width="2" opacity=".85"><path d="M84 138 q-26 -6 -40 -14"/><path d="M84 146 q-27 0 -42 6"/><path d="M176 138 q26 -6 40 -14"/><path d="M176 146 q27 0 42 6"/></g>' +
    '</svg>';

  function mountWidget() {
    if (isPage) return;
    if (sessionStorage.getItem(WKEY) === "1") return;
    if (window.innerWidth < 520 && !window.matchMedia("(min-width: 520px)").matches) {
      /* 小屏也放，但只留图标 */
    }
    if (!document.body) return;

    var host = document.createElement("div");
    host.className = "pet-widget";
    host.id = "petWidgetHost";

    var card = document.createElement("div");
    card.className = "pet-widget-card";

    var wrap = document.createElement("span");
    wrap.className = "pet-widget-wrap ok";

    var mini = document.createElement("button");
    mini.className = "pet-widget-mini";
    mini.setAttribute("type", "button");
    mini.setAttribute("aria-label", "博客里的小猫，点开看看它");
    mini.innerHTML = MINI;

    var dot = document.createElement("span");
    dot.className = "dot";

    wrap.appendChild(mini);
    wrap.appendChild(dot);
    host.appendChild(card);
    host.appendChild(wrap);
    document.body.appendChild(host);

    widget = { host: host, card: card, wrap: wrap, mini: mini };

    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "css/pet.css";
    document.head.appendChild(link);

    renderWidget(moodOf(state));
    widget.mini.addEventListener("click", function () {
      window.location.href = "pet.html";
    });

    /* 挂件上的状态也会随时间走 */
    setInterval(function () {
      if (document.hidden) return;
      var s = state;
      s.hunger = clamp(s.hunger - 0.16);
      s.happy = clamp(s.happy - 0.11);
      s.lastSeen = now();
      save(s);
      renderWidget(moodOf(s));
    }, 10000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountWidget);
  } else {
    mountWidget();
  }
})();

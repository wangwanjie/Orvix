// Orvix 主页：语言与主题切换、首屏演示动画、滚动淡入
(function () {
  'use strict';

  var root = document.documentElement;

  // 英文文案；中文直接写在 HTML 里，切回中文时用首次读取的原文恢复
  var EN = {
    skip: 'Skip to content',
    navAria: 'Page navigation',
    navFlow: 'Workflow',
    navHow: 'How it works',
    navCoverage: 'Coverage',
    navSafety: 'Safety',
    navDownload: 'Download',
    langAria: 'Language',
    themeAria: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
    eyebrow: 'Hot fixes for iOS · Mac Catalyst · macOS · C · Objective-C · Swift',
    heroTitle: 'Fix production bugs<br><em>without shipping a release</em>',
    heroLede: 'Orvix recompiles only the source files you changed, with the exact flags of your release build, diffs them function by function, and turns the changed functions into bytecode. A signed patch reaches the app in the field, where a register-based VM interprets it in place of the faulty functions.',
    dlStudio: 'Download Orvix Studio',
    openConsole: 'Open the console',
    heroMeta: 'No machine code at runtime · No JIT · No writable code pages · Ed25519 signed · Bound to the build UUID',
    stageAria: 'Demo: a function is edited, translated to bytecode, signed and delivered, and the app in the field takes it over',
    p0: 'Rebuild and diff',
    pFuncs: 'functions changed',
    p1: 'arm64 → bytecode',
    p2: 'Review and sign',
    p3: 'Deliver to matching UUIDs',
    pGray: '5% rollout',
    devCart: 'Cart',
    devLog: 'Took over -[CartCell priceText]',
    s1: 'Including new files and categories',
    s2: 'Generics, conformances, async',
    s3: 'Widgets, notification extensions',
    s4b: '0 bytes of machine code',
    s4: 'Patches carry bytecode and constants only',
    flowKicker: 'Workflow',
    flowTitle: 'Your release process stays the same',
    flowSub: 'Orvix sits behind your existing release pipeline. Release builds keep their logs and products; when something breaks you fix it in Xcode and Studio does the rest.',
    f1t: 'Archive the release',
    f1d: 'Add <code>LD_GENERATE_MAP_FILE=YES</code> to the release build and keep the full xcodebuild log and build folder. Studio imports that build and records the compiler flags, object files, link map and commit.',
    f2t: 'Fix it in Xcode',
    f2d: 'Edit the source as usual. Studio lists your changes against the release commit, recompiles only the touched files with the original flags and compares them with the shipped object files, function by function.',
    f3t: 'Build the patch',
    f3d: '<code>orvixc</code> translates every changed function from arm64 into bytecode, one instruction at a time, links selectively and writes the payload plus a report. Unsupported code fails the build here, never on devices.',
    f4t: 'Review, sign, roll out',
    f4d: 'Uploaded patches go through review and test verification, are signed with Ed25519 and roll out by version, UUID, device and percentage. Bad metrics pause them automatically.',
    howKicker: 'How it works',
    howTitle: 'One arm64 instruction, one bytecode instruction',
    howSub: 'Patches are compiled into real object files by the compiler that ships with Xcode, then translated instruction by instruction. Registers, flags and the memory model map one to one onto AArch64.',
    h1: '<b>No calling convention translation.</b> When patch code and native code call each other, arguments, return values, the <code>x8</code> indirect result and Swift\'s <code>x20</code> / <code>x21</code> / <code>x22</code> all live in the same registers.',
    h2: '<b>Native stack frames.</b> Patches run on the thread\'s real stack, with the same frame chain, stack protector and exception unwinding as native code.',
    h3: '<b>Decoding happens ahead of time.</b> Immediates are expanded, branches become instruction indices and addressing collapses to five modes. Every instruction is validated at load time; the interpreter only fetches and executes.',
    h4: '<b>Takeover touches data only.</b> Objective-C methods go through the runtime\'s method tables; C and Swift functions through pointers in data pages. Unloading restores everything.',
    covKicker: 'Coverage',
    covTitle: 'The unit of a fix is a function',
    covSub: 'Most things you can write inside a function body can be fixed. New types, layout changes and resources still need a release. The Orvix build result is the final word on what can be patched.',
    c1: 'Method and function bodies, categories, blocks, new source files and multi-file builds; existing classes can gain properties within limits.',
    c2: 'Functions, methods, closures, generic functions, async / await, throwing code; generic conformances and conditional conformances to protocols in the same module.',
    c3: 'Values, conditions, strings and state logic inside a view\'s <code>body</code>, as long as the concrete <code>some View</code> type stays the same.',
    c4: 'Each binary is bound by its own <code>LC_UUID</code>: the main app, every extension and each embedded dynamic library get their own patch.',
    c5t: 'Optimized builds',
    c5d: 'Handles inlining, function merging and outlining under <code>-Os</code> / <code>-Osize</code>. Accesses into merged globals are proven offset by offset; anything unprovable fails the build.',
    c6t: 'Platforms',
    c6d: 'iOS, Mac Catalyst and macOS on Apple silicon (arm64). arm64e and Intel Macs are not supported yet.',
    safeKicker: 'Safety',
    safeTitle: 'All executable code comes from the app bundle',
    safeSub: 'What gets delivered is data: bytecode and constants. The interpreter only reads that data; every byte of machine code comes from the signed <code>__TEXT</code> in the app bundle.',
    sa1t: 'Signatures and anti-rollback',
    sa1d: 'Patches and rule manifests are signed with Ed25519 and verified before loading. Rule sequence numbers only move forward, so old rules cannot be replayed; each patch is pinned to its SHA-256.',
    sa2t: 'Load-time validation',
    sa2d: 'Register indices, branch targets and addressing modes are checked instruction by instruction when a patch loads; one bad instruction rejects the whole patch. A restricted API list catches misuse at compile time.',
    sa3t: 'Safe mode',
    sa3d: 'A launch sentinel detects crashes after a patch was loaded. Past the threshold the patch is disabled and reported, and the app falls back to its native code.',
    sa4t: 'Review and circuit breaker',
    sa4d: 'Upload, review, testing and release belong to different roles. When load failures, safe-mode triggers or crashes exceed thresholds or fall behind the control group, the backend pauses the patch.',
    dlDesc: 'Import release builds, list your changes, build patches and upload them. Requires macOS 14 or later on Apple silicon; notarized by Apple.',
    dlBtn: 'Download dmg',
    dlAll: 'All versions',
    consoleT: 'Console',
    consoleD: 'Manage apps, members and roles, review patches, configure rollout rules and watch load and crash metrics.',
    sdkT: 'Integrate the SDK',
    sdkD: 'The client SDK ships as a prebuilt xcframework for CocoaPods and Swift Package Manager. Open an issue on GitHub to get access.',
    footConsole: 'Console'
  };

  var nodes = document.querySelectorAll('[data-i18n]');
  var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
  var zhText = [];
  var zhAria = [];
  var zhTitle = document.title;
  var zhDesc = document.querySelector('meta[name="description"]').getAttribute('content');
  nodes.forEach(function (el, i) {
    zhText[i] = el.innerHTML;
  });
  ariaNodes.forEach(function (el, i) {
    zhAria[i] = el.getAttribute('aria-label');
  });

  function applyLang(lang) {
    var en = lang === 'en';
    root.lang = en ? 'en' : 'zh-CN';
    nodes.forEach(function (el, i) {
      var key = el.getAttribute('data-i18n');
      if (en && EN[key] !== undefined) {
        el.innerHTML = EN[key];
      } else {
        el.innerHTML = zhText[i];
      }
    });
    ariaNodes.forEach(function (el, i) {
      var key = el.getAttribute('data-i18n-aria');
      if (en && EN[key] !== undefined) {
        el.setAttribute('aria-label', EN[key]);
      } else {
        el.setAttribute('aria-label', zhAria[i]);
      }
    });
    document.title = en ? 'Orvix — Hot fixes for iOS and macOS' : zhTitle;
    document.querySelector('meta[name="description"]').setAttribute('content', en ? EN.heroLede : zhDesc);
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === root.lang));
    });
  }

  function applyTheme(pref) {
    var dark = pref === 'dark' || (pref === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    root.setAttribute('data-theme-pref', pref);
    document.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-set') === pref));
    });
  }

  function store(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
    }
  }

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-lang');
      store('ovx-lang', lang);
      applyLang(lang);
    });
  });
  document.querySelectorAll('[data-theme-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      var pref = b.getAttribute('data-theme-set');
      store('ovx-theme', pref);
      applyTheme(pref);
    });
  });
  // 跟随系统时，系统外观变化立即生效
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
    if (root.getAttribute('data-theme-pref') === 'system') {
      applyTheme('system');
    }
  });

  applyTheme(root.getAttribute('data-theme-pref') || 'system');
  applyLang(root.lang === 'en' ? 'en' : 'zh-CN');

  // 首屏演示：逐步点亮流水线，最后把错误价格换成修复后的价格，循环播放
  var rows = document.querySelectorAll('.pipe-row');
  var step = document.getElementById('step');
  var price = document.getElementById('price');
  var log = document.getElementById('devlog');
  var labels = ['diff', 'translate', 'sign', 'deliver', 'live'];
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setFrame(n) {
    rows.forEach(function (r, i) {
      r.classList.toggle('on', i < n);
    });
    step.textContent = labels[Math.min(n, labels.length - 1)];
    var fixed = n >= rows.length;
    price.textContent = fixed ? '¥12.50' : '¥12.00';
    price.classList.toggle('bad', !fixed);
    price.classList.toggle('good', fixed);
    log.classList.toggle('on', fixed);
  }

  if (reduce) {
    setFrame(rows.length);
  } else {
    var frame = 0;
    setFrame(0);
    var tick = function () {
      frame = (frame + 1) % (rows.length + 3);
      // 最后几帧停在「已修复」状态，留出阅读时间
      setFrame(Math.min(frame, rows.length));
      setTimeout(tick, frame === 0 ? 1400 : 1100);
    };
    setTimeout(tick, 1200);
  }

  // 分节内容进入视口时淡入
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.sec .wrap > *, .strip-in > div').forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }
})();

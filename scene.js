/**
 * Winter Campaign Scene: karlı ev, ışığı yanan pencereler. Her pencere bir kampanyadır.
 * Bağımlılığı yoktur. Süresi dolan pencereler kendiliğinden kalkar ve başlık değişir.
 */
(function () {
  'use strict';
  var CSS = `
.bev{position:relative;overflow:hidden;border-radius:18px;margin:14px 0 20px;display:grid;grid-template-columns:34% 1fr;background:radial-gradient(60% 90% at 14% 100%,#2c6170 0,rgba(44,97,112,0) 70%),linear-gradient(#06202a,#0c3a47);color:#fff;font-family:Outfit,sans-serif}
.bev *{box-sizing:border-box}
.bev-sky,.bev-gnd{position:absolute;left:0;width:100%;pointer-events:none}
.bev-sky{top:0;height:100%}
.bev-gnd{bottom:-1px;height:44px;z-index:3}
.bev-t{position:relative;z-index:2;padding:56px 16px 150px 44px;align-self:center}
.bev h1{margin:0;font-size:62px;line-height:.98;font-weight:800;letter-spacing:-.03em;color:#fff;text-align:left}
.bev p{margin:16px 0 0;max-width:25em;font-size:17px;line-height:1.45;color:#dcebee;text-align:left}
.bev p b{color:#ffd28a;font-weight:700}
.bev-town{position:absolute;left:0;bottom:22px;width:34%;height:180px;z-index:1}
.bev-h{position:relative;z-index:2;margin:58px 40px 0 0;padding:50px 26px 48px;display:grid;grid-template-columns:repeat(var(--n,4),1fr);gap:22px;background-color:#17505f;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px);background-size:100% 11px}
.bev-roof{position:absolute;left:-16px;right:-16px;top:-22px;width:calc(100% + 32px);height:46px}
.bev-ch{position:absolute;right:11%;top:-54px;width:46px;height:60px;z-index:-1}
.bev-l{position:absolute;left:0;top:20px;width:100%;height:30px}
.bev-l circle{animation:bevB 2.8s ease-in-out infinite}
.bev-l circle:nth-of-type(2n){animation-delay:-1.4s}
@keyframes bevB{50%{opacity:.45}}
.bev-w{position:relative;display:block;text-decoration:none;color:#fff;text-align:center}
.bev-w:hover,.bev-w:focus{color:#fff;text-decoration:none}
.bev-g{position:relative;display:block;height:214px;overflow:hidden;border:7px solid #fbeedb;border-bottom-width:9px;border-radius:92px 92px 0 0;background:#ffcf87;box-shadow:0 0 44px rgba(255,193,105,.42)}
.bev-g img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s ease-out}
.bev-g:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(rgba(255,196,110,.34),rgba(255,170,80,.12));mix-blend-mode:multiply}
.bev-g:after{content:"";position:absolute;inset:0;z-index:3;background:#0a2f3b;opacity:0;animation:bevL .9s ease-out backwards;animation-delay:var(--d)}
@keyframes bevL{0%,20%{opacity:.93}35%{opacity:.4}48%{opacity:.8}100%{opacity:0}}
.bev-c{position:absolute;top:0;bottom:0;z-index:2;width:17%;background:repeating-linear-gradient(90deg,#a23531 0 5px,#b9443f 5px 10px,#8d2b28 10px 13px);transition:width .5s ease-out}
.bev-c.a{left:0;border-radius:0 0 26px 0}.bev-c.z{right:0;border-radius:0 0 0 26px}
.bev-w:hover .bev-c,.bev-w:focus-visible .bev-c{width:6%}
.bev-w:hover img{transform:scale(1.05)}
.bev-w:focus-visible{outline:3px solid #ffd28a;outline-offset:6px}
.bev-s{display:block;position:relative;height:15px;margin:0 -8px;border-radius:9px 9px 3px 3px;background:#fff;box-shadow:0 5px 0 #d9c4a5}
.bev-w b{display:block;margin-top:17px;font-size:36px;line-height:1;font-weight:800;letter-spacing:-.02em;color:#ffd28a;white-space:nowrap}
.bev-w b small{font-size:.5em;font-weight:700;letter-spacing:0}
.bev-w strong{display:block;margin-top:7px;font-size:18px;line-height:1.2;font-weight:700}
.bev-w i{display:block;margin-top:3px;min-height:18px;font-size:14px;line-height:1.3;font-style:normal;color:#dcebee}
@media(max-width:1399px){.bev h1{font-size:48px}.bev-t{padding-left:32px}.bev-h{gap:16px;padding-left:18px;padding-right:18px;margin-right:28px}.bev-w b{font-size:28px}.bev-g{height:180px}}
@media(max-width:1099px){.bev{grid-template-columns:1fr}.bev-t{padding:26px 28px 0}.bev-town{display:none}.bev-h{margin:62px 28px 0}.bev h1{font-size:44px}}
@media(max-width:767px){.bev{border-radius:14px;margin:10px 0 12px}.bev-t{padding:14px 18px 0}.bev h1{font-size:36px}.bev p{margin-top:7px;font-size:14px;line-height:1.38}.bev-h{margin:32px 16px 0;padding:36px 14px 26px;grid-template-columns:1fr 1fr;gap:10px 18px}.bev-roof{left:-9px;width:calc(100% + 18px);top:-14px;height:34px}.bev-l{top:12px}.bev-ch{top:-34px;width:32px;height:42px}.bev-g{height:98px;border-width:5px;border-radius:60px 60px 0 0}.bev-s{height:10px;margin:0 -5px;box-shadow:0 3px 0 #d9c4a5}.bev-w b{margin-top:8px;font-size:25px}.bev-w strong{margin-top:1px;font-size:15px}.bev-w i{margin-top:1px;min-height:0;font-size:12.5px}.bev-gnd{height:22px}}
@media(prefers-reduced-motion:reduce){.bev-g:after,.bev-l circle{animation:none}.bev-c,.bev-g img{transition:none}}
`;
  /* Pencere içi çizimler: fotoğraf yerine kullanılan örnek görseller */
  function art(body, bg) { return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="' + bg + '"/>' + body + '</svg>').replace(/'/g, '%27'); }
  var SOCK = 'M0 0h52v92c0 8 3 13 10 18l22 15c14 10 11 36-10 36H34C12 161 0 147 0 125z';
  var ART = [
    art('<path d="M40 300V150h220v150z" fill="#8a4b3a"/><path d="M28 134h244v20H28z" fill="#5d3227"/><path d="M92 300v-70c0-36 116-36 116 0v70z" fill="#2c1713"/><path d="M150 238c22 18 28 34 20 62h-42c-10-26 6-34 8-46 6 8 8 10 8 16 6-8 8-18 6-32z" fill="#ff9d3c"/><g transform="translate(62 154) scale(.62)"><path d="' + SOCK + '" fill="#e9d6bd"/><path d="M-5-8h62v24H-5z" fill="#fff"/></g><g transform="translate(196 154) scale(.62)"><path d="' + SOCK + '" fill="#c08457"/><path d="M-5-8h62v24H-5z" fill="#fff"/></g>', '#e8c79d'),
    art('<path d="M0 214h300v86H0z" fill="#b9805a"/><ellipse cx="150" cy="246" rx="126" ry="30" fill="#f0e2cc"/><g transform="translate(86 76)"><path d="' + SOCK + '" fill="#2f6f8c"/><path d="M-5-8h62v24H-5z" fill="#fff"/><g fill="#fff"><circle cx="16" cy="50" r="5"/><circle cx="36" cy="74" r="5"/><circle cx="18" cy="100" r="5"/><circle cx="52" cy="130" r="5"/></g></g><g transform="translate(166 88)"><path d="' + SOCK + '" fill="#2f6f8c"/><path d="M-5-8h62v24H-5z" fill="#fff"/><g fill="#fff"><circle cx="16" cy="50" r="5"/><circle cx="36" cy="74" r="5"/><circle cx="18" cy="100" r="5"/><circle cx="52" cy="130" r="5"/></g></g>', '#f2d3a4'),
    art('<path d="M30 40h240" stroke="#7b5136" stroke-width="8"/><path d="M150 40v18" stroke="#7b5136" stroke-width="5"/><path d="M120 58L58 92l24 72 24-8v72h88v-72l24 8 24-72-62-34-30 14z" fill="#4c8068"/><path d="M122 60l28 42 28-42M150 102v126" fill="none" stroke="#f6e8d5" stroke-width="5"/><g fill="#f6e8d5"><circle cx="118" cy="140" r="5"/><circle cx="182" cy="130" r="5"/><circle cx="124" cy="190" r="5"/><circle cx="180" cy="184" r="5"/></g><path d="M104 240h92v60h-36l-10-34-10 34h-36z" fill="#4c8068"/>', '#f0d2ad'),
    art('<path d="M0 226h300v74H0z" fill="#a86f4c"/><path d="M70 130h160v124H70z" fill="#b9343c"/><path d="M60 104h180v34H60z" fill="#cf4a50"/><path d="M138 104h24v150h-24z" fill="#ffd28a"/><path d="M150 104c-20-44-70-34-46-8 10 8 30 10 46 8zm0 0c20-44 70-34 46-8-10 8-30 10-46 8z" fill="#ffd28a"/>', '#eec795')
  ];
  var VARSAYILAN = {
    title: 'Bu gece evdeyiz', text: '<b>Yılın son kampanyası</b> için bir pencere seç. İki fırsat gece yarısı bitiyor.',
    afterTitle: 'Kış boyu evdeyiz', afterText: '<b>Sıcacık indirimler</b> için bir pencere seç.',
    windows: [
      { big: '%15', small: ' indirim', name: 'Yün çorap', note: 'Şömine başı sıcaklığı', href: '#yun' },
      { big: '%15', small: ' indirim', name: 'Kaydırmaz ev çorabı', note: 'Bugün son gün', href: '#ev', ends: true },
      { big: '2 al 1 öde', name: 'Pijama takımı', note: 'Bugün son gün', href: '#pijama', ends: true },
      { big: '%50', small: '’ye varan', name: 'Outlet', note: 'Kaçırmadan bak', href: '#outlet' }
    ]
  };
  function mount(kap, ayar) {
    var a = Object.assign({}, VARSAYILAN, ayar), bitti = a.endsAt !== undefined && Date.now() >= a.endsAt;
    var pencere = a.windows.map(function (w, i) { return Object.assign({ img: ART[i % 4] }, w); }).filter(function (w) { return !(bitti && w.ends); });
    var yildiz = [[60, 40], [150, 96], [238, 30], [330, 70], [420, 24], [505, 110], [590, 48], [700, 20], [820, 34], [930, 14], [1060, 30], [1190, 16], [1310, 36], [1440, 20], [95, 170], [470, 190], [28, 250]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 ? 1.6 : 2.6) + '" fill="#fff3da" fill-opacity="' + (i % 2 ? .6 : .95) + '"/>'; }).join('');
    var ampul = '', tel = 'M0 4', renk = ['#ffd28a', '#e2645d', '#fff3da'];
    for (var i = 0; i < 12; i++) { tel += ' q41.5 26 83 0'; [.25, .5, .75].forEach(function (f) { ampul += '<circle cx="' + (i + f) * 83 + '" cy="' + (4 + 52 * f * (1 - f) + 4) + '" r="4.2" fill="' + renk[(i * 3 + f * 4) % 3 | 0] + '"/>'; }); }
    var mahalle = '';
    [[0, 58, 70], [66, 82, 58], [120, 44, 76], [192, 70, 60], [248, 50, 84], [328, 76, 62], [386, 40, 90]].forEach(function (h, i) {
      var y = 120 - h[1];
      mahalle += '<path d="M' + h[0] + ' 120V' + y + 'l' + h[2] / 2 + '-20 ' + h[2] / 2 + ' 20V120z" fill="' + (i % 2 ? '#0a2e39' : '#0d3643') + '"/><path d="M' + (h[0] - 3) + ' ' + (y + 2) + 'l' + (h[2] / 2 + 3) + '-23 ' + (h[2] / 2 + 3) + ' 23" fill="none" stroke="#dcebee" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M' + (h[0] + h[2] * .24) + ' ' + (y + 14) + 'h9v12h-9zM' + (h[0] + h[2] * .6) + ' ' + (y + 14) + 'h9v12h-9z" fill="#ffc978" fill-opacity="' + (i % 3 ? .95 : .3) + '"/>';
    });
    var html = pencere.map(function (w, i) {
      return '<a class="bev-w" href="' + w.href + '"><span class="bev-g" style="--d:' + (.3 + i * .35) + 's"><span class="bev-c a"></span><img src="' + w.img + '" alt=""><span class="bev-c z"></span></span><span class="bev-s"></span><b>' + w.big + (w.small ? '<small>' + w.small + '</small>' : '') + '</b><strong>' + w.name + '</strong><i>' + w.note + '</i></a>';
    }).join('');
    var s = document.createElement('section'); s.className = 'bev'; s.setAttribute('aria-label', bitti ? a.afterTitle : a.title);
    s.innerHTML = '<style>' + CSS + '</style><svg class="bev-sky" viewBox="0 0 1500 460" preserveAspectRatio="xMinYMin slice" aria-hidden="true">' + yildiz + '</svg><svg class="bev-town" viewBox="0 0 480 120" preserveAspectRatio="xMinYMax slice" aria-hidden="true">' + mahalle + '</svg>' +
      '<div class="bev-t"><h1>' + (bitti ? a.afterTitle : a.title) + '</h1><p>' + (bitti ? a.afterText : a.text) + '</p></div><div class="bev-h" style="--n:' + pencere.length + '">' +
      '<svg class="bev-ch" viewBox="0 0 46 60" aria-hidden="true"><path d="M6 14h34v46H6z" fill="#8d2b28"/><path d="M2 16c0-9 7-12 13-10 6-6 15-4 17 1 7-1 12 3 12 9z" fill="#fff"/></svg>' +
      '<svg class="bev-roof" viewBox="0 0 1000 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16C0 5 8 0 20 0h960c12 0 20 5 20 16 0 13-12 17-24 15-20-3-24 9-46 9-26 0-28-12-58-12-34 0-34 16-70 16-32 0-36-15-74-15-36 0-40 11-76 11-34 0-38-13-78-13-34 0-38 17-74 17-32 0-36-14-72-14-32 0-36 10-68 10-34 0-38-12-74-12-30 0-34 16-64 16-28 0-32-13-56-13-22 0-30 9-46 6S0 29 0 16z" fill="#fff"/></svg>' +
      '<svg class="bev-l" viewBox="0 0 996 30" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="' + tel + '" fill="none" stroke="#062a33" stroke-width="2"/>' + ampul + '</svg>' + html + '</div>' +
      '<svg class="bev-gnd" viewBox="0 0 1500 44" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22C180 0 340 8 520 22s330 14 520 2 320-10 460 4v16H0z" fill="#fff"/></svg>';
    kap.insertBefore(s, kap.firstChild); return s;
  }
  window.WinterScene = { mount: mount };
})();

/*!
 * Spartan Arena — branded wallet modal (concept preview by Beyond Branding)
 * Real: EIP-6963 wallet discovery, eth_requestAccounts, switch/add AnubisChain (id 6714).
 * Never signs or sends anything. In production the team keeps RainbowKit/wagmi and applies this styling.
 * Open with any element carrying [data-wallet].
 */
(function () {
  if (window.__spWallet) return; window.__spWallet = 1;
  var s = document.currentScript || {}; var light = (s.dataset && s.dataset.theme) === 'light';
  var APP = 'https://spartanar.io';
  var CHAIN = { chainId: '0x1a3a', chainName: 'Anubis', nativeCurrency: { name: 'DAI', symbol: 'DAI', decimals: 18 },
    rpcUrls: ['https://rpc.anubispace.org', 'https://rpc2.anubispace.org'], blockExplorerUrls: ['https://browser.anubispace.org'] };
  var here = location.host + location.pathname;
  var WALLETS = [
    { id: 'metamask', name: 'MetaMask', mono: 'M', rdns: 'io.metamask', deep: 'https://metamask.app.link/dapp/' + here },
    { id: 'okx', name: 'OKX Wallet', mono: 'OK', rdns: 'com.okex.wallet', deep: 'okx://wallet/dapp/url?dappUrl=' + encodeURIComponent(location.href) },
    { id: 'trust', name: 'Trust Wallet', mono: 'T', rdns: 'com.trustwallet.app', deep: 'https://link.trustwallet.com/open_url?coin_id=60&url=' + encodeURIComponent(location.href) },
    { id: 'gate', name: 'Gate Wallet', mono: 'G', rdns: 'io.gate.wallet' },
    { id: 'astra', name: 'AstraCore Wallet', mono: 'AC' },
    { id: 'wc', name: 'WalletConnect', mono: 'WC', note: 'QR pairing' }
  ];

  var css = '' +
  '.spw-ov{position:fixed;inset:0;z-index:2147483100;display:grid;place-items:center;padding:16px;background:' + (light ? 'rgba(245,237,224,.55)' : 'rgba(8,5,2,.62)') + ';-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);opacity:0;transition:opacity .35s}' +
  '.spw-ov.on{opacity:1}' +
  '.spw{width:min(760px,100%);max-height:min(640px,calc(100svh - 32px));overflow:auto;border-radius:30px;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);transform:translateY(18px) scale(.98);transition:transform .5s cubic-bezier(.2,.8,.2,1);color:var(--ink);font-family:Inter,system-ui,sans-serif' + (light ? '' : ';background:linear-gradient(150deg,rgba(40,26,12,.92),rgba(20,12,6,.94))') + '}' +
  '.spw-ov.on .spw{transform:none}' +
  '.spw-l{padding:26px 22px 22px;border-right:1px solid var(--line)}' +
  '.spw-r{padding:30px 28px;display:flex;flex-direction:column;gap:14px;position:relative}' +
  '.spw h2{font:600 22px/1.2 Sora,Poppins,system-ui,sans-serif;letter-spacing:-.02em;margin:0 0 4px}' +
  '.spw .sub{font-size:13px;color:var(--mute);margin:0 0 16px}' +
  '.spw-x{position:absolute;top:16px;right:16px;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:none;color:var(--ink);cursor:pointer;font-size:18px;line-height:1}' +
  '.spw-g{font:500 11px Sora,Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);margin:14px 4px 8px}' +
  '.spw-list{display:grid;gap:6px}' +
  '.spw-w{display:flex;align-items:center;gap:14px;width:100%;min-height:58px;padding:9px 12px;border-radius:16px;border:1px solid transparent;background:none;color:var(--ink);font:500 15px Inter,sans-serif;text-align:left;cursor:pointer;transition:background .25s,border-color .25s,transform .25s}' +
  '.spw-w:hover,.spw-w:focus-visible{background:' + (light ? 'rgba(255,255,255,.7)' : 'rgba(255,240,205,.06)') + ';border-color:var(--line);transform:translateX(2px);outline:none}' +
  '.spw-ic{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font:600 13px Sora,Inter,sans-serif;color:#1a0f07;background:linear-gradient(160deg,#f6e3a1,#d4af37 55%,#9a7418);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 6px 16px -8px rgba(154,116,24,.7);overflow:hidden}' +
  '.spw-ic img{width:100%;height:100%;object-fit:cover}' +
  '.spw-w small{display:block;font-size:12px;color:var(--mute);font-weight:400}' +
  '.spw-w .tag{margin-left:auto;font-size:11px;color:var(--gold);border:1px solid var(--line);border-radius:999px;padding:3px 9px;white-space:nowrap}' +
  '.spw-helm{width:64px;margin:6px 0 4px;filter:drop-shadow(0 8px 24px rgba(212,175,55,.35))}' +
  '.spw-r h3{font:600 18px Sora,Inter,sans-serif;margin:0}' +
  '.spw-r p{margin:0;font-size:14px;color:var(--mute);line-height:1.55}' +
  '.spw-pts{display:grid;gap:12px;margin:4px 0}' +
  '.spw-pts div{display:grid;grid-template-columns:34px minmax(0,1fr);gap:12px;font-size:13px;color:var(--mute)}' +
  '.spw-pts b{display:block;color:var(--ink);font-size:14px;font-weight:500}' +
  '.spw-pts i{width:34px;height:34px;border-radius:10px;border:1px solid var(--line);display:grid;place-items:center;font-style:normal;color:var(--gold)}' +
  '.spw-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:auto}' +
  '.spw-b{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 20px;border-radius:999px;font:500 14px Sora,Inter,sans-serif;cursor:pointer;border:1px solid var(--line);background:none;color:var(--ink);text-decoration:none}' +
  '.spw-b.pri{border:0;background:linear-gradient(180deg,#f6e3a1,#d4af37 55%,#9a7418);color:#1a0f07;box-shadow:0 8px 24px -10px rgba(212,175,55,.7)}' +
  '.spw-net{display:inline-flex;align-items:center;gap:8px;font-size:12px;color:var(--mute);border:1px solid var(--line);border-radius:999px;padding:6px 12px;width:max-content}' +
  '.spw-net::before{content:"";width:7px;height:7px;border-radius:50%;background:#d4af37;box-shadow:0 0 10px #d4af37}' +
  '.spw-net.ok::before{background:#3ecf8e;box-shadow:0 0 10px #3ecf8e}' +
  '.spw-msg{font-size:13px;border-radius:14px;padding:12px 14px;border:1px solid var(--line);color:var(--ink);background:' + (light ? 'rgba(255,255,255,.6)' : 'rgba(255,240,205,.05)') + '}' +
  '.spw-msg.err{border-color:rgba(226,35,26,.45)}' +
  '.spw-spin{width:54px;height:54px;border-radius:50%;border:2px solid var(--line);border-top-color:var(--gold);animation:spws 1s linear infinite;margin:8px 0}' +
  '@keyframes spws{to{transform:rotate(360deg)}}' +
  '.spw-addr{font:600 20px Sora,Inter,sans-serif;letter-spacing:-.01em;word-break:break-all}' +
  '.spw-demo{font-size:11px;color:var(--mute);opacity:.8;margin-top:6px}' +
  '[data-wallet].spw-on{gap:8px}[data-wallet].spw-on::before{content:"";width:8px;height:8px;border-radius:50%;background:#3ecf8e;box-shadow:0 0 10px #3ecf8e}' +
  '@media (max-width:680px){.spw{grid-template-columns:minmax(0,1fr);border-radius:26px}.spw-l{border-right:0;border-bottom:1px solid var(--line)}.spw-r .spw-pts{display:none}.spw-ov{align-items:end;padding:10px}.spw.st .spw-l{display:none}.spw.st .spw-r{min-height:300px}}' +
  '@media (prefers-reduced-motion:reduce){.spw-ov,.spw{transition:none}.spw-spin{animation:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // EIP-6963 discovery: wallets announce their own name + icon
  var found = {};
  window.addEventListener('eip6963:announceProvider', function (e) { var d = e.detail; if (d && d.info) found[d.info.uuid] = d; });
  window.dispatchEvent(new Event('eip6963:requestProvider'));

  var ov, box, acct = null, lastFocus = null;
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function short(a) { return a.slice(0, 6) + '…' + a.slice(-4); }
  function helm() { var i = document.querySelector('img[src*="helmet.webp"]'); return i ? i.getAttribute('src') : ''; }

  function listHTML() {
    var det = Object.keys(found).map(function (k) { return found[k]; });
    var detR = det.map(function (d) { return d.info.rdns; });
    var h = '';
    if (det.length) {
      h += '<div class="spw-g">Detected</div><div class="spw-list">' + det.map(function (d) {
        return '<button class="spw-w" data-uuid="' + esc(d.info.uuid) + '"><span class="spw-ic">' + (d.info.icon && /^data:image\//.test(d.info.icon) ? '<img alt="" src="' + esc(d.info.icon) + '">' : esc(d.info.name.slice(0, 2))) + '</span><span>' + esc(d.info.name) + '<small>Installed</small></span><span class="tag">Ready</span></button>';
      }).join('') + '</div>';
    } else if (window.ethereum) {
      h += '<div class="spw-g">Detected</div><div class="spw-list"><button class="spw-w" data-uuid="__injected"><span class="spw-ic">BW</span><span>Browser wallet<small>Injected provider</small></span><span class="tag">Ready</span></button></div>';
    }
    h += '<div class="spw-g">' + (det.length || window.ethereum ? 'More wallets' : 'Popular') + '</div><div class="spw-list">' +
      WALLETS.filter(function (w) { return detR.indexOf(w.rdns) < 0; }).map(function (w) {
        return '<button class="spw-w" data-id="' + w.id + '"><span class="spw-ic">' + w.mono + '</span><span>' + w.name + (w.note ? '<small>' + w.note + '</small>' : '') + '</span></button>';
      }).join('') + '</div>';
    return h;
  }

  var INFO = '<img class="spw-helm" src="' + helm() + '" alt=""><h3>What is a wallet?</h3>' +
    '<div class="spw-pts"><div><i>◇</i><span><b>A home for your digital assets</b>Send, receive, store and display RM, GD and USDT.</span></div>' +
    '<div><i>◈</i><span><b>A new way to log in</b>No accounts or passwords — your wallet is your Spartan identity.</span></div></div>' +
    '<span class="spw-net">AnubisChain · ID 6714</span>' +
    '<div class="spw-act"><a class="spw-b pri" href="https://ethereum.org/en/wallets/find-wallet/" target="_blank" rel="noopener">Get a wallet</a><a class="spw-b" href="https://ethereum.org/en/wallets/" target="_blank" rel="noopener">Learn more</a></div>' +
    '<p class="spw-demo">Concept preview by Beyond Branding — connect and network switch only, nothing is signed.</p>';

  function render(right) {
    box.classList.toggle('st', !!right);
    box.innerHTML = '<div class="spw-l"><h2 id="spw-t">Connect a wallet</h2><p class="sub">Choose how you enter the Arena.</p>' + listHTML() + '</div>' +
      '<div class="spw-r"><button class="spw-x" aria-label="Close">×</button>' + (right || INFO) + '</div>';
  }
  function right(html) { box.classList.add('st'); var r = box.querySelector('.spw-r'); r.innerHTML = '<button class="spw-x" aria-label="Close">×</button>' + html; }

  function open() {
    lastFocus = document.activeElement;
    if (!ov) {
      ov = document.createElement('div'); ov.className = 'spw-ov';
      ov.innerHTML = '<div class="spw glass" role="dialog" aria-modal="true" aria-labelledby="spw-t"></div>';
      box = ov.firstChild; document.body.appendChild(ov);
      ov.addEventListener('click', onClick);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('on')) close(); });
    }
    window.dispatchEvent(new Event('eip6963:requestProvider'));
    render(acct ? connectedHTML() : null);
    ov.style.display = 'grid'; requestAnimationFrame(function () { ov.classList.add('on'); });
    if (window.__lenis) window.__lenis.stop();
    var f = box.querySelector('.spw-w'); if (f) f.focus();
  }
  function close() {
    ov.classList.remove('on'); setTimeout(function () { ov.style.display = 'none'; }, 350);
    if (window.__lenis) window.__lenis.start();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function connectedHTML(onAnubis) {
    return '<h3>Connected</h3><div class="spw-addr">' + esc(short(acct)) + '</div>' +
      '<span class="spw-net' + (onAnubis ? ' ok' : '') + '">' + (onAnubis ? 'On AnubisChain · ID 6714' : 'Switch to AnubisChain in the app') + '</span>' +
      '<p>You’re in. Staking, bonds and rewards live in the Spartan app.</p>' +
      '<div class="spw-act"><a class="spw-b pri" href="' + APP + '">Open Spartan app</a><button class="spw-b" data-act="disc">Disconnect</button></div>' +
      '<p class="spw-demo">Concept preview — nothing was signed or sent.</p>';
  }

  function connect(provider, name) {
    right('<h3>Opening ' + esc(name) + '</h3><div class="spw-spin" role="status" aria-label="Waiting"></div><p>Confirm the connection request in your wallet.</p>');
    provider.request({ method: 'eth_requestAccounts' }).then(function (accs) {
      acct = accs && accs[0]; if (!acct) throw new Error('No account');
      right('<h3>Switching network</h3><div class="spw-spin"></div><p>Approve AnubisChain in your wallet.</p>');
      return provider.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: CHAIN.chainId }] })
        .catch(function (e) {
          if (e && (e.code === 4902 || (e.data && e.data.originalError && e.data.originalError.code === 4902)))
            return provider.request({ method: 'wallet_addEthereumChain', params: [CHAIN] });
          throw e;
        }).then(function () { return true; }, function () { return false; });
    }).then(function (ok) {
      if (!acct) return; markBtns(); right(connectedHTML(ok));
    }).catch(function (e) {
      var msg = e && e.code === 4001 ? 'Request cancelled in your wallet.' : 'Couldn’t connect. ' + esc((e && e.message) || '');
      right('<h3>Not connected</h3><div class="spw-msg err">' + msg + '</div><div class="spw-act"><button class="spw-b pri" data-act="back">Try again</button></div>');
    });
  }

  function notInstalled(w) {
    var h = '<h3>' + esc(w.name) + '</h3>';
    if (w.deep) h += '<p>No ' + esc(w.name) + ' extension found in this browser. On mobile, open this page inside the wallet app.</p><div class="spw-act"><a class="spw-b pri" href="' + esc(w.deep) + '">Open in ' + esc(w.name) + '</a><button class="spw-b" data-act="back">Back</button></div>';
    else if (w.id === 'wc') h += '<div class="spw-msg">QR pairing goes live with the app integration — it needs the team’s WalletConnect project ID.</div><div class="spw-act"><button class="spw-b" data-act="back">Back</button></div>';
    else h += '<div class="spw-msg">' + esc(w.name) + ' connects through the Spartan app.</div><div class="spw-act"><a class="spw-b pri" href="' + APP + '">Open Spartan app</a><button class="spw-b" data-act="back">Back</button></div>';
    right(h + '<p class="spw-demo">Concept preview by Beyond Branding.</p>');
  }

  function onClick(e) {
    if (e.target === ov || e.target.closest('.spw-x')) return close();
    var a = e.target.closest('[data-act]');
    if (a) { if (a.dataset.act === 'back') render(); if (a.dataset.act === 'disc') { acct = null; markBtns(); render(); } return; }
    var b = e.target.closest('.spw-w'); if (!b) return;
    box.querySelectorAll('.spw-w').forEach(function (x) { x.style.borderColor = ''; }); b.style.borderColor = 'var(--gold)';
    if (b.dataset.uuid === '__injected') return connect(window.ethereum, 'your wallet');
    if (b.dataset.uuid) { var d = found[b.dataset.uuid]; return connect(d.provider, d.info.name); }
    var w = WALLETS.filter(function (x) { return x.id === b.dataset.id; })[0];
    var inj = window.ethereum;
    var match = inj && ((w.id === 'metamask' && inj.isMetaMask) || (w.id === 'trust' && inj.isTrust) || (w.id === 'okx' && (window.okxwallet || inj.isOkxWallet)));
    if (w.id === 'okx' && window.okxwallet) return connect(window.okxwallet, w.name);
    if (match) return connect(inj, w.name);
    notInstalled(w);
  }

  function markBtns() {
    document.querySelectorAll('[data-wallet]').forEach(function (b) {
      if (!b.dataset.label) b.dataset.label = b.textContent;
      b.textContent = acct ? short(acct) : b.dataset.label; b.classList.toggle('spw-on', !!acct);
    });
  }
  document.addEventListener('click', function (e) { var t = e.target.closest('[data-wallet]'); if (t) { e.preventDefault(); open(); } });
})();

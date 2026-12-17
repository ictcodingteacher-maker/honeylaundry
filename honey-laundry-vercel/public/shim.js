// shim v2 - pengaturan layar HP + pengganti google.script.run
// Memastikan halaman selalu pas selebar layar HP dan tidak zoom sendiri saat mengisi kolom,
// walaupun file HTML-nya masih versi lama.
(function () {
  var c = 'width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, viewport-fit=cover';
  var m = document.querySelector('meta[name=viewport]');
  if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'viewport'); document.head.appendChild(m); }
  m.setAttribute('content', c);
})();
// Pengganti google.script.run: tampilan tetap memanggil nama fungsi yang sama,
// tetapi sekarang dikirim ke Apps Script (doPost) lewat fetch.
(function () {
  function fail(no, msg) { if (no) no(new Error(msg)); }
  function runner(ok, no) {
    return new Proxy({}, {
      get: function (_, fn) {
        if (fn === 'withSuccessHandler') return function (h) { return runner(h, no); };
        if (fn === 'withFailureHandler') return function (h) { return runner(ok, h); };
        return function () {
          var args = Array.prototype.slice.call(arguments);
          if (!window.GAS_URL || /GANTI_DENGAN/.test(window.GAS_URL)) return fail(no, 'Alamat Apps Script belum diisi di config.js.');
          // text/plain menghindari preflight CORS, yang tidak didukung Apps Script.
          fetch(window.GAS_URL, {
            method: 'POST',
            redirect: 'follow',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ fn: fn, args: args })
          }).then(function (r) { return r.text(); }).then(function (t) {
            var j;
            try { j = JSON.parse(t); } catch (e) {
              return fail(no, 'Server tidak membalas dengan benar. Pastikan deployment Apps Script diatur "Siapa yang memiliki akses: Siapa saja".');
            }
            if (j && j.ok) { if (ok) ok(j.data); }
            else fail(no, (j && j.error) || 'Terjadi kendala. Coba lagi.');
          }, function () {
            fail(no, 'Tidak bisa terhubung ke server. Periksa internet Anda.');
          });
        };
      }
    });
  }
  window.google = {
    script: {
      run: runner(null, null),
      url: {
        getLocation: function (cb) {
          var p = {}; new URLSearchParams(location.search).forEach(function (v, k) { p[k] = v; });
          cb({ parameter: p });
        }
      }
    }
  };
})();

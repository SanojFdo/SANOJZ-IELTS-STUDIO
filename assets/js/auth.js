/**
 * SANOJZ IELTS STUDIO — Private Key Access Gate
 * Works on both file:// and HTTP/HTTPS servers without Node.js.
 */
(function () {
  const cfg = window.IELTS_CONFIG || {};

  // Pure-JS SHA-256 fallback (for file:// contexts where crypto.subtle may be unavailable)
  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    const lengthProperty = "length";
    let i, j;
    let result = "";
    const words = [];
    const asciiBitLength = ascii[lengthProperty] * 8;

    let hash = (sha256Fallback.h = sha256Fallback.h || []);
    const k = (sha256Fallback.k = sha256Fallback.k || []);
    let primeCounter = k[lengthProperty];
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }

    // UTF-8 encode
    const utf8 = unescape(encodeURIComponent(ascii));
    const utf8BitLen = utf8.length * 8;
    const msg = utf8 + "\x80";
    for (i = 0; i < msg[lengthProperty]; i++) {
      j = msg.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    while ((words[lengthProperty] * 4) % 64 !== 56) {
      words[words[lengthProperty]] = 0;
    }
    words[words[lengthProperty]] = (utf8BitLen / maxWord) | 0;
    words[words[lengthProperty]] = utf8BitLen | 0;

    for (j = 0; j < words[lengthProperty]; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = hash[0];
        const e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  async function hashKey(text) {
    if (window.crypto && window.crypto.subtle && window.isSecureContext) {
      try {
        const data = new TextEncoder().encode(text);
        const buf = await window.crypto.subtle.digest("SHA-256", data);
        return Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      } catch (_) {
        // fall through to JS implementation
      }
    }
    return sha256Fallback(text);
  }

  function getActiveHash() {
    // Allow optional local override hash saved via Instructor Settings
    const override = localStorage.getItem("sanojz_ielts_custom_key_hash");
    return override || cfg.PRIVATE_KEY_HASH;
  }

  function readToken(storage) {
    try {
      const raw = storage.getItem(cfg.AUTH_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.hash || !parsed.expiresAt) return null;
      if (Date.now() > parsed.expiresAt) {
        storage.removeItem(cfg.AUTH_STORAGE_KEY);
        return null;
      }
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function isAuthenticated() {
    const expectedHash = getActiveHash();
    const sess = readToken(sessionStorage);
    if (sess && sess.hash === expectedHash) return true;
    const local = readToken(localStorage);
    if (local && local.hash === expectedHash) return true;
    return false;
  }

  async function verifyAndLogin(rawKey, rememberDevice) {
    const trimmed = (rawKey || "").trim();
    if (!trimmed) return false;
    const computed = await hashKey(trimmed);
    const expected = getActiveHash();
    if (computed !== expected) return false;

    const hours = rememberDevice ? cfg.REMEMBER_HOURS || 24 : 8;
    const token = {
      hash: expected,
      issuedAt: Date.now(),
      expiresAt: Date.now() + hours * 60 * 60 * 1000
    };
    sessionStorage.setItem(cfg.AUTH_STORAGE_KEY, JSON.stringify(token));
    if (rememberDevice) {
      localStorage.setItem(cfg.AUTH_STORAGE_KEY, JSON.stringify(token));
    } else {
      localStorage.removeItem(cfg.AUTH_STORAGE_KEY);
    }
    return true;
  }

  function lockStudio() {
    sessionStorage.removeItem(cfg.AUTH_STORAGE_KEY);
    localStorage.removeItem(cfg.AUTH_STORAGE_KEY);
    const page = window.location.pathname.split("/").pop() || "index.html";
    window.location.href = "access.html?next=" + encodeURIComponent(page);
  }

  function guardPage() {
    const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (currentFile === "access.html") return;
    if (!isAuthenticated()) {
      document.documentElement.style.visibility = "hidden";
      const target = currentFile + (window.location.search || "");
      window.location.replace("access.html?next=" + encodeURIComponent(target));
    }
  }

  window.IELTSAuth = {
    hashKey,
    isAuthenticated,
    verifyAndLogin,
    lockStudio,
    guardPage,
    getActiveHash
  };

  // Run immediately on protected pages
  guardPage();
})();

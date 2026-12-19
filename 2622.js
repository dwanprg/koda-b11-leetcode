var TimeLimitedCache = function () {

  // membuat tempat penyimpanan key-value menggunakan Map
  this.cache = new Map();
};

/**
 * @param {number} key
 * @param {number} value
 * @param {number} duration time until expiration in ms
 * @return {boolean} if un-expired key already existed
 */
TimeLimitedCache.prototype.set = function (key, value, duration) {

  // cek key, jika ada exist=true, jika tidak ada exist=false
  const exist = this.cache.has(key);

  // jika sudah ada, matikan timer lama supaya tidak menghapus data baru.
  if (exist) clearTimeout(this.cache.get(key).timer);

  // set timer baru yang akan otomatis menghapus key dari Map saat duration habis.
  const timer = setTimeout(() => this.cache.delete(key), duration);

  // simpan data baru, beserta timer baru ke dalam Map.
  this.cache.set(key, { value, timer });

  // kembalikan true jika data lama, false jika baru.
  return exist;
};

/**
 * @param {number} key
 * @return {number} value associated with key
 */
TimeLimitedCache.prototype.get = function (key) {
  // ambil value jika key ada, kembalikan -1 jika tidak ada
  return this.cache.get(key)?.value ?? -1;
};

/**
 * @return {number} count of non-expired keys
 */
TimeLimitedCache.prototype.count = function () {
  // hitung jumlah key yang masih aktif di dalam Map
  return this.cache.size;
};

/**
 * const timeLimitedCache = new TimeLimitedCache()
 * timeLimitedCache.set(1, 42, 1000); // false
 * timeLimitedCache.get(1) // 42
 * timeLimitedCache.count() // 1
 */

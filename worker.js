// worker.js — الملف الوحيد اللي فيه رابط الـ Cloudflare Worker
// لتغيير الرابط في كل صفحات الموقع دفعة واحدة، عدّل السطر اللي تحت بس:
(() => {
  const rawUrl = "https://fnuv8.yma00.workers.dev";
  const baseUrl = rawUrl.trim().replace(/\/+$/, "");

  window.WORKER_URL = baseUrl;
  window.WORKER_API = {
    baseUrl,
    // لبناء أي مسار فرعي بدون شرطة مائلة مكررة، مثال: WORKER_API.url("upload?url=...")
    url: (path = "") => {
      const cleanPath = String(path || "").replace(/^\/+/, "");
      return cleanPath ? `${baseUrl}/${cleanPath}` : baseUrl;
    },
  };
})();

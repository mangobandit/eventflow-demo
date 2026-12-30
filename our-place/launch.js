if (location.protocol === "http:" && /^(www[.])?mxcwedding[.]com$/.test(location.hostname)) {
  location.replace("https://mxcwedding.com" + location.pathname + location.search + location.hash);
} else if ("serviceWorker" in navigator && window.isSecureContext) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(() => console.warn("Offline launch is unavailable."));
  });
}
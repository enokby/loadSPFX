// Works in both Chrome (service worker) and Firefox (event page).
const api = globalThis.browser ?? globalThis.chrome;

const DEBUG_PARAMS = {
  loadSPFX: "true",
  debugManifestsFile: "https://localhost:4321/temp/build/manifests.js",
};

function stripDebugParams(search) {
  return search
    .replace(/^\?/, "")
    .split("&")
    .filter((p) => p && !Object.keys(DEBUG_PARAMS).includes(p.split("=")[0]));
}

api.action.onClicked.addListener(async (tab) => {
  if (!tab?.url || !/^https?:/i.test(tab.url)) return;

  const url = new URL(tab.url);
  const params = stripDebugParams(url.search);
  const alreadyDebugging = url.searchParams.get("loadSPFX") === "true";

  // Clicking again on a page already in debug mode removes the params.
  if (!alreadyDebugging) {
    // Kept unencoded so the URL matches what `gulp serve` / `heft start` prints.
    for (const [key, value] of Object.entries(DEBUG_PARAMS)) {
      params.push(`${key}=${value}`);
    }
  }

  const query = params.length ? `?${params.join("&")}` : "";
  const newUrl = `${url.origin}${url.pathname}${query}${url.hash}`;
  await api.tabs.update(tab.id, { url: newUrl });
});

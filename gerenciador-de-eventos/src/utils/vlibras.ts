declare global {
  interface VLibrasGlobal {
    Widget: new (url: string) => void;
  }

  interface Window {
    VLibras?: VLibrasGlobal;
    __vlibrasInitialized?: boolean;
  }
}

export function ensureVlibras() {
  const w = window;
  if (w.__vlibrasInitialized) return;

  function ensureVwContainer() {
    if (!document.querySelector("div[vw]")) {
      const container = document.createElement("div");
      container.setAttribute("vw", "");
      container.className = "enabled";
      container.innerHTML = `
        <div vw-access-button class="active"></div>
        <div vw-plugin-wrapper>
          <div class="vw-plugin-top-wrapper"></div>
        </div>`;
      document.body.appendChild(container);
    }
  }

  ensureVwContainer();

  function tryInit() {
    try {
      if (w.VLibras && typeof w.VLibras.Widget === "function") {
        new w.VLibras.Widget("https://vlibras.gov.br/app");
        w.__vlibrasInitialized = true;
        return true;
      }
    } catch (e: unknown) {
      console.warn("VLibras init attempt failed", e);
    }
    return false;
  }

  if (tryInit()) return;

  const scriptUrl = "https://vlibras.gov.br/app/vlibras-plugin.js";
  const existingScript = Array.from(
    document.getElementsByTagName("script")
  ).find((s) => s.src && s.src.includes("vlibras-plugin.js"));

  if (existingScript) {
    const interval = setInterval(() => {
      if (tryInit()) clearInterval(interval);
    }, 500);
    setTimeout(() => clearInterval(interval), 5000);
    return;
  }

  const script = document.createElement("script");
  script.src = scriptUrl;
  script.async = true;
  script.onload = () => {
    tryInit();
  };
  script.onerror = () => {
    console.warn("Failed to load VLibras script from", scriptUrl);
  };
  document.body.appendChild(script);
}

export default ensureVlibras;

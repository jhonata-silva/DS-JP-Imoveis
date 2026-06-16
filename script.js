const colorTokens = document.querySelectorAll("[data-copy]");

colorTokens.forEach((token) => {
  const originalLabel = token.querySelector("small")?.textContent || "";

  token.addEventListener("click", async () => {
    const value = token.getAttribute("data-copy");
    const label = token.querySelector("small");

    try {
      await navigator.clipboard.writeText(value);
      if (label) {
        label.textContent = "Copiado";
        window.setTimeout(() => {
          label.textContent = originalLabel;
        }, 1200);
      }
    } catch {
      if (label) {
        label.textContent = value;
      }
    }
  });
});

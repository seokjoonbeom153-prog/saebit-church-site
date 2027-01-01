const textSize = document.querySelector("#text-size");
textSize.addEventListener("click", () => {
  const enlarged = document.querySelector("#order").classList.toggle("large-type");
  textSize.setAttribute("aria-pressed", String(enlarged));
  textSize.textContent = enlarged ? "기본 글씨" : "큰 글씨";
});

document.querySelector("#share").addEventListener("click", async () => {
  const status = document.querySelector("#share-status");
  const url = new URL("bulletins/2026-12-27.html", location.href).href;
  try {
    if (navigator.share) {
      await navigator.share({ title: "새빛교회 12월 27일 주보", url });
    } else {
      await navigator.clipboard.writeText(url);
      status.textContent = "주보 링크를 복사했습니다.";
    }
  } catch (error) {
    if (error.name !== "AbortError") status.textContent = url;
  }
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(console.error);
}

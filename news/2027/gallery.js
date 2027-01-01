const frame = document.querySelector("#gallery-frame");
const message = document.querySelector("#gallery-message");
const controls = document.querySelector("#gallery-controls");
const previous = document.querySelector("#gallery-prev");
const next = document.querySelector("#gallery-next");
const count = document.querySelector("#gallery-count");
const photos = /\.(jpe?g|png|webp|gif|avif)$/i;
const videos = /\.(mp4|webm)$/i;
let slides = [];
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  const name = slides[current].name;
  const isVideo = videos.test(name);
  const element = document.createElement(isVideo ? "video" : "img");
  if (isVideo) {
    element.controls = true;
    element.playsInline = true;
    element.preload = "metadata";
    element.setAttribute("aria-label", name);
  } else {
    element.alt = name.replace(/\.[^.]+$/, "");
  }
  element.addEventListener("error", () => {
    const link = document.createElement("a");
    link.href = element.src;
    link.textContent = "원본 파일 열기";
    frame.replaceChildren(link);
  });
  element.src = "media/" + encodeURIComponent(name);
  frame.replaceChildren(element);
  count.textContent = (current + 1) + " / " + slides.length;
}

previous.addEventListener("click", () => showSlide(current - 1));
next.addEventListener("click", () => showSlide(current + 1));

async function loadGallery() {
  try {
    const response = await fetch("https://api.github.com/repos/seokjoonbeom153-prog/saebit-church-site/contents/news/2027/media?ref=main");
    if (!response.ok) throw new Error("목록을 불러오지 못했습니다.");
    const files = await response.json();
    slides = files.filter(({ type, name }) =>
      type === "file" && (photos.test(name) || videos.test(name))
    ).sort((a, b) => b.name.localeCompare(a.name, "ko", { numeric: true }));
    if (!slides.length) {
      message.textContent = "등록된 사진과 동영상이 없습니다.";
      return;
    }
    if (slides.length > 1) controls.hidden = false;
    showSlide(0);
  } catch {
    message.textContent = "사진과 동영상을 불러오지 못했습니다. 잠시 후 새로고침해 주세요.";
  }
}
loadGallery();

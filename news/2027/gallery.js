const frame = document.querySelector("#gallery-frame");
const albumSelect = document.querySelector("#album-select");
const albumTitle = document.querySelector("#album-title");
const upload = document.querySelector("#album-upload");
const mediaApi = "https://api.github.com/repos/seokjoonbeom153-prog/saebit-church-site/contents/news/2027/media";
const uploadRoot = upload.href;
let requestNumber = 0;
let activeFolder = "";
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
  element.src = "media/" + encodeURIComponent(activeFolder) + "/" + encodeURIComponent(name);
  frame.replaceChildren(element);
  count.textContent = (current + 1) + " / " + slides.length;
}

previous.addEventListener("click", () => showSlide(current - 1));
next.addEventListener("click", () => showSlide(current + 1));

function showStatus(text) {
  const message = document.createElement("p");
  message.setAttribute("role", "status");
  message.textContent = text;
  frame.replaceChildren(message);
}

async function readDirectory(url) {
  const response = await fetch(url + "?ref=main");
  if (!response.ok) throw new Error("목록을 불러오지 못했습니다.");
  return response.json();
}

async function loadGallery() {
  const request = ++requestNumber;
  activeFolder = albumSelect.value;
  const path = encodeURIComponent(activeFolder);
  albumTitle.textContent = activeFolder;
  upload.href = uploadRoot + "/" + path;
  controls.hidden = true;
  showStatus("사진과 동영상을 불러오는 중입니다.");
  try {
    const files = await readDirectory(mediaApi + "/" + path);
    if (request !== requestNumber) return;
    slides = files.filter(({ type, name }) =>
      type === "file" && (photos.test(name) || videos.test(name))
    ).sort((a, b) => a.name.localeCompare(b.name, "ko", { numeric: true }));
    if (!slides.length) {
      showStatus("이 행사에 등록된 사진과 동영상이 없습니다.");
      return;
    }
    controls.hidden = slides.length < 2;
    showSlide(0);
  } catch {
    if (request === requestNumber) showStatus("사진과 동영상을 불러오지 못했습니다. 잠시 후 새로고침해 주세요.");
  }
}

async function loadAlbums() {
  try {
    const entries = await readDirectory(mediaApi);
    for (const { type, name } of entries) {
      if (type !== "dir" || Array.from(albumSelect.options).some(option => option.value === name)) continue;
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      albumSelect.append(option);
    }
  } catch {
    // The current album remains available if the directory list cannot be refreshed.
  }
}

albumSelect.addEventListener("change", loadGallery);
loadGallery();
loadAlbums();

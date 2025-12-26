const upload = document.getElementById("upload");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const gallery = document.getElementById("gallery");

const sliders = {
  brightness: document.getElementById("brightness"),
  contrast: document.getElementById("contrast"),
  saturation: document.getElementById("saturation"),
  blur: document.getElementById("blur")
};

let img = new Image();

upload.addEventListener("change", () => {
  const file = upload.files[0];
  const reader = new FileReader();

  reader.onload = () => {
    img.src = reader.result;
    addToGallery(reader.result);
  };

  reader.readAsDataURL(file);
});

img.onload = () => {
  canvas.width = img.width;
  canvas.height = img.height;
  applyFilters();
};

function applyFilters() {
  ctx.filter = `
    brightness(${sliders.brightness.value}%)
    contrast(${sliders.contrast.value}%)
    saturate(${sliders.saturation.value}%)
    blur(${sliders.blur.value}px)
  `;
  ctx.drawImage(img, 0, 0);
}

Object.values(sliders).forEach(slider => {
  slider.oninput = applyFilters;
});

function addToGallery(src) {
  const imgEl = document.createElement("img");
  imgEl.src = src;
  imgEl.onclick = () => img.src = src;
  gallery.appendChild(imgEl);
}

document.getElementById("download").onclick = () => {
  const a = document.createElement("a");
  a.download = "edited-image.png";
  a.href = canvas.toDataURL();
  a.click();
};

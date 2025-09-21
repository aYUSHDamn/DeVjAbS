const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const ocrResult = document.getElementById('ocr-result');

navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => video.srcObject = stream);

function captureImage() {
  const ctx = canvas.getContext('2d');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  canvas.style.display = 'block';

  Tesseract.recognize(canvas, 'eng')
    .then(({ data: { text } }) => {
      ocrResult.textContent = text;
    });
}
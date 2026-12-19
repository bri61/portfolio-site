import * as pdfjsLib from 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs';

pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';

const pdfUrl = 'portfolio.pdf';
const leftCanvas = document.querySelector('#left-page');
const rightCanvas = document.querySelector('#right-page');
const rightSlot = document.querySelector('#right-slot');
const spreadWrap = document.querySelector('.spread-wrap');
const loadingState = document.querySelector('#loading-state');
const message = document.querySelector('#viewer-message');
const indicator = document.querySelector('#page-indicator');
const previousButton = document.querySelector('#previous');
const nextButton = document.querySelector('#next');
const downloadLink = document.querySelector('#download-link');
const openLink = document.querySelector('#open-link');
let documentPdf;
let firstPage = 1;
let renderTasks = [];
let renderVersion = 0;

function setMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
}

async function renderPage(pageNumber, canvas, maxWidth, maxHeight, version) {
  const page = await documentPdf.getPage(pageNumber);
  if (version !== renderVersion) return;

  const baseViewport = page.getViewport({ scale: 1 });
  const scale = Math.min(maxWidth / baseViewport.width, maxHeight / baseViewport.height);
  const viewport = page.getViewport({ scale });
  const outputScale = Math.min(window.devicePixelRatio || 1, 2);
  const context = canvas.getContext('2d');
  canvas.width = Math.ceil(viewport.width * outputScale);
  canvas.height = Math.ceil(viewport.height * outputScale);
  canvas.style.width = `${viewport.width}px`;
  canvas.style.height = `${viewport.height}px`;
  const task = page.render({
    canvasContext: context,
    viewport,
    transform: outputScale === 1 ? null : [outputScale, 0, 0, outputScale, 0, 0]
  });
  renderTasks.push(task);
  await task.promise;
}

async function showSpread() {
  const version = ++renderVersion;
  renderTasks.forEach(task => task.cancel());
  renderTasks = [];
  const pageCount = documentPdf.numPages;
  const secondPage = firstPage + 1;
  rightSlot.hidden = secondPage > pageCount;
  previousButton.disabled = firstPage === 1;
  nextButton.disabled = secondPage >= pageCount;
  indicator.textContent = `${firstPage}${secondPage <= pageCount ? `–${secondPage}` : ''} / ${pageCount}`;
  loadingState.hidden = false;
  loadingState.textContent = 'Turning the pages…';

  const gap = 1;
  const maxWidth = Math.max(100, (spreadWrap.clientWidth - gap) / (secondPage <= pageCount ? 2 : 1));
  const maxHeight = Math.max(100, spreadWrap.clientHeight);
  try {
    const pages = [renderPage(firstPage, leftCanvas, maxWidth, maxHeight, version)];
    if (secondPage <= pageCount) pages.push(renderPage(secondPage, rightCanvas, maxWidth, maxHeight, version));
    await Promise.all(pages);
    if (version === renderVersion) loadingState.hidden = true;
  } catch (error) {
    if (error?.name === 'RenderingCancelledException' || version !== renderVersion) return;
    loadingState.hidden = false;
    loadingState.textContent = 'This PDF page could not be displayed. Try opening or downloading the PDF instead.';
    setMessage(`Could not render page ${firstPage}: ${error.message}`, true);
  }
}

previousButton.addEventListener('click', () => {
  if (firstPage > 1) {
    firstPage = Math.max(1, firstPage - 2);
    showSpread();
  }
});
nextButton.addEventListener('click', () => {
  if (firstPage + 1 < documentPdf.numPages) {
    firstPage += 2;
    showSpread();
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' && !previousButton.disabled) previousButton.click();
  if (event.key === 'ArrowRight' && !nextButton.disabled) nextButton.click();
});
window.addEventListener('resize', () => {
  if (documentPdf) showSpread();
});
document.querySelector('#year').textContent = new Date().getFullYear();

try {
  documentPdf = await pdfjsLib.getDocument(pdfUrl).promise;
  downloadLink.hidden = false;
  openLink.hidden = false;
  setMessage('Portfolio ready. Use the arrows or ← → keys to browse.');
  await showSpread();
} catch (error) {
  loadingState.textContent = 'Your portfolio PDF will appear here.';
  setMessage('Add your PDF as portfolio.pdf in the repository root to publish it here.', true);
}

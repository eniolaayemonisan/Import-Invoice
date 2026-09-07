const fileName = localStorage.getItem('fileName');
const fileSize = localStorage.getItem('fileSize');

const fileNameElement = document.getElementById('file-name');
const fileSizeElement = document.getElementById('file-size');

const fileSizeKB = Math.round(fileSize / 1024);

fileNameElement.textContent = fileName;
fileSizeElement.textContent = `${fileSizeKB} KB of ${fileSizeKB} KB`;
const contentInput = document.getElementById("content");
const filenameInput = document.getElementById("filename");
const filetypeSelect = document.getElementById("filetype");
const downloadBtn = document.getElementById("downloadBtn");
const statusLine = document.getElementById("status");

const previewName = document.getElementById("previewName");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");
const sizeValue = document.getElementById("sizeValue");

const textEncoder = new TextEncoder();

const randomSuffix = () => Math.floor(10000 + Math.random() * 90000); 
let autoNameSeed = randomSuffix();
const refreshAutoSeed = () => {
    autoNameSeed = randomSuffix();
};

const buildFilename = () => {
    const extension = filetypeSelect.value || ".txt";
    const userName = filenameInput.value.trim();
    if (userName.length > 0) {
        return userName.endsWith(extension) ? userName : `${userName}${extension}`;
    }
    const extNoDot = extension.replace(".", "");
    return `temp${extNoDot}${autoNameSeed}${extension}`;
};

const mimeMap = {
    ".txt": "text/plain",
    ".bat": "text/plain",
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
    ".json": "application/json",
    ".csv": "text/csv",
    ".md": "text/markdown",
    ".xml": "application/xml",
    ".yml": "text/yaml"
};

const updatePreview = () => {
    const extension = filetypeSelect.value || ".txt";
    const filename = buildFilename();
    const textContent = contentInput.value;
    const trimmed = textContent.trim();
    const words = trimmed.length ? trimmed.split(/\s+/).filter(Boolean).length : 0;
    const byteSize = textEncoder.encode(textContent).length;
    const formattedSize = byteSize >= 1024 ? `${(byteSize / 1024).toFixed(1)} KB` : `${byteSize} B`;
    previewName.textContent = filename;
    charCount.textContent = textContent.length;
    wordCount.textContent = words;
    sizeValue.textContent = formattedSize;
};

const downloadFile = () => {
    const textContent = contentInput.value;
    const filename = buildFilename();
    const extension = filetypeSelect.value;
    const mimeType = mimeMap[extension] || "text/plain";
    const blob = new Blob([textContent], { type: `${mimeType};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const tempLink = document.createElement("a");
    tempLink.href = url;
    tempLink.download = filename;
    document.body.appendChild(tempLink);
    tempLink.click();
    tempLink.remove();
    URL.revokeObjectURL(url);
    statusLine.textContent = `Downloaded ${filename}`;
    refreshAutoSeed();
    updatePreview();
};

contentInput.addEventListener("input", updatePreview);
filenameInput.addEventListener("input", updatePreview);
filetypeSelect.addEventListener("change", () => {
    refreshAutoSeed();
    updatePreview();
});
downloadBtn.addEventListener("click", downloadFile);

updatePreview();

const yearSlot = document.getElementById("year");
if (yearSlot) {
    yearSlot.textContent = new Date().getFullYear();
}

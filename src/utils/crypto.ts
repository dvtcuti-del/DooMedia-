// SHA-256 hash generator & utilities
export async function generateSHA256(text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text + Date.now().toString());
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function generateRegistrationId(): string {
  const randomPart = Math.floor(100000 + Math.random() * 900000);
  const year = new Date().getFullYear();
  return `REG-${year}-${randomPart}-IP`;
}

export function generateCaseRef(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear();
  return `DMCA-${year}-${randomPart}-DOO`;
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

export function generateQRCodeSvg(data: string): string {
  // Simple clean SVG QR code simulation grid based on input hash string
  const hashStr = data.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const size = 100;
  const cols = 9;
  const cell = size / cols;
  
  let rects = '';
  for (let r = 0; r < cols; r++) {
    for (let c = 0; c < cols; c++) {
      // Fixed corner markers for QR code aesthetics
      const isTopLeft = r < 3 && c < 3;
      const isTopRight = r < 3 && c >= cols - 3;
      const isBottomLeft = r >= cols - 3 && c < 3;
      
      const isCornerFrame = 
        (r === 0 || r === 2) && (c >= 0 && c <= 2) ||
        (c === 0 || c === 2) && (r >= 0 && r <= 2) ||
        (r === 0 || r === 2) && (c >= cols - 3 && c < cols) ||
        (c === cols - 3 || c === cols - 1) && (r >= 0 && r <= 2) ||
        (r === cols - 3 || r === cols - 1) && (c >= 0 && c <= 2) ||
        (c === 0 || c === 2) && (r >= cols - 3 && r < cols);
        
      const isCenterDot = 
        (r === 1 && c === 1) || 
        (r === 1 && c === cols - 2) || 
        (r === cols - 2 && c === 1);

      const isPseudoData = ((r * cols + c + hashStr) % 3 === 0);

      if (isCornerFrame || isCenterDot || (!isTopLeft && !isTopRight && !isBottomLeft && isPseudoData)) {
        rects += `<rect x="${c * cell}" y="${r * cell}" width="${cell - 0.5}" height="${cell - 0.5}" fill="#0d0f1a" />`;
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" class="w-full h-full">${rects}</svg>`;
}

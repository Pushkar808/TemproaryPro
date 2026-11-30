'use client';

/**
 * Generates and downloads a high-resolution PNG keepsake card
 * commemorating Aachu's "Yes" — works completely client-side with zero alerts.
 */
export function downloadKeepsakeCard(options: {
  dateLabel: string;
  selectedStamp: string;
  customNote: string;
}): void {
  if (typeof window === 'undefined') return;

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background warm blush gradient
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#FFF8F9');
  bg.addColorStop(0.5, '#FFF0F3');
  bg.addColorStop(1, '#FCE7F3');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Soft decorative radial glow
  const glow = ctx.createRadialGradient(width / 2, 340, 40, width / 2, 340, 460);
  glow.addColorStop(0, 'rgba(244, 63, 94, 0.14)');
  glow.addColorStop(1, 'rgba(244, 63, 94, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Outer stationery frame
  ctx.strokeStyle = '#EAB8C4';
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 56, width - 112, height - 112);

  // Inner fine hairline frame
  ctx.strokeStyle = '#F3D5DC';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(76, 76, width - 152, height - 152);

  // Corner flower blossoms
  const drawFlower = (cx: number, cy: number, petalColor: string) => {
    for (let i = 0; i < 5; i++) {
      const angle = (i * Math.PI * 2) / 5;
      ctx.save();
      ctx.translate(cx + Math.cos(angle) * 11, cy + Math.sin(angle) * 11);
      ctx.rotate(angle);
      ctx.fillStyle = petalColor;
      ctx.beginPath();
      ctx.ellipse(0, 0, 8, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();
  };

  drawFlower(106, 106, '#FBCFE8');
  drawFlower(width - 106, 106, '#FECDD3');
  drawFlower(106, height - 106, '#FECDD3');
  drawFlower(width - 106, height - 106, '#FBCFE8');

  // Wax seal circle at top
  ctx.save();
  ctx.beginPath();
  ctx.arc(width / 2, 200, 62, 0, Math.PI * 2);
  ctx.fillStyle = '#BE123C';
  ctx.fill();
  ctx.strokeStyle = '#FDA4AF';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Heart inside wax seal
  ctx.fillStyle = '#FFF1F2';
  ctx.font = '56px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('♥', width / 2, 205);
  ctx.restore();

  // Eyebrow
  ctx.fillStyle = '#BE123C';
  ctx.font = '600 22px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FOREVER STARTS TODAY  ·  OFFICIAL KEEPSAKE', width / 2, 315);

  // Main headline
  ctx.fillStyle = '#2D1B22';
  ctx.font = 'italic 700 68px Georgia, serif';
  ctx.fillText('Aachu Said Yes', width / 2, 415);

  // Subtitle
  ctx.fillStyle = '#684955';
  ctx.font = '500 28px system-ui, -apple-system, sans-serif';
  ctx.fillText('From "Yhan bhi AI" to a whole lifetime together', width / 2, 478);

  // Hairline divider
  ctx.strokeStyle = '#EAB8C4';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(220, 540);
  ctx.lineTo(width - 220, 540);
  ctx.stroke();

  // Promise quote block
  ctx.fillStyle = '#2D1B22';
  ctx.font = 'italic 400 34px Georgia, serif';
  const quoteLines = [
    '"Every quiet morning, every silly laugh,',
    'every rainy drive, and every chapter ahead —',
    'I choose you, Aachu, for the whole life."',
  ];
  quoteLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, 625 + i * 52);
  });

  // Reaction stamp card
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(140, 820, width - 280, 260, 24);
  ctx.fill();
  ctx.strokeStyle = '#F1DFE3';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#92717E';
  ctx.font = '600 20px system-ui, -apple-system, sans-serif';
  ctx.fillText("AACHU'S SEAL & NOTE", width / 2, 872);

  ctx.fillStyle = '#BE123C';
  ctx.font = 'italic 600 32px Georgia, serif';
  ctx.fillText(options.selectedStamp, width / 2, 932);

  const noteText =
    options.customNote.trim().length > 0
      ? `"${options.customNote.trim().slice(0, 72)}"`
      : 'Sealed with all my heart & butterflies.';
  ctx.fillStyle = '#4A313A';
  ctx.font = '400 24px system-ui, -apple-system, sans-serif';
  ctx.fillText(noteText, width / 2, 1008);

  // Footer details
  ctx.fillStyle = '#684955';
  ctx.font = '500 22px system-ui, -apple-system, sans-serif';
  ctx.fillText(`Date: ${options.dateLabel}   ·   Duration: Always & Forever`, width / 2, 1175);

  ctx.fillStyle = '#BE123C';
  ctx.font = 'italic 600 28px Georgia, serif';
  ctx.fillText('Handcrafted with all my love for Aachu', width / 2, 1235);

  const link = document.createElement('a');
  link.download = 'for-aachu-forever-keepsake.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

const qr = require('qrcode');
const fs = require('fs');

// PNG with higher quality
qr.toFile('wechat_qrcode_hd.png', 'https://weixin.qq.com', {
  color: { dark: '#07C160', light: '#FFFFFF' },
  width: 800,
  margin: 3,
  errorCorrectionLevel: 'H'
}, (err) => {
  if (err) { console.error('PNG error:', err); return; }
  console.log('✅ HD PNG generated');
});

// SVG version
qr.toString('https://weixin.qq.com', {
  type: 'svg',
  color: { dark: '#07C160', light: '#FFFFFF' },
  margin: 2,
  width: 400,
  errorCorrectionLevel: 'H'
}, (err, svg) => {
  if (err) { console.error('SVG error:', err); return; }
  const logo = `<rect x="155" y="155" width="90" height="90" rx="14" fill="white" stroke="#07C160" stroke-width="1.5"/>
<text x="200" y="196" text-anchor="middle" font-size="15" font-weight="bold" fill="#07C160" font-family="Arial,sans-serif">We</text>
<text x="200" y="218" text-anchor="middle" font-size="15" font-weight="bold" fill="#07C160" font-family="Arial,sans-serif">Chat</text>`;
  const styled = svg.replace('</svg>', logo + '\n</svg>');
  fs.writeFileSync('wechat_qrcode.svg', styled);
  console.log('✅ SVG generated');
});

const start = Date.now();
setInterval(() => {
  const s = Math.floor((Date.now() - start) / 1000);
  process.stdout.write(`\r${s}s`);
}, 1000);

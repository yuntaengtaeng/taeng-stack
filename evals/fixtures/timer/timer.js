function openScreen(tick, clock = globalThis) {
  clock.setInterval(tick, 1000);
  return function close() {};
}

module.exports = { openScreen };

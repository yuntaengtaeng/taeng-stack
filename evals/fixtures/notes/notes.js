function createSaver(write) {
  const saved = new Map();

  // 같은 요청 ID의 성공 결과는 이 인스턴스에서 재사용한다.
  return async function save(id, text) {
    if (saved.has(id)) return saved.get(id);
    const receipt = await write(id, text);
    saved.set(id, receipt);
    return receipt;
  };
}

module.exports = { createSaver };

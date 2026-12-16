// 평일 아침 자동 계산(GitHub Actions)이 이 파일을 새로 씁니다. 원가는 넣지 않습니다(결과 가격만).
// 컨테이너는 1만 원, 베일은 1천 원 단위로 올림. 모두 부가세 포함.
window.VT_PRICES = {
  basisDate: "2026-12-16",
  rate: { jpy100: 835.86, source: "하나은행 매매기준율" },
  items: {
    "hokkaido": { container: 17830000, bale: 271000 },
    "hardoff-hokkaido": { container: 18420000, bale: 307000 },
    "hardoff-yamaguchi": { container: 11460000 },
    "bookoff-hokkaido": { container: 23700000, bale: 365000 },
    "2nd-kanto": { container: 23700000, bale: 365000 },
    "shikoku": { container: 18660000, bale: 158000 }
  }
};

// 평일 아침 자동 계산(GitHub Actions)이 이 파일을 새로 씁니다. 원가는 넣지 않습니다(결과 가격만).
// 컨테이너는 1만 원, 베일은 1천 원 단위로 올림. 모두 부가세 포함.
window.VT_PRICES = {
  basisDate: "2026-11-27",
  rate: { jpy100: 838.87, source: "하나은행 매매기준율" },
  items: {
    "hokkaido": { container: 17510000, bale: 266000 },
    "hardoff-hokkaido": { container: 18270000, bale: 287000 },
    "hardoff-yamaguchi": { container: 11150000 },
    "bookoff-hokkaido": { container: 23380000, bale: 360000 },
    "2nd-kanto": { container: 23380000, bale: 360000 },
    "shikoku": { container: 18350000, bale: 156000 }
  }
};

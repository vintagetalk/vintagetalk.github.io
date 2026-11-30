// 평일 아침 자동 계산(GitHub Actions)이 이 파일을 새로 씁니다. 원가는 넣지 않습니다(결과 가격만).
// 컨테이너는 1만 원, 베일은 1천 원 단위로 올림. 모두 부가세 포함.
window.VT_PRICES = {
  basisDate: "2026-11-30",
  rate: { jpy100: 839.77, source: "하나은행 매매기준율" },
  items: {
    "hokkaido": { container: 17520000, bale: 266000 },
    "hardoff-hokkaido": { container: 18280000, bale: 288000 },
    "hardoff-yamaguchi": { container: 11160000 },
    "bookoff-hokkaido": { container: 23400000, bale: 360000 },
    "2nd-kanto": { container: 23400000, bale: 360000 },
    "shikoku": { container: 18360000, bale: 156000 }
  }
};

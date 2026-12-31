// 평일 아침 자동 계산(GitHub Actions)이 이 파일을 새로 씁니다. 원가는 넣지 않습니다(결과 가격만).
// 컨테이너는 1만 원, 베일은 1천 원 단위로 올림. 모두 부가세 포함.
window.VT_PRICES = {
  basisDate: "2026-12-31",
  rate: { jpy100: 818.83, source: "하나은행 매매기준율" },
  items: {
    "hokkaido": { container: 17540000, bale: 266000 },
    "hardoff-hokkaido": { container: 18130000, bale: 303000 },
    "hardoff-yamaguchi": { container: 11310000 },
    "bookoff-hokkaido": { container: 23300000, bale: 359000 },
    "2nd-kanto": { container: 19740000, bale: 304000 },
    "shikoku": { container: 18360000, bale: 156000 },
    "hokkaido-value": { container: 14510000 },
    "gen-tohoku": { container: 14510000 }
  }
};

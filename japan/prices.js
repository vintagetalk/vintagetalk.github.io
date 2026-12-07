// 평일 아침 자동 계산(GitHub Actions)이 이 파일을 새로 씁니다. 원가는 넣지 않습니다(결과 가격만).
// 컨테이너는 1만 원, 베일은 1천 원 단위로 올림. 모두 부가세 포함.
window.VT_PRICES = {
  basisDate: "2026-12-07",
  rate: { jpy100: 817.12, source: "하나은행 매매기준율" },
  items: {
    "hokkaido": { container: 17160000, bale: 260000 },
    "hardoff-hokkaido": { container: 17900000, bale: 282000 },
    "hardoff-yamaguchi": { container: 10970000 },
    "bookoff-hokkaido": { container: 22880000, bale: 352000 },
    "2nd-kanto": { container: 22880000, bale: 352000 },
    "shikoku": { container: 17980000, bale: 153000 }
  }
};

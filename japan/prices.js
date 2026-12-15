// 평일 아침 자동 계산(GitHub Actions)이 이 파일을 새로 씁니다. 원가는 넣지 않습니다(결과 가격만).
// 컨테이너는 1만 원, 베일은 1천 원 단위로 올림. 모두 부가세 포함.
window.VT_PRICES = {
  basisDate: "2026-12-15",
  rate: { jpy100: 828.94, source: "하나은행 매매기준율" },
  items: {
    "hokkaido": { container: 17710000, bale: 269000 },
    "hardoff-hokkaido": { container: 18300000, bale: 305000 },
    "hardoff-yamaguchi": { container: 11390000 },
    "bookoff-hokkaido": { container: 23530000, bale: 362000 },
    "2nd-kanto": { container: 23530000, bale: 362000 },
    "shikoku": { container: 18540000, bale: 157000 }
  }
};

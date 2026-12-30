// 평일 아침 자동 계산(GitHub Actions)이 이 파일을 새로 씁니다. 원가는 넣지 않습니다(결과 가격만).
// 컨테이너는 1만 원, 베일은 1천 원 단위로 올림. 모두 부가세 포함.
window.VT_PRICES = {
  basisDate: "2026-12-30",
  rate: { jpy100: 820.11, source: "하나은행 매매기준율" },
  items: {
    "hokkaido": { container: 17560000, bale: 267000 },
    "hardoff-hokkaido": { container: 18150000, bale: 303000 },
    "hardoff-yamaguchi": { container: 11320000 },
    "bookoff-hokkaido": { container: 23330000, bale: 359000 },
    "2nd-kanto": { container: 23330000, bale: 359000 },
    "shikoku": { container: 18380000, bale: 156000 },
    "hokkaido-value": { container: 14530000 },
    "gen-tohoku": { container: 14530000 }
  }
};

// 평일 아침 자동 계산(GitHub Actions)이 이 파일을 새로 씁니다. 원가는 넣지 않습니다(결과 가격만).
// 컨테이너는 1만 원, 베일은 1천 원 단위로 올림. 모두 부가세 포함.
window.VT_PRICES = {
  basisDate: "2026-12-10",
  rate: { jpy100: 819.65, source: "하나은행 매매기준율" },
  items: {
    "hokkaido": { container: 17210000, bale: 261000 },
    "hardoff-hokkaido": { container: 17950000, bale: 282000 },
    "hardoff-yamaguchi": { container: 10990000 },
    "bookoff-hokkaido": { container: 22940000, bale: 353000 },
    "2nd-kanto": { container: 22940000, bale: 353000 },
    "shikoku": { container: 18020000, bale: 153000 }
  }
};

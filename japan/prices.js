// 평일 아침 자동 계산(GitHub Actions)이 이 파일을 새로 씁니다. 원가는 넣지 않습니다(결과 가격만).
// 컨테이너는 1만 원, 베일은 1천 원 단위로 올림. 모두 부가세 포함.
window.VT_PRICES = {
  basisDate: "2026-12-31",
  rate: { jpy100: 819.22, source: "하나은행 매매기준율" },
  items: {
    "hokkaido": { container: 17550000, bale: 266000, planPct: null, indicative: false },
    "hardoff-hokkaido": { container: 18130000, bale: 303000, planPct: null, indicative: false },
    "hardoff-yamaguchi": { container: 11310000, planPct: null, indicative: false },
    "bookoff-hokkaido": { container: 23310000, bale: 359000, planPct: null, indicative: false },
    "2nd-kanto": { container: 19750000, bale: 304000, planPct: 25, indicative: false },
    "2nd-kansai": { container: 22120000, bale: 341000, planPct: null, indicative: false },
    "2nd-chubu": { container: 20940000, bale: 322000, planPct: null, indicative: false },
    "shikoku": { container: 18370000, bale: 156000, planPct: null, indicative: false },
    "hokkaido-value": { container: 13830000, planPct: null, indicative: true },
    "gen-tohoku": { container: 13830000, planPct: null, indicative: true },
    "hardoff-hakata": { container: 22120000, planPct: null, indicative: true },
    "mix-okinawa": { container: 23310000, planPct: null, indicative: true },
    "hardoff-okinawa": { container: 20940000, planPct: null, indicative: true },
    "gen-hachinohe": { container: 13830000, planPct: null, indicative: true },
    "gen-tohoku-a": { container: 17380000, planPct: null, indicative: true },
    "bookoff-miyagi": { container: 23310000, planPct: null, indicative: true }
  }
};

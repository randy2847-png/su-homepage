/* 매물 목록. 금액 단위는 만원입니다. (10억 = 100000)
   deals: 매매·전세·분양은 { t, p }, 월세는 { t:"월세", d:보증금, m:월세 }
   아래 매물은 모두 화면 확인용 예시이며 실제 매물이 아닙니다. */
window.LISTINGS = [
  { id: "S1001", title: "도심이 내려다보이는 테라스 빌라", gu: "용산구", dong: "한남동", kind: "고급빌라", types: ["테라스·정원", "전망"], deals: [{ t: "매매", p: 520000 }], supply: 264, area: 208, rooms: 4, baths: 3, imgs: ["lounge", "dining", "kitchen"], reco: true, date: "2026-12-22", desc: "거실 전면이 통창인 4룸 구조입니다. 거실과 이어진 테라스를 단독으로 씁니다." },
  { id: "S1002", title: "층고 높은 복층 하우스", gu: "용산구", dong: "한남동", kind: "단독주택/타운하우스", types: ["복층", "대가족"], deals: [{ t: "전세", p: 280000 }, { t: "월세", d: 50000, m: 900 }], supply: 310, area: 246, rooms: 5, baths: 4, imgs: ["loft", "sofa", "kitchen"], reco: true, date: "2026-12-20", desc: "1층은 거실과 주방, 2층은 침실로 나뉜 복층 구조입니다." },
  { id: "S1003", title: "벽돌 마감 단독주택", gu: "용산구", dong: "이태원동", kind: "단독주택/타운하우스", types: ["신축·리모델링", "테라스·정원"], deals: [{ t: "매매", p: 385000 }], supply: 231, area: 178, rooms: 3, baths: 2, imgs: ["brick", "table", "meeting"], reco: false, date: "2026-12-11", desc: "기존 벽돌을 살려 리모델링한 주택입니다. 작업실로 쓸 수 있는 방이 따로 있습니다." },
  { id: "S1004", title: "헤링본 바닥의 모서리 세대", gu: "강남구", dong: "청담동", kind: "고급빌라", types: ["신축·리모델링", "싱글·신혼"], deals: [{ t: "매매", p: 295000 }, { t: "전세", p: 180000 }], supply: 165, area: 127, rooms: 3, baths: 2, imgs: ["dining", "white", "kitchen"], reco: true, date: "2026-12-23", desc: "두 면에 창이 있는 모서리 세대입니다. 식당 공간이 거실과 분리되어 있습니다." },
  { id: "S1005", title: "도심 전망 펜트하우스", gu: "강남구", dong: "청담동", kind: "고급아파트", types: ["펜트하우스", "전망"], deals: [{ t: "매매", p: 980000 }], supply: 402, area: 318, rooms: 5, baths: 5, imgs: ["skyline", "lounge", "loft"], reco: true, date: "2026-12-18", desc: "최상층 한 세대가 층 전체를 쓰는 구조입니다." },
  { id: "S1006", title: "바로 입주하는 풀퍼니시드 오피스텔", gu: "강남구", dong: "삼성동", kind: "고급오피스텔", types: ["풀퍼니시드", "싱글·신혼"], deals: [{ t: "월세", d: 10000, m: 480 }], supply: 99, area: 59, rooms: 2, baths: 1, imgs: ["white", "table", "kitchen"], reco: true, date: "2026-12-24", desc: "가구와 가전이 모두 갖춰져 있어 짐만 옮기면 되는 세대입니다." },
  { id: "S1007", title: "햇빛 드는 남향 아파트", gu: "서초구", dong: "반포동", kind: "고급아파트", types: ["대가족", "신축·리모델링"], deals: [{ t: "매매", p: 460000 }, { t: "전세", p: 210000 }], supply: 198, area: 152, rooms: 4, baths: 3, imgs: ["living", "sofa", "dining"], reco: true, date: "2026-12-19", desc: "거실과 침실 세 개가 남향입니다. 수납 공간을 최근에 새로 짰습니다." },
  { id: "S1008", title: "조용한 안쪽 동 아파트", gu: "서초구", dong: "반포동", kind: "고급아파트", types: ["대가족"], deals: [{ t: "월세", d: 100000, m: 550 }], supply: 165, area: 129, rooms: 4, baths: 2, imgs: ["sofa", "living", "table"], reco: true, date: "2026-12-09", desc: "도로에서 떨어진 안쪽 동에 있습니다. 전세와 월세 전환은 상담으로 조율합니다." },
  { id: "S1009", title: "숲 옆 신축 분양 세대", gu: "성동구", dong: "성수동", kind: "고급아파트", types: ["신축·리모델링", "전망"], deals: [{ t: "분양", p: 340000 }], supply: 178, area: 134, rooms: 3, baths: 2, imgs: ["facade", "white", "kitchen"], reco: false, date: "2026-12-21", desc: "신축 분양 세대입니다. 타입별 평면과 납부 일정은 상담에서 안내합니다." },
  { id: "S1010", title: "개방형 주방의 로프트", gu: "성동구", dong: "성수동", kind: "고급오피스텔", types: ["복층", "싱글·신혼"], deals: [{ t: "전세", p: 95000 }, { t: "월세", d: 20000, m: 320 }], supply: 112, area: 74, rooms: 2, baths: 1, imgs: ["kitchen", "loft", "table"], reco: true, date: "2026-12-15", desc: "주방과 거실이 하나로 트인 복층 세대입니다." },
  { id: "S1011", title: "정원 딸린 분양 타운하우스", gu: "종로구", dong: "평창동", kind: "단독주택/타운하우스", types: ["테라스·정원", "대가족"], deals: [{ t: "분양", p: 270000 }], supply: 297, area: 221, rooms: 5, baths: 4, imgs: ["tower", "living", "meeting"], reco: false, date: "2026-12-17", desc: "세대마다 정원과 주차 공간이 있는 타운하우스 분양 건입니다." },
  { id: "S1012", title: "대로변 모서리 빌딩", gu: "강남구", dong: "논현동", kind: "빌딩/사무실/상가", types: ["전망"], deals: [{ t: "매매", p: 1850000 }], supply: 1980, area: 1420, rooms: 0, baths: 8, imgs: ["corner", "meeting", "curve"], reco: true, date: "2026-12-16", desc: "두 도로가 만나는 모서리 건물입니다. 임대 현황과 수익 자료는 상담에서 제공합니다." },
  { id: "S1013", title: "창 넓은 사무실 한 층", gu: "서초구", dong: "서초동", kind: "빌딩/사무실/상가", types: ["신축·리모델링"], deals: [{ t: "월세", d: 30000, m: 1200 }], supply: 396, area: 284, rooms: 3, baths: 2, imgs: ["meeting", "skyline", "loft"], reco: false, date: "2026-12-14", desc: "한 층을 단독으로 쓰는 사무실입니다. 회의실 세 개가 나뉘어 있습니다." },
  { id: "S1014", title: "외관이 돋보이는 사옥형 건물", gu: "성동구", dong: "성수동", kind: "빌딩/사무실/상가", types: ["신축·리모델링"], deals: [{ t: "매매", p: 1240000 }, { t: "월세", d: 100000, m: 4800 }], supply: 1320, area: 985, rooms: 0, baths: 6, imgs: ["curve", "tower", "meeting"], reco: false, date: "2026-12-10", desc: "한 회사가 전체를 쓰기 좋은 사옥형 건물입니다." },
  { id: "S1015", title: "창 큰 신축 분양 빌라", gu: "용산구", dong: "한남동", kind: "고급빌라", types: ["신축·리모델링", "싱글·신혼"], deals: [{ t: "분양", p: 215000 }], supply: 142, area: 108, rooms: 3, baths: 2, imgs: ["table", "white", "dining"], reco: false, date: "2026-12-13", desc: "주방과 식당 쪽에 큰 창을 낸 신축 빌라 분양 세대입니다." }
];

window.ARTICLES = [
  { id: "docs", title: "계약 전에 확인할 서류 세 가지", img: "meeting", date: "2026-12-20", body: ["등기사항증명서로 소유자와 근저당, 가압류를 확인합니다. 계약 당일과 잔금 직전에 한 번씩 다시 떼어 보는 것이 안전합니다.", "건축물대장으로 면적과 용도, 위반건축물 여부를 확인합니다. 광고에 적힌 면적과 다르면 이유를 물어보세요.", "토지이용계획확인서로 용도지역과 개발 제한을 확인합니다. 빌딩이나 단독주택을 살 때 특히 중요합니다."] },
  { id: "lease", title: "전세 계약 후 바로 해야 할 일", img: "white", date: "2026-12-12", body: ["이사한 날 전입신고를 하고 확정일자를 받습니다. 대항력은 전입신고와 입주를 마친 다음 날 0시부터 생깁니다.", "주택 임대차 신고 대상이라면 계약일부터 30일 안에 신고합니다. 대상 지역과 금액 기준은 관할 주민센터에서 확인할 수 있습니다.", "전세보증금 반환보증에 가입할 수 있는지 계약 전에 미리 알아보세요. 집과 보증금 조건에 따라 가입이 안 될 수 있습니다."] },
  { id: "area", title: "공급면적과 전용면적은 어떻게 다를까", img: "tower", date: "2026-12-05", body: ["전용면적은 현관문 안쪽에서 우리 집만 쓰는 넓이입니다. 발코니는 여기에 들어가지 않습니다.", "공급면적은 전용면적에 계단과 복도 같은 주거공용면적을 더한 넓이입니다. 흔히 말하는 '몇 평형'은 대개 공급면적 기준입니다.", "1평은 약 3.3㎡입니다. 전용 84㎡라면 약 25평입니다. 집을 비교할 때는 전용면적끼리 비교하세요."] }
];

window.NOTICES = [
  { title: "홈페이지를 준비하고 있습니다", date: "2026-12-26", body: "지금 보이는 매물은 화면 확인을 위한 예시이며 실제 매물이 아닙니다. 실제 매물은 확인을 마친 뒤 순서대로 올리겠습니다." },
  { title: "관심매물은 이 기기에만 저장됩니다", date: "2026-12-26", body: "관심매물은 회원가입 없이 사용할 수 있습니다. 저장한 목록은 지금 쓰는 브라우저에만 남으며, 방문 기록을 지우면 함께 사라질 수 있습니다." }
];

/* UniStudy — MBTI 검사 문항 (40문항)
 * 각 지표 10문항, 각 지표 내 두 극(pole)을 5문항씩 배치해 응답 편향을 방지.
 * pole: 해당 문항에 강하게 동의(5점)할수록 가리키는 극.
 * 공식 MBTI 문항을 복제하지 않은 자체 제작 문항입니다.
 */
var MBTI_QUESTIONS = [
  // ── E / I ──────────────────────────────
  { id: 1,  dimension: "EI", pole: "E", text: "수업에서 처음 만난 사람에게 먼저 말을 거는 편이다." },
  { id: 2,  dimension: "EI", pole: "I", text: "혼자 조용히 공부할 때 집중이 가장 잘 된다." },
  { id: 3,  dimension: "EI", pole: "E", text: "조별과제에서 여러 사람과 의견을 주고받는 것이 즐겁다." },
  { id: 4,  dimension: "EI", pole: "I", text: "사람들과 오래 어울리면 에너지가 소모되는 느낌이 든다." },
  { id: 5,  dimension: "EI", pole: "E", text: "동아리나 모임에 나가면 오히려 활력이 생긴다." },
  { id: 6,  dimension: "EI", pole: "I", text: "쉬는 시간에는 혼자 있는 편이 더 편하다." },
  { id: 7,  dimension: "EI", pole: "E", text: "발표나 토론에 참여하는 것을 즐기는 편이다." },
  { id: 8,  dimension: "EI", pole: "I", text: "처음 보는 사람이 많은 자리는 다소 부담스럽다." },
  { id: 9,  dimension: "EI", pole: "E", text: "생각을 말로 꺼내면서 정리하는 편이다." },
  { id: 10, dimension: "EI", pole: "I", text: "충분히 혼자 생각을 정리한 뒤에 말하는 편이다." },

  // ── S / N ──────────────────────────────
  { id: 11, dimension: "SN", pole: "S", text: "공부할 때 구체적인 예시와 사실이 있어야 이해가 잘 된다." },
  { id: 12, dimension: "SN", pole: "N", text: "세부 내용보다 전체적인 개념과 흐름이 먼저 궁금하다." },
  { id: 13, dimension: "SN", pole: "S", text: "바로 써먹을 수 있는 실용적인 지식을 선호한다." },
  { id: 14, dimension: "SN", pole: "N", text: "이론의 배경이나 원리를 파고드는 것을 좋아한다." },
  { id: 15, dimension: "SN", pole: "S", text: "단계별로 차근차근 배우는 방식이 편하다." },
  { id: 16, dimension: "SN", pole: "N", text: "여러 개념을 연결해 새로운 아이디어를 떠올리곤 한다." },
  { id: 17, dimension: "SN", pole: "S", text: "강의 필기는 사실과 정보 위주로 꼼꼼히 적는다." },
  { id: 18, dimension: "SN", pole: "N", text: "강의를 들으며 '결국 무슨 의미일까'를 자주 생각한다." },
  { id: 19, dimension: "SN", pole: "S", text: "검증된 방법대로 공부하는 것이 마음이 놓인다." },
  { id: 20, dimension: "SN", pole: "N", text: "나만의 방식으로 새롭게 접근하는 것을 즐긴다." },

  // ── T / F ──────────────────────────────
  { id: 21, dimension: "TF", pole: "T", text: "과제를 평가할 때 논리와 근거가 가장 중요하다." },
  { id: 22, dimension: "TF", pole: "F", text: "팀 활동에서 팀원의 감정이나 분위기를 신경 쓰는 편이다." },
  { id: 23, dimension: "TF", pole: "T", text: "토론에서는 옳고 그름을 분명히 가리려 한다." },
  { id: 24, dimension: "TF", pole: "F", text: "다른 사람의 의견에 공감하며 맞춰주는 편이다." },
  { id: 25, dimension: "TF", pole: "T", text: "결정을 내릴 때 객관적 기준을 우선한다." },
  { id: 26, dimension: "TF", pole: "F", text: "결정할 때 사람들에게 미칠 영향을 먼저 고려한다." },
  { id: 27, dimension: "TF", pole: "T", text: "비판을 받아도 내용이 타당하면 담담하게 받아들인다." },
  { id: 28, dimension: "TF", pole: "F", text: "칭찬과 격려가 있을 때 공부할 의욕이 더 생긴다." },
  { id: 29, dimension: "TF", pole: "T", text: "감정보다 사실에 근거해 판단하려 한다." },
  { id: 30, dimension: "TF", pole: "F", text: "조별 갈등이 생기면 관계를 회복시키는 데 신경 쓴다." },

  // ── J / P ──────────────────────────────
  { id: 31, dimension: "JP", pole: "J", text: "공부를 시작하기 전에 계획부터 세우는 편이다." },
  { id: 32, dimension: "JP", pole: "P", text: "마감이 닥쳐야 오히려 집중이 잘 되는 편이다." },
  { id: 33, dimension: "JP", pole: "J", text: "할 일을 목록으로 정리하고 하나씩 지워나가는 것을 좋아한다." },
  { id: 34, dimension: "JP", pole: "P", text: "상황에 따라 계획을 유연하게 바꾸는 편이 편하다." },
  { id: 35, dimension: "JP", pole: "J", text: "정해진 일정대로 진행될 때 마음이 놓인다." },
  { id: 36, dimension: "JP", pole: "P", text: "즉흥적으로 공부 방식을 바꾸기도 한다." },
  { id: 37, dimension: "JP", pole: "J", text: "과제를 미리 끝내두어야 마음이 편하다." },
  { id: 38, dimension: "JP", pole: "P", text: "여러 일을 동시에 벌여놓고 진행하는 편이다." },
  { id: 39, dimension: "JP", pole: "J", text: "시험 범위를 미리 나눠 계획적으로 준비한다." },
  { id: 40, dimension: "JP", pole: "P", text: "계획보다 그때그때 하고 싶은 공부를 하는 편이다." }
];

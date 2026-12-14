// 과목별 예시 카드 (예비 고1). 앱의 빈 화면에서 [예시 카드 넣기]를 누를 때만 저장된다.
window.SAMPLES = {
  ko: [
    { unit: "문법 - 음운의 변동", type: "qa", front: "비음화란?", back: "받침 ㄱ, ㄷ, ㅂ이 비음 ㄴ, ㅁ 앞에서 비음 ㅇ, ㄴ, ㅁ으로 바뀌는 현상", example: "국물 → [궁물], 닫는 → [단는], 밥물 → [밤물]" },
    { unit: "문법 - 음운의 변동", type: "qa", front: "유음화란?", back: "ㄴ이 ㄹ의 앞이나 뒤에서 ㄹ로 바뀌는 현상", example: "신라 → [실라], 칼날 → [칼랄]" },
    { unit: "문법 - 음운의 변동", type: "cloze", front: "구개음화: 받침 {{ㄷ, ㅌ}}이 모음 {{ㅣ}}로 시작하는 형식 형태소 앞에서 {{ㅈ, ㅊ}}으로 바뀐다.", back: "", example: "굳이 → [구지], 같이 → [가치]" },
    { unit: "문법 - 음운의 변동", type: "compare", front: "음운 변동의 네 가지 유형", back: "유형 | 뜻 | 예\n교체 | 한 음운이 다른 음운으로 바뀜 | 비음화, 유음화, 구개음화\n탈락 | 한 음운이 없어짐 | 자음군 단순화, ㅎ 탈락\n첨가 | 없던 음운이 생김 | ㄴ 첨가\n축약 | 두 음운이 합쳐져 하나가 됨 | 거센소리되기", example: "" },
    { unit: "문학 - 표현법", type: "compare", front: "반어법 vs 역설법", back: "구분 | 반어법 | 역설법\n뜻 | 겉으로 한 말과 속뜻이 반대 | 겉으로는 모순이지만 속에 진리를 담음\n예 | (못난 짓을 보고) 참 잘했다 | 찬란한 슬픔의 봄", example: "" },
    { unit: "문학 - 표현법", type: "qa", front: "객관적 상관물이란?", back: "화자의 정서를 직접 말하지 않고 대신 드러내 주는 사물이나 풍경", example: "'펄펄 나는 저 꾀꼬리 / 암수 서로 정답구나'(황조가)의 꾀꼬리 → 외로움을 부각" },
    { unit: "문학 - 소설의 시점", type: "qa", front: "1인칭 관찰자 시점의 특징은?", back: "작품 속 '나'가 주인공의 이야기를 관찰해 전달한다. 주인공의 속마음은 직접 알 수 없어 긴장감과 객관성이 생긴다.", example: "" },
    { unit: "문학 - 소설의 시점", type: "qa", front: "전지적 작가 시점의 특징은?", back: "작품 밖 서술자가 모든 인물의 행동과 속마음까지 알고 서술한다.", example: "" }
  ],
  en: [
    { unit: "필수 어휘", type: "vocab", front: "abandon", back: "버리다, 포기하다", example: "They had to abandon the car in the snow." },
    { unit: "필수 어휘", type: "vocab", front: "consequence", back: "결과, 영향", example: "Every choice has its consequences." },
    { unit: "필수 어휘", type: "vocab", front: "inevitable", back: "피할 수 없는, 필연적인", example: "Change is inevitable." },
    { unit: "필수 어휘", type: "vocab", front: "reluctant", back: "꺼리는, 마지못한", example: "She was reluctant to speak in front of the class." },
    { unit: "필수 어휘", type: "vocab", front: "sufficient", back: "충분한", example: "We have sufficient time to finish the project." },
    { unit: "필수 어휘", type: "vocab", front: "contribute", back: "기여하다, 공헌하다", example: "Everyone contributed to the team's success." },
    { unit: "문법 - 관계사", type: "cloze", front: "This is the house {{where}} I was born. (= in which)", back: "선행사가 장소(the house)이고 뒤 문장이 완전하므로 관계부사 where", example: "" },
    { unit: "문법 - 관계사", type: "qa", front: "관계대명사 what의 특징 두 가지는?", back: "① 선행사를 포함한다 (= the thing(s) which)\n② 뒤에 불완전한 문장이 온다", example: "What I need is your help." }
  ],
  ma: [
    { unit: "이차방정식", type: "qa", front: "이차방정식 $ax^2+bx+c=0$의 근의 공식은?", back: "$x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$", example: "" },
    { unit: "이차방정식", type: "compare", front: "판별식 $D=b^2-4ac$와 근의 종류", back: "판별식 | 근의 종류\n$D>0$ | 서로 다른 두 실근\n$D=0$ | 중근 (서로 같은 두 실근)\n$D<0$ | 서로 다른 두 허근", example: "" },
    { unit: "이차방정식", type: "cloze", front: "근과 계수의 관계: $ax^2+bx+c=0$의 두 근이 $\\alpha, \\beta$이면 $\\alpha+\\beta=${{$-\\dfrac{b}{a}$}}, $\\alpha\\beta=${{$\\dfrac{c}{a}$}}", back: "", example: "" },
    { unit: "다항식", type: "qa", front: "나머지정리란?", back: "다항식 $P(x)$를 $x-a$로 나눈 나머지는 $P(a)$이다.", example: "$P(x)=x^2+3x+1$을 $x-1$로 나눈 나머지는 $P(1)=5$" },
    { unit: "다항식", type: "qa", front: "곱셈 공식: $(a+b)^3$을 전개하면?", back: "$a^3+3a^2b+3ab^2+b^3$", example: "" },
    { unit: "다항식", type: "qa", front: "\"모든 $x$에 대하여 등식이 성립한다\"는 문제를 보면 떠올릴 개념은?", back: "항등식 → 계수비교법 또는 수치대입법", example: "" },
    { unit: "복소수", type: "qa", front: "허수단위 $i$의 정의는?", back: "$i^2=-1$ 인 수, 즉 $i=\\sqrt{-1}$", example: "$i^3=-i,\\ i^4=1$" },
    { unit: "이차함수", type: "qa", front: "$y=a(x-p)^2+q$의 꼭짓점과 축은?", back: "꼭짓점 $(p,\\ q)$, 축의 방정식 $x=p$", example: "" }
  ],
  sc: [
    { unit: "생명 - 세포 대사", type: "compare", front: "광합성 vs 세포 호흡", back: "구분 | 광합성 | 세포 호흡\n장소 | 엽록체 | 마이토콘드리아\n에너지 | 빛에너지를 흡수해 저장 | 저장된 에너지를 방출\n반응물 | 이산화 탄소, 물 | 포도당, 산소\n생성물 | 포도당, 산소 | 이산화 탄소, 물", example: "" },
    { unit: "물리 - 힘과 운동", type: "qa", front: "뉴턴 운동 제2법칙(가속도 법칙)은?", back: "물체의 가속도는 알짜힘에 비례하고 질량에 반비례한다. $F=ma$", example: "" },
    { unit: "화학 - 화학 결합", type: "compare", front: "이온 결합 vs 공유 결합", back: "구분 | 이온 결합 | 공유 결합\n결합하는 원소 | 금속 + 비금속 | 비금속 + 비금속\n방법 | 전자를 주고받아 생긴 이온 사이의 끌림 | 전자쌍을 공유\n예 | 염화 나트륨(NaCl) | 물(H₂O)", example: "" },
    { unit: "화학 - 산화와 환원", type: "cloze", front: "산화는 산소를 {{얻거나}} 전자를 {{잃는}} 반응이고, 환원은 산소를 {{잃거나}} 전자를 {{얻는}} 반응이다.", back: "산화와 환원은 항상 동시에 일어난다.", example: "" },
    { unit: "화학 - 산과 염기", type: "qa", front: "중화 반응의 알짜 이온 반응식은?", back: "H⁺ + OH⁻ → H₂O", example: "" },
    { unit: "지구 - 판 구조론", type: "compare", front: "판 경계의 종류와 지형", back: "경계 | 판의 움직임 | 대표 지형\n발산형 | 멀어짐 | 해령, 열곡대\n수렴형 | 가까워짐 | 해구, 습곡 산맥\n보존형 | 어긋남 | 변환 단층", example: "" },
    { unit: "우주 - 빅뱅과 원소", type: "order", front: "빅뱅 이후 입자가 만들어진 순서는?", back: "기본 입자 (쿼크, 전자)\n양성자와 중성자\n헬륨 원자핵\n원자 (빅뱅 약 38만 년 후)", example: "" },
    { unit: "생명 - 생명 시스템", type: "order", front: "생물의 구성 단계 (동물)", back: "세포\n조직\n기관\n기관계\n개체", example: "식물은 세포 → 조직 → 조직계 → 기관 → 개체" }
  ]
};

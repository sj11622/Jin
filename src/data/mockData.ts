import { Category, Coupon, DeliveryAddress, Store } from '../types/delivery';

export const CATEGORIES: Category[] = ['전체', '치킨', '피자', '한식', '분식', '카페/디저트'];

export const INITIAL_USER_POINTS = 2500;

export const DUMMY_ADDRESSES: DeliveryAddress[] = [
  { id: 'addr-1', label: '우리집', detail: '서울 성동구 연무장길 41, 302호' },
  { id: 'addr-2', label: '회사', detail: '서울 강남구 테헤란로 152, 12층' },
  { id: 'addr-3', label: '학교', detail: '서울 마포구 와우산로 94, 학생회관' },
];

export const MOCK_COUPONS: Coupon[] = [
  {
    id: 'coupon-first',
    title: '첫 주문 3,000원 할인',
    description: '12,000원 이상 주문 시 즉시 할인',
    type: 'fixed',
    value: 3000,
    minOrderAmount: 12000,
  },
  {
    id: 'coupon-delivery',
    title: '배달팁 무료 쿠폰',
    description: '15,000원 이상 주문 시 배달팁 전액 지원',
    type: 'free_delivery',
    value: 0,
    minOrderAmount: 15000,
  },
  {
    id: 'coupon-percent',
    title: '20,000원 이상 10% 할인',
    description: '최대 5,000원까지 할인 적용',
    type: 'percent',
    value: 10,
    minOrderAmount: 20000,
    maxDiscount: 5000,
  },
];

export const MOCK_STORES: Store[] = [
  {
    id: 'store-golden-chicken',
    name: '황금바삭 치킨 성수점',
    category: '치킨',
    rating: 4.9,
    reviewCount: 1842,
    deliveryTimeMin: 25,
    deliveryTimeMax: 35,
    minOrderAmount: 16000,
    deliveryFee: 3000,
    imageUrl: '/src/assets/images/korean_fried_chicken_1798698267254.jpg',
    address: '서울 성동구 성수이로 78',
    tagline: '깨끗한 기름에 두 번 튀겨 겉바속촉한 식감 그대로',
    menus: [
      {
        id: 'menu-gc-1',
        name: '시그니처 후라이드 치킨',
        description: '고소한 곡물 파우더로 얇고 바삭하게 튀겨낸 대표 메뉴',
        price: 19000,
        isPopular: true,
        optionGroups: [
          {
            id: 'opt-gc-1-bone',
            title: '부위 선택',
            required: true,
            choices: [
              { id: 'whole', name: '뼈 한 마리', price: 0 },
              { id: 'boneless', name: '순살 (닭다리살)', price: 2000 },
              { id: 'wing', name: '윙·봉 콤보', price: 3000 },
            ],
          },
          {
            id: 'opt-gc-1-sauce',
            title: '사이드 및 소스 추가',
            required: false,
            choices: [
              { id: 'cheese-ball', name: '모짜렐라 치즈볼 (4알)', price: 4500 },
              { id: 'radish', name: '치킨무 추가', price: 1000 },
              { id: 'honey-mustard', name: '수제 허니머스타드', price: 700 },
              { id: 'cola', name: '콜라 1.25L', price: 2500 },
            ],
          },
        ],
      },
      {
        id: 'menu-gc-2',
        name: '매콤달콤 양념 치킨',
        description: '숙성 과일청과 국내산 고춧가루로 만든 특제 양념',
        price: 20500,
        isPopular: true,
        optionGroups: [
          {
            id: 'opt-gc-2-spice',
            title: '맵기 조절',
            required: true,
            choices: [
              { id: 'mild', name: '순한맛', price: 0 },
              { id: 'medium', name: '보통 매운맛', price: 0 },
              { id: 'hot', name: '화끈한 매운맛', price: 500 },
            ],
          },
          {
            id: 'opt-gc-2-side',
            title: '사이드 추가',
            required: false,
            choices: [
              { id: 'tteok', name: '쌀떡 사리 추가', price: 1500 },
              { id: 'fries', name: '케이준 감자튀김', price: 4000 },
            ],
          },
        ],
      },
      {
        id: 'menu-gc-3',
        name: '마늘 간장 반반 치킨',
        description: '알싸한 마늘 간장과 오리지널 후라이드의 균형 잡힌 조합',
        price: 21000,
        optionGroups: [
          {
            id: 'opt-gc-3-bone',
            title: '부위 선택',
            required: true,
            choices: [
              { id: 'whole', name: '뼈 한 마리', price: 0 },
              { id: 'boneless', name: '순살 변경', price: 2000 },
            ],
          },
          {
            id: 'opt-gc-3-extra',
            title: '추가 선택',
            required: false,
            choices: [
              { id: 'garlic-topping', name: '바삭 마늘 후레이크', price: 1000 },
              { id: 'cider', name: '칠성사이다 500ml', price: 1800 },
            ],
          },
        ],
      },
      {
        id: 'menu-gc-4',
        name: '바삭 치즈볼 플래터',
        description: '치즈볼 5알과 감자튀김, 딥핑 소스 2종 구성',
        price: 9500,
        optionGroups: [
          {
            id: 'opt-gc-4-dip',
            title: '딥핑 소스 선택',
            required: true,
            choices: [
              { id: 'cheddar', name: '체다 치즈 소스', price: 0 },
              { id: 'garlic-mayo', name: '갈릭 마요 소스', price: 0 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'store-oven-pizza',
    name: '오븐크러스트 화덕피자',
    category: '피자',
    rating: 4.8,
    reviewCount: 956,
    deliveryTimeMin: 30,
    deliveryTimeMax: 40,
    minOrderAmount: 18000,
    deliveryFee: 3500,
    imageUrl: '/src/assets/images/wood_fired_pizza_1798698268163.jpg',
    address: '서울 성동구 서울숲2길 19',
    tagline: '48시간 저온 숙성 도우를 450도 화덕에서 구운 정통 피자',
    menus: [
      {
        id: 'menu-op-1',
        name: '마르게리타 디 부팔라',
        description: '산마르자노 토마토, 신선한 모짜렐라, 향긋한 생바질',
        price: 21000,
        isPopular: true,
        optionGroups: [
          {
            id: 'opt-op-1-size',
            title: '사이즈 선택',
            required: true,
            choices: [
              { id: 'r', name: 'Regular (10인치)', price: 0 },
              { id: 'l', name: 'Large (13인치)', price: 5000 },
            ],
          },
          {
            id: 'opt-op-1-topping',
            title: '토핑 및 사이드 추가',
            required: false,
            choices: [
              { id: 'extra-cheese', name: '부라타 치즈 추가', price: 4000 },
              { id: 'truffle-oil', name: '트러플 오일 드리즐', price: 2000 },
              { id: 'pickle', name: '수제 오이 피클 추가', price: 1000 },
            ],
          },
        ],
      },
      {
        id: 'menu-op-2',
        name: '스모키 더블 페퍼로니',
        description: '바삭하게 구운 페퍼로니가 아낌없이 올라간 클래식 피자',
        price: 23000,
        isPopular: true,
        optionGroups: [
          {
            id: 'opt-op-2-size',
            title: '사이즈 선택',
            required: true,
            choices: [
              { id: 'r', name: 'Regular (10인치)', price: 0 },
              { id: 'l', name: 'Large (13인치)', price: 5500 },
            ],
          },
          {
            id: 'opt-op-2-extra',
            title: '추가 옵션',
            required: false,
            choices: [
              { id: 'hot-honey', name: '매콤 핫허니 소스', price: 1200 },
              { id: 'jalapeno', name: '할라피뇨 추가', price: 1000 },
              { id: 'garlic-dip', name: '갈릭 디핑 소스', price: 700 },
            ],
          },
        ],
      },
      {
        id: 'menu-op-3',
        name: '트러플 머쉬룸 크림 피자',
        description: '양송이·표고·새송이 버섯과 진한 화이트 크림 베이스',
        price: 24500,
        optionGroups: [
          {
            id: 'opt-op-3-size',
            title: '사이즈 선택',
            required: true,
            choices: [
              { id: 'r', name: 'Regular (10인치)', price: 0 },
              { id: 'l', name: 'Large (13인치)', price: 5500 },
            ],
          },
          {
            id: 'opt-op-3-extra',
            title: '음료 및 사이드',
            required: false,
            choices: [
              { id: 'caesar', name: '시저 샐러드', price: 6500 },
              { id: 'zero-cola', name: '제로 콜라 500ml', price: 2000 },
            ],
          },
        ],
      },
      {
        id: 'menu-op-4',
        name: '화덕 버팔로 윙 (6조각)',
        description: '화덕에서 노릇하게 구워 기름기를 뺀 담백한 윙',
        price: 8900,
        optionGroups: [
          {
            id: 'opt-op-4-sauce',
            title: '소스 선택',
            required: true,
            choices: [
              { id: 'bbq', name: '스모크 BBQ', price: 0 },
              { id: 'buffalo', name: '오리지널 버팔로 (매콤)', price: 0 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'store-damdam-korean',
    name: '담담 한식 한상',
    category: '한식',
    rating: 4.9,
    reviewCount: 2310,
    deliveryTimeMin: 20,
    deliveryTimeMax: 30,
    minOrderAmount: 13000,
    deliveryFee: 2500,
    imageUrl: '/src/assets/images/korean_home_meal_1798698267069.jpg',
    address: '서울 성동구 뚝섬로1길 25',
    tagline: '매일 아침 직접 끓이는 육수와 정갈한 계절 반찬 3종',
    menus: [
      {
        id: 'menu-dk-1',
        name: '묵은지 돼지 김치찌개 한상',
        description: '푹 익힌 묵은지와 국내산 목살, 공깃밥과 반찬 3종 포함',
        price: 11500,
        isPopular: true,
        optionGroups: [
          {
            id: 'opt-dk-1-spice',
            title: '맵기 조절',
            required: true,
            choices: [
              { id: 'normal', name: '기본 (얼큰함)', price: 0 },
              { id: 'spicy', name: '청양고추 추가 (칼칼함)', price: 0 },
            ],
          },
          {
            id: 'opt-dk-1-add',
            title: '추가 선택',
            required: false,
            choices: [
              { id: 'rolled-egg', name: '수제 계란말이 (반 줄)', price: 4000 },
              { id: 'spam', name: '구운 스팸 2조각', price: 2500 },
              { id: 'rice', name: '공깃밥 추가', price: 1000 },
            ],
          },
        ],
      },
      {
        id: 'menu-dk-2',
        name: '직화 불향 제육볶음 정식',
        description: '매콤달콤하게 볶아낸 앞다리살과 신선한 쌈채소 구성',
        price: 12500,
        isPopular: true,
        optionGroups: [
          {
            id: 'opt-dk-2-size',
            title: '고기 양 선택',
            required: true,
            choices: [
              { id: 'regular', name: '기본 (180g)', price: 0 },
              { id: 'large', name: '곱빼기 (280g)', price: 3500 },
            ],
          },
          {
            id: 'opt-dk-2-add',
            title: '사이드 추가',
            required: false,
            choices: [
              { id: 'fried-egg', name: '계란후라이 반숙', price: 1000 },
              { id: 'mini-doenjang', name: '미니 된장찌개', price: 3000 },
            ],
          },
        ],
      },
      {
        id: 'menu-dk-3',
        name: '차돌 된장찌개 한상',
        description: '구수한 재래 된장에 고소한 차돌박이와 두부를 듬뿍',
        price: 12000,
        optionGroups: [
          {
            id: 'opt-dk-3-rice',
            title: '밥 선택',
            required: true,
            choices: [
              { id: 'white', name: '백미밥', price: 0 },
              { id: 'multigrain', name: '흑미 잡곡밥', price: 500 },
            ],
          },
          {
            id: 'opt-dk-3-add',
            title: '추가 메뉴',
            required: false,
            choices: [
              { id: 'seaweed', name: '재래 도시락김', price: 1000 },
              { id: 'rolled-egg', name: '수제 계란말이 (반 줄)', price: 4000 },
            ],
          },
        ],
      },
      {
        id: 'menu-dk-4',
        name: '수제 두툼 계란말이',
        description: '쪽파와 당근을 넣어 촉촉하게 말아낸 한 접시',
        price: 7500,
        optionGroups: [
          {
            id: 'opt-dk-4-opt',
            title: '소스 선택',
            required: true,
            choices: [
              { id: 'ketchup', name: '케첩 제공', price: 0 },
              { id: 'none', name: '소스 없이 담백하게', price: 0 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'store-redpot-bunsik',
    name: '빨간냄비 떡볶이',
    category: '분식',
    rating: 4.7,
    reviewCount: 1504,
    deliveryTimeMin: 18,
    deliveryTimeMax: 28,
    minOrderAmount: 11000,
    deliveryFee: 2000,
    imageUrl: '/src/assets/images/korean_tteokbokki_bunsik_1798698267222.jpg',
    address: '서울 성동구 아차산로 103',
    tagline: '쫀득한 밀떡과 바삭한 수제 튀김이 어우러진 동네 대표 분식',
    menus: [
      {
        id: 'menu-rb-1',
        name: '오리지널 국물 떡볶이',
        description: '감칠맛 도는 칼칼한 국물에 부산어묵과 반숙란 1알 포함',
        price: 8500,
        isPopular: true,
        optionGroups: [
          {
            id: 'opt-rb-1-spice',
            title: '맵기 조절',
            required: true,
            choices: [
              { id: 'mild', name: '순한맛 (진라면 순한맛)', price: 0 },
              { id: 'medium', name: '보통맛 (신라면 정도)', price: 0 },
              { id: 'hot', name: '매운맛 (불닭 정도)', price: 0 },
            ],
          },
          {
            id: 'opt-rb-1-add',
            title: '토핑 추가',
            required: false,
            choices: [
              { id: 'cheese', name: '눈꽃 모짜렐라 치즈', price: 2500 },
              { id: 'chinese-noodle', name: '중국당면 추가', price: 2500 },
              { id: 'egg', name: '삶은 계란 2알', price: 1500 },
              { id: 'sausage', name: '비엔나 소시지 (6개)', price: 2000 },
            ],
          },
        ],
      },
      {
        id: 'menu-rb-2',
        name: '꾸덕 로제 떡볶이',
        description: '생크림과 고춧가루의 황금 비율로 완성한 부드러운 맛',
        price: 11500,
        isPopular: true,
        optionGroups: [
          {
            id: 'opt-rb-2-spice',
            title: '맵기 조절',
            required: true,
            choices: [
              { id: 'mild', name: '순한 로제', price: 0 },
              { id: 'medium', name: '매콤 로제', price: 0 },
            ],
          },
          {
            id: 'opt-rb-2-add',
            title: '토핑 추가',
            required: false,
            choices: [
              { id: 'bacon', name: '구운 베이컨 추가', price: 2000 },
              { id: 'cheese', name: '체다+모짜렐라 치즈', price: 2500 },
            ],
          },
        ],
      },
      {
        id: 'menu-rb-3',
        name: '소고기 참치 김밥',
        description: '불고기 소고기와 고소한 마요 참치가 듬뿍 들어간 한 줄',
        price: 5500,
        optionGroups: [
          {
            id: 'opt-rb-3-cut',
            title: '옵션 선택',
            required: true,
            choices: [
              { id: 'basic', name: '기본 제공', price: 0 },
              { id: 'no-cucumber', name: '오이 빼고 주세요', price: 0 },
            ],
          },
        ],
      },
      {
        id: 'menu-rb-4',
        name: '모듬 수제 튀김 (5종)',
        description: '김말이, 오징어, 야채, 고구마, 만두 각 1개씩 구성',
        price: 6000,
        optionGroups: [
          {
            id: 'opt-rb-4-sauce',
            title: '조리 방식',
            required: true,
            choices: [
              { id: 'separate', name: '바삭하게 따로 포장', price: 0 },
              { id: 'mixed', name: '떡볶이 소스에 버무림', price: 500 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'store-lowkey-cafe',
    name: '로우키 커피 & 베이커리',
    category: '카페/디저트',
    rating: 4.9,
    reviewCount: 742,
    deliveryTimeMin: 15,
    deliveryTimeMax: 25,
    minOrderAmount: 10000,
    deliveryFee: 2500,
    imageUrl: '/src/assets/images/artisan_cafe_dessert_1798698268298.jpg',
    address: '서울 성동구 연무장3길 6',
    tagline: '직접 로스팅한 스페셜티 원두와 매일 굽는 바스크 치즈케이크',
    menus: [
      {
        id: 'menu-lc-1',
        name: '시그니처 아인슈페너',
        description: '묵직한 콜드브루 위 쫀쫀하고 부드러운 수제 바닐라 크림',
        price: 6200,
        isPopular: true,
        optionGroups: [
          {
            id: 'opt-lc-1-temp',
            title: '온도 선택',
            required: true,
            choices: [
              { id: 'ice', name: 'ICED (추천)', price: 0 },
              { id: 'hot', name: 'HOT', price: 0 },
            ],
          },
          {
            id: 'opt-lc-1-extra',
            title: '퍼스널 옵션',
            required: false,
            choices: [
              { id: 'shot', name: '에스프레소 샷 추가', price: 600 },
              { id: 'decaf', name: '디카페인 원두 변경', price: 700 },
              { id: 'cream', name: '크림 넉넉히', price: 1000 },
            ],
          },
        ],
      },
      {
        id: 'menu-lc-2',
        name: '바스크 번트 치즈케이크',
        description: '겉은 캐러멜라이징되어 고소하고 속은 크리미하게 녹는 조각 케이크',
        price: 7800,
        isPopular: true,
        optionGroups: [
          {
            id: 'opt-lc-2-flavor',
            title: '맛 선택',
            required: true,
            choices: [
              { id: 'plain', name: '오리지널 바닐라빈', price: 0 },
              { id: 'matcha', name: '제주 말차', price: 700 },
            ],
          },
          {
            id: 'opt-lc-2-add',
            title: '포장 옵션',
            required: false,
            choices: [
              { id: 'candle', name: '미니 초 1개 동봉', price: 500 },
              { id: 'icepack', name: '보냉팩 추가', price: 500 },
            ],
          },
        ],
      },
      {
        id: 'menu-lc-3',
        name: '스페셜티 카페 라떼',
        description: '고소한 견과류 향미의 원두와 신선한 상하목장 우유',
        price: 5500,
        optionGroups: [
          {
            id: 'opt-lc-3-temp',
            title: '온도 선택',
            required: true,
            choices: [
              { id: 'ice', name: 'ICED', price: 0 },
              { id: 'hot', name: 'HOT', price: 0 },
            ],
          },
          {
            id: 'opt-lc-3-milk',
            title: '우유 및 시럽 변경',
            required: false,
            choices: [
              { id: 'oat', name: '오트 밀크(귀리) 변경', price: 800 },
              { id: 'vanilla', name: '바닐라 시럽 추가', price: 500 },
            ],
          },
        ],
      },
      {
        id: 'menu-lc-4',
        name: '메이플 피칸 크로플',
        description: '프랑스산 버터 크로와상을 바삭하게 눌러 피칸과 메이플 시럽을 곁들인 디저트',
        price: 5900,
        optionGroups: [
          {
            id: 'opt-lc-4-topping',
            title: '토핑 추가',
            required: false,
            choices: [
              { id: 'brown-cheese', name: '브라운 치즈 추가', price: 1500 },
              { id: 'whipped', name: '수제 생크림 추가', price: 1000 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'store-charcoal-chicken',
    name: '화롯불 숯불치킨',
    category: '치킨',
    rating: 4.8,
    reviewCount: 1129,
    deliveryTimeMin: 28,
    deliveryTimeMax: 38,
    minOrderAmount: 17000,
    deliveryFee: 3000,
    imageUrl: '/src/assets/images/charcoal_spicy_chicken_1798698267452.jpg',
    address: '서울 성동구 왕십리로 112',
    tagline: '참숯 직화로 구워 기름기는 쏙 빼고 은은한 불향만 남긴 치킨',
    menus: [
      {
        id: 'menu-cc-1',
        name: '숯불 매운 양념 구이',
        description: '직화로 구운 닭다리살에 특제 매콤 소스와 마늘 칩을 얹은 대표 메뉴',
        price: 20000,
        isPopular: true,
        optionGroups: [
          {
            id: 'opt-cc-1-spice',
            title: '맵기 조절',
            required: true,
            choices: [
              { id: 'mild', name: '순한맛', price: 0 },
              { id: 'medium', name: '중간맛 (추천)', price: 0 },
              { id: 'hot', name: '불맛 (아주 매움)', price: 500 },
            ],
          },
          {
            id: 'opt-cc-1-side',
            title: '사리 및 사이드 추가',
            required: false,
            choices: [
              { id: 'rice-cake', name: '구운 떡사리 추가', price: 2000 },
              { id: 'udon', name: '우동사리 추가', price: 2500 },
              { id: 'instant-rice', name: '즉석밥 (치밥용)', price: 1500 },
            ],
          },
        ],
      },
      {
        id: 'menu-cc-2',
        name: '달콤 간장 숯불 구이',
        description: '온 가족이 부담 없이 즐기는 단짠 간장 베이스 직화 구이',
        price: 19500,
        optionGroups: [
          {
            id: 'opt-cc-2-bone',
            title: '부위 선택',
            required: true,
            choices: [
              { id: 'boneless', name: '순살 (기본)', price: 0 },
              { id: 'bone', name: '뼈 한 마리', price: 0 },
            ],
          },
          {
            id: 'opt-cc-2-extra',
            title: '토핑 추가',
            required: false,
            choices: [
              { id: 'green-onion', name: '대파 토핑 듬뿍', price: 1000 },
              { id: 'garlic-chip', name: '구운 마늘 슬라이스', price: 1000 },
            ],
          },
        ],
      },
      {
        id: 'menu-cc-3',
        name: '반반 숯불 구이 세트',
        description: '매운 양념과 간장 구이를 한 번에 즐길 수 있는 인기 구성',
        price: 21500,
        optionGroups: [
          {
            id: 'opt-cc-3-spice',
            title: '양념 맵기 선택',
            required: true,
            choices: [
              { id: 'mild', name: '순한맛', price: 0 },
              { id: 'medium', name: '중간맛', price: 0 },
              { id: 'hot', name: '매운맛', price: 500 },
            ],
          },
          {
            id: 'opt-cc-3-drink',
            title: '음료 및 사이드',
            required: false,
            choices: [
              { id: 'coleslaw', name: '수제 코울슬로', price: 2500 },
              { id: 'cola', name: '콜라 1.25L', price: 2500 },
            ],
          },
        ],
      },
    ],
  },
];

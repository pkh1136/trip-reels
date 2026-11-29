/* 나라별 대표 도시의 추천 숙소 (가성비 · 중급 · 럭셔리 순).
   2026년 11월에 지도(OpenStreetMap)·검색 자료로 이름을 확인. 영업 여부·가격은 바뀔 수 있으니 문제가 있으면 여기서 교체.
   형식: [호텔 이름, 위치, 위치(영어), 숙소 유형, 유형(영어)] · 나라마다 대표 공항(aps[0])의 도시에만 표시 */
const HOTELS_CHECKED = '2026-11';
const HOTELS = {
  일본: [
    ['Sakura Hotel Ikebukuro', '이케부쿠로', 'Ikebukuro', '저가 호텔', 'Budget hotel'],
    ['Hotel Gracery Shinjuku', '신주쿠 가부키초', 'Kabukicho, Shinjuku', '시티 호텔', 'City hotel'],
    ['Park Hyatt Tokyo', '니시신주쿠', 'Nishi-Shinjuku', '고층 럭셔리 호텔', 'High-rise luxury hotel']],
  프랑스: [
    ['Generator Paris', '10구 콜로넬 파비앵', 'Colonel Fabien, 10th', '호스텔', 'Hostel'],
    ['Hôtel Fabric', '11구 오베르캄프', 'Oberkampf, 11th', '부티크 호텔', 'Boutique hotel'],
    ['Le Meurice', '1구 튀일리 공원 앞', 'Facing the Tuileries, 1st', '럭셔리 호텔', 'Luxury hotel']],
  이탈리아: [
    ['The RomeHello', '테르미니역 근처', 'Near Termini', '호스텔', 'Hostel'],
    ['Hotel Artemide', '나치오날레 거리', 'Via Nazionale', '시티 호텔', 'City hotel'],
    ['Hotel de Russie', '포폴로 광장 근처', 'Near Piazza del Popolo', '럭셔리 호텔', 'Luxury hotel']],
  영국: [
    ['Premier Inn London County Hall', '사우스뱅크 (런던 아이 옆)', 'South Bank, by the London Eye', '체인 저가 호텔', 'Budget chain hotel'],
    ['The Hoxton, Holborn', '홀번', 'Holborn', '디자인 호텔', 'Design hotel'],
    ['The Savoy', '스트랜드', 'The Strand', '역사적인 럭셔리 호텔', 'Historic luxury hotel']],
  스페인: [
    ['Generator Barcelona', '그라시아', 'Gràcia', '호스텔', 'Hostel'],
    ['H10 Metropolitan', '카탈루냐 광장 근처', 'Near Plaça Catalunya', '시티 호텔', 'City hotel'],
    ['Hotel Arts Barcelona', '바르셀로네타 해변', 'Barceloneta beachfront', '해변 앞 럭셔리 호텔', 'Beachfront luxury hotel']],
  스위스: [
    ['ibis budget Zurich City West', '취리히 웨스트', 'Zurich West', '체인 저가 호텔', 'Budget chain hotel'],
    ['25hours Hotel Zürich West', '취리히 웨스트', 'Zurich West', '디자인 호텔', 'Design hotel'],
    ['Baur au Lac', '취리히 호숫가', 'Lakeside', '럭셔리 호텔', 'Luxury hotel']],
  체코: [
    ['Mosaic House Design Hotel', '신시가', 'New Town', '도미토리도 있는 디자인 호텔', 'Design hotel with dorms'],
    ['Hotel Julian', '스미호프', 'Smíchov', '시티 호텔', 'City hotel'],
    ['Four Seasons Hotel Prague', '구시가 강변', 'Old Town riverside', '럭셔리 호텔', 'Luxury hotel']],
  그리스: [
    ['City Circus Athens', '프시리', 'Psyri', '호스텔', 'Hostel'],
    ['Electra Metropolis', '신타그마·플라카 사이', 'Between Syntagma and Plaka', '시티 호텔', 'City hotel'],
    ['Hotel Grande Bretagne', '신타그마 광장', 'Syntagma Square', '역사적인 럭셔리 호텔', 'Historic luxury hotel']],
  튀르키예: [
    ['Cheers Hostel', '술탄아흐메트', 'Sultanahmet', '호스텔', 'Hostel'],
    ['Hotel Amira Istanbul', '술탄아흐메트', 'Sultanahmet', '부티크 호텔', 'Boutique hotel'],
    ['Çırağan Palace Kempinski', '보스포루스 해협 앞', 'On the Bosphorus', '궁전 럭셔리 호텔', 'Palace luxury hotel']],
  미국: [
    ['Pod 39', '미드타운 이스트', 'Midtown East', '작은 객실의 저가 호텔', 'Compact-room budget hotel'],
    ['citizenM New York Times Square', '타임스스퀘어', 'Times Square', '디자인 호텔', 'Design hotel'],
    ['The Plaza', '센트럴 파크 남쪽', 'Central Park South', '역사적인 럭셔리 호텔', 'Historic luxury hotel']],
  캐나다: [
    ['HI Vancouver Downtown', '웨스트엔드', 'West End', '호스텔', 'Hostel'],
    ['The Sylvia Hotel', '잉글리시 베이 해변', 'English Bay', '오래된 해변 호텔', 'Heritage beachside hotel'],
    ['Fairmont Pacific Rim', '콜 하버', 'Coal Harbour', '럭셔리 호텔', 'Luxury hotel']],
  호주: [
    ['Wake Up! Sydney Central', '센트럴역 앞', 'By Central station', '호스텔', 'Hostel'],
    ['Vibe Hotel Sydney', '헤이마켓', 'Haymarket', '시티 호텔', 'City hotel'],
    ['Park Hyatt Sydney', '록스 (오페라하우스 맞은편)', 'The Rocks, facing the Opera House', '하버뷰 럭셔리 호텔', 'Harbour luxury hotel']],
  태국: [
    ['Lub d Bangkok Siam', '시암', 'Siam', '호스텔', 'Hostel'],
    ['Eastin Grand Hotel Sathorn', '사톤 (BTS 수라삭)', 'Sathorn, BTS Surasak', '시티 호텔', 'City hotel'],
    ['Mandarin Oriental Bangkok', '짜오프라야 강변', 'Chao Phraya riverside', '강변 럭셔리 호텔', 'Riverside luxury hotel']],
  베트남: [
    ['Sanouva Danang Hotel', '시내 하이쩌우', 'Hai Chau, city centre', '저가 호텔', 'Budget hotel'],
    ['Novotel Danang Premier Han River', '한강변', 'Han River', '시티 호텔', 'City hotel'],
    ['InterContinental Danang Sun Peninsula Resort', '선짜 반도', 'Son Tra Peninsula', '해변 럭셔리 리조트', 'Beach luxury resort']],
  대만: [
    ['Meander Taipei', '시먼딩', 'Ximending', '호스텔', 'Hostel'],
    ['Cosmos Hotel Taipei', '타이베이역 앞', 'By Taipei Main Station', '시티 호텔', 'City hotel'],
    ['Grand Hyatt Taipei', '신이 (타이베이 101 근처)', 'Xinyi, near Taipei 101', '럭셔리 호텔', 'Luxury hotel']],
  싱가포르: [
    ['Wink Hostel', '차이나타운', 'Chinatown', '캡슐 호스텔', 'Capsule hostel'],
    ['YOTEL Singapore Orchard Road', '오차드 로드', 'Orchard Road', '작은 객실의 디자인 호텔', 'Compact design hotel'],
    ['Marina Bay Sands', '마리나 베이', 'Marina Bay', '옥상 수영장 럭셔리 호텔', 'Luxury hotel with rooftop pool']],
  중국: [
    ['Peking Youth Hostel', '난뤄구샹', 'Nanluoguxiang', '호스텔', 'Hostel'],
    ['Novotel Beijing Peace', '왕푸징', 'Wangfujing', '시티 호텔', 'City hotel'],
    ['The Peninsula Beijing', '왕푸징', 'Wangfujing', '럭셔리 호텔', 'Luxury hotel']],
  인도네시아: [
    ['Puri Garden Hotel & Hostel', '우붓', 'Ubud', '정원이 있는 호스텔', 'Garden hostel'],
    ['Alaya Resort Ubud', '우붓', 'Ubud', '리조트', 'Resort'],
    ['The Mulia', '누사두아', 'Nusa Dua', '해변 럭셔리 리조트', 'Beach luxury resort']],
  필리핀: [
    ['Red Planet Cebu', '세부시티 아얄라 근처', 'Near Ayala, Cebu City', '체인 저가 호텔', 'Budget chain hotel'],
    ['Quest Hotel Cebu', '세부시티 아얄라 근처', 'Near Ayala, Cebu City', '시티 호텔', 'City hotel'],
    ['Shangri-La Mactan, Cebu', '막탄섬', 'Mactan Island', '해변 럭셔리 리조트', 'Beach luxury resort']],
  이집트: [
    ['Dahab Hostel', '카이로 다운타운', 'Downtown Cairo', '루프탑 호스텔', 'Rooftop hostel'],
    ['Steigenberger Hotel El Tahrir', '타흐리르 광장 근처', 'Near Tahrir Square', '시티 호텔', 'City hotel'],
    ['Marriott Mena House', '기자 (피라미드 앞)', 'Giza, by the Pyramids', '역사적인 럭셔리 호텔', 'Historic luxury hotel']],
  홍콩: [
    ['Mini Hotel Central', '센트럴', 'Central', '작은 객실의 저가 호텔', 'Compact-room budget hotel'],
    ['The Salisbury YMCA', '침사추이', 'Tsim Sha Tsui', '시티 호텔', 'City hotel'],
    ['The Peninsula Hong Kong', '침사추이', 'Tsim Sha Tsui', '역사적인 럭셔리 호텔', 'Historic luxury hotel']],
  말레이시아: [
    ['BackHome Kuala Lumpur', '차이나타운 근처', 'Near Chinatown', '호스텔', 'Hostel'],
    ['Hotel Stripes Kuala Lumpur', '초우킷', 'Chow Kit', '부티크 호텔', 'Boutique hotel'],
    ['Mandarin Oriental, Kuala Lumpur', 'KLCC (쌍둥이 빌딩 옆)', 'KLCC, by the Petronas Towers', '럭셔리 호텔', 'Luxury hotel']],
  라오스: [
    ['ibis Vientiane Nam Phu', '남푸 분수 근처', 'Nam Phu Fountain', '체인 저가 호텔', 'Budget chain hotel'],
    ['Salana Boutique Hotel', '강변 근처 구시가', 'Old quarter near the river', '부티크 호텔', 'Boutique hotel'],
    ['Crowne Plaza Vientiane', '시내 서쪽', 'West of the centre', '고급 호텔', 'Upscale hotel']],
  몽골: [
    ['Golden Gobi Guesthouse', '시내 평화대로', 'Peace Avenue, centre', '게스트하우스', 'Guesthouse'],
    ['Holiday Inn Ulaanbaatar', '시내 중심 북쪽', 'North of the centre', '시티 호텔', 'City hotel'],
    ['Shangri-La Ulaanbaatar', '수흐바타르 광장 근처', 'Near Sukhbaatar Square', '럭셔리 호텔', 'Luxury hotel']],
  인도: [
    ['Zostel Delhi', '뉴델리역 근처', 'Near New Delhi station', '호스텔', 'Hostel'],
    ['Bloomrooms @ New Delhi Railway Station', '뉴델리역 앞', 'Opposite New Delhi station', '시티 호텔', 'City hotel'],
    ['The Imperial New Delhi', '코노트 플레이스', 'Connaught Place', '역사적인 럭셔리 호텔', 'Historic luxury hotel']],
  몰디브: [
    ['Arena Beach Hotel', '마푸시 섬 (배로 이동)', 'Maafushi island (by boat)', '현지인 섬의 해변 호텔', 'Local-island beach hotel'],
    ['Samann Grand', '말레 시내', 'Malé city', '시티 호텔', 'City hotel'],
    ['Soneva Fushi', '바아 환초 (수상비행기 등으로 이동)', 'Baa Atoll (seaplane or flight transfer)', '섬 하나짜리 럭셔리 리조트', 'Private-island luxury resort']],
  아랍에미리트: [
    ['Rove Downtown', '다운타운 두바이', 'Downtown Dubai', '실속형 호텔', 'Value hotel'],
    ['Hotel Boulevard, Autograph Collection', '다운타운 두바이 (옛 Vida Downtown)', 'Downtown Dubai (formerly Vida Downtown)', '고급 시티 호텔', 'Upscale city hotel'],
    ['Atlantis The Royal', '팜 주메이라', 'Palm Jumeirah', '해변 럭셔리 리조트', 'Beach luxury resort']],
  독일: [
    ['Motel One Frankfurt-Römer', '뢰머 광장 근처', 'Near the Römer', '체인 저가 호텔', 'Budget chain hotel'],
    ['25hours Hotel Frankfurt The Trip', '중앙역 근처', 'Near the main station', '디자인 호텔', 'Design hotel'],
    ['Steigenberger Frankfurter Hof', '시내 중심', 'City centre', '역사적인 럭셔리 호텔', 'Historic luxury hotel']],
  오스트리아: [
    ["Wombat's City Hostel Naschmarkt", '나슈마르크트 시장 앞', 'By the Naschmarkt', '호스텔', 'Hostel'],
    ['25hours Hotel at MuseumsQuartier', '박물관 지구', 'MuseumsQuartier', '디자인 호텔', 'Design hotel'],
    ['Hotel Sacher Wien', '국립 오페라 극장 뒤', 'Behind the State Opera', '역사적인 럭셔리 호텔', 'Historic luxury hotel']],
  헝가리: [
    ['Maverick Budapest Soho', '카진치 거리 (유대인 지구)', 'Kazinczy Street, Jewish Quarter', '호스텔', 'Hostel'],
    ['Hotel Moments Budapest', '언드라시 거리', 'Andrássy Avenue', '부티크 호텔', 'Boutique hotel'],
    ['Four Seasons Hotel Gresham Palace', '세체니 다리 앞', 'By the Chain Bridge', '럭셔리 호텔', 'Luxury hotel']],
  크로아티아: [
    ['Swanky Mint Hostel', '일리차 거리', 'Ilica Street', '호스텔', 'Hostel'],
    ['Hotel Jägerhorn', '반 옐라치치 광장 근처', 'Near Ban Jelačić Square', '시티 호텔', 'City hotel'],
    ['Esplanade Zagreb Hotel', '중앙역 옆', 'By the main station', '역사적인 럭셔리 호텔', 'Historic luxury hotel']],
  네덜란드: [
    ['ClinkNOORD', '암스테르담 북부 (무료 페리)', 'Noord (free ferry)', '호스텔', 'Hostel'],
    ['The Hoxton, Amsterdam', '헤렌흐라흐트 운하', 'Herengracht canal', '디자인 호텔', 'Design hotel'],
    ['Waldorf Astoria Amsterdam', '헤렌흐라흐트 운하', 'Herengracht canal', '럭셔리 호텔', 'Luxury hotel']],
  포르투갈: [
    ['Home Lisbon Hostel', '바이샤', 'Baixa', '호스텔', 'Hostel'],
    ['My Story Hotel Ouro', '바이샤', 'Baixa', '시티 호텔', 'City hotel'],
    ['Four Seasons Hotel Ritz Lisbon', '에두아르두 7세 공원 앞', 'By Eduardo VII Park', '럭셔리 호텔', 'Luxury hotel']],
  아이슬란드: [
    ['KEX Hostel', '시내 해안가', 'Waterfront', '호스텔', 'Hostel'],
    ['CenterHotel Plaza', '시내 중심', 'City centre', '시티 호텔', 'City hotel'],
    ['The Reykjavik EDITION', '구 항구', 'Old Harbour', '럭셔리 호텔', 'Luxury hotel']],
  노르웨이: [
    ['Citybox Oslo', '오슬로 중앙역 근처', 'Near Oslo Central', '무인 체크인형 저가 호텔', 'Self-service budget hotel'],
    ['Thon Hotel Rosenkrantz', '시내 중심', 'City centre', '시티 호텔', 'City hotel'],
    ['Grand Hotel Oslo', '카를 요한 거리', 'Karl Johans gate', '역사적인 럭셔리 호텔', 'Historic luxury hotel']],
  뉴질랜드: [
    ['Haka House Auckland City', '시내 중심', 'City centre', '호스텔', 'Hostel'],
    ['Sudima Auckland City', '넬슨 스트리트', 'Nelson Street', '시티 호텔', 'City hotel'],
    ['Park Hyatt Auckland', '바이어덕트 항구', 'Viaduct Harbour area', '럭셔리 호텔', 'Luxury hotel']],
  멕시코: [
    ['Casa Pepe', '역사 지구', 'Historic Centre', '호스텔', 'Hostel'],
    ['Zócalo Central', '소칼로 광장 옆', 'By the Zócalo', '시티 호텔', 'City hotel'],
    ['Four Seasons Hotel Mexico City', '레포르마 거리', 'Paseo de la Reforma', '럭셔리 호텔', 'Luxury hotel']],
  페루: [
    ['Pariwana Hostel Lima', '미라플로레스', 'Miraflores', '호스텔', 'Hostel'],
    ['Casa Andina Premium Miraflores', '미라플로레스', 'Miraflores', '시티 호텔', 'City hotel'],
    ['Miraflores Park, A Belmond Hotel', '미라플로레스 해안', 'Miraflores clifftop', '럭셔리 호텔', 'Luxury hotel']]
};

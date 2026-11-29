/* 월별 여행 시기 설명: 나라(공항 코드가 있으면 그 공항 우선)마다 [월 목록, 수요, 한국어, English]
   수요: P 성수기 · S 준성수기 · O 비성수기 (대체적인 경향이며 연휴·행사 날짜는 해마다 다름)
   추천 여부는 data.js INFO의 best(공항 예외는 app.js AP_FACTS)를 따르므로, 한 묶음에는 추천 여부가 같은 달만 넣음
   모든 항목은 1~12월을 한 번씩 포함해야 함 */
const SEASONS = {
  일본: [
    [[3, 4], 'P', '벚꽃철이라 걷기 좋고 풍경이 가장 아름다워요. 숙소·항공료가 크게 오르니 일찍 예약하세요.', 'Cherry blossom season with pleasant walking weather. Prices jump, so book early.'],
    [[5], 'S', '맑고 쾌적해요. 5월 초 골든위크 연휴만 피하면 비교적 여유로워요.', 'Clear and comfortable. Quieter once you avoid the early-May Golden Week holidays.'],
    [[6], 'O', '장마철이라 비가 잦고 습해요. 대신 한산하고 요금이 낮은 편이에요(홋카이도는 영향이 적어요).', 'Rainy season: wet and humid, but quieter and cheaper (Hokkaido is little affected).'],
    [[7, 8], 'P', '여름방학·축제·불꽃놀이로 붐벼요. 매우 덥고 습해 낮 야외 일정이 힘들어요.', 'Busy with holidays, festivals and fireworks, but very hot and humid for daytime sightseeing.'],
    [[9], 'O', '늦더위가 남고 태풍이 올 수 있어 일정이 흔들릴 수 있어요.', 'Lingering heat and possible typhoons can disrupt plans.'],
    [[10, 11], 'P', '하늘이 맑고 선선하며 단풍이 아름다워요. 단풍 명소는 붐벼 예약이 필요해요.', 'Cool, clear days and autumn colours. Popular foliage spots are crowded, so reserve ahead.'],
    [[12], 'S', '연말 조명이 예쁘지만 해가 짧고 쌀쌀해요. 연말연시는 요금이 오르고 쉬는 곳도 있어요.', 'Lovely winter lights, but short chilly days. New Year raises prices and some places close.'],
    [[1, 2], 'O', '춥지만 한산하고 요금이 낮은 편이에요. 연초 연휴와 삿포로 눈축제(2월) 기간은 예외로 붐벼요.', 'Cold but quieter and cheaper, except around New Year and the Sapporo Snow Festival in February.']
  ],
  프랑스: [
    [[5, 6], 'P', '해가 길고 날씨가 온화해 도시 산책에 좋아요. 6월 말부터 남부 라벤더가 피기 시작해요.', 'Long, mild days that suit city walks. Lavender starts in the south from late June.'],
    [[7, 8], 'P', '여름 휴가철 최성수기라 덥고 붐비며 비싸요. 8월에는 파리의 일부 상점·식당이 휴가로 쉬어요.', 'Peak summer: hot, crowded and pricey. Some Paris shops and restaurants close in August.'],
    [[9, 10], 'S', '더위가 가시고 인파가 줄어요. 포도 수확철이라 와인 산지가 특히 좋아요.', 'Cooler with fewer crowds, and harvest time makes wine regions a highlight.'],
    [[11], 'O', '흐리고 비가 잦으며 해가 짧아요. 대신 박물관이 한산하고 숙소가 저렴해요.', 'Grey, rainy and short days, though museums are quiet and stays cheaper.'],
    [[12], 'S', '크리스마스 장식과 마켓이 아름답지만 춥고 해가 짧아 야외 일정은 줄어요.', 'Festive lights and Christmas markets, but cold with little daylight.'],
    [[1, 2], 'O', '춥고 흐려요. 요금이 낮고 겨울 세일이 있어 쇼핑 위주라면 괜찮아요.', 'Cold and grey. Low prices and winter sales suit a shopping trip.'],
    [[3, 4], 'S', '꽃이 피기 시작하지만 날씨 변덕이 심해요. 부활절 연휴에는 붐벼요.', 'Blossom appears but weather is changeable, and Easter holidays get busy.']
  ],
  이탈리아: [
    [[4, 5, 6], 'P', '따뜻하고 관광하기 좋아요. 부활절과 연휴에는 명소 예약이 필수예요. 6월 말부터 더워져요.', 'Warm and ideal for sightseeing. Book major sights around Easter; heat builds in late June.'],
    [[7, 8], 'P', '매우 덥고 인파가 많아요. 8월 중순 휴가철에는 쉬는 가게가 늘어요.', 'Very hot and crowded. Many local businesses close around mid-August.'],
    [[9, 10], 'S', '더위가 누그러지고 수확철 분위기가 좋아요. 10월 후반에는 비가 늘어요.', 'Milder heat and harvest season. Rain increases in late October.'],
    [[11], 'O', '비가 많고 베네치아는 높은 조수로 침수되는 날이 있어요.', 'Rainy, and Venice can flood at high tide.'],
    [[12], 'S', '크리스마스·연말 분위기가 좋지만 쌀쌀하고 해가 짧아요.', 'Festive atmosphere, but chilly with short days.'],
    [[1, 2], 'O', '한산하고 저렴해요. 2월 전후 베네치아 카니발 기간은 예외로 붐벼요.', 'Quiet and cheap, except during the Venice Carnival around February.'],
    [[3], 'S', '봄이 오지만 아직 쌀쌀하고 비가 오락가락해요.', 'Spring is arriving but it is still cool and showery.']
  ],
  영국: [
    [[5, 6], 'S', '해가 길고 정원이 아름다워요. 학교 방학 전이라 한여름보다 여유로워요.', 'Long days and gardens at their best, calmer than midsummer.'],
    [[7, 8], 'P', '방학과 축제(8월 에든버러 프린지 등)로 가장 붐비고 요금이 올라요.', 'Busiest and priciest with school holidays and festivals such as the Edinburgh Fringe in August.'],
    [[9], 'S', '날씨가 비교적 안정적이고 방학이 끝나 한결 한산해요.', 'Fairly settled weather and fewer crowds after the holidays.'],
    [[10, 11], 'O', '비가 늘고 해가 빠르게 짧아져요.', 'More rain and rapidly shorter days.'],
    [[12], 'S', '크리스마스 조명과 마켓이 좋지만, 성탄절 당일에는 대중교통과 상점이 거의 쉬어요.', 'Great lights and markets, but transport and shops largely shut on Christmas Day.'],
    [[1, 2], 'O', '춥고 어둑하지만 요금이 낮고 겨울 세일이 있어요.', 'Cold and dark, with low prices and winter sales.'],
    [[3, 4], 'S', '봄꽃이 피지만 날씨가 변덕스러워요. 부활절 연휴에는 붐벼요.', 'Spring flowers but changeable weather, busier at Easter.']
  ],
  스페인: [
    [[4, 5, 6], 'P', '온화해 걷기 좋아요. 부활절과 봄 축제 기간에는 숙소가 빨리 차요.', 'Mild and walkable. Rooms fill quickly during Easter and spring festivals.'],
    [[7, 8], 'P', '해변 성수기예요. 내륙은 40도에 가까운 폭염이 오고 8월에는 쉬는 가게가 있어요.', 'Beach high season. Inland heat can near 40°C and some shops close in August.'],
    [[9, 10], 'S', '더위가 꺾이고 쾌적해요. 9월까지는 바다 수영도 좋아요.', 'Comfortable after the heat, with swimming still good in September.'],
    [[11], 'O', '비가 늘고 해가 짧아져요.', 'More rain and shorter days.'],
    [[12], 'S', '크리스마스 분위기가 좋지만 해가 짧고 쌀쌀해요.', 'Festive, but cooler with short days.'],
    [[1, 2], 'O', '한산하고 저렴해요. 내륙은 춥고 남부는 비교적 온화해요.', 'Quiet and cheap; cold inland, milder in the south.'],
    [[3], 'S', '날씨가 오락가락해요. 발렌시아 불꽃 축제(파야스) 때는 붐벼요.', 'Changeable weather; Valencia is packed for the Fallas festival.']
  ],
  스위스: [
    [[6], 'S', '하이킹 시즌이 시작돼요. 높은 곳의 일부 길에는 눈이 남아 있어요.', 'Hiking season opens, though some high trails still hold snow.'],
    [[7, 8], 'P', '하이킹에 가장 좋은 시기예요. 그만큼 붐비고 비싸요.', 'Best hiking weather, with the biggest crowds and prices.'],
    [[9], 'S', '맑은 날이 많고 한여름보다 한산해 알찬 시기예요.', 'Often clear and calmer than midsummer.'],
    [[12], 'P', '스키 시즌과 크리스마스 마켓이 시작돼요. 연말 숙박은 비싸요.', 'Ski season and Christmas markets begin; year-end stays are expensive.'],
    [[1, 2], 'P', '설경과 스키의 최성수기예요. 산간 숙소는 일찍 예약하세요.', 'Peak snow and skiing. Book mountain stays early.'],
    [[3], 'S', '스키 막바지예요. 낮은 곳은 눈이 녹아 풍경이 애매할 수 있어요.', 'Late ski season; lower slopes turn slushy.'],
    [[4, 5], 'O', '스키와 하이킹 사이 간절기라 쉬는 케이블카·산장이 많아요.', 'Between seasons: many cable cars and huts are closed.'],
    [[10, 11], 'O', '산악 교통이 정비로 쉬는 곳이 많고 흐린 날이 늘어요. 10월 초 단풍은 좋아요.', 'Many mountain lifts close for maintenance and skies turn grey, though early October colours are fine.']
  ],
  체코: [
    [[4, 5, 6], 'S', '날씨가 좋아 구시가를 걷기 좋아요. 5~6월 프라하의 봄 음악제가 열려요.', 'Good walking weather; the Prague Spring music festival runs in May–June.'],
    [[9, 10], 'S', '선선하고 단풍이 들어 산책하기 좋아요.', 'Cool days and autumn colours.'],
    [[12], 'P', '크리스마스 마켓으로 가장 낭만적이고 붐벼요.', 'Christmas markets make it magical and busy.'],
    [[7, 8], 'P', '관광객이 가장 많고 더운 날이 있어요. 아침 일찍 움직이세요.', 'Peak crowds and some hot days; start early.'],
    [[11], 'O', '흐리고 쌀쌀하며 한산해요. 크리스마스 마켓은 대체로 11월 말부터예요.', 'Grey and quiet; Christmas markets usually start late in the month.'],
    [[1, 2], 'O', '춥고 해가 짧지만 요금이 낮아요.', 'Cold with short days, but cheap.'],
    [[3], 'O', '아직 쌀쌀하고 날씨가 변덕스러워요.', 'Still chilly and changeable.']
  ],
  그리스: [
    [[5, 6], 'S', '따뜻하고 맑으며 한여름 인파 전이에요. 바다는 6월부터 좋아요.', 'Warm and sunny before the summer rush; swimming is good from June.'],
    [[9, 10], 'S', '바다는 따뜻하고 인파는 줄어요. 10월 후반부터 섬의 시설이 문을 닫기 시작해요.', 'Warm sea and fewer people; island businesses start closing in late October.'],
    [[7, 8], 'P', '최성수기라 요금이 가장 높고 폭염이 심해요. 유적 관람이 힘들 수 있어요.', 'Peak prices and fierce heat that makes ruins hard going.'],
    [[4], 'S', '꽃이 피고 한산하지만 바다는 아직 차가워요. 부활절에는 붐벼요.', 'Flowers and few crowds, but a cold sea; Easter is busy.'],
    [[11, 12, 1, 2, 3], 'O', '비가 잦고 섬의 호텔·식당·배편이 크게 줄어요. 아테네 관광은 가능해요.', 'Rainy, with island hotels, restaurants and ferries scaled back. Athens still works.']
  ],
  튀르키예: [
    [[4, 5], 'P', '날씨가 쾌적하고 4월 이스탄불 튤립이 예뻐요. 카파도키아 열기구도 타기 좋아요.', 'Comfortable weather, April tulips in Istanbul and good ballooning conditions.'],
    [[9, 10], 'P', '더위가 꺾이고 맑아 유적과 해안 모두 좋아요.', 'Mild and clear, great for both ruins and coast.'],
    [[6], 'S', '더워지기 시작해요. 해안은 좋지만 내륙 유적은 뜨거워요.', 'Heat builds: fine on the coast, hot at inland sites.'],
    [[7, 8], 'P', '해안 리조트 성수기지만 폭염이 심해요.', 'Resort high season with intense heat.'],
    [[11], 'O', '비가 늘고 쌀쌀해져요.', 'Rainier and cooler.'],
    [[12, 1, 2], 'O', '춥고 눈이 와요. 설경은 좋지만 열기구 취소가 잦아요.', 'Cold and snowy; pretty, but balloon flights are often cancelled.'],
    [[3], 'O', '날씨가 불안정하고 바람이 강한 날이 있어요.', 'Unsettled and sometimes windy.']
  ],
  미국: [
    [[4, 5], 'S', '날씨가 온화하고 여름 방학 전이라 비교적 여유로워요(뉴욕 기준).', 'Mild and calmer before summer holidays (New York basis).'],
    [[6], 'P', '여름 성수기가 시작돼 국립공원과 도시가 붐비기 시작해요. 날씨는 좋아요.', 'Summer season starts and parks fill up, with good weather.'],
    [[9, 10], 'S', '더위가 꺾이고 한산해져요. 10월 동부 단풍이 아름다워요.', 'Cooler and less crowded, with East Coast foliage in October.'],
    [[7, 8], 'P', '방학 성수기라 요금이 가장 높고, 지역에 따라 폭염이 심해요.', 'Peak holiday prices and intense heat in many regions.'],
    [[11], 'S', '날씨가 쌀쌀해져요. 추수감사절 주간에는 항공·숙박 요금이 크게 올라요.', 'Getting cold; fares and rooms spike around Thanksgiving.'],
    [[12], 'P', '연말 홀리데이 분위기가 좋지만 요금이 높고 동부는 추워요.', 'Festive but expensive, and cold in the East.'],
    [[1, 2], 'O', '동부·중부는 추위와 폭설로 불편해요. 남부와 하와이는 겨울에도 인기예요.', 'Snow and cold disrupt the East and Midwest; the South and Hawaii stay popular.'],
    [[3], 'S', '날씨가 오락가락하고 봄방학으로 남부 휴양지가 붐벼요.', 'Changeable weather; southern resorts fill for spring break.']
  ],
  캐나다: [
    [[6], 'S', '로키의 호수가 녹고 도로가 열려요. 한여름보다 여유로워요.', 'Rocky Mountain lakes thaw and roads open, calmer than midsummer.'],
    [[7, 8], 'P', '최성수기예요. 날씨는 최고지만 국립공원 숙소가 일찍 마감돼요.', 'Peak season: superb weather, park lodging sells out early.'],
    [[9, 10], 'S', '쾌적하고 단풍이 좋아요. 10월에는 산악 시설 일부가 문을 닫아요.', 'Comfortable with autumn colour; some mountain facilities close in October.'],
    [[11], 'O', '간절기라 흐리고 즐길 거리가 적어요.', 'Shoulder gap: grey with limited activities.'],
    [[12, 1, 2], 'S', '매우 추워요. 휘슬러·밴프 스키가 목적이라면 좋은 시기예요.', 'Very cold, though ideal if you come to ski Whistler or Banff.'],
    [[3, 4], 'O', '눈이 녹는 시기라 스키는 끝나 가고 하이킹은 일러요.', 'Thaw season: skiing winds down and hiking is too early.'],
    [[5], 'O', '높은 곳의 호수와 트레일이 아직 얼거나 닫혀 있을 수 있어요.', 'High lakes and trails may still be frozen or closed.']
  ],
  호주: [
    [[9, 10, 11], 'S', '봄이라 온화하고 꽃이 피어요. 10~11월 자카란다가 예뻐요(시드니 기준).', 'Mild spring with blossom and jacarandas in October–November (Sydney basis).'],
    [[3, 4, 5], 'S', '가을 날씨가 쾌적해요. 부활절 연휴에는 붐벼요.', 'Pleasant autumn weather, busy over Easter.'],
    [[12, 1], 'P', '여름·연말 최성수기라 비싸요. 폭염과 산불, 북부의 우기에 주의하세요.', 'Peak summer and holidays: expensive, with heat, bushfire risk and a wet tropical north.'],
    [[2], 'S', '여전히 덥지만 개학 후 다소 한산해요.', 'Still hot but quieter after schools return.'],
    [[6, 7, 8], 'O', '남부는 쌀쌀하고 해가 짧아요. 케언즈 등 북부는 오히려 여행하기 좋아요.', 'Cool short days in the south, though the north around Cairns is at its best.']
  ],
  태국: [
    [[11], 'P', '우기가 끝나고 선선해져요. 로이끄라통 등불 축제가 보통 이 무렵 열려요.', 'Rains end and it cools; the Loy Krathong lantern festival usually falls now.'],
    [[12, 1], 'P', '가장 쾌적한 최성수기예요. 연말에는 요금이 크게 올라요.', 'The most comfortable peak season; year-end prices climb.'],
    [[2], 'P', '맑고 덥기 전이라 좋아요. 북부는 연무가 시작될 수 있어요.', 'Sunny before the heat; haze may begin in the north.'],
    [[3, 4], 'S', '가장 더운 시기이고 치앙마이는 연무가 심해요. 4월 송끄란 축제 때는 붐벼요.', 'Hottest months with northern haze; April Songkran draws crowds.'],
    [[5], 'O', '더위 끝에 우기가 시작돼요.', 'Heat gives way to the rains.'],
    [[6, 7, 8], 'O', '비가 자주 오지만 짧게 지나가는 날이 많고 요금이 낮아요. 푸껫은 파도가 높아요.', 'Frequent but often short showers and low prices; Phuket seas are rough.'],
    [[9, 10], 'O', '비가 가장 많은 시기라 침수와 배편 결항이 생길 수 있어요.', 'The wettest months, with possible flooding and ferry cancellations.']
  ],
  베트남: [
    [[2], 'S', '다낭이 건기로 접어들어요. 설(뗏) 연휴에는 쉬는 곳이 많고 이동이 붐벼요.', 'Da Nang turns dry; around Tet many places close and transport is busy.'],
    [[3, 4, 5], 'P', '다낭이 맑고 바다가 좋아요. 4월 말~5월 초 연휴에는 현지 여행객이 몰려요.', 'Sunny Da Nang with a good sea; local holidays in late April–early May are packed.'],
    [[6, 7, 8], 'P', '방학 성수기이고 맑은 날이 많지만 낮 더위가 매우 심해요.', 'Holiday season and often sunny, but daytime heat is severe.'],
    [[9, 10, 11], 'O', '다낭 등 중부는 우기와 태풍 시기라 침수될 수 있어요. 남부는 11월부터 나아져요.', 'Rain and typhoons can flood central Vietnam; the south improves from November.'],
    [[12, 1], 'S', '다낭은 흐리고 선선해 해수욕이 아쉬워요. 호치민·푸꾸옥은 건기 성수기예요.', 'Cool and cloudy for Da Nang beaches, while Ho Chi Minh City and Phu Quoc are in dry high season.']
  ],
  대만: [
    [[10, 11], 'P', '덥지 않고 맑은 날이 많아 가장 걷기 좋아요.', 'Comfortably warm and often clear, the best walking weather.'],
    [[12], 'S', '선선해요. 타이베이는 흐린 날이 있고 연말 불꽃놀이에 붐벼요.', 'Cool, sometimes grey in Taipei, and busy for New Year fireworks.'],
    [[3, 4], 'S', '온화한 봄이에요. 4월 초 연휴에는 붐벼요.', 'Mild spring, busy over the early-April holiday.'],
    [[1, 2], 'S', '북부는 흐리고 쌀쌀해요. 설 연휴에는 쉬는 가게가 많아요.', 'Grey and chilly in the north; many shops close over Lunar New Year.'],
    [[5, 6], 'O', '장마철이라 비가 많고 습해요.', 'Plum rains bring heavy, humid weather.'],
    [[7, 8, 9], 'S', '매우 덥고 태풍이 자주 와 일정이 바뀔 수 있어요.', 'Very hot with frequent typhoons that can change plans.']
  ],
  싱가포르: [
    [[2], 'S', '비가 적은 편이에요. 음력 설 장식이 화려하지만 쉬는 가게도 있어요.', 'Relatively dry, with colourful Lunar New Year decorations and some closures.'],
    [[3, 4, 5], 'S', '연중 더워요. 비는 비교적 적지만 4~5월은 특히 덥고 습해요.', 'Hot all year; fairly dry, but April–May are especially sticky.'],
    [[6, 7, 8], 'P', '방학 성수기이고 8월 국경일 행사가 있어요. 비는 적은 편이에요.', 'Holiday season with National Day events in August and less rain.'],
    [[9, 10], 'P', 'F1 그랑프리 전후로 숙박비가 크게 오르고, 해에 따라 연무가 있어요.', 'Hotel prices spike around the Formula 1 race, and haze occurs some years.'],
    [[11], 'O', '우기가 시작돼 소나기가 잦아요.', 'The monsoon begins with frequent downpours.'],
    [[12, 1], 'P', '연말 장식으로 붐비지만 비가 가장 많은 편이에요.', 'Festive and busy, but among the rainiest months.']
  ],
  중국: [
    [[4, 5], 'P', '온화해 다니기 좋아요. 5월 초 노동절 연휴는 인파와 요금이 크게 늘어요.', 'Mild and pleasant; avoid the crowded early-May Labour Day holiday.'],
    [[9, 10], 'P', '맑고 선선해요. 10월 초 국경절 연휴는 가장 혼잡하니 피하세요.', 'Clear and cool; avoid the extremely crowded National Day week in early October.'],
    [[6, 7, 8], 'P', '방학 성수기라 붐비고, 폭염과 비(상하이 장마 등)가 심해요.', 'Holiday crowds with heat and heavy rain, including the Shanghai plum rains.'],
    [[11], 'O', '쌀쌀해지지만 한산해요.', 'Chilly but uncrowded.'],
    [[12, 1, 2], 'O', '북부는 매우 춥고 건조해요. 춘절 연휴에는 교통이 대혼잡해요.', 'Very cold and dry in the north, with massive travel crowds at Spring Festival.'],
    [[3], 'O', '아직 쌀쌀하고 황사가 오는 날이 있어요.', 'Still cool with occasional dust storms.']
  ],
  인도네시아: [
    [[5, 6], 'S', '발리 건기가 시작돼 맑고 습도가 낮아져요.', 'Bali’s dry season begins with sunny, less humid days.'],
    [[7, 8], 'P', '날씨가 가장 좋은 최성수기라 요금이 높아요.', 'Best weather and peak prices.'],
    [[9], 'S', '맑고 여름 인파가 빠져 알찬 시기예요.', 'Sunny with the summer crowds gone.'],
    [[10], 'S', '건기 막바지라 덥고, 비가 시작될 수 있어요.', 'End of the dry season: hot, with early rains possible.'],
    [[4], 'S', '우기가 끝나 가지만 소나기가 남아 있어요.', 'Rains fading, with some showers left.'],
    [[11], 'O', '우기가 시작돼요.', 'The wet season starts.'],
    [[12], 'P', '연말 성수기라 비싼데 우기이기도 해요.', 'Expensive year-end peak during the wet season.'],
    [[1, 2, 3], 'O', '비와 파도가 심해요. 3월 녜피(침묵의 날)에는 발리 공항과 거리가 하루 멈춰요.', 'Heavy rain and surf. On Nyepi in March, Bali including its airport shuts for a day.']
  ],
  필리핀: [
    [[12, 1], 'P', '선선하고 맑은 최성수기예요. 연말과 1월 세부 시눌록 축제에는 붐벼요.', 'Cool, dry high season, busy at New Year and for January’s Sinulog in Cebu.'],
    [[2], 'P', '날씨가 가장 안정적이라 바다 여행에 좋아요.', 'The most settled weather for island trips.'],
    [[3, 4, 5], 'S', '덥지만 맑아 해변에 좋아요. 부활절 주간에는 붐비고 쉬는 곳이 있어요.', 'Hot and sunny beach weather; Holy Week is crowded with closures.'],
    [[6], 'O', '우기가 시작돼요.', 'The rainy season begins.'],
    [[7, 8], 'S', '방학이라 찾는 사람은 있지만 비와 태풍으로 배·항공이 결항될 수 있어요.', 'Holiday demand, but rain and typhoons can cancel boats and flights.'],
    [[9, 10], 'O', '태풍과 비가 잦은 시기예요. 요금은 낮아요.', 'Frequent storms; prices are low.'],
    [[11], 'S', '우기가 끝나 가지만 태풍 가능성이 남아 있어요.', 'Rains easing, though typhoons remain possible.']
  ],
  이집트: [
    [[10, 11], 'P', '폭염이 끝나 유적 관람에 아주 좋아요.', 'Heat has broken; excellent for the monuments.'],
    [[12, 1], 'P', '선선한 최성수기예요. 밤과 사막은 쌀쌀해요.', 'Cool high season; nights and desert get chilly.'],
    [[2], 'P', '쾌적해요. 2월 아부심벨 태양 축제 무렵에는 붐벼요.', 'Comfortable, busy around the Abu Simbel sun festival.'],
    [[3, 4], 'S', '따뜻하고 좋지만 모래바람이 부는 날이 있어요.', 'Warm and good, with occasional sandstorms.'],
    [[5], 'S', '더위가 빠르게 심해져요.', 'Heat rises quickly.'],
    [[6, 7, 8], 'O', '40도를 넘는 폭염으로 야외 관람이 힘들어요. 요금은 낮아요.', 'Temperatures over 40°C make sightseeing hard; prices are low.'],
    [[9], 'O', '여전히 매우 더워요.', 'Still very hot.']
  ],
  홍콩: [
    [[10], 'P', '선선해지기 시작해요. 10월 초 국경절 연휴에는 붐벼요.', 'Turning cooler; busy over the early-October holiday.'],
    [[11], 'P', '맑고 습도가 낮아 가장 좋은 시기예요.', 'Clear and dry, the best time of year.'],
    [[12], 'P', '선선하고 크리스마스·연말 야경이 화려해요.', 'Cool with dazzling festive lights.'],
    [[1, 2], 'S', '선선하고 흐린 날이 있어요. 설 연휴에는 붐비고 쉬는 가게가 있어요.', 'Cool and sometimes grey; Lunar New Year brings crowds and closures.'],
    [[3, 4], 'S', '습하고 안개가 껴 전망이 흐릴 수 있어요. 큰 박람회 때는 숙박비가 올라요.', 'Humid and misty views; big trade fairs push up hotel prices.'],
    [[5, 6], 'O', '비가 많고 덥고 습해요.', 'Rainy, hot and humid.'],
    [[7, 8, 9], 'S', '폭염과 태풍으로 일정이 중단될 수 있어요.', 'Heat and typhoons can halt plans.']
  ],
  말레이시아: [
    [[3, 4, 5], 'S', '서해안은 비교적 여행하기 좋아요. 라마단 시기와 겹치면 낮 영업이 달라질 수 있어요.', 'Good on the west coast; Ramadan, when it overlaps, changes daytime hours.'],
    [[6, 7, 8], 'P', '비가 적은 편인 방학 성수기예요. 해에 따라 연무가 있어요.', 'Drier holiday high season, with haze some years.'],
    [[9], 'S', '비가 늘기 시작하고 연무가 있을 수 있어요.', 'Rain picks up and haze is possible.'],
    [[10, 11], 'O', '서해안에 비가 많은 시기예요.', 'Wet months on the west coast.'],
    [[12, 1], 'S', '연말 수요가 있지만 동해안은 우기이고 곳에 따라 비가 많아요.', 'Year-end demand, but the east coast is in monsoon and rain is heavy in places.'],
    [[2], 'S', '비가 줄지만 설 연휴에는 붐벼요.', 'Rain eases, but Lunar New Year is busy.']
  ],
  라오스: [
    [[11, 12], 'P', '우기가 끝나 선선하고 강과 폭포가 풍성해요.', 'Cool after the rains, with full rivers and waterfalls.'],
    [[1, 2], 'P', '맑고 선선한 최적기예요. 아침저녁은 쌀쌀해요.', 'Sunny and cool, the ideal time, with chilly mornings.'],
    [[3], 'S', '건기지만 더워지고 화전 연기로 하늘이 뿌열 수 있어요.', 'Dry but heating up, with smoke from field burning.'],
    [[4], 'S', '가장 더워요. 라오스 새해 축제 때는 붐벼요.', 'The hottest month, busy for Lao New Year.'],
    [[5, 6], 'O', '우기가 시작돼 덥고 습해요.', 'Rains begin; hot and humid.'],
    [[7, 8, 9, 10], 'O', '비로 길이 나빠지고 일부 야외 활동이 제한돼요. 초록 풍경은 좋아요.', 'Rain damages roads and limits activities, though the landscape is lush.']
  ],
  몽골: [
    [[6], 'S', '초원이 푸르러지고 한여름보다 한산해요.', 'The steppe greens up, quieter than midsummer.'],
    [[7], 'P', '나담 축제가 열리는 최성수기예요. 항공과 숙소를 일찍 예약하세요.', 'Peak season with the Naadam festival; book early.'],
    [[8], 'P', '초원과 별 관측에 좋아요.', 'Great for the grasslands and stargazing.'],
    [[9], 'S', '일교차가 커지고 게르 캠프가 문을 닫기 시작해요.', 'Big temperature swings and ger camps begin closing.'],
    [[10], 'O', '빠르게 추워지고 캠프 대부분이 문을 닫아요.', 'Turning cold fast; most camps are shut.'],
    [[11, 12, 1, 2], 'O', '영하 20~30도의 혹한이라 일반 여행은 힘들어요.', 'Extreme cold, often -20 to -30°C, makes ordinary touring hard.'],
    [[3, 4, 5], 'O', '바람과 황사가 심하고 투어가 제한돼요.', 'Strong winds and dust limit tours.']
  ],
  인도: [
    [[10, 11], 'P', '몬순이 끝나 맑아요. 디왈리 축제 전후로 붐비고 델리는 11월 공기가 나빠요.', 'Clear after the monsoon; busy around Diwali, and Delhi air is poor in November.'],
    [[12, 1], 'P', '선선한 성수기예요. 북부는 아침 안개로 항공·기차가 늦어질 수 있어요.', 'Cool high season; northern fog can delay flights and trains.'],
    [[2, 3], 'P', '날씨가 쾌적해요. 3월 무렵 홀리 축제가 열려요.', 'Pleasant weather, with the Holi festival around March.'],
    [[4, 5, 6], 'O', '40도를 넘는 폭염이에요.', 'Heat above 40°C.'],
    [[7, 8, 9], 'O', '몬순으로 비가 많고 침수될 수 있어요.', 'Monsoon rain and possible flooding.']
  ],
  몰디브: [
    [[12, 1], 'P', '맑은 건기 최성수기라 요금이 가장 높아요.', 'Sunny dry season at the highest prices.'],
    [[2, 3], 'P', '바다가 잔잔하고 가장 맑아요.', 'Calm seas and the clearest skies.'],
    [[4], 'S', '맑지만 더워요. 건기 막바지예요.', 'Sunny and hot as the dry season ends.'],
    [[5, 6, 7, 8, 9, 10], 'O', '비와 파도가 늘지만 요금이 크게 낮아요. 일부 아톨은 만타가오리를 보기 좋아요.', 'More rain and swell but much lower prices; some atolls are good for manta rays.'],
    [[11], 'S', '우기에서 건기로 바뀌는 시기라 날씨가 점차 좋아져요.', 'Transition to the dry season with improving weather.']
  ],
  아랍에미리트: [
    [[11], 'P', '선선해져 야외 활동이 가능해요. 아부다비 F1 무렵에는 숙박비가 올라요.', 'Cool enough for outdoors; hotels rise around the Abu Dhabi Grand Prix.'],
    [[12, 1], 'P', '가장 쾌적한 최성수기이고 연말 불꽃놀이로 붐벼요.', 'The most comfortable peak, crowded for New Year fireworks.'],
    [[2, 3], 'P', '날씨가 좋아요. 라마단이 겹치는 해에는 낮 영업과 예절에 유의하세요.', 'Great weather; if Ramadan overlaps, mind daytime hours and etiquette.'],
    [[4], 'S', '낮 더위가 빠르게 심해져요.', 'Daytime heat climbs quickly.'],
    [[5, 9], 'O', '40도 안팎이라 실내 위주로 다녀야 해요.', 'Around 40°C, so plan mostly indoors.'],
    [[6, 7, 8], 'O', '45도를 넘기도 하는 폭염이에요. 호텔 요금은 크게 낮아요.', 'Heat can exceed 45°C; hotel rates fall sharply.'],
    [[10], 'S', '아직 덥지만 점차 나아지고 성수기가 시작돼요.', 'Still hot but improving as the season opens.']
  ],
  독일: [
    [[5, 6], 'S', '해가 길고 날씨가 좋아 도시와 성 여행에 알맞아요.', 'Long pleasant days for cities and castles.'],
    [[7, 8], 'P', '여름 성수기예요. 야외 축제가 많고 붐벼요.', 'Summer high season with many outdoor festivals.'],
    [[9], 'P', '날씨가 좋고 뮌헨 옥토버페스트가 열려 뮌헨 숙박비가 크게 올라요.', 'Fine weather and Oktoberfest, when Munich hotel prices soar.'],
    [[12], 'P', '크리스마스 마켓이 가장 큰 볼거리예요.', 'Christmas markets are the highlight.'],
    [[10], 'S', '흐리고 쌀쌀해지기 시작해요. 단풍은 좋아요.', 'Cooler and greyer, with nice autumn colour.'],
    [[11], 'O', '흐리고 해가 짧아 한산해요.', 'Grey, short days and few visitors.'],
    [[1, 2], 'O', '춥고 어둡지만 저렴해요. 카니발 기간의 쾰른은 붐벼요.', 'Cold and dark but cheap; Cologne is packed at Carnival.'],
    [[3, 4], 'S', '봄이 오지만 날씨가 변덕스러워요.', 'Spring arrives with changeable weather.']
  ],
  오스트리아: [
    [[5, 6], 'S', '온화하고 정원과 호수가 아름다워요.', 'Mild, with lovely gardens and lakes.'],
    [[7, 8], 'P', '여름 성수기이고 잘츠부르크 페스티벌 기간에는 숙소가 비싸요.', 'High season; Salzburg is expensive during its summer festival.'],
    [[9], 'S', '선선하고 맑은 날이 많아요.', 'Cool and often clear.'],
    [[12], 'P', '크리스마스 마켓이 열려 낭만적이고 붐벼요.', 'Christmas markets bring atmosphere and crowds.'],
    [[10, 11], 'O', '흐리고 쌀쌀해져요.', 'Greyer and colder.'],
    [[1, 2], 'S', '스키와 빈 무도회 시즌이지만 도시 산책은 춥게 느껴져요.', 'Ski and Viennese ball season, though cold for city walks.'],
    [[3, 4], 'S', '날씨가 오락가락해요. 부활절 시장이 열려요.', 'Changeable weather, with Easter markets.']
  ],
  헝가리: [
    [[4, 5, 6], 'S', '걷기 좋은 날씨이고 야경 크루즈에 알맞아요.', 'Good walking weather and river cruises.'],
    [[9, 10], 'S', '선선하고 와인 축제 분위기가 있어요.', 'Cool with wine-festival season.'],
    [[12], 'P', '크리스마스 마켓과 야경이 아름다워요.', 'Christmas markets and night views.'],
    [[7, 8], 'P', '덥고 붐벼요. 대형 음악 축제 기간에는 숙소가 빨리 차요.', 'Hot and busy; rooms fill during big music festivals.'],
    [[11], 'O', '흐리고 쌀쌀해요.', 'Grey and chilly.'],
    [[1, 2], 'O', '춥지만 한산하고 온천을 즐기기 좋아요.', 'Cold and quiet, good for thermal baths.'],
    [[3], 'S', '아직 쌀쌀하고 날씨가 변덕스러워요.', 'Still cool and changeable.']
  ],
  크로아티아: [
    [[5], 'S', '날씨가 좋고 한산해요. 바다는 아직 차가운 편이에요.', 'Nice and uncrowded, though the sea is still cool.'],
    [[6], 'S', '바다에 들어가기 좋아지고 한여름 인파 전이에요.', 'Swimming improves before the summer crush.'],
    [[9], 'S', '바다가 따뜻하고 인파가 줄어 가장 알찬 시기예요.', 'Warm sea with thinning crowds.'],
    [[7, 8], 'P', '최성수기라 두브로브니크가 매우 붐비고 덥고 비싸요.', 'Peak season: Dubrovnik is hot, packed and costly.'],
    [[10], 'S', '비가 늘고 섬의 시설이 문을 닫기 시작해요.', 'Rainier, and island services begin closing.'],
    [[12], 'S', '자그레브 크리스마스 마켓은 좋지만 해안은 한적해요.', 'Zagreb’s Advent is lovely; the coast is sleepy.'],
    [[11, 1, 2, 3], 'O', '해안의 숙소·식당·배편이 크게 줄어요.', 'Coastal hotels, restaurants and ferries are limited.'],
    [[4], 'S', '봄 날씨지만 바다 여행에는 일러요.', 'Spring weather, too early for the sea.']
  ],
  네덜란드: [
    [[4], 'P', '튤립이 절정이고 4월 말 킹스데이에는 도시가 가득 차요.', 'Peak tulips, and King’s Day late in the month fills the cities.'],
    [[5], 'P', '튤립 시즌 후반이에요. 5월 중순 이후에는 큐켄호프가 닫아요.', 'Late tulip season; Keukenhof closes around mid-May.'],
    [[6, 7, 8], 'P', '해가 길고 야외 활동하기 좋은 여름 성수기예요.', 'Long summer days and high season.'],
    [[9], 'S', '날씨가 온화하고 여름 인파가 줄어요.', 'Mild with fewer crowds.'],
    [[10, 11], 'O', '비바람이 잦아요.', 'Frequent wind and rain.'],
    [[12], 'S', '겨울 조명 축제가 볼만하지만 춥고 해가 짧아요.', 'Winter light displays, but cold and dim.'],
    [[1, 2], 'O', '춥고 흐리지만 미술관이 한산해요.', 'Cold and grey, with quiet museums.'],
    [[3], 'S', '큐켄호프가 보통 3월 말에 열지만 꽃은 이른 편이에요.', 'Keukenhof usually opens late in the month, with early blooms.']
  ],
  포르투갈: [
    [[4, 5], 'S', '온화하고 언덕길을 걷기 좋아요.', 'Mild and good for the hilly streets.'],
    [[6], 'P', '날씨가 좋고 리스본의 6월 축제로 흥겨워요.', 'Great weather and Lisbon’s June festivals.'],
    [[9, 10], 'S', '여전히 따뜻하고 인파가 줄어요.', 'Still warm with fewer people.'],
    [[7, 8], 'P', '해변 성수기예요. 폭염과 산불에 주의하세요.', 'Beach peak; watch for heat and wildfires.'],
    [[11, 12, 1, 2], 'O', '기온은 온화하지만 비가 많아요. 요금은 낮아요.', 'Mild but rainy, with low prices.'],
    [[3], 'S', '봄이 오지만 비가 남아 있어요.', 'Spring begins, still showery.']
  ],
  아이슬란드: [
    [[6, 7, 8], 'P', '백야로 하루가 길고 고지대 도로가 열려요. 가장 비싼 시기예요.', 'Midnight sun and open highland roads, at peak prices.'],
    [[9, 10], 'S', '오로라를 볼 수 있기 시작하고 인파가 줄어요.', 'Aurora season starts and crowds thin.'],
    [[11], 'O', '오로라를 보기 좋지만 해가 짧고 도로가 얼 수 있어요.', 'Good for aurora, but short days and icy roads.'],
    [[2, 3], 'S', '설경과 오로라를 즐기며 낮도 다시 길어져요.', 'Snow, northern lights and returning daylight.'],
    [[12, 1], 'S', '낮이 4~5시간뿐이고 폭설로 도로가 통제될 수 있어요. 연말은 비싸요.', 'Only 4–5 hours of daylight and road closures; New Year is pricey.'],
    [[4], 'O', '오로라는 끝나 가고 고지대는 아직 닫혀 있어요.', 'Aurora fades while highlands stay closed.'],
    [[5], 'S', '낮이 길어지고 한산하지만 일부 내륙 도로는 닫혀 있어요.', 'Long days and calm, though some interior roads are closed.']
  ],
  노르웨이: [
    [[6, 7, 8], 'P', '피오르와 백야를 즐기는 최성수기예요.', 'Peak season for fjords and the midnight sun.'],
    [[11], 'O', '북부의 오로라 시즌이고 한산해요. 해가 매우 짧아요.', 'Quiet aurora season in the north, with very little daylight.'],
    [[12], 'S', '오로라와 크리스마스를 즐겨요. 트롬쇠는 해가 뜨지 않는 극야예요.', 'Aurora and Christmas; Tromsø has polar night.'],
    [[1, 2], 'P', '오로라 여행 성수기예요. 추위에 대비하세요.', 'Popular aurora months; dress for the cold.'],
    [[3], 'S', '낮이 길어지면서 오로라도 볼 수 있어 좋아요.', 'Longer days with aurora still possible.'],
    [[4], 'O', '눈이 녹는 간절기예요.', 'Slushy shoulder month.'],
    [[5], 'S', '폭포가 풍성하고 한여름보다 한산해요.', 'Full waterfalls and fewer visitors.'],
    [[9], 'S', '단풍이 들고 피오르 투어가 아직 가능해요.', 'Autumn colour with fjord tours still running.'],
    [[10], 'O', '비가 많고 여름 노선이 줄어요.', 'Rainy, with summer services reduced.']
  ],
  뉴질랜드: [
    [[12, 1], 'P', '여름·연말 방학 최성수기라 숙소와 렌터카가 빨리 차요.', 'Summer holiday peak; stays and cars sell out.'],
    [[2], 'P', '날씨가 안정적이라 트레킹에 좋아요.', 'Settled weather, great for hiking.'],
    [[3], 'S', '따뜻하면서 인파가 줄어요.', 'Warm with fewer crowds.'],
    [[4], 'S', '가을 단풍이 좋지만 아침저녁은 쌀쌀해요.', 'Autumn colour, with cool mornings.'],
    [[5], 'O', '쌀쌀하고 해가 짧아져요.', 'Cool with shortening days.'],
    [[6, 7, 8], 'S', '겨울이에요. 퀸스타운 스키가 목적이라면 좋아요.', 'Winter: good if you are skiing in Queenstown.'],
    [[9, 10], 'O', '날씨 변화가 크고 비바람이 잦아요.', 'Changeable, windy and wet.'],
    [[11], 'S', '봄꽃이 피고 성수기 전이라 여유로워요.', 'Spring flowers before the rush.']
  ],
  멕시코: [
    [[12, 1], 'P', '맑은 건기 최성수기라 칸쿤 요금이 가장 높아요.', 'Dry-season peak with top Cancún prices.'],
    [[2], 'P', '날씨가 쾌적하고 바다가 좋아요.', 'Pleasant weather and a fine sea.'],
    [[3], 'P', '맑지만 봄방학 인파가 몰려요.', 'Sunny, with spring-break crowds.'],
    [[4], 'S', '더워지고 부활절 주간에는 붐벼요.', 'Hotter and busy over Holy Week.'],
    [[5], 'O', '매우 더운 시기예요.', 'Very hot.'],
    [[6, 7, 8], 'S', '우기이고 카리브해에 해초가 밀려올 수 있어요.', 'Rainy season, with possible seaweed on Caribbean beaches.'],
    [[9, 10], 'O', '허리케인이 가장 많은 시기라 피하는 것이 좋아요.', 'Peak hurricane months, best avoided on the coast.'],
    [[11], 'S', '우기가 끝나고 죽은 자의 날 축제가 열려요.', 'Rains end and Day of the Dead is celebrated.']
  ],
  페루: [
    [[5], 'S', '우기가 끝나 산이 푸르고 한여름보다 여유로워요.', 'Green after the rains and calmer than midwinter peak.'],
    [[6], 'P', '건기이고 쿠스코의 태양제(6월 24일)로 붐벼요.', 'Dry season, busy for Cusco’s Inti Raymi on 24 June.'],
    [[7, 8], 'P', '맑은 최성수기예요. 마추픽추 입장권이 일찍 매진되고 밤이 추워요.', 'Sunny peak: Machu Picchu tickets sell out and nights are cold.'],
    [[9], 'S', '여전히 맑고 인파가 조금 줄어요.', 'Still dry with fewer visitors.'],
    [[10, 11], 'S', '비가 늘기 시작하지만 한산해요.', 'Rains begin, but it is quiet.'],
    [[12, 1, 2], 'O', '우기라 산길이 위험할 수 있고 2월에는 잉카 트레일이 닫혀요.', 'Wet season; trails can be risky and the Inca Trail closes in February.'],
    [[3], 'O', '비가 아직 많아요.', 'Still very rainy.'],
    [[4], 'S', '우기 끝 무렵이라 날씨가 좋아지고 있어요.', 'Rains tapering off as weather improves.']
  ],
  // 괌은 '미국'에 속하지만 계절이 달라 따로 적음
  GUM: [
    [[12, 1], 'P', '건기가 시작되고 연말·겨울방학 수요가 몰려요.', 'Dry season starts with year-end and winter-holiday demand.'],
    [[2, 3], 'P', '비가 적고 비교적 선선해 가장 좋은 시기예요.', 'Dry and relatively cool, the best months.'],
    [[4, 5], 'S', '맑지만 점점 더워져요. 한산한 편이에요.', 'Sunny but warming, and quieter.'],
    [[6], 'S', '우기로 넘어가며 소나기가 늘어요.', 'Showers increase as the wet season nears.'],
    [[7, 8], 'P', '방학 성수기지만 비가 잦고 습해요.', 'Holiday peak, but often rainy and humid.'],
    [[9, 10], 'O', '비가 가장 많고 태풍이 올 수 있어요.', 'The wettest months, with typhoon risk.'],
    [[11], 'S', '우기가 끝나 가지만 태풍 가능성이 남아 있어요.', 'Rains easing, though storms remain possible.']
  ]
};

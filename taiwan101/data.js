// Every rule here was read on its source page on REVIEWED. Do not add a deadline, fee or legal rule without a source.
const REVIEWED = '2026-12-22';
const SRC = {
  nia: ['National Immigration Agency: residency guidelines', 'https://www.immigration.gov.tw/5475/5478/141465/141808/141970/'],
  niaApply: ['NIA online application for students', 'https://coa.immigration.gov.tw/coa-frontend/student/entry'],
  imm: ['Immigration Act', 'https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=D0080132'],
  ntuArc: ['NTU: visa and ARC', 'https://isss.ntu.edu.tw/campus-life/visa-arc/'],
  ntuNhi: ['NTU: insurance', 'https://isss.ntu.edu.tw/wellbeing/insurance/'],
  nhi: ['National Health Insurance Administration', 'https://www.nhi.gov.tw/en/'],
  esa: ['Employment Service Act, Articles 50 and 68', 'https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=N0090001'],
  work: ['EZ Work Taiwan: student part-time jobs', 'https://ezworktaiwan.wda.gov.tw/en/cp.aspx?n=826B2B8EDB213BC4'],
  ntuWork: ['NTU: work permit', 'https://isss.ntu.edu.tw/work/work-permit/'],
  rent: ['Rental Housing Act, Article 7', 'https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=D0060125'],
  metro: ['Taipei Metro: tickets and passes', 'https://english.metro.taipei/cp.aspx?n=BECC2E7AC426F659&s=98639C1CC8FAE752'],
  metroRule: ['Focus Taiwan: metro eating fines', 'https://focustaiwan.tw/society/202612130003'],
  easy: ['EasyCard: student card', 'https://www.easycard.com.tw/en/easycard?cls=1521769569&id=1521771333'],
  bank: ['NTU: banking services', 'https://isss.ntu.edu.tw/finances/banking-services/'],
  ui: ['NIA: applying for an ID number (PDF)', 'https://www.immigration.gov.tw/media/51113/notices-for-foreign-nationals-applying-for-an-id-no.pdf'],
  n1990: ['NIA: 1990 hotline', 'https://www.immigration.gov.tw/5475/5478/6928/6940/204896/204917/'],
  cwa: ['Central Weather Administration', 'https://www.cwa.gov.tw/V8/E/'],
  lease: ['Sample rental contract in English (PDF, Taichung City)', 'https://english.taichung.gov.tw/media/1174639/sample-rental-housing-contract.pdf'],
  invoice: ['Ministry of Finance: uniform invoice prize rules', 'https://law-out.mof.gov.tw/EngLawContent.aspx?id=10366&lan=E'],
  p165: ['165 anti-fraud site', 'https://165.npa.gov.tw/']
};
// high: legal or money consequences. Each step is [English, Chinese].
const GUIDES = [
  { id: 'arc', cat: 'papers', icon: '🪪', high: 1, t: ['Get your residence permit (ARC)', '申請居留證'], s: ['With a resident visa, apply within 30 days of arriving.', '持居留簽證入境，30 天內要申請。'], steps: [
    ['If you entered on a resident visa, you must apply within 30 days, counted from the day after you arrive. Late applicants can be fined.', '持居留簽證入境者，須從入境隔天起 30 天內申請，逾期會被罰款。'],
    ['Apply on the immigration agency’s student website. Your school’s international office can tell you which documents to upload.', '在移民署學生線上系統申請，需要的文件可以問學校國際處。'],
    ['The listed fee is NT$1,000 for one year. Processing takes about 10 working days.', '公告費用為一年 NT$1,000，約需 10 個工作天。'],
    ['Entered on a visitor visa or without a visa? The steps are different. Ask your international office in your first week.', '持停留簽證或免簽入境，流程不同，第一週就請問國際處。'],
    ['Renew before it expires. If you are 14 or older, always carry your ARC or passport.', '到期前要延期。滿 14 歲須隨身攜帶居留證或護照。']], src: ['nia', 'niaApply', 'ntuArc', 'imm'] },
  { id: 'move', cat: 'papers', icon: '📦', high: 1, t: ['Changed your address?', '搬家了？'], s: ['Tell immigration within 30 days.', '30 天內向移民署登記。'], steps: [
    ['If you move while living here on an ARC, you must register the new address within 30 days, counted from the next day.', '持居留證期間搬家，須從隔天起 30 天內向移民署辦理變更登記。'],
    ['Keep your new rental contract. Ask the service centre which proof they accept.', '保留新租約，並先問服務站接受哪些證明。']], src: ['imm', 'nia'] },
  { id: 'nhi', cat: 'health', icon: '🏥', high: 1, t: ['Health insurance (NHI)', '全民健康保險'], s: ['ARC holders join after six months.', '持居留證滿 6 個月要加入。'], steps: [
    ['You must join after living here on an ARC for six months in a row.', '持居留證連續居住滿 6 個月，必須加入健保。'],
    ['You may leave Taiwan once for under 30 days. Those days are not counted, so your start date moves later.', '期間可出境一次、少於 30 天，但那幾天不算，加保日會延後。'],
    ['Until then, check what cover your school gives you. Keep every clinic receipt.', '在那之前，先確認學校的保險內容，看病收據都要留著。'],
    ['Premiums change, so ask your school or the insurance office for the current amount.', '保費會調整，請向學校或健保署確認。']], src: ['ntuNhi', 'nhi'] },
  { id: 'work', cat: 'work', icon: '💼', high: 1, t: ['Working as a student', '學生打工'], s: ['Get a work permit before you start.', '先拿到工作許可，才能開始工作。'], steps: [
    ['You need a work permit before any part-time job or internship, on or off campus.', '校內外打工或實習，都要先有工作許可。'],
    ['The limit is 20 hours a week in total during term. Summer and winter vacations are excluded.', '學期中每週合計最多 20 小時，寒暑假除外。'],
    ['Working without a permit can bring a fine of NT$30,000 to NT$150,000, and you may have to leave Taiwan.', '無許可工作可罰 NT$30,000 到 150,000，也可能須離境。'],
    ['Apply online and get your school’s approval. Check the end date printed on your permit, because you must reapply.', '線上申請並經學校同意。留意許可上的到期日，到期要重新申請。'],
    ['This permit is for jobs. Ask before freelancing, selling online or starting a business.', '這是受僱工作的許可。接案、網拍或創業前請先詢問。'],
    ['Problem with pay or treatment? Call 1955, the labour hotline.', '薪資或勞動問題，請打 1955。']], src: ['esa', 'ntuWork', 'work'] },
  { id: 'bank', cat: 'money', icon: '🏦', high: 0, t: ['Open a bank account', '銀行開戶'], s: ['Call the branch first. Rules differ.', '先打電話問分行，各家規定不同。'], steps: [
    ['It is usually easier once you have your ARC. Call the branch and ask what to bring.', '有居留證後通常比較容易，先打電話問要帶什麼。'],
    ['No ARC yet? The bank’s rules may be stricter, and you may need an ID number first. The immigration agency issues it for free.', '還沒有居留證？銀行規定可能更嚴，也可能要先有統一證號，移民署免費核發。'],
    ['Never lend or sell your account, card or PIN. Scammers use other people’s accounts.', '絕對不要出借或出售帳戶、提款卡或密碼，詐騙集團會利用。']], src: ['bank', 'ui'] },
  { id: 'rent', cat: 'home', icon: '🏠', high: 1, t: ['Rent a room safely', '安全租屋'], s: ['The deposit limit is two months’ rent.', '押金最多兩個月租金。'], steps: [
    ['See the room yourself before paying anything.', '付錢之前，一定要親自看房。'],
    ['The deposit cannot be more than two months’ rent.', '押金不得超過兩個月租金。'],
    ['You should get at least three days to review the contract. Compare it with the English sample below.', '契約審閱期至少 3 天，可以對照下方的英文範本。'],
    ['Ask how electricity is charged. If you pay per unit, the price should not be above the average price on the power bill.', '問清楚電費怎麼算。按度計費時，每度不得超過電費單的平均電價。'],
    ['Take photos on the day you move in and get a receipt for every payment.', '入住當天拍照存證，每次付款都要收據。']], src: ['rent', 'lease'] },
  { id: 'card', cat: 'move', icon: '🚇', high: 0, t: ['Get an EasyCard', '買悠遊卡'], s: ['One card for metro, buses and shops.', '搭捷運、公車和購物都能用。'], steps: [
    ['Buy one at a convenience store or a metro information counter, then add money.', '在便利商店或捷運詢問處購買，再加值。'],
    ['Say “我要買悠遊卡” (Wǒ yào mǎi Yōuyóukǎ).', '跟店員說「我要買悠遊卡」。'],
    ['Tap in and out on the metro. On buses, follow the sign at the door.', '捷運進出站都要刷，公車依車門標示刷卡。'],
    ['Your student ID may already work as an EasyCard. Ask your school before buying one.', '學生證可能就有悠遊卡功能，買之前先問學校。']], src: ['metro', 'easy'] },
  { id: 'ride', cat: 'move', icon: '🚫', high: 0, t: ['Do not eat or drink on the metro', '捷運上不能飲食'], s: ['Even gum can mean a fine.', '連口香糖也可能被罰。'], steps: [
    ['No food, drinks or gum in the restricted area. Taipei Metro states fines of NT$1,500 to NT$7,500.', '禁止飲食區內不能吃東西、喝飲料或嚼口香糖，可罰 NT$1,500 到 7,500。'],
    ['Finish your drink before the ticket gates.', '進閘門前先把飲料喝完。'],
    ['Leave the dark blue priority seats for people who need them.', '深藍色博愛座請留給需要的人。']], src: ['metroRule'] },
  { id: 'sim', cat: 'money', icon: '📱', high: 0, t: ['Get a phone number', '辦手機門號'], s: ['You will need it for almost everything.', '辦很多事都需要。'], steps: [
    ['Bring your passport, your ARC if you have it, and a second photo ID. Ask the shop what it accepts.', '帶護照、居留證（如果有）和第二張有照片的證件，先問門市接受哪些。'],
    ['Try a prepaid card first. A contract can last a long time, so ask about the cancellation fee.', '可以先辦預付卡。合約期可能很長，記得問違約金。'],
    ['Install LINE. Landlords, classmates and shops often use it.', '安裝 LINE，房東、同學和店家常用。']], src: [] },
  { id: 'scam', cat: 'safe', icon: '⚠️', high: 1, t: ['Spot a scam', '小心詐騙'], s: ['Unsure? Hang up and call 165.', '不確定？先掛斷，再打 165。'], steps: [
    ['Hang up if a caller tells you to move money, use an ATM or keep a secret.', '對方要你轉帳、操作 ATM 或保密，立刻掛斷。'],
    ['Do not pay a deposit for a room you have not seen.', '沒看過的房子，不要先付訂金。'],
    ['Be careful with easy jobs that need your bank card or account.', '要你交出提款卡或帳戶的輕鬆工作，要特別小心。'],
    ['Call 165 for advice. If you have already lost money, call 110 to report it.', '打 165 諮詢。已經被騙，請打 110 報案。']], src: ['p165'] },
  { id: 'quake', cat: 'safe', icon: '🌀', high: 0, t: ['Earthquakes and typhoons', '地震與颱風'], s: ['Both happen here. Prepare once.', '兩者都會發生，先準備好。'], steps: [
    ['In an earthquake: drop, cover your head, and hold on. Do not use the lift.', '地震時：趴下、掩護頭部、穩住，不要搭電梯。'],
    ['Before a typhoon: buy water and food, charge your phone and bring things in from the balcony.', '颱風前：準備水和食物、手機充飽、陽台物品收進來。'],
    ['During a typhoon, stay away from rivers, mountains and the sea.', '颱風期間遠離河邊、山區和海邊。'],
    ['Cities announce typhoon days off. Check your school’s notice too.', '停班停課由各縣市公布，也要看學校公告。']], src: ['cwa'] },
  { id: 'daily', cat: 'home', icon: '🗑️', high: 0, t: ['Rubbish and receipts', '垃圾與發票'], s: ['Two small habits that save trouble.', '兩個省麻煩的小習慣。'], steps: [
    ['Rubbish rules differ by city. Ask your landlord which bags to use and when the truck comes.', '各縣市規定不同，問房東用什麼袋子、垃圾車幾點來。'],
    ['Many trucks play music. When you hear it, take your rubbish down.', '垃圾車多半會放音樂，聽到就拿下樓。'],
    ['Keep your shop receipts. Uniform invoices are also entries in a government prize draw.', '保留統一發票，可以對獎。']], src: ['invoice'] }
];
const CATS = { papers: ['Papers', '證件'], home: ['Home', '居住'], move: ['Getting around', '交通'], money: ['Phone and money', '手機與金錢'], health: ['Health', '健康'], work: ['Work', '工作'], safe: ['Safety', '安全'] };
// group: 1 first days, 2 first two weeks, 3 within 30 days, 4 later
const TASKS = [
  ['t1', 1, 'card', ['Buy an EasyCard', '買悠遊卡']], ['t2', 1, 'sim', ['Get a phone number', '辦手機門號']], ['t3', 1, null, ['Save your address in Chinese on your phone', '把中文地址存在手機裡']], ['t4', 1, null, ['Visit your school’s international office', '去學校國際處報到']],
  ['t5', 2, 'arc', ['Apply for your ARC', '申請居留證']], ['t6', 2, 'rent', ['Check your rental contract', '確認租屋契約']], ['t7', 2, 'daily', ['Ask how rubbish works in your building', '問清楚怎麼倒垃圾']], ['t8', 2, 'nhi', ['Check what insurance you have now', '確認目前的保險']],
  ['t9', 3, 'bank', ['Open a bank account', '銀行開戶']], ['t10', 3, 'scam', ['Learn the common scams', '認識常見詐騙']], ['t11', 3, 'quake', ['Prepare for earthquakes and typhoons', '做好地震和颱風準備']],
  ['t12', 4, 'work', ['Get a work permit before any job', '打工前先申請工作許可']], ['t13', 4, 'nhi', ['Join NHI after six months', '滿 6 個月加入健保']]
];
const HELP = [
  ['110', ['Police', '警察'], ['Crime, danger, traffic accidents', '犯罪、危險、交通事故']], ['119', ['Ambulance and fire', '救護車、消防'], ['Medical emergency, fire, rescue', '急救、火災、救援']],
  ['1990', ['Foreigners in Taiwan hotline', '外來人士諮詢熱線'], ['Visas, residence and daily life. Chinese, English and Japanese', '簽證、居留和生活問題，中英日語']], ['1955', ['Labour hotline', '勞工諮詢專線'], ['Pay, contracts, unfair treatment. 24 hours', '薪資、契約、不當對待，24 小時']],
  ['165', ['Anti-fraud hotline', '反詐騙專線'], ['Ask if something is a scam. Mostly in Chinese', '詢問是否為詐騙，以中文為主']], ['113', ['Protection hotline', '保護專線'], ['Domestic violence and sexual assault', '家暴與性侵害']]
];
const PHRASES = [
  ['basic', '你好', 'Nǐ hǎo', 'Hello'], ['basic', '謝謝', 'Xièxie', 'Thank you'], ['basic', '不好意思', 'Bù hǎoyìsi', 'Excuse me / sorry'], ['basic', '我聽不懂', 'Wǒ tīng bù dǒng', 'I don’t understand'], ['basic', '請說慢一點', 'Qǐng shuō màn yìdiǎn', 'Please speak slowly'], ['basic', '你會說英文嗎？', 'Nǐ huì shuō Yīngwén ma?', 'Do you speak English?'], ['basic', '可以寫下來嗎？', 'Kěyǐ xiě xiàlái ma?', 'Can you write it down?'], ['basic', '廁所在哪裡？', 'Cèsuǒ zài nǎlǐ?', 'Where is the toilet?'],
  ['food', '我要這個', 'Wǒ yào zhège', 'I want this one'], ['food', '內用', 'Nèiyòng', 'Eat here'], ['food', '外帶', 'Wàidài', 'Takeaway'], ['food', '不要辣', 'Bú yào là', 'Not spicy'], ['food', '我不吃牛肉', 'Wǒ bù chī niúròu', 'I don’t eat beef'], ['food', '我不吃豬肉', 'Wǒ bù chī zhūròu', 'I don’t eat pork'], ['food', '我吃素', 'Wǒ chī sù', 'I’m vegetarian'], ['food', '我對花生過敏', 'Wǒ duì huāshēng guòmǐn', 'I’m allergic to peanuts'], ['food', '半糖少冰', 'Bàntáng shǎobīng', 'Half sugar, less ice'],
  ['shop', '多少錢？', 'Duōshǎo qián?', 'How much is it?'], ['shop', '可以刷卡嗎？', 'Kěyǐ shuākǎ ma?', 'Can I pay by card?'], ['shop', '不用袋子', 'Bú yòng dàizi', 'No bag, thanks'], ['shop', '請給我收據', 'Qǐng gěi wǒ shōujù', 'A receipt, please'],
  ['move', '我要買悠遊卡', 'Wǒ yào mǎi Yōuyóukǎ', 'I’d like to buy an EasyCard'], ['move', '我要加值五百元', 'Wǒ yào jiāzhí wǔbǎi yuán', 'Please add NT$500'], ['move', '請到這個地址', 'Qǐng dào zhège dìzhǐ', 'To this address, please'], ['move', '這班車有到台大嗎？', 'Zhè bān chē yǒu dào Táidà ma?', 'Does this bus go to NTU?'], ['move', '我要下車', 'Wǒ yào xià chē', 'I want to get off'],
  ['home', '房租多少？', 'Fángzū duōshǎo?', 'How much is the rent?'], ['home', '押金是幾個月？', 'Yājīn shì jǐ ge yuè?', 'How many months is the deposit?'], ['home', '電費怎麼算？', 'Diànfèi zěnme suàn?', 'How is electricity charged?'], ['home', '垃圾車幾點來？', 'Lèsè chē jǐ diǎn lái?', 'What time does the rubbish truck come?'], ['home', '冷氣壞了', 'Lěngqì huài le', 'The air conditioner is broken'],
  ['office', '我要申請居留證', 'Wǒ yào shēnqǐng jūliúzhèng', 'I want to apply for an ARC'], ['office', '我要開戶', 'Wǒ yào kāihù', 'I want to open an account'], ['office', '需要什麼文件？', 'Xūyào shénme wénjiàn?', 'What documents do I need?'], ['office', '我是學生', 'Wǒ shì xuéshēng', 'I’m a student'],
  ['help', '救命！', 'Jiùmìng!', 'Help!'], ['help', '請叫救護車', 'Qǐng jiào jiùhùchē', 'Please call an ambulance'], ['help', '我不舒服', 'Wǒ bù shūfú', 'I feel unwell'], ['help', '我發燒了', 'Wǒ fāshāo le', 'I have a fever'], ['help', '我的護照不見了', 'Wǒ de hùzhào bú jiàn le', 'I lost my passport'], ['help', '我需要翻譯', 'Wǒ xūyào fānyì', 'I need an interpreter']
];
const PCATS = { basic: ['Basics', '基本'], food: ['Food', '吃飯'], shop: ['Shopping', '購物'], move: ['Transport', '交通'], home: ['Home', '租屋'], office: ['Offices', '辦事'], help: ['Emergency', '緊急'] };

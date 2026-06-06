/**
 * 未来世界 v3.4 — 英语闯关进阶模块
 * 词汇对决 | 内容包(校区搜索+自动匹配) | 每日挑战 | 配音评分
 */

// ====== 词汇元数据 (音标+释义) ======
const WORD_META = {
    hello: {phonetic:'/həˈloʊ/',meaning:'你好',example:'Hello! How are you?',detail:'最常用的英文问候语，见面时打招呼用。'},
    hi: {phonetic:'/haɪ/',meaning:'嗨',example:'Hi! Nice to meet you.',detail:'比Hello更随意的问候方式。'},
    goodbye: {phonetic:'/ɡʊdˈbaɪ/',meaning:'再见',example:'Goodbye! See you tomorrow.',detail:'礼貌告别用语。'},
    I: {phonetic:'/aɪ/',meaning:'我',example:'I am happy.',detail:'第一人称主语，永远大写。'},
    am: {phonetic:'/æm/',meaning:'是',example:'I am a student.',detail:'be动词，只与I搭配。'},
    red: {phonetic:'/red/',meaning:'红色',example:'The apple is red.',detail:'三原色之一。'},
    green: {phonetic:'/ɡriːn/',meaning:'绿色',example:'The grass is green.',detail:'大自然主色调。'},
    blue: {phonetic:'/bluː/',meaning:'蓝色',example:'The sky is blue.',detail:'天空和海洋的颜色。'},
    yellow: {phonetic:'/ˈjeloʊ/',meaning:'黄色',example:'The sun is yellow.',detail:'阳光的颜色。'},
    white: {phonetic:'/waɪt/',meaning:'白色',example:'Snow is white.',detail:'纯洁的象征。'},
    face: {phonetic:'/feɪs/',meaning:'脸',example:'Wash your face!',detail:'常用词。也可作动词。'},
    ear: {phonetic:'/ɪr/',meaning:'耳朵',example:'Rabbits have long ears.',detail:'注意ear和year发音不同。'},
    eye: {phonetic:'/aɪ/',meaning:'眼睛',example:'She has beautiful eyes.',detail:'与I同音。'},
    nose: {phonetic:'/noʊz/',meaning:'鼻子',example:'Your nose is running!',detail:'和knows同音。'},
    mouth: {phonetic:'/maʊθ/',meaning:'嘴',example:'Open your mouth.',detail:'注意th发音。'},
    cat: {phonetic:'/kæt/',meaning:'猫',example:'I have a cat.',detail:'短元音a。'},
    dog: {phonetic:'/dɔːɡ/',meaning:'狗',example:'The dog is friendly.',detail:'人类好朋友。'},
    duck: {phonetic:'/dʌk/',meaning:'鸭子',example:'Ducks can swim.',detail:'短元音u。'},
    pig: {phonetic:'/pɪɡ/',meaning:'猪',example:'The pig is pink.',detail:'短元音i。十二生肖。'},
    bear: {phonetic:'/ber/',meaning:'熊',example:'Bears love honey.',detail:'与bare同音。'},
    cake: {phonetic:'/keɪk/',meaning:'蛋糕',example:'I made a cake!',detail:'长元音a。'},
    bread: {phonetic:'/bred/',meaning:'面包',example:'I like bread.',detail:'日常主食。'},
    milk: {phonetic:'/mɪlk/',meaning:'牛奶',example:'Drink your milk.',detail:'短元音i。'},
    water: {phonetic:'/ˈwɔːtər/',meaning:'水',example:'I need water.',detail:'最重要。'},
    egg: {phonetic:'/eɡ/',meaning:'鸡蛋',example:'I like eggs.',detail:'短元音e。'},
    one: {phonetic:'/wʌn/',meaning:'一',example:'I have one pen.',detail:'与won同音。'},
    two: {phonetic:'/tuː/',meaning:'二',example:'I have two hands.',detail:'与too/to同音。'},
    three: {phonetic:'/θriː/',meaning:'三',example:'I have three books.',detail:'注意th发音。'},
    four: {phonetic:'/fɔːr/',meaning:'四',example:'Four seasons.',detail:'与for同音。'},
    five: {phonetic:'/faɪv/',meaning:'五',example:'Give me five!',detail:'击掌庆祝。'},
    UK: {phonetic:'/juːˈkeɪ/',meaning:'英国',example:'I am from the UK.',detail:'United Kingdom。'},
    USA: {phonetic:'/juː es ˈeɪ/',meaning:'美国',example:'She is from the USA.',detail:'United States。'},
    China: {phonetic:'/ˈtʃaɪnə/',meaning:'中国',example:'I love China.',detail:'首字母大写。'},
    teacher: {phonetic:'/ˈtiːtʃər/',meaning:'老师',example:'She is my teacher.',detail:'teach + er。'},
    student: {phonetic:'/ˈstuːdnt/',meaning:'学生',example:'I am a student.',detail:'study + ent。'},
    father: {phonetic:'/ˈfɑːðər/',meaning:'爸爸',example:'My father is tall.',detail:'口语Dad。'},
    mother: {phonetic:'/ˈmʌðər/',meaning:'妈妈',example:'My mother cooks well.',detail:'口语Mom。'},
    brother: {phonetic:'/ˈbrʌðər/',meaning:'兄弟',example:'I have a brother.',detail:'注意th发音。'},
    sister: {phonetic:'/ˈsɪstər/',meaning:'姐妹',example:'My sister is cute.',detail:'注意发音。'},
    family: {phonetic:'/ˈfæməli/',meaning:'家庭',example:'I love my family.',detail:'family name=姓氏。'},
    tall: {phonetic:'/tɔːl/',meaning:'高的',example:'He is very tall.',detail:'形容身高。'},
    short: {phonetic:'/ʃɔːrt/',meaning:'矮的/短的',example:'She is short.',detail:'反义词tall。'},
    thin: {phonetic:'/θɪn/',meaning:'瘦的',example:'The cat is thin.',detail:'注意th发音。'},
    fat: {phonetic:'/fæt/',meaning:'胖的',example:'The cat is fat.',detail:'短元音a。'},
    long: {phonetic:'/lɔːŋ/',meaning:'长的',example:'She has long hair.',detail:'反义词short。'},
    in: {phonetic:'/ɪn/',meaning:'在…里面',example:'The book is in the bag.',detail:'方位介词。'},
    on: {phonetic:'/ɑːn/',meaning:'在…上面',example:'The book is on the desk.',detail:'有接触的上面。'},
    under: {phonetic:'/ˈʌndər/',meaning:'在…下面',example:'The cat is under the table.',detail:'正下方。'},
    chair: {phonetic:'/tʃer/',meaning:'椅子',example:'Sit on the chair.',detail:'也可表示主席。'},
    desk: {phonetic:'/desk/',meaning:'书桌',example:'Clean your desk.',detail:'有抽屉的桌子。'},
    apple: {phonetic:'/ˈæpəl/',meaning:'苹果',example:'An apple a day keeps the doctor away.',detail:'著名谚语。'},
    banana: {phonetic:'/bəˈnænə/',meaning:'香蕉',example:'Monkeys love bananas.',detail:'三个a各不同。'},
    orange: {phonetic:'/ˈɔːrɪndʒ/',meaning:'橙子',example:'Orange juice is tasty.',detail:'也是颜色名。'},
    grape: {phonetic:'/ɡreɪp/',meaning:'葡萄',example:'Grapes are sweet.',detail:'长元音a。'},
    pear: {phonetic:'/per/',meaning:'梨',example:'This pear is juicy.',detail:'与pair同音。'},
    eleven: {phonetic:'/ɪˈlevən/',meaning:'十一',detail:'重音在第二个音节。'},
    twelve: {phonetic:'/twelv/',meaning:'十二',detail:'注意v不发音为/f/。'},
    thirteen: {phonetic:'/θɜːrˈtiːn/',meaning:'十三',detail:'teen表示10+。'},
    fourteen: {phonetic:'/fɔːrˈtiːn/',meaning:'十四',detail:'four + teen。'},
    fifteen: {phonetic:'/fɪfˈtiːn/',meaning:'十五',detail:'five变fif。'},
    classroom: {phonetic:'/ˈklæsruːm/',meaning:'教室',detail:'class+room。'},
    window: {phonetic:'/ˈwɪndoʊ/',meaning:'窗户',detail:'open the window。'},
    door: {phonetic:'/dɔːr/',meaning:'门',detail:'open the door。'},
    picture: {phonetic:'/ˈpɪktʃər/',meaning:'图片',detail:'也可表示照片。'},
    light: {phonetic:'/laɪt/',meaning:'灯/光',detail:'turn on the light。'},
    schoolbag: {phonetic:'/ˈskuːlbæɡ/',meaning:'书包',detail:'school+bag。'},
    maths: {phonetic:'/mæθs/',meaning:'数学',detail:'英式写法，美式math。'},
    English: {phonetic:'/ˈɪŋɡlɪʃ/',meaning:'英语',detail:'首字母大写。'},
    Chinese: {phonetic:'/tʃaɪˈniːz/',meaning:'中文/中国人',detail:'单复数同形。'},
    storybook: {phonetic:'/ˈstɔːribʊk/',meaning:'故事书',detail:'story+book。'},
    strong: {phonetic:'/strɔːŋ/',meaning:'强壮的',detail:'反义词weak。'},
    quiet: {phonetic:'/ˈkwaɪət/',meaning:'安静的',detail:'与quite区分。'},
    friendly: {phonetic:'/ˈfrendli/',meaning:'友好的',detail:'friend+ly。'},
    hair: {phonetic:'/her/',meaning:'头发',detail:'不可数。'},
    shoe: {phonetic:'/ʃuː/',meaning:'鞋子',detail:'a pair of shoes。'},
    bedroom: {phonetic:'/ˈbedruːm/',meaning:'卧室',detail:'bed+room。'},
    kitchen: {phonetic:'/ˈkɪtʃɪn/',meaning:'厨房',detail:'t不发音。'},
    bathroom: {phonetic:'/ˈbæθruːm/',meaning:'浴室',detail:'bath+room。'},
    living: {phonetic:'/ˈlɪvɪŋ/',meaning:'起居室',detail:'living room简写。'},
    study: {phonetic:'/ˈstʌdi/',meaning:'书房',detail:'也作动词研究。'},
    chicken: {phonetic:'/ˈtʃɪkɪn/',meaning:'鸡肉',detail:'fried chicken=炸鸡。'},
    rice: {phonetic:'/raɪs/',meaning:'米饭',detail:'不可数。'},
    noodles: {phonetic:'/ˈnuːdlz/',meaning:'面条',detail:'常用复数。'},
    soup: {phonetic:'/suːp/',meaning:'汤',detail:'eat soup。'},
    vegetable: {phonetic:'/ˈvedʒtəbəl/',meaning:'蔬菜',detail:'口语简写veg。'},
    parents: {phonetic:'/ˈperənts/',meaning:'父母',detail:'常用复数。'},
    uncle: {phonetic:'/ˈʌŋkəl/',meaning:'叔叔',detail:'爸爸或妈妈兄弟。'},
    aunt: {phonetic:'/ænt/',meaning:'阿姨',detail:'与ant(蚂蚁)同音。'},
    cousin: {phonetic:'/ˈkʌzən/',meaning:'表/堂兄弟姐妹',detail:'英语不分表堂。'},
    baby: {phonetic:'/ˈbeɪbi/',meaning:'婴儿',detail:'长元音a。'},
};

// ====== 全国校区数据库 ======
// 格式: { name, district, version(默认教材) }
const DEPRECATED_SCHOOL_LIST = [
    // 北京
    {n:'北京市海淀区中关村第一小学',d:'北京市海淀区',v:'人教版PEP'},
    {n:'北京市海淀区中关村第二小学',d:'北京市海淀区',v:'人教版PEP'},
    {n:'北京市海淀区中关村第三小学',d:'北京市海淀区',v:'人教版PEP'},
    {n:'北京市海淀区实验小学',d:'北京市海淀区',v:'人教版PEP'},
    {n:'北京市海淀区五一小学',d:'北京市海淀区',v:'人教版PEP'},
    {n:'北京第一实验小学',d:'北京市西城区',v:'人教版PEP'},
    {n:'北京第二实验小学',d:'北京市西城区',v:'人教版PEP'},
    {n:'北京市西城区育民小学',d:'北京市西城区',v:'人教版PEP'},
    {n:'北京市西城区黄城根小学',d:'北京市西城区',v:'人教版PEP'},
    {n:'北京市东城区史家胡同小学',d:'北京市东城区',v:'人教版PEP'},
    {n:'北京市东城区府学胡同小学',d:'北京市东城区',v:'人教版PEP'},
    {n:'北京市朝阳区实验小学',d:'北京市朝阳区',v:'人教版PEP'},
    {n:'北京市朝阳区芳草地国际学校',d:'北京市朝阳区',v:'外研版'},
    {n:'北京大学附属小学',d:'北京市海淀区',v:'人教版PEP'},
    {n:'清华大学附属小学',d:'北京市海淀区',v:'人教版PEP'},
    // 上海
    {n:'上海市实验小学',d:'上海市黄浦区',v:'牛津版'},
    {n:'上海市徐汇区高安路第一小学',d:'上海市徐汇区',v:'牛津版'},
    {n:'上海市徐汇区汇师小学',d:'上海市徐汇区',v:'牛津版'},
    {n:'上海市浦东新区明珠小学',d:'上海市浦东新区',v:'牛津版'},
    {n:'上海市浦东新区福山外国语小学',d:'上海市浦东新区',v:'牛津版'},
    {n:'上海市杨浦区打虎山路第一小学',d:'上海市杨浦区',v:'牛津版'},
    {n:'上海市静安区第一中心小学',d:'上海市静安区',v:'牛津版'},
    {n:'上海世界外国语小学',d:'上海市徐汇区',v:'牛津版'},
    {n:'华东师范大学附属小学',d:'上海市普陀区',v:'牛津版'},
    // 广州
    {n:'广州市越秀区东风东路小学',d:'广州市越秀区',v:'人教版PEP'},
    {n:'广州市越秀区文德路小学',d:'广州市越秀区',v:'人教版PEP'},
    {n:'广州市天河区华阳小学',d:'广州市天河区',v:'人教版PEP'},
    {n:'广州市天河区体育东路小学',d:'广州市天河区',v:'人教版PEP'},
    {n:'广州市海珠区实验小学',d:'广州市海珠区',v:'人教版PEP'},
    {n:'广州市荔湾区沙面小学',d:'广州市荔湾区',v:'人教版PEP'},
    {n:'华南师范大学附属小学',d:'广州市天河区',v:'人教版PEP'},
    // 深圳
    {n:'深圳实验学校小学部',d:'深圳市福田区',v:'外研版'},
    {n:'深圳市南山区育才第一小学',d:'深圳市南山区',v:'外研版'},
    {n:'深圳市福田区荔园小学',d:'深圳市福田区',v:'外研版'},
    {n:'深圳市罗湖区螺岭外国语实验学校',d:'深圳市罗湖区',v:'外研版'},
    {n:'深圳市宝安区宝安小学',d:'深圳市宝安区',v:'外研版'},
    {n:'深圳市南山区南山外国语学校',d:'深圳市南山区',v:'外研版'},
    // 杭州
    {n:'杭州市学军小学',d:'杭州市西湖区',v:'人教版PEP'},
    {n:'杭州市天长小学',d:'杭州市上城区',v:'人教版PEP'},
    {n:'杭州市胜利小学',d:'杭州市上城区',v:'人教版PEP'},
    {n:'杭州市求是小学',d:'杭州市西湖区',v:'人教版PEP'},
    {n:'杭州市安吉路实验学校小学部',d:'杭州市拱墅区',v:'人教版PEP'},
    // 成都
    {n:'成都市龙江路小学',d:'成都市武侯区',v:'人教版PEP'},
    {n:'成都市泡桐树小学',d:'成都市青羊区',v:'人教版PEP'},
    {n:'成都市实验小学',d:'成都市青羊区',v:'人教版PEP'},
    {n:'成都市盐道街小学',d:'成都市锦江区',v:'人教版PEP'},
    {n:'成都师范附属小学',d:'成都市锦江区',v:'人教版PEP'},
    // 重庆
    {n:'重庆市巴蜀小学',d:'重庆市渝中区',v:'人教版PEP'},
    {n:'重庆市人民小学',d:'重庆市渝中区',v:'人教版PEP'},
    {n:'重庆市树人小学',d:'重庆市沙坪坝区',v:'人教版PEP'},
    {n:'重庆市谢家湾小学',d:'重庆市九龙坡区',v:'人教版PEP'},
    // 武汉
    {n:'武汉小学',d:'武汉市武昌区',v:'外研版'},
    {n:'武汉市育才小学',d:'武汉市江岸区',v:'外研版'},
    {n:'武汉市崇仁路小学',d:'武汉市硚口区',v:'外研版'},
    {n:'华中师范大学附属小学',d:'武汉市洪山区',v:'外研版'},
    // 南京
    {n:'南京市琅琊路小学',d:'南京市鼓楼区',v:'牛津版'},
    {n:'南京市力学小学',d:'南京市鼓楼区',v:'牛津版'},
    {n:'南京市北京东路小学',d:'南京市玄武区',v:'牛津版'},
    {n:'南京师范大学附属小学',d:'南京市玄武区',v:'牛津版'},
    {n:'南京市长江路小学',d:'南京市玄武区',v:'牛津版'},
    // 长沙
    {n:'长沙市实验小学',d:'长沙市岳麓区',v:'人教版PEP'},
    {n:'长沙市育英小学',d:'长沙市芙蓉区',v:'人教版PEP'},
    {n:'长沙市枫树山小学',d:'长沙市雨花区',v:'人教版PEP'},
    {n:'湖南师范大学附属小学',d:'长沙市岳麓区',v:'人教版PEP'},
    // 其他重点城市
    {n:'天津实验小学',d:'天津市和平区',v:'人教版PEP'},
    {n:'天津市和平区岳阳道小学',d:'天津市和平区',v:'人教版PEP'},
    {n:'苏州工业园区星海小学',d:'苏州市工业园区',v:'牛津版'},
    {n:'苏州市实验小学',d:'苏州市姑苏区',v:'牛津版'},
    {n:'西安市大雁塔小学',d:'西安市雁塔区',v:'人教版PEP'},
    {n:'西安市高新第一小学',d:'西安市高新区',v:'人教版PEP'},
    {n:'郑州市纬五路第一小学',d:'郑州市金水区',v:'人教版PEP'},
    {n:'河南省实验小学',d:'郑州市金水区',v:'人教版PEP'},
    {n:'济南市经五路小学',d:'济南市市中区',v:'人教版PEP'},
    {n:'青岛市实验小学',d:'青岛市市南区',v:'人教版PEP'},
    {n:'福州实验小学',d:'福州市鼓楼区',v:'人教版PEP'},
    {n:'福州市乌山小学',d:'福州市鼓楼区',v:'人教版PEP'},
    {n:'厦门实验小学',d:'厦门市思明区',v:'人教版PEP'},
    {n:'合肥市南门小学',d:'合肥市庐阳区',v:'人教版PEP'},
    {n:'中国科学技术大学附属小学',d:'合肥市包河区',v:'人教版PEP'},
    {n:'昆明市中华小学',d:'昆明市五华区',v:'人教版PEP'},
    {n:'贵阳市实验小学',d:'贵阳市云岩区',v:'人教版PEP'},
    {n:'南宁市天桃实验学校小学部',d:'南宁市青秀区',v:'人教版PEP'},
    {n:'哈尔滨市继红小学',d:'哈尔滨市南岗区',v:'人教版PEP'},
    {n:'哈尔滨市花园小学',d:'哈尔滨市南岗区',v:'人教版PEP'},
    {n:'沈阳市和平区和平大街第一小学',d:'沈阳市和平区',v:'人教版PEP'},
    {n:'长春市东北师范大学附属小学',d:'长春市南关区',v:'人教版PEP'},
    {n:'兰州市实验小学',d:'兰州市城关区',v:'人教版PEP'},
    {n:'太原市五一路小学',d:'太原市杏花岭区',v:'人教版PEP'},
    {n:'乌鲁木齐市第一小学',d:'乌鲁木齐市天山区',v:'人教版PEP'},
];

// ====== 内容包数据库 ======
const SCHOOL_DB = {
    '人教版PEP': {
        '阶段1':{上册:[{unit:'Unit 1 School',words:['hello','hi','teacher','book','bag']},],下册:[{unit:'Unit 1 Toys',words:['ball','doll','car','kite','toy']},]},
        '阶段2':{上册:[{unit:'Unit 1 My Day',words:['morning','afternoon','evening','breakfast','lunch']},],下册:[{unit:'Unit 1 Animals',words:['cat','dog','duck','pig','bear']},]},
        '阶段3':{上册:[{unit:'Unit 1 Hello!',words:['hello','hi','goodbye','I','am']},{unit:'Unit 2 Colours',words:['red','green','blue','yellow','white']},{unit:'Unit 3 Look at Me',words:['face','ear','eye','nose','mouth']},{unit:'Unit 4 We Love Animals',words:['cat','dog','duck','pig','bear']},{unit:'Unit 5 Food',words:['cake','bread','milk','water','egg']},{unit:'Unit 6 Happy Birthday',words:['one','two','three','four','five']}],下册:[{unit:'Unit 1 Welcome Back',words:['UK','USA','China','teacher','student']},{unit:'Unit 2 My Family',words:['father','mother','brother','sister','family']},{unit:'Unit 3 Animals',words:['tall','short','thin','fat','long']},{unit:'Unit 4 Where',words:['in','on','under','chair','desk']},{unit:'Unit 5 Fruit',words:['apple','banana','orange','grape','pear']},{unit:'Unit 6 Numbers',words:['eleven','twelve','thirteen','fourteen','fifteen']}]},
        '阶段4':{上册:[{unit:'Unit 1 My Classroom',words:['classroom','window','door','picture','light']},{unit:'Unit 2 My Schoolbag',words:['schoolbag','maths','English','Chinese','storybook']},{unit:'Unit 3 My Friends',words:['strong','quiet','friendly','hair','shoe']},{unit:'Unit 4 My Home',words:['bedroom','kitchen','bathroom','living','study']},{unit:'Unit 5 Dinner',words:['chicken','rice','noodles','soup','vegetable']},{unit:'Unit 6 Family',words:['parents','uncle','aunt','cousin','baby']}],下册:[{unit:'Unit 1 School',words:['playground','garden','library','office','canteen']},{unit:'Unit 2 Time',words:['morning','evening','breakfast','lunch','dinner']},{unit:'Unit 3 Weather',words:['sunny','rainy','cloudy','windy','snowy']},{unit:'Unit 4 Clothes',words:['coat','shirt','skirt','dress','hat']},{unit:'Unit 5 Shopping',words:['cheap','expensive','pretty','size','colour']},{unit:'Unit 6 Farm',words:['horse','sheep','cow','hen','goat']}]},
        '阶段5':{上册:[{unit:'Unit 1 Teachers',words:['kind','strict','funny','young','old']},],下册:[{unit:'Unit 1 Seasons',words:['spring','summer','autumn','winter','season']},]},
        '阶段6':{上册:[{unit:'Unit 1 Directions',words:['north','south','east','west','museum']},],下册:[{unit:'Unit 1 Holidays',words:['travel','hotel','museum','ticket','souvenir']},]},
    },
    '外研版': {
        '阶段3':{上册:[{unit:'M1 Greetings',words:['hello','hi','goodbye','morning','afternoon']},{unit:'M2 Colours',words:['red','yellow','blue','green','black']},{unit:'M3 Body',words:['head','hand','leg','foot','arm']},{unit:'M4 Animals',words:['dog','cat','bird','fish','monkey']},{unit:'M5 Food',words:['rice','meat','fish','milk','juice']},{unit:'M6 Numbers',words:['one','two','three','four','five']}],下册:[{unit:'M1 School',words:['school','teacher','classroom','desk','chair']},{unit:'M2 Family',words:['father','mother','brother','sister','grandma']},{unit:'M3 Zoo',words:['lion','tiger','elephant','panda','zebra']},{unit:'M4 Clothes',words:['hat','T-shirt','dress','shoes','socks']},{unit:'M5 Games',words:['football','basketball','swimming','running','jumping']},{unit:'M6 Weather',words:['sunny','hot','cold','rainy','windy']},]},
        '阶段4':{上册:[{unit:'M1 Friends',words:['tall','short','strong','quiet','friendly']},],下册:[{unit:'M1 Cities',words:['big','small','clean','dirty','beautiful']},]},
    },
    '牛津版': {
        '阶段3':{上册:[{unit:'M1U1 Hello',words:['hello','hi','morning','afternoon','goodbye']},{unit:'M1U2 Friends',words:['boy','girl','friend','name','nice']},{unit:'M2U1 My Body',words:['head','shoulder','knee','toe','face']},{unit:'M2U2 Colours',words:['red','green','blue','yellow','white']},{unit:'M3U1 Animals',words:['cat','dog','rabbit','fish','mouse']},{unit:'M3U2 Food',words:['apple','banana','orange','cake','juice']},],下册:[{unit:'M1U1 Toys',words:['ball','doll','bike','kite','robot']},{unit:'M1U2 Shapes',words:['circle','square','triangle','star','heart']},{unit:'M2U1 Family',words:['father','mother','sister','brother','baby']},{unit:'M2U2 House',words:['bedroom','kitchen','bathroom','sofa','table']},{unit:'M3U1 Clothes',words:['shirt','dress','shorts','hat','shoes']},{unit:'M3U2 Seasons',words:['spring','summer','autumn','winter','cold']},]},
        '阶段4':{上册:[{unit:'M1U1 School',words:['school','library','playground','classroom','office']},],下册:[{unit:'M1U1 Sports',words:['football','basketball','swimming','running','skating']},]},
    },
};

// ====== 内容包选择弹窗 (校区搜索+自动匹配) ======
function loadSchoolWords() {
    showModal(`
        <div class="modal-title">📦 选择内容包</div>

        <!-- 校区搜索 -->
        <div style="margin-bottom:12px">
            <label style="font-size:12px;color:var(--text-tertiary)">🔍 搜索你的校区</label>
            <div style="position:relative;margin-top:6px">
                <input type="text" id="schoolInput" placeholder="输入校区名称关键词，如：中关村、明珠…"
                    autocomplete="off"
                    style="width:100%;padding:10px 34px 10px 10px;background:var(--bg-elevated);border:0.5px solid var(--border);border-radius:8px 8px 0 0;color:var(--text);font-size:14px"
                    oninput="searchSchools(this.value)"
                    onfocus="searchSchools(this.value)">
                <span id="schoolSearchIcon" style="position:absolute;right:10px;top:10px">🔍</span>
                <div id="schoolDropdown" style="display:none;max-height:200px;overflow-y:auto;background:var(--bg-card);border:0.5px solid var(--border);border-top:none;border-radius:0 0 8px 8px"></div>
            </div>
            <input type="hidden" id="schoolName" value="">
        </div>

        <!-- 教材版本(自动匹配+可选) -->
        <div style="margin-bottom:12px">
            <label style="font-size:12px;color:var(--text-tertiary)">📚 教材版本 <span style="color:var(--accent);font-size:10px" id="autoTag"></span></label>
            <select id="bookVersion" style="width:100%;margin-top:6px;padding:10px;background:var(--bg-elevated);border:0.5px solid var(--border);border-radius:8px;color:var(--text);font-size:14px" onchange="onVersionManual()">
                <option value="">请选择版本</option>
                <option value="人教版PEP">人教版PEP</option>
                <option value="外研版">外研版</option>
                <option value="牛津版">牛津版</option>
                <option value="北师大版">北师大版 (即将上线)</option>
            </select>
        </div>

        <!-- 阶段 -->
        <div style="margin-bottom:12px">
            <label style="font-size:12px;color:var(--text-tertiary)">🎯 阶段</label>
            <select id="bookGrade" style="width:100%;margin-top:6px;padding:10px;background:var(--bg-elevated);border:0.5px solid var(--border);border-radius:8px;color:var(--text);font-size:14px">
                <option value="">请选择阶段</option>
                <option>阶段1</option><option>阶段2</option>
                <option>阶段3</option><option>阶段4</option>
                <option>阶段5</option><option>阶段6</option>
            </select>
        </div>

        <!-- 上下篇 -->
        <div style="margin-bottom:20px">
            <label style="font-size:12px;color:var(--text-tertiary)">📖 上下篇</label>
            <div style="display:flex;gap:8px;margin-top:6px" id="semesterBtns">
                <button class="btn-secondary sem-btn" style="flex:1" onclick="selectSemester('上册',this)">📗 上篇</button>
                <button class="btn-secondary sem-btn" style="flex:1" onclick="selectSemester('下册',this)">📘 下篇</button>
            </div>
        </div>

        <button class="btn-primary" style="width:100%" onclick="confirmSchool()">✅ 确认并查看详情</button>
        <div style="font-size:11px;color:var(--text-tertiary);text-align:center;margin-top:8px">
            💡 输入校区后自动匹配教材版本，也可手动调整
        </div>
    `);
}

// ====== 校区搜索 ======
function searchSchools(query) {
    const dropdown = document.getElementById('schoolDropdown');
    if (!dropdown) return;
    
    const q = (query||'').trim().toLowerCase();
    if (!q) {
        dropdown.style.display = 'none';
        return;
    }

    // 模糊匹配：校区名包含任意关键词
    const keywords = q.split(/\s+/);
    const matches = DEPRECATED_SCHOOL_LIST.filter(s => 
        keywords.every(k => s.n.toLowerCase().includes(k) || s.d.toLowerCase().includes(k))
    ).slice(0, 8); // 最多8条

    if (matches.length === 0) {
        dropdown.innerHTML = '<div style="padding:12px;font-size:12px;color:var(--text-tertiary);text-align:center">😕 未找到匹配校区，可直接输入完整名称</div>';
        dropdown.style.display = 'block';
        return;
    }

    dropdown.innerHTML = matches.map(s => `
        <div class="school-option" onclick="selectSchool('${escapeHtml(s.n.replace(/'/g,"\\'"))}','${escapeHtml(s.v)}')"
            style="padding:10px 12px;cursor:pointer;border-bottom:0.5px solid var(--border);transition:background 0.1s">
            <div style="font-size:13px;font-weight:600">${escapeHtml(s.n)}</div>
            <div style="font-size:10px;color:var(--text-tertiary)">${escapeHtml(s.d)} · 默认教材：${escapeHtml(s.v)}</div>
        </div>`).join('') + 
        '<div style="padding:8px;font-size:10px;color:var(--text-tertiary);text-align:center">共 ' + DEPRECATED_SCHOOL_LIST.filter(s => keywords.every(k => s.n.toLowerCase().includes(k) || s.d.toLowerCase().includes(k))).length + ' 所匹配校区</div>';

    dropdown.style.display = 'block';
}

// 选择校区 → 填入名称 + 自动匹配教材
function selectSchool(name, version) {
    const input = document.getElementById('schoolInput');
    const hidden = document.getElementById('schoolName');
    const versionSelect = document.getElementById('bookVersion');
    const autoTag = document.getElementById('autoTag');
    const dropdown = document.getElementById('schoolDropdown');

    if (input) input.value = name;
    if (hidden) hidden.value = name;
    
    // 自动匹配教材版本
    if (versionSelect) {
        // 查找匹配的option
        Array.from(versionSelect.options).forEach(opt => {
            if (opt.value === version) {
                versionSelect.value = version;
                // 高亮自动匹配
                versionSelect.style.borderColor = 'var(--accent)';
                versionSelect.style.boxShadow = '0 0 0 2px rgba(254,44,85,0.15)';
            }
        });
    }
    if (autoTag) {
        autoTag.textContent = '(已自动匹配)';
        autoTag.style.display = 'inline';
    }
    
    if (dropdown) dropdown.style.display = 'none';
    window._autoMatched = true;
}

// 手动修改教材 → 去掉自动标记
function onVersionManual() {
    const autoTag = document.getElementById('autoTag');
    if (autoTag) autoTag.style.display = 'none';
    const versionSelect = document.getElementById('bookVersion');
    if (versionSelect) { versionSelect.style.borderColor = 'var(--border)'; versionSelect.style.boxShadow = 'none'; }
    window._autoMatched = false;
}

// ====== 上下篇选择 ======
function selectSemester(sem, btn) {
    window._selectedSemester = sem;
    document.querySelectorAll('.sem-btn').forEach(b => {
        b.style.background = 'var(--bg-elevated)';
        b.style.color = 'var(--text-secondary)';
    });
    if (btn) { btn.style.background = 'var(--accent)'; btn.style.color = '#fff'; }
}

// ====== 确认 → 进入详情页 ======
function confirmSchool() {
    const name = (document.getElementById('schoolName')?.value || document.getElementById('schoolInput')?.value || '人教版PEP').trim();
    const version = document.getElementById('bookVersion')?.value;
    const grade = document.getElementById('bookGrade')?.value;
    const sem = window._selectedSemester;

    if (!version || !grade || !sem) {
        showToast('请完整选择校区、教材版本和阶段');
        return;
    }

    const gradeData = SCHOOL_DB[version]?.[grade]?.[sem];
    if (!gradeData) {
        showToast('该教材内容暂未收录，请用CSV导入');
        closeModal();
        return;
    }

    const info = { name: name || version, version, grade, sem, units: gradeData };
    window._contentPack = info;

    closeModal();
    renderContentPack(info);
}

// ====== 内容包详情页 ======
function renderContentPack(info) {
    const content = $('pageContent');
    if (!content) return;

    window._expandedUnits = window._expandedUnits || {};

    const totalWords = info.units.reduce((sum,u) => sum + u.words.length, 0);

    content.innerHTML = `
        <div class="page-header" style="position:sticky;top:0;z-index:10;background:var(--bg);padding:14px 16px;display:flex;align-items:center;border-bottom:0.5px solid var(--border);margin:0">
            <button class="page-back" onclick="backToSchoolSelect()" style="background:none;border:none;color:var(--text);font-size:18px;cursor:pointer">← 重选</button>
            <div class="page-title" style="flex:1;text-align:center;font-size:16px;font-weight:700">
                ${escapeHtml(info.version)} · ${escapeHtml(info.grade)} · ${escapeHtml(info.sem)}
            </div>
            <div style="width:56px;font-size:11px;color:var(--text-tertiary);text-align:right">${totalWords}词</div>
        </div>
        <div style="padding:12px 16px 120px">
            <div style="display:flex;gap:6px;align-items:center;margin-bottom:14px;font-size:12px;color:var(--text-secondary);flex-wrap:wrap">
                <span style="background:var(--bg-elevated);padding:2px 10px;border-radius:12px">🏫 ${escapeHtml(info.name)}</span>
                <span style="background:var(--bg-elevated);padding:2px 10px;border-radius:12px">📚 ${escapeHtml(info.version)}</span>
                <span style="background:var(--bg-elevated);padding:2px 10px;border-radius:12px">📖 ${escapeHtml(info.grade)}</span>
                <span style="background:var(--accent);padding:2px 10px;border-radius:12px;color:#fff">${info.sem==='上册'?'📗 上篇':'📘 下篇'}</span>
            </div>

            ${info.units.map((unit,i) => {
                const unitKey = unit.unit + '_' + i;
                const expanded = window._expandedUnits[unitKey] !== false;
                window._expandedUnits[unitKey] = expanded;

                return `
                <div class="unit-card" style="background:var(--bg-card);border-radius:14px;margin-bottom:10px;overflow:hidden">
                    <div class="unit-header" onclick="toggleUnit('${unitKey}', this)" 
                        style="padding:12px 16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;user-select:none">
                        <div>
                            <span style="font-size:14px;font-weight:700">${escapeHtml(unit.unit)}</span>
                            <span style="font-size:11px;color:var(--text-tertiary);margin-left:6px">(${unit.words.length}词)</span>
                        </div>
                        <span class="unit-arrow" style="font-size:12px;transition:transform 0.25s;${expanded?'transform:rotate(180deg)':''}">▼</span>
                    </div>
                    <div class="unit-body" style="${expanded?'':'display:none'};padding:0 10px 10px">
                        <div class="word-grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
                            ${unit.words.map(w => {
                                const meta = WORD_META[w.toLowerCase()] || {phonetic:'',meaning:'待收录'};
                                return `
                                <div class="word-tile" onclick="showWordDetail('${escapeHtml(w)}')"
                                    style="background:var(--bg-elevated);border-radius:10px;padding:8px 6px;text-align:center;cursor:pointer;transition:all 0.15s;border:0.5px solid var(--border)">
                                    <div style="font-size:14px;font-weight:700;margin-bottom:1px">${escapeHtml(w)}</div>
                                    <div style="font-size:10px;color:var(--text-tertiary);margin-bottom:3px">${escapeHtml(meta.phonetic)}</div>
                                    <div style="font-size:11px;color:var(--accent);font-weight:600">${escapeHtml(meta.meaning)}</div>
                                </div>`;
                            }).join('')}
                        </div>
                    </div>
                </div>`;
            }).join('')}

            <div style="text-align:center;margin-top:16px">
                <button class="btn-primary" style="width:100%" onclick="importAllPackWords()">📥 一键加载全部词汇到我的宝库</button>
                <button class="btn-secondary" style="width:100%;margin-top:8px" onclick="backToSchoolSelect()">🔄 重新选择内容包</button>
            </div>
        </div>`;
}

// ====== 展开/收起单元 ======
function toggleUnit(unitKey, headerEl) {
    const body = headerEl.nextElementSibling;
    const arrow = headerEl.querySelector('.unit-arrow');
    const isHidden = body.style.display === 'none';
    body.style.display = isHidden ? 'block' : 'none';
    arrow.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
    window._expandedUnits[unitKey] = isHidden;
}

// ====== 返回重选 ======
function backToSchoolSelect() {
    switchLearnSection('words');
    renderWordsSection();
    setTimeout(() => loadSchoolWords(), 100);
}

// ====== 一键导入 ======
function importAllPackWords() {
    const info = window._contentPack;
    if (!info) return;

    const stageNum = parseInt((info.grade||'').replace('阶段','')) || 1;
    let count = 0;

    info.units.forEach(unit => {
        unit.words.forEach(word => {
            const meta = WORD_META[word.toLowerCase()] || {};
            const exists = Storage.getWords().find(w => w.word.toLowerCase() === word.toLowerCase());
            if (!exists) {
                Storage.addWords([{
                    id: 'pack_'+Date.now()+'_'+word,
                    word: word,
                    phonetic: meta.phonetic || '',
                    meaning: meta.meaning || '待收录',
                    stage: stageNum,
                    level: parseInt((unit.unit||'').match(/(\d+)/)?.[1] || '1')
                }]);
                count++;
            }
        });
    });

    showToast(`✅ 已加载 ${count} 个词汇到你的宝库！`);
}

// ====== 单词详情弹窗 ======
function showWordDetail(word) {
    const meta = WORD_META[word.toLowerCase()];
    if (!meta) { showToast('该词汇暂无详细资料'); return; }

    showModal(`
        <div style="text-align:center;padding:8px 0 16px">
            <div style="font-size:42px;font-weight:800;margin-bottom:4px">${escapeHtml(word)}</div>
            <div style="font-size:16px;color:var(--text-tertiary);margin-bottom:6px">${escapeHtml(meta.phonetic||'')}</div>
            <div style="font-size:22px;color:var(--accent);font-weight:700;margin-bottom:6px">${escapeHtml(meta.meaning||'')}</div>
            <div style="font-size:14px;color:var(--text-secondary);margin-bottom:16px;font-style:italic">
                "${escapeHtml(meta.example||'')}"
            </div>
        </div>
        
        <div style="background:var(--bg-card);border-radius:12px;padding:14px;margin-bottom:12px">
            <div style="font-size:13px;font-weight:700;margin-bottom:8px">📖 详细解释</div>
            <div style="font-size:13px;color:var(--text-secondary);line-height:1.7">${escapeHtml(meta.detail||'暂无详细说明')}</div>
        </div>

        <div style="background:var(--bg-card);border-radius:12px;padding:14px;margin-bottom:12px;text-align:center;cursor:pointer" 
            onclick="showToast('🎬 视频功能开发中，敬请期待！')">
            <div style="font-size:36px;margin-bottom:6px">🎬</div>
            <div style="font-size:13px;font-weight:600">视频讲解</div>
            <div style="font-size:11px;color:var(--text-tertiary)">点击播放该词汇的讲解视频</div>
        </div>

        <div style="display:flex;gap:10px;margin-bottom:12px">
            <div style="flex:1;background:var(--bg-card);border-radius:12px;padding:14px;text-align:center;cursor:pointer"
                onclick="speakWord('${escapeHtml(word)}')">
                <div style="font-size:28px;margin-bottom:4px">🔊</div>
                <div style="font-size:12px;font-weight:600">英式发音</div>
            </div>
            <div style="flex:1;background:var(--bg-card);border-radius:12px;padding:14px;text-align:center;cursor:pointer"
                onclick="showToast('🎙️ 真人发音功能开发中')">
                <div style="font-size:28px;margin-bottom:4px">🎙️</div>
                <div style="font-size:12px;font-weight:600">真人发音</div>
            </div>
        </div>

        <div style="display:flex;gap:10px;margin-bottom:8px">
            <button class="btn-secondary" style="flex:1" onclick="addWordToMyList('${escapeHtml(word)}')">⭐ 收藏</button>
            <button class="btn-primary" style="flex:1" onclick="closeModal()">✅ 已了解</button>
        </div>
        <div style="font-size:11px;color:var(--text-tertiary);text-align:center">
            💡 在"内容包详情"中可浏览所有单元词汇
        </div>
    `);
}

function addWordToMyList(word) {
    const meta = WORD_META[word.toLowerCase()];
    const exists = Storage.getWords().find(w => w.word.toLowerCase() === word.toLowerCase());
    if (!exists && meta) {
        Storage.addWords([{id:'fav_'+Date.now()+'_'+word,word:word,phonetic:meta.phonetic||'',meaning:meta.meaning||'',stage:1,level:1}]);
        showToast(`⭐ 「${word}」已加入你的词汇宝库`);
    } else if (exists) {
        showToast('该词汇已在宝库中');
    }
    closeModal();
}

// ====== PK系统 ======
function startPK() {
    const words = Storage.getWords();
    if (words.length < 4) { showToast('至少需要4个词汇才能对决'); return; }

    const qs = [...words].sort(() => Math.random()-0.5).slice(0,4);
    window._pkWords = qs; window._pkScore = 0; window._pkIndex = 0;
    showPKRound();
}

function showPKRound() {
    const qs = window._pkWords;
    const idx = window._pkIndex;
    if (idx >= qs.length) { showPKResult(); return; }

    const q = qs[idx];
    const others = Storage.getWords().filter(w => w.word !== q.word).sort(() => Math.random()-0.5).slice(0,3);
    const options = [q, ...others].sort(() => Math.random()-0.5);

    showModal(`
        <div class="modal-title">⚔️ 词汇对决 第${idx+1}/4题</div>
        <div style="text-align:center;padding:12px 0">
            <div style="font-size:14px;color:var(--text-tertiary);margin-bottom:8px">请选择「${escapeHtml(q.meaning||'??')}」对应的英文</div>
            <div style="font-size:36px;font-weight:800;margin-bottom:24px;color:var(--accent)">?</div>
            ${options.map((opt,i) => `
                <button class="${opt.word===q.word?'btn-primary':'btn-secondary'}" 
                    style="width:100%;margin-bottom:8px;padding:12px;font-size:16px"
                    onclick="answerPK('${escapeHtml(opt.word)}','${escapeHtml(q.word)}',${i})">
                    ${escapeHtml(opt.word)}
                </button>`).join('')}
        </div>
    `);
}

function answerPK(chosen, correct, idx) {
    const btns = document.querySelectorAll('.modal-sheet button.btn-primary,.modal-sheet button.btn-secondary');
    btns.forEach(b => {
        if (b.textContent.trim() === correct) b.style.background = '#30D158';
        else if (b.textContent.trim() === chosen && chosen !== correct) b.style.background = '#FF453A';
    });
    if (chosen === correct) window._pkScore++;
    setTimeout(() => { window._pkIndex++; showPKRound(); }, 800);
}

function showPKResult() {
    const score = window._pkScore;
    const modal = document.querySelector('.modal-sheet');
    if (modal) {
        modal.innerHTML = `
            <div class="modal-title">${score===4?'🏆':score>=2?'👍':'💪'} PK结果</div>
            <div style="text-align:center;padding:20px 0">
                <div style="font-size:64px;font-weight:800;color:var(--accent)">${score}/4</div>
                <div style="font-size:16px;color:var(--text-secondary);margin-top:8px">
                    ${score===4?'🎉 全对！你就是词汇之王！':score>=2?'不错哦，继续挑战！':'再来一次，你可以的！'}
                </div>
                <button class="btn-primary" style="margin-top:20px" onclick="startPK()">🔄 再来一局</button>
                <button class="btn-secondary" style="margin-top:8px" onclick="closeModal()">关闭</button>
            </div>`;
    }
}

// ====== 每日挑战 ======
function showDailyPlan() {
    const words = Storage.getWords();
    if (words.length===0) { showToast('请先导入词汇'); return; }
    const newWords = words.filter(w=>!w.learned).sort(()=>Math.random()-0.5).slice(0,5);
    const review = words.filter(w=>w.learned).sort(()=>Math.random()-0.5).slice(0,3);

    showModal(`
        <div class="modal-title">📋 今日挑战</div>
        <div style="margin-bottom:12px;font-size:14px;color:var(--text-secondary)">
            📥 新学 <b>${newWords.length}</b> 个 + 🔄复习 <b>${review.length}</b> 个
        </div>
        <div style="background:var(--bg-elevated);border-radius:10px;padding:12px;margin-bottom:12px">
            <div style="font-size:13px;font-weight:700;margin-bottom:8px;color:var(--accent)">🆕 新词汇</div>
            ${newWords.map(w=>`<div style="font-size:14px;padding:6px 0;border-bottom:0.5px solid var(--border)">
                <b>${escapeHtml(w.word)}</b> — ${escapeHtml(w.meaning||'')}</div>`).join('')}
        </div>
        ${review.length>0?`
        <div style="background:var(--bg-elevated);border-radius:10px;padding:12px;margin-bottom:12px">
            <div style="font-size:13px;font-weight:700;margin-bottom:8px">🔄 复习</div>
            ${review.map(w=>`<div style="font-size:14px;padding:6px 0;border-bottom:0.5px solid var(--border)">
                <b>${escapeHtml(w.word)}</b> — ${escapeHtml(w.meaning||'')}</div>`).join('')}
        </div>`:''}
        <button class="btn-primary" style="width:100%" onclick="closeModal();showToast('📖 开始挑战吧！')">开始挑战</button>
    `);
}

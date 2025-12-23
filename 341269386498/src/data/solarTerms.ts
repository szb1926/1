// 节气数据模型
export interface SolarTerm {
  id: string;
  name: string;
  season: string;
  date: string;
  description: string;
  foods: {
    name: string;
    description: string;
    image: string;
  }[];
  poems: {
    title: string;
    author: string;
    content: string;
  }[];
  sceneries: {
    name: string;
    description: string;
    image: string;
  }[];
  icon: string;
}

// 24节气数据
export const solarTerms: SolarTerm[] = [
  // 春季
  {
    id: "lichun",
    name: "立春",
    season: "spring",
    date: "2月3-5日",
    description: "立春是二十四节气之首，标志着万物闭藏的冬季已过去，开始进入风和日暖、万物生长的春季。在自然界，立春最显著的特点就是万物开始有复苏的迹象。",
    foods: [
      {
        name: "春饼",
        description: "立春吃春饼，是中国民间传统习俗，以迎接春天的到来。春饼象征着五谷丰登，也有迎接新春的美好寓意。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Chinese%20spring%20pancake%2C%20traditional%20food%20for%20Lichun%20solar%20term&sign=03e5bc11ef328eb89cfe2daedfdccee6"
      }
    ],
    poems: [
      {
        title: "立春",
        author: "杜甫",
        content: "春日春盘细生菜，忽忆两京梅发时。盘出高门行白玉，菜传纤手送青丝。巫峡寒江那对眼，杜陵远客不胜悲。此身未知归定处，呼儿觅纸一题诗。"
      }
    ],
    sceneries: [
      {
        name: "春江水暖",
        description: "立春时节，气温逐渐回升，江水开始解冻，万物复苏，呈现出一派生机勃勃的景象。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Spring%20river%20scenery%2C%20warm%20sunshine%2C%20green%20trees%2C%20traditional%20Chinese%20ink%20painting%20style&sign=ea21175f24cdda7e823760043a22f404"
      }
    ],
    icon: "fa-seedling"
  },
  {
    id: "yushui",
    name: "雨水",
    season: "spring",
    date: "2月18-20日",
    description: "雨水节气标示着降雨开始，雨量渐增。此时，气温回升、冰雪融化、降水增多，故取名为雨水。雨水和谷雨、小满、小雪、大雪等节气一样，都是反映降水现象的节气，是古代农耕文化对于节令的反映。",
    foods: [
      {
        name: "春笋",
        description: "雨水时节，春笋开始破土而出，鲜嫩可口，是春季的时令美食。春笋含有丰富的营养，被誉为'素食第一品'。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Bamboo%20shoots%2C%20fresh%20spring%20vegetable%2C%20Chinese%20cuisine&sign=099adc336bbb1e0db3241116485825df"
      }
    ],
    poems: [
      {
        title: "春夜喜雨",
        author: "杜甫",
        content: "好雨知时节，当春乃发生。随风潜入夜，润物细无声。野径云俱黑，江船火独明。晓看红湿处，花重锦官城。"
      }
    ],
    sceneries: [
      {
        name: "烟雨江南",
        description: "雨水时节的江南，细雨蒙蒙，青瓦白墙，宛如一幅水墨画，充满了诗意和韵味。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Misty%20rain%20in%20Jiangnan%2C%20traditional%20Chinese%20architecture%2C%20water%20town&sign=7e23a1176e8e38f222fa5d44359d2b47"
      }
    ],
    icon: "fa-cloud-rain"
  },
  {
    id: "jingzhe",
    name: "惊蛰",
    season: "spring",
    date: "3月5-7日",
    description: "惊蛰反映的是自然生物受节律变化影响而出现萌发生长的现象。时至惊蛰，阳气上升、气温回暖、春雷乍动、雨水增多，万物生机盎然。农耕生产与大自然的节律息息相关，惊蛰节气在农耕上有着相当重要的意义，它是古代农耕文化对于自然节令的反映。",
    foods: [
      {
        name: "梨",
        description: "惊蛰吃梨，有'离'开害虫的意思，象征着人们希望远离疾病。此外，梨还有润肺止咳的功效，适合春季食用。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Fresh%20pears%2C%20traditional%20fruit%20for%20Jingzhe%20solar%20term&sign=17382823ea70dab5fb5f7778c0e2f976"
      }
    ],
    poems: [
      {
        title: "观田家",
        author: "韦应物",
        content: "微雨众卉新，一雷惊蛰始。田家几日闲，耕种从此起。丁壮俱在野，场圃亦就理。归来景常晏，饮犊西涧水。饥劬不自苦，膏泽且为喜。仓禀无宿储，徭役犹未已。方惭不耕者，禄食出闾里。"
      }
    ],
    sceneries: [
      {
        name: "春雷乍动",
        description: "惊蛰时节，春雷始鸣，惊醒蛰伏于地下越冬的蛰虫。此时，大地回春，万物复苏，呈现出一派生机勃勃的景象。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Thunderstorm%20in%20spring%2C%20awakening%20of%20nature%2C%20Chinese%20style&sign=d16a0f201f7e12cbf438dbe745d84378"
      }
    ],
    icon: "fa-bolt"
  },
  {
    id: "chunfen",
    name: "春分",
    season: "spring",
    date: "3月20-22日",
    description: "春分是春季九十天的中分点，太阳直射地球赤道，昼夜几乎相等。春分之后，北半球各地昼渐长夜渐短，南半球各地夜渐长昼渐短。春分也是农耕的重要时节，中国民间有'春分麦起身，一刻值千金'的农谚。",
    foods: [
      {
        name: "春菜",
        description: "春分有吃春菜的习俗，春菜是一种野苋菜，也称为'春碧蒿'。春分那天，全村人都去采摘春菜，回来'滚汤'，名曰'春汤'。有顺口溜道：'春汤灌脏，洗涤肝肠。阖家老少，平安健康。'",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Wild%20vegetables%20in%20spring%2C%20traditional%20food%20for%20Chunfen%20solar%20term&sign=921c865c308e476ee737fd552a148e23"
      }
    ],
    poems: [
      {
        title: "春分日",
        author: "徐铉",
        content: "仲春初四日，春色正中分。绿野徘徊月，晴天断续云。燕飞犹个个，花落已纷纷。思妇高楼晚，歌声不可闻。"
      }
    ],
    sceneries: [
      {
        name: "百花齐放",
        description: "春分时节，气温适宜，百花齐放，万紫千红，大地呈现出一片绚丽多彩的景象。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Spring%20flowers%20blooming%2C%20colorful%20garden%2C%20traditional%20Chinese%20style&sign=bd9c7e28682da3ba9b0f11ff4bb7cdd2"
      }
    ],
    icon: "fa-balance-scale"
  },
  {
    id: "qingming",
    name: "清明",
    season: "spring",
    date: "4月4-6日",
    description: "清明兼具自然与人文两大内涵，既是自然节气点，也是传统节日。清明节是传统的重大春祭节日，扫墓祭祀、缅怀祖先，是中华民族自古以来的优良传统。同时，清明也是外出踏青、亲近自然的好时节。",
    foods: [
      {
        name: "青团",
        description: "青团是清明时节的传统食品，用艾草的汁拌进糯米粉里，再包裹进豆沙馅儿或者莲蓉，不甜不腻，带有清淡却悠长的青草香气。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Green%20dumplings%2C%20traditional%20food%20for%20Qingming%20solar%20term&sign=5dbedf9a4ee4040f35bfa392a593bdf4"
      }
    ],
    poems: [
      {
        title: "清明",
        author: "杜牧",
        content: "清明时节雨纷纷，路上行人欲断魂。借问酒家何处有？牧童遥指杏花村。"
      }
    ],
    sceneries: [
      {
        name: "清明踏青",
        description: "清明时节，春光明媚，草木吐绿，正是人们春游的好时候，也是植树的好时机。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Spring%20outing%20during%20Qingming%2C%20green%20mountains%2C%20traditional%20Chinese%20style&sign=66fcbf7375a5aa201df35f60da768b2f"
      }
    ],
    icon: "fa-wind"
  },
  {
    id: "guyu",
    name: "谷雨",
    season: "spring",
    date: "4月19-21日",
    description: "谷雨是春季最后一个节气，源自古人'雨生百谷'之说。谷雨时节，南方地区'杨花落尽子规啼'，柳絮飞落，杜鹃夜啼，牡丹吐蕊，樱桃红熟，自然景物告示人们：时至暮春了。",
    foods: [
      {
        name: "谷雨茶",
        description: "谷雨有摘茶的习俗。传说谷雨这天的茶喝了会清火、辟邪、明目等。所以谷雨这天不管是什么天气，人们都会去茶山摘一些新茶回来喝。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Guyu%20tea%2C%20traditional%20drink%20for%20Guyu%20solar%20term&sign=5029fb670e5f9ff11669bcace64662bc"
      }
    ],
    poems: [
      {
        title: "谷雨",
        author: "王贞白",
        content: "谷雨洗纤素，裁为白牡丹。异香开玉合，轻粉泥银盘。晓贮露华湿，宵倾月魄寒。家人淡妆罢，无语倚朱栏。"
      }
    ],
    sceneries: [
      {
        name: "雨生百谷",
        description: "谷雨时节，降水明显增加，田中的秧苗初插、作物新种，最需要雨水的滋润，降雨量充足而及时，谷类作物能茁壮成长。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Rain%20nourishing%20crops%2C%20spring%20farming%2C%20traditional%20Chinese%20style&sign=e0f0fac83511048ca47249ad34d662b1"
      }
    ],
    icon: "fa-tint"
  },
  
  // 夏季
  {
    id: "lixia",
    name: "立夏",
    season: "summer",
    date: "5月5-7日",
    description: "立夏是夏季的第一个节气，表示盛夏时节的正式开始。立夏后，日照增加，逐渐升温，雷雨增多，农作物进入了茁壮成长阶段。",
    foods: [
      {
        name: "五色饭",
        description: "立夏吃五色饭，是中国南方的传统习俗。五色饭由红豆、黄豆、黑豆、青豆、绿豆等五种颜色的豆类和糯米一起煮制而成，象征着五谷丰登。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Five%20color%20rice%2C%20traditional%20food%20for%20Lixia%20solar%20term&sign=682c0f24469392b581eb86177084a738"
      }
    ],
    poems: [
      {
        title: "山亭夏日",
        author: "高骈",
        content: "绿树阴浓夏日长，楼台倒影入池塘。水晶帘动微风起，满架蔷薇一院香。"
      }
    ],
    sceneries: [
      {
        name: "夏日荷香",
        description: "立夏时节，荷花开始绽放，荷叶田田，荷香四溢，给人带来清凉的感觉。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Lotus%20flowers%20in%20summer%2C%20pond%2C%20traditional%20Chinese%20garden&sign=5ec3de89eb3119b2fb3abcc4c35eca2c"
      }
    ],
    icon: "fa-sun"
  },
  {
    id: "xiaoman",
    name: "小满",
    season: "summer",
    date: "5月20-22日",
    description: "小满是夏季的第二个节气。小满节气意味着进入了大幅降水的雨季，雨水开始增多，往往会出现持续大范围的强降水。小满和雨水、谷雨、小雪、大雪等一样，都是直接反映降水的节气。",
    foods: [
      {
        name: "苦菜",
        description: "小满有'吃苦菜'的习俗。苦菜是中国人最早食用的野菜之一，具有清热、凉血和解毒的功能。《周书》：'小满之日苦菜秀'。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Bitter%20vegetables%2C%20traditional%20food%20for%20Xiaoman%20solar%20term&sign=12473f87af019148df40aba80ace8217"
      }
    ],
    poems: [
      {
        title: "小满",
        author: "欧阳修",
        content: "夜莺啼绿柳，皓月醒长空。最爱垄头麦，迎风笑落红。"
      }
    ],
    sceneries: [
      {
        name: "麦浪滚滚",
        description: "小满时节，小麦等夏熟作物的籽粒开始灌浆饱满，但还未成熟，只是小满，还未大满。田野里一片金黄，麦浪滚滚。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Wheat%20fields%20in%20summer%2C%20golden%20waves%2C%20traditional%20Chinese%20style&sign=fcaa6bf1b13d8b0d2ef2991fcf419270"
      }
    ],
    icon: "fa-wheat-awn"
  },
  {
    id: "mangzhong",
    name: "芒种",
    season: "summer",
    date: "6月5-7日",
    description: "芒种，字面意思是'有芒的麦子快收，有芒的稻子可种'，因此'芒种'又叫'忙种'，是一个典型反映农业物候现象的节气，是二十四节气中的第九个节气，夏季的第三个节气。",
    foods: [
      {
        name: "青梅",
        description: "芒种时节，南方有煮梅的习俗。青梅含有多种天然优质有机酸和丰富的矿物质，具有净血、整肠、降血脂、消除疲劳、美容、调节酸碱平衡，增强人体免疫力等独特营养保健功能。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Green%20plums%2C%20traditional%20fruit%20for%20Mangzhong%20solar%20term&sign=843927167e15de077a5aedc12425c2d3"
      }
    ],
    poems: [
      {
        title: "时雨",
        author: "陆游",
        content: "时雨及芒种，四野皆插秧。家家麦饭美，处处菱歌长。老我成惰农，永日付竹床。衰发短不栉，爱此一雨凉。庭木集奇声，架藤发幽香。莺衣湿不去，劝我持一觞。即今幸无事，际海皆农桑。野老固不穷，击壤歌虞唐。"
      }
    ],
    sceneries: [
      {
        name: "芒种插秧",
        description: "芒种时节，正是南方种稻和北方收麦之时，农田里到处是忙碌的身影，呈现出一派丰收在望的景象。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Rice%20transplanting%20during%20Mangzhong%2C%20farmers%20working%2C%20traditional%20Chinese%20style&sign=567824bef3f421bd847cfd5777a76224"
      }
    ],
    icon: "fa-seedling"
  },
  {
    id: "xiazhi",
    name: "夏至",
    season: "summer",
    date: "6月21-22日",
    description: "夏至是二十四节气中最早被确定的一个节气。夏至这天，太阳直射地面的位置到达一年的最北端，几乎直射北回归线，此时，北半球各地的白昼时间达到全年最长。对于北回归线及其以北的地区来说，夏至也是一年中正午太阳高度最高的一天。",
    foods: [
      {
        name: "夏至面",
        description: "中国民间有'冬至饺子夏至面'的说法，夏至吃面是很多地区的重要习俗。因为夏至新麦已经登场，所以夏至吃面也有尝新的意思。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Chinese%20noodles%2C%20traditional%20food%20for%20Xiazhi%20solar%20term&sign=e9286e65c74e28da968af567ff1593f3"
      }
    ],
    poems: [
      {
        title: "夏至日作",
        author: "权德舆",
        content: "璿枢无停运，四序相错行。寄言赫曦景，今日一阴生。"
      }
    ],
    sceneries: [
      {
        name: "夏日蝉鸣",
        description: "夏至时节，绿树成荫，蝉鸣阵阵，荷花盛开，是一年中最炎热的季节之一。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Summer%20scenery%20with%20cicadas%2C%20green%20trees%2C%20traditional%20Chinese%20style&sign=ac98c6e11f417b5fa682b11378bb1152"
      }
    ],
    icon: "fa-sun"
  },
  {
    id: "xiaoshu",
    name: "小暑",
    season: "summer",
    date: "7月6-8日",
    description: "小暑是夏季的第五个节气，表示季夏时节的正式开始。小暑开始进入伏天，所谓'热在三伏，冷在三九'。三伏天，通常出现在小暑与处暑之间，是一年中气温最高且又潮湿、闷热的时段。",
    foods: [
      {
        name: "绿豆汤",
        description: "小暑时节，天气炎热，绿豆汤是中国民间传统的解暑佳品。绿豆汤有清热解毒、止渴消暑的功效。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Mung%20bean%20soup%2C%20traditional%20summer%20drink%20for%20Xiaoshu%20solar%20term&sign=373f80006312df98aaa020a98a9f5642"
      }
    ],
    poems: [
      {
        title: "小暑六月节",
        author: "元稹",
        content: "倏忽温风至，因循小暑来。竹喧先觉雨，山暗已闻雷。户牖深青霭，阶庭长绿苔。鹰鹯新习学，蟋蟀莫相催。"
      }
    ],
    sceneries: [
      {
        name: "夏日浓荫",
        description: "小暑时节，树木茂盛，浓荫匝地，为人们提供了避暑的好去处。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Summer%20shade%20with%20green%20trees%2C%20cool%20breeze%2C%20traditional%20Chinese%20style&sign=39d6cf5aa9e837997240f281fe637782"
      }
    ],
    icon: "fa-temperature-high"
  },
  {
    id: "dashu",
    name: "大暑",
    season: "summer",
    date: "7月22-24日",
    description: "大暑是一年中最热的节气，'湿热交蒸'在此时到达顶点。大暑气候特征：高温酷热，雷暴、台风频繁。大暑节气正值'三伏天'里的'中伏'前后，是一年中最热的时段。",
    foods: [
      {
        name: "大暑老鸭汤",
        description: "中国民间有'大暑老鸭胜补药'的说法。老鸭汤不仅口感鲜美，而且具有清热解毒、滋阴润燥的功效，非常适合在炎热的大暑时节食用。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Duck%20soup%2C%20traditional%20food%20for%20Dashu%20solar%20term&sign=19c6d9291f0a225c450138d509e20cf5"
      }
    ],
    poems: [
      {
        title: "大暑",
        author: "曾几",
        content: "赤日几时过，清风无处寻。经书聊枕籍，瓜李漫浮沉。兰若静复静，茅茨深又深。炎蒸乃如许，那更惜分阴。"
      }
    ],
    sceneries: [
      {
        name: "夏日荷花",
        description: "大暑时节，荷花盛开，亭亭玉立，给炎热的夏季带来了一丝清凉和生机。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Lotus%20flowers%20in%20full%20bloom%2C%20summer%20pond%2C%20traditional%20Chinese%20style&sign=10de0db7f554b1a5e65cbdd9100004ed"
      }
    ],
    icon: "fa-fire"
  },
  
  // 秋季
  {
    id: "liqiu",
    name: "立秋",
    season: "autumn",
    date: "8月7-9日",
    description: "立秋是秋季的第一个节气，标志着孟秋时节的正式开始。立秋后，阳气渐收、阴气渐长，由阳盛逐渐转变为阴盛的节点。立秋并不代表酷热天气就此结束，初秋期间天气仍然很热。",
    foods: [
      {
        name: "贴秋膘",
        description: "立秋有'贴秋膘'的习俗，人们会吃一些肉类食物，如炖肉、烤肉等，以补充夏季消耗的体力。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Braised%20meat%2C%20traditional%20food%20for%20Liqiu%20solar%20term&sign=0864dcfc2014a64ab769ff5004a8280f"
      }
    ],
    poems: [
      {
        title: "立秋",
        author: "刘翰",
        content: "乳鸦啼散玉屏空，一枕新凉一扇风。睡起秋声无觅处，满阶梧叶月明中。"
      }
    ],
    sceneries: [
      {
        name: "秋高气爽",
        description: "立秋时节，天空湛蓝，空气清新，气温适宜，是一年中最舒适的季节之一。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Autumn%20scenery%2C%20blue%20sky%2C%20white%20clouds%2C%20mountain%20view&sign=695b87a7f98063678f78d74118a6be2e"
      }
    ],
    icon: "fa-leaf"
  },
  {
    id: "chushu",
    name: "处暑",
    season: "autumn",
    date: "8月22-24日",
    description: "处暑，即为'出暑'，是炎热离开的意思。处暑节气意味着即将进入气象意义的秋天，处暑后中国黄河以北地区气温逐渐下降。处暑的民俗活动很多，如吃鸭子、放河灯、开渔节、煎药茶、拜土地公等。",
    foods: [
      {
        name: "处暑鸭",
        description: "处暑吃鸭是中国民间的传统习俗，因为鸭肉味甘性凉，具有滋阴养胃、利水消肿的功效，适合在处暑时节食用。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Roast%20duck%2C%20traditional%20food%20for%20Chushu%20solar%20term&sign=49d7abfdfa33b6bf4ab9384136d3584c"
      }
    ],
    poems: [
      {
        title: "处暑后风雨",
        author: "仇远",
        content: "疾风驱急雨，残暑扫除空。因识炎凉态，都来顷刻中。纸窗嫌有隙，纨扇笑无功。儿读秋声赋，令人忆醉翁。"
      }
    ],
    sceneries: [
      {
        name: "秋意渐浓",
        description: "处暑时节，秋意渐浓，树叶开始泛黄，气温逐渐下降，给人一种清爽宜人的感觉。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Early%20autumn%20scenery%2C%20yellowing%20leaves%2C%20traditional%20Chinese%20style&sign=c1f1664a8dac634c40b2b1d90e956b61"
      }
    ],
    icon: "fa-wind"
  },
  {
    id: "bailu",
    name: "白露",
    season: "autumn",
    date: "9月7-9日",
    description: "白露是秋季的第三个节气，表示孟秋时节的结束和仲秋时节的开始。白露是反映自然界寒气增长的重要节气。由于天气逐渐转凉，白昼有阳光尚热，但傍晚后气温便很快下降，昼夜温差大。",
    foods: [
      {
        name: "白露茶",
        description: "白露茶就是在白露时节采摘的茶叶，民间有'春茶苦，夏茶涩，要喝茶，秋白露'的说法，此时的茶树经过夏季的酷热，白露前后正是它的另一个生长佳期。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Bailu%20tea%2C%20traditional%20drink%20for%20Bailu%20solar%20term&sign=fcea84ed2d1b48be33dcb69acf29fb53"
      }
    ],
    poems: [
      {
        title: "蒹葭",
        author: "《诗经》",
        content: "蒹葭苍苍，白露为霜。所谓伊人，在水一方。溯洄从之，道阻且长。溯游从之，宛在水中央。蒹葭萋萋，白露未晞。所谓伊人，在水之湄。溯洄从之，道阻且跻。溯游从之，宛在水中坻。蒹葭采采，白露未已。所谓伊人，在水之涘。溯洄从之，道阻且右。溯游从之，宛在水中沚。"
      }
    ],
    sceneries: [
      {
        name: "白露为霜",
        description: "白露时节，清晨的露水凝结成一层白白的水滴，挂在花草树木上，在阳光的照耀下，晶莹剔透，美不胜收。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Morning%20dew%20during%20Bailu%2C%20crystal%20drops%20on%20grass%2C%20traditional%20Chinese%20style&sign=190193641fb6801a3f021de41808182d"
      }
    ],
    icon: "fa-tint"
  },
  {
    id: "qiufen",
    name: "秋分",
    season: "autumn",
    date: "9月22-24日",
    description: "秋分是秋季的第四个节气，秋分这天太阳几乎直射地球赤道，全球各地昼夜等长。秋分，'分'即为'平分'、'半'的意思，除了指昼夜平分外，还有一层意思是平分了秋季。",
    foods: [
      {
        name: "秋菜",
        description: "秋分有吃秋菜的习俗。秋菜是一种野苋菜，乡人称之为'秋碧蒿'。逢秋分那天，全村人都去采摘秋菜，回来'滚汤'，名曰'秋汤'。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Autumn%20vegetables%2C%20traditional%20food%20for%20Qiufen%20solar%20term&sign=e99b913ee9d70b547bbbc76ef53b6379"
      }
    ],
    poems: [
      {
        title: "秋分日忆用济",
        author: "紫静仪",
        content: "遇节思吾子，吟诗对夕曛。燕将明日去，秋向此时分。逆旅空弹铗，生涯只卖文。归帆宜早挂，莫待雪纷纷。"
      }
    ],
    sceneries: [
      {
        name: "秋色平分",
        description: "秋分时节，秋色平分，大地一片金黄，丰收的喜悦洋溢在人们的脸上。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Autumn%20scenery%20with%20golden%20fields%2C%20harvest%20season%2C%20traditional%20Chinese%20style&sign=f578a7deffa5313d4cda26e1724a5148"
      }
    ],
    icon: "fa-balance-scale"
  },
  {
    id: "hanlu",
    name: "寒露",
    season: "autumn",
    date: "10月8-9日",
    description: "寒露是秋季的第五个节气。寒露是一个反映气候变化特征的节气。进入寒露，时有冷空气南下，昼夜温差较大，并且秋燥明显。寒露以后，北方冷空气已有一定势力，中国大部分地区在冷高压控制之下，雨季结束。",
    foods: [
      {
        name: "芝麻",
        description: "寒露有'吃芝麻'的习俗。芝麻，尤其是黑芝麻，具有很好的保健功效，能够补养身体、滋润皮肤、缓解衰老。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Sesame%20seeds%2C%20traditional%20food%20for%20Hanlu%20solar%20term&sign=1c87a552798e2ed55a5f8bf3752ca7bb"
      }
    ],
    poems: [
      {
        title: "月夜梧桐叶上见寒露",
        author: "戴察",
        content: "萧疏桐叶上，月白露初团。滴沥清光满，荧煌素彩寒。风摇愁玉坠，枝动惜珠干。气冷疑秋晚，声微觉夜阑。凝空流欲遍，润物净宜看。莫厌窥临倦，将晞聚更难。"
      }
    ],
    sceneries: [
      {
        name: "寒露枫红",
        description: "寒露时节，枫叶开始变红，层林尽染，如诗如画，是欣赏红叶的最佳时节。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Red%20maple%20leaves%20during%20Hanlu%2C%20autumn%20mountain%2C%20traditional%20Chinese%20style&sign=c5f2c069dc6c4432fc09bccee0fc2aaf"
      }
    ],
    icon: "fa-cloud-moon"
  },
  {
    id: "shuangjiang",
    name: "霜降",
    season: "autumn",
    date: "10月23-24日",
    description: "霜降是秋季的最后一个节气，是秋季到冬季的过渡。霜降节气特点是早晚天气较冷、中午则比较热，昼夜温差大，秋燥明显。由于'霜'是天冷、昼夜温差变化大的表现，故以'霜降'命名这个表示'气温骤降、昼夜温差大'的节气。",
    foods: [
      {
        name: "柿子",
        description: "霜降时节，柿子成熟，中国民间有'霜降吃柿子，不会流鼻涕'的说法。柿子营养价值很高，含有丰富的胡萝卜素、核黄素、维生素等微量元素。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Persimmons%2C%20traditional%20fruit%20for%20Shuangjiang%20solar%20term&sign=215a26694f7cf51b12bafb6540b87190"
      }
    ],
    poems: [
      {
        title: "赋得九月尽",
        author: "元稹",
        content: "霜降三旬后，蓂馀一叶秋。玄阴迎落日，凉魄尽残钩。半夜灰移琯，明朝帝御裘。潘安过今夕，休咏赋中愁。"
      }
    ],
    sceneries: [
      {
        name: "霜降秋景",
        description: "霜降时节，天气渐冷，草木开始凋零，大地一片肃杀之气，但也别有一番风味。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Autumn%20scenery%20during%20Shuangjiang%2C%20frost%20on%20leaves%2C%20traditional%20Chinese%20style&sign=d6f6507159439dfa89562b8482090ca4"
      }
    ],
    icon: "fa-snowflake"
  },
  
  // 冬季
  {
    id: "lidong",
    name: "立冬",
    season: "winter",
    date: "11月7-8日",
    description: "立冬是冬季的第一个节气，代表着冬季的开始。立冬后，日照时间将继续缩短，正午太阳高度继续降低。中国民间以立冬为冬季之始，立冬期间，有需进补以度严冬的食俗。",
    foods: [
      {
        name: "饺子",
        description: "立冬吃饺子，是中国北方的传统习俗。饺子形状像耳朵，人们认为吃了饺子，冬天耳朵就不会受冻。此外，饺子还有'交子'的谐音，象征着新旧交替。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Chinese%20dumplings%2C%20traditional%20food%20for%20Lidong%20solar%20term&sign=5d66aa6924c6106f171df968eee54e7e"
      }
    ],
    poems: [
      {
        title: "立冬",
        author: "李白",
        content: "冻笔新诗懒写，寒炉美酒时温。醉看墨花月白，恍疑雪满前村。"
      }
    ],
    sceneries: [
      {
        name: "冬日雪景",
        description: "立冬时节，北方地区开始下雪，银装素裹，景色如画。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Winter%20snow%20scenery%2C%20traditional%20Chinese%20architecture%2C%20snow-covered%20trees&sign=037ea2b71e61efbd8b5a55d2619761fa"
      }
    ],
    icon: "fa-snowflake"
  },
  {
    id: "xiaoxue",
    name: "小雪",
    season: "winter",
    date: "11月22-23日",
    description: "小雪是冬季的第二个节气。小雪是反映降水与气温的节气，它是寒潮和强冷空气活动频数较高的节气。小雪节气的到来，意味着天气会越来越冷、降水量渐增。",
    foods: [
      {
        name: "糍粑",
        description: "小雪节气在南方某些地方有吃糍粑的习俗。糍粑是用糯米蒸熟捣烂后所制成的一种食品，是中国南方一些地区流行的美食。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Ciba%20sticky%20rice%20cake%2C%20traditional%20food%20for%20Xiaoxue%20solar%20term&sign=d4e1f87660e18009a2577c5a994f863a"
      }
    ],
    poems: [
      {
        title: "小雪",
        author: "戴叔伦",
        content: "花雪随风不厌看，更多还肯失林峦。愁人正在书窗下，一片飞来一片寒。"
      }
    ],
    sceneries: [
      {
        name: "小雪初降",
        description: "小雪时节，初雪降临，万物银装素裹，洁白无瑕，仿佛进入了童话世界。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=First%20snow%20during%20Xiaoxue%2C%20light%20snowfall%2C%20traditional%20Chinese%20style&sign=f6eb4735b169500fb7c5e276ce5e07d7"
      }
    ],
    icon: "fa-snowflake"
  },
  {
    id: "daxue",
    name: "大雪",
    season: "winter",
    date: "12月6-8日",
    description: "大雪是冬季的第三个节气。大雪节气是干支历子月的起始，标志着仲冬时节正式开始。大雪节气与小雪节气一样，是反映气温与降水变化趋势的节气，它是古代农耕文化对于节令的反映。大雪是反映气候特征的一个节气，大雪节气的特点是气温显著下降、降水量增多。",
    foods: [
      {
        name: "羊肉",
        description: "大雪节气，中国民间有'大雪进补'的习俗。羊肉性温，含有丰富的蛋白质和脂肪，具有补肾壮阳、暖中祛寒、温补气血、开胃健脾的功效，适合在寒冷的冬季食用。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Mutton%20hot%20pot%2C%20traditional%20food%20for%20Daxue%20solar%20term&sign=63be46e8267d7bee521ac562f8da7553"
      }
    ],
    poems: [
      {
        title: "江雪",
        author: "柳宗元",
        content: "千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。"
      }
    ],
    sceneries: [
      {
        name: "大雪纷飞",
        description: "大雪时节，雪花纷纷扬扬，大地一片洁白，银装素裹，美不胜收。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Heavy%20snow%20during%20Daxue%2C%20snow-covered%20mountains%2C%20traditional%20Chinese%20style&sign=ece8b40f701edc24fb08d722ef30aae2"
      }
    ],
    icon: "fa-snowflake"
  },
  {
    id: "dongzhi",
    name: "冬至",
    season: "winter",
    date: "12月21-23日",
    description: "冬至是二十四节气中一个重要的节气，也是中国民间的传统节日。冬至是四时八节之一，被视为冬季的大节日，在古代民间有'冬至大如年'的讲法。冬至习俗因地域不同而又存在着习俗内容或细节上的差异。在中国南方地区，有冬至祭祖、宴饮的习俗。在中国北方地区，每年冬至日有吃饺子的习俗。",
    foods: [
      {
        name: "冬至饺子",
        description: "冬至吃饺子是中国北方地区的传统习俗，饺子有'消寒'之意，至今民间还流传着'冬至不端饺子碗，冻掉耳朵没人管'的民谚。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Winter%20solstice%20dumplings%2C%20traditional%20food%20for%20Dongzhi%20solar%20term&sign=031b30b2003e4aadfd5ff0934ebcce36"
      }
    ],
    poems: [
      {
        title: "冬至",
        author: "杜甫",
        content: "年年至日长为客，忽忽穷愁泥杀人。江上形容吾独老，天边风俗自相亲。杖藜雪后临丹壑，鸣玉朝来散紫宸。心折此时无一寸，路迷何处见三秦。"
      }
    ],
    sceneries: [
      {
        name: "冬至雪景",
        description: "冬至时节，天寒地冻，雪花飘舞，是一年中白天最短、夜晚最长的一天。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Winter%20solstice%20snow%20scenery%2C%20long%20nights%2C%20traditional%20Chinese%20style&sign=8f288798b4a35b1a1546a16b1bdf9f4b"
      }
    ],
    icon: "fa-sun"
  },
  {
    id: "xiaohan",
    name: "小寒",
    season: "winter",
    date: "1月5-7日",
    description: "小寒是冬季的第五个节气。冷气积久而寒，小寒是天气寒冷但还没有到极点的意思，它与大寒、小暑、大暑及处暑一样，都是表示气温冷暖变化的节气。小寒节气的特点就是寒冷，但是却还没有冷到极致。",
    foods: [
      {
        name: "腊八粥",
        description: "小寒节气，中国民间有喝腊八粥的习俗。腊八粥用多种食材熬制而成，营养丰富，具有健脾养胃、补气养血、驱寒暖身的功效。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Laba%20porridge%2C%20traditional%20food%20for%20Xiaohan%20solar%20term&sign=84438c22755fce816f6413b336f0e1fd"
      }
    ],
    poems: [
      {
        title: "小寒",
        author: "元稹",
        content: "小寒连大吕，欢鹊垒新巢。拾食寻河曲，衔紫绕树梢。霜鹰近北首，雊雉隐丛茅。莫怪严凝切，春冬正月交。"
      }
    ],
    sceneries: [
      {
        name: "小寒严寒",
        description: "小寒时节，天气寒冷，滴水成冰，是一年中最寒冷的时期之一。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Severe%20cold%20during%20Xiaohan%2C%20frozen%20river%2C%20traditional%20Chinese%20style&sign=c0402d1ad8653053a012dcc5156dec06"
      }
    ],
    icon: "fa-temperature-low"
  },
  {
    id: "dahan",
    name: "大寒",
    season: "winter",
    date: "1月20-21日",
    description: "大寒是二十四节气中的最后一个节气。斗指丑；太阳黄经达300°；于每年公历1月20-21日交节。大寒同小寒一样，也是表示天气寒冷程度的节气，大寒是天气寒冷到极致的意思。",
    foods: [
      {
        name: "大寒进补",
        description: "大寒是一年中最冷的时期，中国民间有'大寒进补'的习俗。人们会吃一些温热的食物，如鸡汤、羊肉汤等，以增强体质，抵御寒冷。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Nutritious%20soup%2C%20traditional%20food%20for%20Dahan%20solar%20term&sign=ac407cff6e924abf9f15ddc0663086a8"
      }
    ],
    poems: [
      {
        title: "大寒吟",
        author: "邵雍",content: "旧雪未及消，新雪又拥户。阶前冻银床，檐头冰钟乳。清日无光辉，烈风正号怒。人口各有舌，言语不能吐。"
      }
    ],
    sceneries: [
      {
        name: "大寒雪景",
        description: "大寒时节，天寒地冻，银装素裹，是一年中最寒冷的节气。",
        image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Extreme%20cold%20during%20Dahan%2C%20snow%20and%20ice%2C%20traditional%20Chinese%20style&sign=6e54b8489ecd4857611928297ae57052"
      }
    ],
    icon: "fa-snowflake"
  }
];

// 根据季节获取节气
export const getSolarTermsBySeason = (season: string): SolarTerm[] => {
  return solarTerms.filter(term => term.season === season);
};

// 根据ID获取节气详情
export const getSolarTermById = (id: string): SolarTerm | undefined => {
  return solarTerms.find(term => term.id === id);
};

// 获取当前节气
export const getCurrentSolarTerm = (): SolarTerm => {
  // 计算当前日期对应的节气
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  
  // 24节气的大致日期（每年会有1-2天的波动）
  // 格式: [月份, 日期, 节气索引]
  const termDates = [
    [2, 4, 0],   // 立春
    [2, 19, 1],  // 雨水
    [3, 6, 2],   // 惊蛰
    [3, 21, 3],  // 春分
    [4, 5, 4],   // 清明
    [4, 20, 5],  // 谷雨
    [5, 6, 6],   // 立夏
    [5, 21, 7],  // 小满
    [6, 6, 8],   // 芒种
    [6, 21, 9],  // 夏至
    [7, 7, 10],  // 小暑
    [7, 23, 11], // 大暑
    [8, 8, 12],  // 立秋
    [8, 23, 13], // 处暑
    [9, 8, 14],  // 白露
    [9, 23, 15], // 秋分
    [10, 8, 16], // 寒露
    [10, 24, 17], // 霜降
    [11, 8, 18], // 立冬
    [11, 22, 19], // 小雪
    [12, 7, 20], // 大雪
    [12, 22, 21], // 冬至
    [1, 6, 22],  // 小寒
    [1, 20, 23]  // 大寒
  ];
  
  // 找到当前日期对应的节气
  let currentTermIndex = 0;
  
  // 先处理1月的情况
  if (month === 1) {
    // 如果是1月1日-1月5日，属于上一年的大寒
    if (day <= 5) {
      currentTermIndex = 23;
    }
    // 1月6日-1月19日，小寒
    else if (day <= 19) {
      currentTermIndex = 22;
    }
    // 1月20日及以后，大寒
    else {
      currentTermIndex = 23;
    }
  } 
  // 处理其他月份
  else {
    for (let i = 0; i < termDates.length; i++) {
      const [termMonth, termDay] = termDates[i];
      
      // 如果当前月份小于节气月份，当前节气是前一个
      if (month < termMonth) {
        currentTermIndex = i - 1;
        break;
      }
      // 如果当前月份等于节气月份
      else if (month === termMonth) {
        // 如果当前日期小于节气日期，当前节气是前一个
        if (day < termDay) {
          currentTermIndex = i - 1;
          break;
        }
        // 如果当前日期大于等于节气日期，当前节气是当前
        else {
          currentTermIndex = i;
        }
      }
      // 如果是最后一个节气，直接使用
      if (i === termDates.length - 1) {
        currentTermIndex = i;
      }
    }
  }
  
  // 确保索引在有效范围内
  if (currentTermIndex < 0) currentTermIndex = 23; // 上年最后一个节气
  if (currentTermIndex >= solarTerms.length) currentTermIndex = 0; // 下年第一个节气
  
  return solarTerms[currentTermIndex];
};
import type { Destination } from "@/types/destination";

export const destinations: Destination[] = [
  {
    id: "bologna-2026-04",
    name: "Bologna",
    nameZh: "博洛尼亚",
    nameDa: "Bologna",
    country: "Italy",
    countryZh: "意大利",
    countryDa: "Italien",
    coordinates: { lat: 44.4949, lng: 11.3426 },
    date: "2026.04",
    summary:
      "Bologna surprised us more than expected. The hotel restaurant turned out to be worth eating at — fresh olive oil, proper balsamic, a good seabass. The next day we walked the porticoes and had the best tagliatelle ragù I've eaten anywhere. A city where the food history is actually in the food.",
    summaryZh:
      "博洛尼亚比我们预想的更让人印象深刻。酒店餐厅的水准超出预期——新鲜橄榄油、正宗香醋、烹调得当的鲈鱼。第二天走遍了拱廊街，在那里吃到了迄今为止最好的肉酱宽面。这是一座饮食历史真正活在食物里的城市。",
    summaryDa:
      "Bologna overraskede os mere end ventet. Hotelrestauranten viste sig at være besøget værd — frisk olivenolie, ordentlig balsamico og en god havbars. Dagen efter gik vi under porticierne og fik den bedste tagliatelle ragù, jeg har spist. En by, hvor madhistorien faktisk smager af noget.",
    imagePath: "/images/bologna/hero.jpg",
    imageAlt: "Grand hotel lobby in Bologna with a massive crystal chandelier and green marble floor",
    heroVideo: "/media/bologna/hero.mp4",
    pinColor: "#c1440e",
    days: [
      {
        title: "Day 1 - arrival",
        titleZh: "第一天 - 抵达",
        titleDa: "Dag 1 - ankomst",
        description:
          "We arrived at the [Royal Hotel Carlton](https://www.royalhotelcarltonbologna.com/en) and checked into a large, comfortable room. It was 20:00 — dinner time. The hotel restaurant Spoon was better than expected: olive oil from last November's harvest, [Giuseppe Giusti balsamic vinegar](https://giustishop.dk/shop/87-balsamico-igp/393-giusti-aceto-balsamico-di-modena-igp-balsamico-eddike-3-guldmedaljer-250ml/) with the bread, and a crème brûlée amuse-bouche on a parmesan base — the slight saltiness from the cheese worked well with the caramelized crust. The seabass was cooked well. It was my first time in Italy and a good introduction.",
        descriptionZh:
          "我们抵达[皇家卡尔顿酒店](https://www.royalhotelcarltonbologna.com/en)，入住了一间宽敞舒适的客房。当时是晚上八点，正是晚餐时间。酒店餐厅 Spoon 比预想的要好：去年十一月采摘的橄榄油、随面包附上的[Giuseppe Giusti 香醋](https://giustishop.dk/shop/87-balsamico-igp/393-giusti-aceto-balsamico-di-modena-igp-balsamico-eddike-3-guldmedaljer-250ml/)，还有一道帕尔马干酪底的焦糖布丁迎宾小食——干酪带来的淡淡咸味与焦糖脆壳配合得很好。鲈鱼烹调得当。这是我第一次来意大利，是个不错的开始。",
        descriptionDa:
          "Vi ankom til [Royal Hotel Carlton](https://www.royalhotelcarltonbologna.com/en) og tjekkede ind på et stort, behageligt værelse. Klokken var 20:00 — middagstid. Hotelrestauranten Spoon var bedre end forventet: olivenolie fra november-høsten, [Giuseppe Giusti balsamicoeddike](https://giustishop.dk/shop/87-balsamico-igp/393-giusti-aceto-balsamico-di-modena-igp-balsamico-eddike-3-guldmedaljer-250ml/) til brødet og en crème brûlée amuse-bouche på en parmesanbase — den lette salthed fra osten fungerede godt med den karameliserede skorpe. Havbarsen var tilberedt godt. Det var mit første besøg i Italien og en god start.",
        media: [
          {
            type: "image",
            src: "/media/bologna/hotel-lobby-chandelier.jpg",
            alt: "Hotel lobby viewed from below the grand crystal chandelier",
            altZh: "从巨大水晶吊灯下方仰望酒店大堂",
            altDa: "Hotellobby set nedefra under den store krystallusekrone",
          },
          {
            type: "image",
            src: "/media/bologna/hotel-lounge.jpg",
            alt: "Hotel lounge with velvet armchairs and multiple framed screens on the wall",
            altZh: "酒店休息室，天鹅绒扶手椅，墙上挂着多个带框屏幕",
            altDa: "Hotellets lounge med fløjlsstole og flere indramede skærme på væggen",
          },
          {
            type: "image",
            src: "/media/bologna/dinner-table.jpg",
            alt: "Restaurant table set with bread box, balsamic vinegar, olive oil, red wine and crème brûlée amuse-bouche",
            altZh: "餐桌摆设：面包篮、香醋、橄榄油、红酒和焦糖布丁迎宾小食",
            altDa: "Restaurantbord dækket med brødkurv, balsamicoeddike, olivenolie, rødvin og crème brûlée-amuse-bouche",
          },
          {
            type: "image",
            src: "/media/bologna/dinner-fish-closeup.jpg",
            alt: "Pan-seared fish with crispy skin, pomegranate sauce drizzle and seasonal vegetables on white plate",
            altZh: "煎至金黄的鱼配脆皮，淋上石榴汁，搭配时令蔬菜，盛于白盘",
            altDa: "Pandestegte fisk med sprød skind, granatæblesauce og sæsongrøntsager på hvid tallerken",
          },
        ],
      },
      {
        title: "Day 2 - The Porticoes of Bologna",
        titleZh: "第二天 - 博洛尼亚的门廊",
        titleDa: "Dag 2 - Bolognas portici",
        description:
          "Bologna has over 38 kilometres of covered porticoes — the longest network in the world and a UNESCO World Heritage Site since 2021. They date back to the 12th century, when the city's growing university pushed landlords to extend upper floors out over the street to create more space. Different eras left different styles: the older quarters have medieval groin vaults, the area near Piazza Maggiore has Renaissance coffered ceilings. The Due Torri (Two Towers) are what remain of a medieval period when wealthy families competed to build the tallest tower in the city — there were over 100 of them at one point.",
        descriptionZh:
          "博洛尼亚拥有超过38公里的拱廊通道——全球最长的门廊网络，并于2021年列入联合国教科文组织世界遗产名录。它们始于12世纪，当时城市中快速扩张的大学促使房东将上层楼面向外延伸以增加空间。不同时期留下了不同的风格：古老街区是中世纪十字拱顶，大广场附近则是文艺复兴时期的格式天花板。两塔（Due Torri）是中世纪遗留至今的见证——当时富裕家族竞相建造城中最高的塔楼，鼎盛时期这里曾有100余座。",
        descriptionDa:
          "Bologna har over 38 kilometer overdækkede portici — det længste netværk i verden og et UNESCO-verdensarvssted siden 2021. De stammer fra det 12. århundrede, da byens voksende universitet fik husejere til at udvide de øverste etager ud over gaden for at skabe mere plads. Forskellige epoker efterlod forskellige stilarter: de ældre kvarterer har middelalderlige krydshvælv, området nær Piazza Maggiore har renæssancens kassetterede lofter. Due Torri (De To Tårne) er det, der er tilbage fra en periode, hvor velhavende familier konkurrerede om at bygge det højeste tårn i byen — der var over 100 af dem på et tidspunkt.",
        media: [
          {
            type: "image",
            src: "/media/bologna/bologna-street-due-torri.jpg",
            alt: "Bologna street at dusk with the medieval Due Torri towers rising above the rooftops",
            altZh: "黄昏时分的博洛尼亚街道，中世纪两塔高耸于屋顶之上",
            altDa: "Bolognagade i skumringen med de middelalderlige Due Torri-tårne, der rejser sig over tagene",
          },
          {
            type: "image",
            src: "/media/bologna/piazza-maggiore-clock-tower.jpg",
            alt: "Palazzo d'Accursio clock tower at sunset over Piazza Maggiore with dramatic clouds",
            altZh: "日落时分大广场上的阿库西奥宫钟楼，乌云翻涌",
            altDa: "Palazzo d'Accursio-klokketårn ved solnedgang over Piazza Maggiore med dramatiske skyer",
          },
          {
            type: "image",
            src: "/media/bologna/portico-exterior-columns.jpg",
            alt: "Long row of stone portico columns and arches lining a Bologna street at dusk",
            altZh: "黄昏时分博洛尼亚街道旁绵延的石柱拱廊",
            altDa: "Lang række af stenportikosøjler og buer langs en Bolognagade i skumringen",
          },
          {
            type: "image",
            src: "/media/bologna/medieval-iron-hook.jpg",
            alt: "Ornate medieval iron hook and ring fixed into an ancient brick wall",
            altZh: "古砖墙上固定的精美中世纪铁钩与铁环",
            altDa: "Ornamenteret middelalderlig jernkrog og -ring fastgjort til en gammel murstensvæg",
          },
          {
            type: "image",
            src: "/media/bologna/portico-barrel-vault.jpg",
            alt: "Warmly lit Bologna portico with repeating barrel-vaulted arches stretching into the distance",
            altZh: "暖光照耀下的博洛尼亚拱廊，连续的筒形拱顶延伸至远方",
            altDa: "Varmt oplyst Bolognaportico med gentagne tøndehvælvsbuer, der strækker sig ud i det fjerne",
          },
          {
            type: "image",
            src: "/media/bologna/portico-groin-vault.jpg",
            alt: "Dark atmospheric portico corridor with medieval groin-vaulted ceiling and globe wall lamps",
            altZh: "昏暗神秘的拱廊走廊，中世纪十字拱顶与球形壁灯交相辉映",
            altDa: "Mørk stemningsfuld portikokorridor med middelalderligt krydshvælvet loft og kugleformede væglamper",
          },
          {
            type: "image",
            src: "/media/bologna/portico-night-lanterns.jpg",
            alt: "Night-time Bologna portico with worn stone columns, hanging lanterns and a street sign for Piazza della Mercanzia",
            altZh: "夜晚的博洛尼亚拱廊，风化的石柱、悬挂的灯笼与商业广场路牌",
            altDa: "Nattigt Bolognaportico med slidte stensøjler, hængende lygter og et gadeskilt til Piazza della Mercanzia",
          },
          {
            type: "image",
            src: "/media/bologna/portico-coffered-ceiling.jpg",
            alt: "Elegant Renaissance portico with ornate coffered ceiling and tall classical columns at night",
            altZh: "夜晚的文艺复兴式拱廊，精美的格式天花板与高耸的古典圆柱",
            altDa: "Elegant renæssanceportico med ornamenteret kassetteret loft og høje klassiske søjler om natten",
          },
        ],
      },
      {
        title: "Day 2 - Drogheria della Rosa",
        titleZh: "第二天 - 德罗盖里亚·德拉·罗莎餐厅",
        titleDa: "Dag 2 - Drogheria della Rosa",
        description:
          "We had dinner at [Drogheria della Rosa](https://www.drogheriadellarosa.it/en/home/), a small restaurant with paintings covering most of the walls. We ordered Tortellini in Brodo — tortellini in a capon broth, the classic Bologna dish. The shape is said to come from a 16th-century innkeeper who was so taken by a noblewoman's navel that he modelled his pasta after it. The broth was clear and well seasoned. The Tagliatelle Ragù that followed was the best I've had — I tried it in five places across Emilia-Romagna, and this one stood out. The pasta had a good bite and the sauce had the right balance between salt, oil, and meat, without any one element taking over.",
        descriptionZh:
          "我们在[德罗盖里亚·德拉·罗莎](https://www.drogheriadellarosa.it/en/home/)用晚餐，这是一家墙上几乎挂满画作的小餐厅。我们点了肉汤馄饨（Tortellini in Brodo）——浸在阉鸡高汤中的馄饨，这是博洛尼亚的经典菜肴。据说这种形状来源于16世纪一位旅馆老板，他对一位贵族女子的肚脐印象深刻，以此为灵感塑造了自己的面食。高汤清澈，调味适当。随后的肉酱宽面（Tagliatelle Ragù）是我在艾米利亚-罗马涅区品尝过的五家餐厅中最好的一家。面条嚼劲十足，肉酱在咸度、油脂与肉香之间保持了恰当的平衡，没有任何一种味道过于突出。",
        descriptionDa:
          "Vi spiste til middag på [Drogheria della Rosa](https://www.drogheriadellarosa.it/en/home/), en lille restaurant med malerier på det meste af væggene. Vi bestilte Tortellini in Brodo — tortellini i en kapunbouillon, Bolognas klassiske ret. Formen siges at stamme fra en krovert fra 1500-tallet, der var så betaget af en adelsdames navle, at han formede sin pasta efter den. Bouillonen var klar og velsmagt. Tagliatelle Ragù, der fulgte, var den bedste, jeg har haft — jeg prøvede den på fem steder i Emilia-Romagna, og denne skilte sig ud. Pastaen havde et godt bid og saucen havde den rette balance mellem salt, olie og kød, uden at noget tog overhånd.",
        media: [
          {
            type: "image",
            src: "/media/bologna/drogheria-starter.jpg",
            alt: "Starter of thinly sliced braised meat with mixed salad leaves and colourful roasted vegetables",
            altZh: "前菜：薄切炖肉配什锦生菜与彩色烤蔬菜",
            altDa: "Forret med tyndtskåret braiseret kød med blandede salatblade og farverige bagte grøntsager",
          },
          {
            type: "image",
            src: "/media/bologna/drogheria-tortellini-tagliatelle.jpg",
            alt: "Restaurant table with Tortellini in Brodo in the foreground and Tagliatelle Ragù in the background, two glasses of red wine",
            altZh: "餐厅桌上：前景为肉汤馄饨，背景为肉酱宽面，两杯红酒相伴",
            altDa: "Restaurantbord med Tortellini in Brodo i forgrunden og Tagliatelle Ragù i baggrunden, to glas rødvin",
          },
          {
            type: "image",
            src: "/media/bologna/drogheria-main.jpg",
            alt: "Main course of braised meat in rich tomato sauce with roasted potatoes and grilled seasonal vegetables",
            altZh: "主菜：浓郁番茄汁炖肉配烤土豆与烤时令蔬菜",
            altDa: "Hovedret med braiseret kød i rig tomatsauce med ovnbagte kartofler og grillede sæsongrøntsager",
          },
        ],
      },
    ],
  },
  {
    id: "athens-2025-09",
    name: "Athens",
    nameZh: "雅典",
    nameDa: "Athen",
    country: "Greece",
    countryZh: "希腊",
    countryDa: "Grækenland",
    coordinates: { lat: 37.9838, lng: 23.7275 },
    date: "2025.09",
    summary:
      "Athens is one of those cities where the old and the new sit right next to each other without much fuss. The Acropolis shows up unexpectedly between buildings as you walk around. We sat on the Areopagus rock at dusk eating olives. A good city to wander.",
    summaryZh:
      "雅典是那种新旧共存、没有太多刻意感的城市。走在街上，卫城会在楼宇之间突然出现。黄昏时我们坐在战神山岩上吃橄榄。很适合随意闲逛的地方。",
    summaryDa:
      "Athen er en af de byer, hvor gammelt og nyt lever side om side uden at gøre et stort nummer ud af det. Akropolis dukker uventet op mellem bygningerne, når man går rundt. Vi sad på Areopagos-klippen i skumringen og spiste oliven. En god by at gå på opdagelse i.",
    imagePath: "/images/athens/placeholder.svg",
    imageAlt: "The Acropolis and Parthenon glowing at dusk above the Athens skyline",
    pinColor: "#7dd3fc",
  },
];

/** Sorted by date descending (most recent first) */
export const sortedDestinations = [...destinations].sort((a, b) =>
  b.date.localeCompare(a.date)
);

(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.MerchantRegionMatcher = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const PROVINCE_DATA = [
    ["北京市", ["北京"], ["北京市"]],
    ["天津市", ["天津"], ["天津市"]],
    ["上海市", ["上海"], ["上海市"]],
    ["重庆市", ["重庆"], ["重庆市"]],
    ["河北省", ["河北"], ["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市","雄安新区"]],
    ["山西省", ["山西"], ["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"]],
    ["内蒙古自治区", ["内蒙古","内蒙"], ["呼和浩特市","包头市","乌海市","赤峰市","通辽市","鄂尔多斯市","呼伦贝尔市","巴彦淖尔市","乌兰察布市","兴安盟","锡林郭勒盟","阿拉善盟"]],
    ["辽宁省", ["辽宁"], ["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"]],
    ["吉林省", ["吉林"], ["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"]],
    ["黑龙江省", ["黑龙江"], ["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"]],
    ["江苏省", ["江苏"], ["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"]],
    ["浙江省", ["浙江"], ["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"]],
    ["安徽省", ["安徽"], ["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","六安市","亳州市","池州市","宣城市"]],
    ["福建省", ["福建"], ["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"]],
    ["江西省", ["江西"], ["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"]],
    ["山东省", ["山东"], ["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","临沂市","德州市","聊城市","滨州市","菏泽市"]],
    ["河南省", ["河南"], ["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"]],
    ["湖北省", ["湖北"], ["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"]],
    ["湖南省", ["湖南"], ["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"]],
    ["广东省", ["广东"], ["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"]],
    ["广西壮族自治区", ["广西"], ["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"]],
    ["海南省", ["海南"], ["海口市","三亚市","三沙市","儋州市","五指山市","琼海市","文昌市","万宁市","东方市","定安县","屯昌县","澄迈县","临高县","白沙黎族自治县","昌江黎族自治县","乐东黎族自治县","陵水黎族自治县","保亭黎族苗族自治县","琼中黎族苗族自治县"]],
    ["四川省", ["四川"], ["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"]],
    ["贵州省", ["贵州"], ["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"]],
    ["云南省", ["云南"], ["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"]],
    ["西藏自治区", ["西藏"], ["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"]],
    ["陕西省", ["陕西"], ["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"]],
    ["甘肃省", ["甘肃"], ["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"]],
    ["青海省", ["青海"], ["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族藏族自治州"]],
    ["宁夏回族自治区", ["宁夏"], ["银川市","石嘴山市","吴忠市","固原市","中卫市"]],
    ["新疆维吾尔自治区", ["新疆"], ["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市","北屯市","铁门关市","双河市","可克达拉市","昆玉市","胡杨河市","新星市","白杨市"]],
    ["香港特别行政区", ["香港"], ["香港特别行政区"]],
    ["澳门特别行政区", ["澳门"], ["澳门特别行政区"]],
    ["台湾省", ["台湾"], ["台北市","新北市","桃园市","台中市","台南市","高雄市","基隆市","新竹市","嘉义市"]]
  ];

  // County-level cities / prominent counties & districts mapped to their prefecture-level city
  const SUBCITY_GROUPS = [
    ["湖南省", "株洲市", ["醴陵市","醴陵","攸县","茶陵县","茶陵","炎陵县","炎陵","渌口区","渌口","荷塘区","芦淞区","石峰区","天元区"]],
    ["湖南省", "长沙市", ["浏阳市","浏阳","宁乡市","宁乡"]],
    ["湖南省", "湘潭市", ["湘乡市","湘乡","韶山市","韶山"]],
    ["湖南省", "衡阳市", ["耒阳市","耒阳","常宁市","常宁"]],
    ["湖南省", "岳阳市", ["汨罗市","汨罗","临湘市","临湘"]],
    ["湖南省", "常德市", ["津市市","津市"]],
    ["湖南省", "益阳市", ["沅江市","沅江"]],
    ["湖南省", "郴州市", ["资兴市","资兴"]],
    ["湖南省", "永州市", ["祁阳市","祁阳"]],
    ["湖南省", "怀化市", ["洪江市","洪江"]],
    ["湖南省", "娄底市", ["冷水江市","冷水江","涟源市","涟源"]],
    ["湖南省", "湘西土家族苗族自治州", ["吉首市","吉首"]],
    ["江西省", "宜春市", ["丰城市","丰城","高安市","高安","樟树市","樟树","上高县","上高","万载县","万载","铜鼓县","铜鼓","奉新县","奉新","宜丰县","宜丰","靖安县","靖安","袁州区","袁州"]],
    ["江西省", "九江市", ["瑞昌市","瑞昌","共青城市","共青城","庐山市"]],
    ["江西省", "赣州市", ["瑞金市","瑞金","龙南市","龙南"]],
    ["江西省", "上饶市", ["德兴市","德兴"]],
    ["江西省", "鹰潭市", ["贵溪市","贵溪"]],
    ["江西省", "吉安市", ["井冈山市","井冈山"]],
    ["江西省", "景德镇市", ["乐平市","乐平"]],
    ["江苏省", "苏州市", ["昆山市","昆山","常熟市","常熟","张家港市","张家港","太仓市","太仓"]],
    ["江苏省", "无锡市", ["江阴市","江阴","宜兴市","宜兴"]],
    ["江苏省", "常州市", ["溧阳市","溧阳"]],
    ["江苏省", "南通市", ["启东市","启东","如皋市","如皋","海安市","海安"]],
    ["江苏省", "徐州市", ["新沂市","新沂","邳州市","邳州"]],
    ["江苏省", "盐城市", ["东台市","东台"]],
    ["江苏省", "扬州市", ["仪征市","仪征","高邮市","高邮"]],
    ["江苏省", "镇江市", ["丹阳市","丹阳","扬中市","扬中","句容市","句容"]],
    ["江苏省", "泰州市", ["兴化市","兴化","靖江市","靖江","泰兴市","泰兴"]],
    ["浙江省", "杭州市", ["建德市","建德"]],
    ["浙江省", "宁波市", ["余姚市","余姚","慈溪市","慈溪"]],
    ["浙江省", "温州市", ["瑞安市","瑞安","乐清市","乐清","龙港市","龙港"]],
    ["浙江省", "嘉兴市", ["海宁市","海宁","平湖市","平湖","桐乡市","桐乡"]],
    ["浙江省", "绍兴市", ["诸暨市","诸暨","嵊州市","嵊州"]],
    ["浙江省", "金华市", ["义乌市","义乌","东阳市","东阳","永康市","永康","兰溪市","兰溪"]],
    ["浙江省", "衢州市", ["江山市","江山"]],
    ["浙江省", "台州市", ["温岭市","温岭","临海市","临海","玉环市","玉环"]],
    ["浙江省", "丽水市", ["龙泉市","龙泉"]],
    ["安徽省", "合肥市", ["巢湖市","巢湖"]],
    ["安徽省", "芜湖市", ["无为市","无为"]],
    ["安徽省", "安庆市", ["桐城市","桐城","潜山市","潜山"]],
    ["安徽省", "滁州市", ["天长市","天长","明光市","明光"]],
    ["安徽省", "阜阳市", ["界首市","界首"]],
    ["安徽省", "宣城市", ["宁国市","宁国","广德市","广德"]],
    ["福建省", "福州市", ["福清市","福清"]],
    ["福建省", "泉州市", ["石狮市","石狮","晋江市","晋江","南安市","南安"]],
    ["福建省", "三明市", ["永安市","永安"]],
    ["福建省", "南平市", ["邵武市","邵武","武夷山市","武夷山","建瓯市","建瓯"]],
    ["福建省", "龙岩市", ["漳平市","漳平"]],
    ["福建省", "宁德市", ["福安市","福安","福鼎市","福鼎"]],
    ["山东省", "青岛市", ["胶州市","胶州","平度市","平度","莱西市","莱西"]],
    ["山东省", "枣庄市", ["滕州市","滕州"]],
    ["山东省", "烟台市", ["龙口市","龙口","莱阳市","莱阳","莱州市","莱州","招远市","招远","栖霞市","栖霞","海阳市","海阳"]],
    ["山东省", "潍坊市", ["青州市","青州","诸城市","诸城","寿光市","寿光","安丘市","安丘","高密市","高密","昌邑市","昌邑"]],
    ["山东省", "济宁市", ["曲阜市","曲阜","邹城市","邹城"]],
    ["山东省", "泰安市", ["新泰市","新泰","肥城市","肥城"]],
    ["山东省", "威海市", ["荣成市","荣成","乳山市","乳山"]],
    ["山东省", "德州市", ["乐陵市","乐陵","禹城市","禹城"]],
    ["山东省", "聊城市", ["临清市","临清"]],
    ["山东省", "滨州市", ["邹平市","邹平"]],
    ["广东省", "揭阳市", ["普宁市","普宁"]],
    ["广东省", "江门市", ["台山市","台山","开平市","开平","鹤山市","鹤山","恩平市","恩平"]],
    ["广东省", "湛江市", ["廉江市","廉江","雷州市","雷州","吴川市","吴川"]],
    ["广东省", "茂名市", ["高州市","高州","化州市","化州","信宜市","信宜"]],
    ["广东省", "梅州市", ["兴宁市","兴宁"]],
    ["广东省", "汕尾市", ["陆丰市","陆丰"]],
    ["广东省", "阳江市", ["阳春市","阳春"]],
    ["广东省", "清远市", ["英德市","英德","连州市","连州"]],
    ["广东省", "云浮市", ["罗定市","罗定"]],
    ["广东省", "韶关市", ["乐昌市","乐昌","南雄市","南雄"]],
    ["广东省", "肇庆市", ["四会市","四会"]],
    ["河南省", "郑州市", ["巩义市","巩义","荥阳市","荥阳","新密市","新密","新郑市","新郑","登封市","登封"]],
    ["河南省", "平顶山市", ["舞钢市","舞钢","汝州市","汝州"]],
    ["河南省", "安阳市", ["林州市","林州"]],
    ["河南省", "新乡市", ["卫辉市","卫辉","辉县市","辉县","长垣市","长垣"]],
    ["河南省", "焦作市", ["沁阳市","沁阳","孟州市","孟州"]],
    ["河南省", "许昌市", ["禹州市","禹州","长葛市","长葛"]],
    ["河南省", "三门峡市", ["义马市","义马","灵宝市","灵宝"]],
    ["河南省", "南阳市", ["邓州市","邓州"]],
    ["河南省", "商丘市", ["永城市","永城"]],
    ["河南省", "周口市", ["项城市","项城"]],
    ["河北省", "石家庄市", ["辛集市","辛集","晋州市","晋州","新乐市","新乐"]],
    ["河北省", "唐山市", ["遵化市","遵化","迁安市","迁安","滦州市","滦州"]],
    ["河北省", "邯郸市", ["武安市","武安"]],
    ["河北省", "邢台市", ["南宫市","南宫","沙河市","沙河"]],
    ["河北省", "保定市", ["涿州市","涿州","定州市","定州","安国市","安国","高碑店市","高碑店"]],
    ["河北省", "沧州市", ["泊头市","泊头","任丘市","任丘","黄骅市","黄骅","河间市","河间"]],
    ["河北省", "廊坊市", ["霸州市","霸州","三河市","三河","燕郊"]],
    ["河北省", "衡水市", ["深州市","深州"]],
    ["湖北省", "黄石市", ["大冶市","大冶"]],
    ["湖北省", "十堰市", ["丹江口市","丹江口"]],
    ["湖北省", "宜昌市", ["宜都市","宜都","当阳市","当阳","枝江市","枝江"]],
    ["湖北省", "襄阳市", ["老河口市","老河口","枣阳市","枣阳","宜城市","宜城"]],
    ["湖北省", "荆门市", ["钟祥市","钟祥","京山市","京山"]],
    ["湖北省", "孝感市", ["应城市","应城","安陆市","安陆","汉川市","汉川"]],
    ["湖北省", "荆州市", ["石首市","石首","洪湖市","洪湖","松滋市","松滋","监利市","监利"]],
    ["湖北省", "黄冈市", ["麻城市","麻城","武穴市","武穴"]],
    ["湖北省", "咸宁市", ["赤壁市","赤壁"]],
    ["湖北省", "随州市", ["广水市","广水"]],
    ["湖北省", "恩施土家族苗族自治州", ["恩施市","利川市","利川"]],
    ["四川省", "成都市", ["都江堰市","都江堰","彭州市","彭州","邛崃市","邛崃","崇州市","崇州","简阳市","简阳"]],
    ["四川省", "德阳市", ["广汉市","广汉","什邡市","什邡","绵竹市","绵竹"]],
    ["四川省", "绵阳市", ["江油市","江油"]],
    ["四川省", "乐山市", ["峨眉山市","峨眉山"]],
    ["四川省", "南充市", ["阆中市","阆中"]],
    ["四川省", "凉山彝族自治州", ["西昌市","西昌"]],
    ["四川省", "甘孜藏族自治州", ["康定市","康定"]],
    ["贵州省", "遵义市", ["赤水市","赤水","仁怀市","仁怀"]],
    ["贵州省", "黔东南苗族侗族自治州", ["凯里市","凯里"]],
    ["贵州省", "黔南布依族苗族自治州", ["都匀市","都匀","福泉市","福泉"]],
    ["贵州省", "黔西南布依族苗族自治州", ["兴义市","兴义"]],
    ["云南省", "昆明市", ["安宁市","安宁"]],
    ["云南省", "曲靖市", ["宣威市","宣威"]],
    ["云南省", "红河哈尼族彝族自治州", ["个旧市","个旧","开远市","开远","蒙自市","蒙自","弥勒市","弥勒"]],
    ["云南省", "西双版纳傣族自治州", ["景洪市","景洪"]],
    ["云南省", "保山市", ["腾冲市","腾冲"]],
    ["云南省", "德宏傣族景颇族自治州", ["瑞丽市","瑞丽","芒市"]],
    ["云南省", "迪庆藏族自治州", ["香格里拉市","香格里拉"]],
    ["云南省", "大理白族自治州", ["大理市"]],
    ["广西壮族自治区", "贵港市", ["桂平市","桂平"]],
    ["广西壮族自治区", "玉林市", ["北流市","北流"]],
    ["广西壮族自治区", "防城港市", ["东兴市","东兴"]],
    ["广西壮族自治区", "崇左市", ["凭祥市","凭祥"]],
    ["广西壮族自治区", "百色市", ["靖西市","靖西"]],
    ["陕西省", "咸阳市", ["兴平市","兴平","彬州市","彬州"]],
    ["陕西省", "渭南市", ["韩城市","韩城","华阴市","华阴"]],
    ["陕西省", "榆林市", ["神木市","神木"]],
    ["甘肃省", "酒泉市", ["玉门市","玉门","敦煌市","敦煌"]],
    ["青海省", "海西蒙古族藏族自治州", ["格尔木市","格尔木","德令哈市","德令哈"]],
    ["吉林省", "延边朝鲜族自治州", ["延吉市","延吉","图们市","敦化市","敦化","珲春市","珲春"]],
    ["内蒙古自治区", "呼伦贝尔市", ["满洲里市","满洲里","牙克石市","扎兰屯市","额尔古纳市"]],
    ["内蒙古自治区", "锡林郭勒盟", ["二连浩特市","二连浩特","锡林浩特市","锡林浩特"]],
    ["黑龙江省", "牡丹江市", ["绥芬河市","绥芬河","海林市","宁安市","穆棱市"]],
    ["黑龙江省", "佳木斯市", ["同江市","富锦市","抚远市","抚远"]],
    ["辽宁省", "大连市", ["瓦房店市","瓦房店","庄河市","庄河"]],
    ["辽宁省", "鞍山市", ["海城市","海城"]],
    ["辽宁省", "丹东市", ["东港市","东港","凤城市","凤城"]],
    ["辽宁省", "营口市", ["盖州市","盖州","大石桥市","大石桥"]],
    ["辽宁省", "葫芦岛市", ["兴城市","兴城"]],
    ["宁夏回族自治区", "银川市", ["灵武市","灵武"]],
    ["宁夏回族自治区", "吴忠市", ["青铜峡市","青铜峡"]],
    ["新疆维吾尔自治区", "伊犁哈萨克自治州", ["伊宁市","伊宁","奎屯市","奎屯","霍尔果斯市","霍尔果斯"]],
    ["新疆维吾尔自治区", "巴音郭楞蒙古自治州", ["库尔勒市","库尔勒"]],
    ["新疆维吾尔自治区", "阿克苏地区", ["阿克苏市","库车市","库车"]],
    ["新疆维吾尔自治区", "塔城地区", ["乌苏市","乌苏"]],
    ["新疆维吾尔自治区", "昌吉回族自治州", ["昌吉市","阜康市","阜康"]]
  ];

  // Unambiguous China landline area codes -> [province, city] (shared codes like 0731/028/029/024 omitted)
  const UNIQUE_AREA_CODES = {
    "010": ["北京市","北京市"], "021": ["上海市","上海市"], "022": ["天津市","天津市"], "023": ["重庆市","重庆市"],
    "020": ["广东省","广州市"], "025": ["江苏省","南京市"], "027": ["湖北省","武汉市"],
    "0310": ["河北省","邯郸市"], "0311": ["河北省","石家庄市"], "0312": ["河北省","保定市"], "0313": ["河北省","张家口市"],
    "0314": ["河北省","承德市"], "0315": ["河北省","唐山市"], "0316": ["河北省","廊坊市"], "0317": ["河北省","沧州市"],
    "0318": ["河北省","衡水市"], "0319": ["河北省","邢台市"], "0335": ["河北省","秦皇岛市"],
    "0349": ["山西省","朔州市"], "0350": ["山西省","忻州市"], "0351": ["山西省","太原市"], "0352": ["山西省","大同市"],
    "0353": ["山西省","阳泉市"], "0354": ["山西省","晋中市"], "0355": ["山西省","长治市"], "0356": ["山西省","晋城市"],
    "0357": ["山西省","临汾市"], "0358": ["山西省","吕梁市"], "0359": ["山西省","运城市"],
    "0370": ["河南省","商丘市"], "0371": ["河南省","郑州市"], "0372": ["河南省","安阳市"], "0373": ["河南省","新乡市"],
    "0374": ["河南省","许昌市"], "0375": ["河南省","平顶山市"], "0376": ["河南省","信阳市"], "0377": ["河南省","南阳市"],
    "0379": ["河南省","洛阳市"], "0391": ["河南省","焦作市"], "0392": ["河南省","鹤壁市"], "0393": ["河南省","濮阳市"],
    "0394": ["河南省","周口市"], "0395": ["河南省","漯河市"], "0396": ["河南省","驻马店市"], "0398": ["河南省","三门峡市"],
    "0411": ["辽宁省","大连市"], "0412": ["辽宁省","鞍山市"], "0415": ["辽宁省","丹东市"], "0416": ["辽宁省","锦州市"],
    "0417": ["辽宁省","营口市"], "0418": ["辽宁省","阜新市"], "0419": ["辽宁省","辽阳市"], "0421": ["辽宁省","朝阳市"],
    "0427": ["辽宁省","盘锦市"], "0429": ["辽宁省","葫芦岛市"],
    "0431": ["吉林省","长春市"], "0432": ["吉林省","吉林市"], "0433": ["吉林省","延边朝鲜族自治州"], "0434": ["吉林省","四平市"],
    "0435": ["吉林省","通化市"], "0436": ["吉林省","白城市"], "0437": ["吉林省","辽源市"], "0438": ["吉林省","松原市"], "0439": ["吉林省","白山市"],
    "0451": ["黑龙江省","哈尔滨市"], "0452": ["黑龙江省","齐齐哈尔市"], "0453": ["黑龙江省","牡丹江市"], "0454": ["黑龙江省","佳木斯市"],
    "0455": ["黑龙江省","绥化市"], "0456": ["黑龙江省","黑河市"], "0457": ["黑龙江省","大兴安岭地区"], "0458": ["黑龙江省","伊春市"],
    "0459": ["黑龙江省","大庆市"], "0464": ["黑龙江省","七台河市"], "0467": ["黑龙江省","鸡西市"], "0468": ["黑龙江省","鹤岗市"], "0469": ["黑龙江省","双鸭山市"],
    "0470": ["内蒙古自治区","呼伦贝尔市"], "0471": ["内蒙古自治区","呼和浩特市"], "0472": ["内蒙古自治区","包头市"], "0473": ["内蒙古自治区","乌海市"],
    "0474": ["内蒙古自治区","乌兰察布市"], "0475": ["内蒙古自治区","通辽市"], "0476": ["内蒙古自治区","赤峰市"], "0477": ["内蒙古自治区","鄂尔多斯市"],
    "0478": ["内蒙古自治区","巴彦淖尔市"], "0479": ["内蒙古自治区","锡林郭勒盟"], "0482": ["内蒙古自治区","兴安盟"], "0483": ["内蒙古自治区","阿拉善盟"],
    "0510": ["江苏省","无锡市"], "0511": ["江苏省","镇江市"], "0512": ["江苏省","苏州市"], "0513": ["江苏省","南通市"],
    "0514": ["江苏省","扬州市"], "0515": ["江苏省","盐城市"], "0516": ["江苏省","徐州市"], "0517": ["江苏省","淮安市"],
    "0518": ["江苏省","连云港市"], "0519": ["江苏省","常州市"], "0523": ["江苏省","泰州市"], "0527": ["江苏省","宿迁市"],
    "0530": ["山东省","菏泽市"], "0531": ["山东省","济南市"], "0532": ["山东省","青岛市"], "0533": ["山东省","淄博市"],
    "0534": ["山东省","德州市"], "0535": ["山东省","烟台市"], "0536": ["山东省","潍坊市"], "0537": ["山东省","济宁市"],
    "0538": ["山东省","泰安市"], "0539": ["山东省","临沂市"], "0543": ["山东省","滨州市"], "0546": ["山东省","东营市"],
    "0631": ["山东省","威海市"], "0632": ["山东省","枣庄市"], "0633": ["山东省","日照市"], "0635": ["山东省","聊城市"],
    "0550": ["安徽省","滁州市"], "0551": ["安徽省","合肥市"], "0552": ["安徽省","蚌埠市"], "0553": ["安徽省","芜湖市"],
    "0554": ["安徽省","淮南市"], "0555": ["安徽省","马鞍山市"], "0556": ["安徽省","安庆市"], "0557": ["安徽省","宿州市"],
    "0558": ["安徽省","阜阳市"], "0559": ["安徽省","黄山市"], "0561": ["安徽省","淮北市"], "0562": ["安徽省","铜陵市"],
    "0563": ["安徽省","宣城市"], "0564": ["安徽省","六安市"], "0566": ["安徽省","池州市"],
    "0570": ["浙江省","衢州市"], "0571": ["浙江省","杭州市"], "0572": ["浙江省","湖州市"], "0573": ["浙江省","嘉兴市"],
    "0574": ["浙江省","宁波市"], "0575": ["浙江省","绍兴市"], "0576": ["浙江省","台州市"], "0577": ["浙江省","温州市"],
    "0578": ["浙江省","丽水市"], "0579": ["浙江省","金华市"], "0580": ["浙江省","舟山市"],
    "0591": ["福建省","福州市"], "0592": ["福建省","厦门市"], "0593": ["福建省","宁德市"], "0594": ["福建省","莆田市"],
    "0595": ["福建省","泉州市"], "0596": ["福建省","漳州市"], "0597": ["福建省","龙岩市"], "0598": ["福建省","三明市"], "0599": ["福建省","南平市"],
    "0701": ["江西省","鹰潭市"], "0790": ["江西省","新余市"], "0791": ["江西省","南昌市"], "0792": ["江西省","九江市"],
    "0793": ["江西省","上饶市"], "0794": ["江西省","抚州市"], "0795": ["江西省","宜春市"], "0796": ["江西省","吉安市"],
    "0797": ["江西省","赣州市"], "0798": ["江西省","景德镇市"], "0799": ["江西省","萍乡市"],
    "0710": ["湖北省","襄阳市"], "0711": ["湖北省","鄂州市"], "0712": ["湖北省","孝感市"], "0713": ["湖北省","黄冈市"],
    "0714": ["湖北省","黄石市"], "0715": ["湖北省","咸宁市"], "0716": ["湖北省","荆州市"], "0717": ["湖北省","宜昌市"],
    "0718": ["湖北省","恩施土家族苗族自治州"], "0719": ["湖北省","十堰市"], "0722": ["湖北省","随州市"], "0724": ["湖北省","荆门市"],
    "0730": ["湖南省","岳阳市"], "0734": ["湖南省","衡阳市"], "0735": ["湖南省","郴州市"], "0736": ["湖南省","常德市"],
    "0737": ["湖南省","益阳市"], "0738": ["湖南省","娄底市"], "0739": ["湖南省","邵阳市"], "0743": ["湖南省","湘西土家族苗族自治州"],
    "0744": ["湖南省","张家界市"], "0745": ["湖南省","怀化市"], "0746": ["湖南省","永州市"],
    "0750": ["广东省","江门市"], "0751": ["广东省","韶关市"], "0752": ["广东省","惠州市"], "0753": ["广东省","梅州市"],
    "0754": ["广东省","汕头市"], "0755": ["广东省","深圳市"], "0756": ["广东省","珠海市"], "0757": ["广东省","佛山市"],
    "0758": ["广东省","肇庆市"], "0759": ["广东省","湛江市"], "0760": ["广东省","中山市"], "0762": ["广东省","河源市"],
    "0763": ["广东省","清远市"], "0766": ["广东省","云浮市"], "0768": ["广东省","潮州市"], "0769": ["广东省","东莞市"],
    "0660": ["广东省","汕尾市"], "0662": ["广东省","阳江市"], "0663": ["广东省","揭阳市"], "0668": ["广东省","茂名市"],
    "0770": ["广西壮族自治区","防城港市"], "0771": ["广西壮族自治区","南宁市"], "0772": ["广西壮族自治区","柳州市"], "0773": ["广西壮族自治区","桂林市"],
    "0774": ["广西壮族自治区","梧州市"], "0775": ["广西壮族自治区","玉林市"], "0776": ["广西壮族自治区","百色市"], "0777": ["广西壮族自治区","钦州市"],
    "0778": ["广西壮族自治区","河池市"], "0779": ["广西壮族自治区","北海市"],
    "0812": ["四川省","攀枝花市"], "0813": ["四川省","自贡市"], "0816": ["四川省","绵阳市"], "0817": ["四川省","南充市"],
    "0818": ["四川省","达州市"], "0825": ["四川省","遂宁市"], "0826": ["四川省","广安市"], "0827": ["四川省","巴中市"],
    "0830": ["四川省","泸州市"], "0831": ["四川省","宜宾市"], "0832": ["四川省","内江市"], "0833": ["四川省","乐山市"],
    "0834": ["四川省","凉山彝族自治州"], "0835": ["四川省","雅安市"], "0836": ["四川省","甘孜藏族自治州"], "0837": ["四川省","阿坝藏族羌族自治州"],
    "0838": ["四川省","德阳市"], "0839": ["四川省","广元市"],
    "0851": ["贵州省","贵阳市"], "0854": ["贵州省","黔南布依族苗族自治州"], "0855": ["贵州省","黔东南苗族侗族自治州"], "0856": ["贵州省","铜仁市"],
    "0857": ["贵州省","毕节市"], "0858": ["贵州省","六盘水市"], "0859": ["贵州省","黔西南布依族苗族自治州"],
    "0870": ["云南省","昭通市"], "0871": ["云南省","昆明市"], "0872": ["云南省","大理白族自治州"], "0873": ["云南省","红河哈尼族彝族自治州"],
    "0874": ["云南省","曲靖市"], "0875": ["云南省","保山市"], "0876": ["云南省","文山壮族苗族自治州"], "0877": ["云南省","玉溪市"],
    "0878": ["云南省","楚雄彝族自治州"], "0879": ["云南省","普洱市"], "0883": ["云南省","临沧市"], "0886": ["云南省","怒江傈僳族自治州"],
    "0887": ["云南省","迪庆藏族自治州"], "0888": ["云南省","丽江市"], "0691": ["云南省","西双版纳傣族自治州"], "0692": ["云南省","德宏傣族景颇族自治州"],
    "0891": ["西藏自治区","拉萨市"], "0892": ["西藏自治区","日喀则市"], "0893": ["西藏自治区","山南市"], "0894": ["西藏自治区","林芝市"],
    "0895": ["西藏自治区","昌都市"], "0896": ["西藏自治区","那曲市"], "0897": ["西藏自治区","阿里地区"],
    "0911": ["陕西省","延安市"], "0912": ["陕西省","榆林市"], "0913": ["陕西省","渭南市"], "0914": ["陕西省","商洛市"],
    "0915": ["陕西省","安康市"], "0916": ["陕西省","汉中市"], "0917": ["陕西省","宝鸡市"], "0919": ["陕西省","铜川市"],
    "0930": ["甘肃省","临夏回族自治州"], "0931": ["甘肃省","兰州市"], "0932": ["甘肃省","定西市"], "0933": ["甘肃省","平凉市"],
    "0934": ["甘肃省","庆阳市"], "0935": ["甘肃省","武威市"], "0936": ["甘肃省","张掖市"], "0937": ["甘肃省","酒泉市"],
    "0938": ["甘肃省","天水市"], "0939": ["甘肃省","陇南市"], "0941": ["甘肃省","甘南藏族自治州"], "0943": ["甘肃省","白银市"],
    "0951": ["宁夏回族自治区","银川市"], "0952": ["宁夏回族自治区","石嘴山市"], "0953": ["宁夏回族自治区","吴忠市"],
    "0954": ["宁夏回族自治区","固原市"], "0955": ["宁夏回族自治区","中卫市"],
    "0970": ["青海省","海北藏族自治州"], "0971": ["青海省","西宁市"], "0972": ["青海省","海东市"], "0973": ["青海省","黄南藏族自治州"],
    "0974": ["青海省","海南藏族自治州"], "0975": ["青海省","果洛藏族自治州"], "0976": ["青海省","玉树藏族自治州"], "0977": ["青海省","海西蒙古族藏族自治州"],
    "0990": ["新疆维吾尔自治区","克拉玛依市"], "0991": ["新疆维吾尔自治区","乌鲁木齐市"], "0993": ["新疆维吾尔自治区","石河子市"],
    "0994": ["新疆维吾尔自治区","昌吉回族自治州"], "0995": ["新疆维吾尔自治区","吐鲁番市"], "0996": ["新疆维吾尔自治区","巴音郭楞蒙古自治州"],
    "0997": ["新疆维吾尔自治区","阿克苏地区"], "0998": ["新疆维吾尔自治区","喀什地区"], "0999": ["新疆维吾尔自治区","伊犁哈萨克自治州"],
    "0901": ["新疆维吾尔自治区","塔城地区"], "0902": ["新疆维吾尔自治区","哈密市"], "0903": ["新疆维吾尔自治区","和田地区"],
    "0906": ["新疆维吾尔自治区","阿勒泰地区"], "0908": ["新疆维吾尔自治区","克孜勒苏柯尔克孜自治州"], "0909": ["新疆维吾尔自治区","博尔塔拉蒙古自治州"]
  };

  // Bare short names that frequently appear in national brands/street names and should not match bare in shop/address text
  const TABLE_BARE_BLOCKLIST = new Set([
    "朝阳","中山","黄山","泰山","衡山","庐山","西湖","和平","大同","吉林","海南",
    "北京","上海","天津","重庆","广州","深圳","杭州","南京","成都","武汉","香港","澳门","台湾",
    "白银","天水","白城","白山","长治","四平","三明","百色","东方","海东","海南","新星","双河","白杨"
  ]);

  const DIRECT_PROVINCES = new Set([
    "北京市","天津市","上海市","重庆市","香港特别行政区","澳门特别行政区"
  ]);

  const ETHNIC_ZHOU_RE = /(?:土家族|苗族|彝族|藏族|羌族|回族|壮族|布依族|侗族|瑶族|白族|傣族|景颇族|傈僳族|哈尼族|朝鲜族|蒙古族|蒙古|哈萨克|柯尔克孜|维吾尔|黎族|满族)+自治(?:州|县)$/;

  function buildCityAliases(province, city) {
    const aliases = new Set([city]);
    if (DIRECT_PROVINCES.has(province)) {
      const shortName = province.replace(/(?:市|特别行政区)$/, "");
      aliases.add(shortName);
      return [...aliases];
    }
    if (city === "海南藏族自治州") {
      // Never use bare "海南" because it conflicts with 海南省
      aliases.add("海南州");
      return [...aliases];
    }
    if (city === "吉林市") {
      // Keep full "吉林市" as city token; bare "吉林" handled specially
      return [...aliases];
    }
    if (city.endsWith("自治州")) {
      const stem = city.replace(ETHNIC_ZHOU_RE, "");
      if (stem.length >= 2) {
        aliases.add(stem + "州");
        aliases.add(stem);
      }
      if (city === "巴音郭楞蒙古自治州") aliases.add("巴州");
      if (city === "克孜勒苏柯尔克孜自治州") aliases.add("克州");
      if (city === "博尔塔拉蒙古自治州") aliases.add("博州");
      if (city === "西双版纳傣族自治州") aliases.add("版纳");
    } else if (city.endsWith("自治县")) {
      const stem = city.replace(ETHNIC_ZHOU_RE, "");
      if (stem.length >= 2) {
        aliases.add(stem + "县");
        aliases.add(stem);
      }
    } else if (city.endsWith("地区") || city.endsWith("林区") || city.endsWith("新区")) {
      const stem = city.slice(0, -2);
      if (stem.length >= 2) aliases.add(stem);
    } else if (city.endsWith("市") || city.endsWith("盟") || city.endsWith("县")) {
      const stem = city.slice(0, -1);
      if (stem.length >= 2) aliases.add(stem);
    }
    return [...aliases];
  }

  // Build flat indexes
  const PROVINCE_TOKENS = [];
  const CITY_TOKENS = [];
  const CITY_BY_EXACT = new Map();
  const PROVINCE_LIST = [];

  for (const [province, pAliases, cities] of PROVINCE_DATA) {
    PROVINCE_LIST.push(province);
    for (const token of [province, ...pAliases]) {
      PROVINCE_TOKENS.push({ token, province });
    }
    for (const city of cities) {
      const aliases = buildCityAliases(province, city);
      for (const alias of aliases) {
        CITY_TOKENS.push({
          token: alias,
          province,
          city,
          isFull: alias === city || /(?:市|州|盟|地区|林区|新区|县|特别行政区)$/.test(alias),
          isSubcity: false
        });
        if (!CITY_BY_EXACT.has(alias)) {
          CITY_BY_EXACT.set(alias, { province, city });
        }
      }
    }
  }

  const SUBCITY_TOKENS = [];
  for (const [province, city, names] of SUBCITY_GROUPS) {
    for (const name of names) {
      const isFull = /(?:市|县|区)$/.test(name);
      SUBCITY_TOKENS.push({ token: name, province, city, isFull, isSubcity: true });
      if (!CITY_BY_EXACT.has(name)) {
        CITY_BY_EXACT.set(name, { province, city });
      }
    }
  }

  PROVINCE_TOKENS.sort((a, b) => b.token.length - a.token.length);
  CITY_TOKENS.sort((a, b) => b.token.length - a.token.length || (b.isFull ? 1 : 0) - (a.isFull ? 1 : 0));
  SUBCITY_TOKENS.sort((a, b) => b.token.length - a.token.length || (b.isFull ? 1 : 0) - (a.isFull ? 1 : 0));

  function cleanText(value) {
    return String(value ?? "").replace(/^\uFEFF/, "").trim();
  }

  function normalizeText(value) {
    return cleanText(value).normalize("NFKC").replace(/\s+/g, "");
  }

  function stripExtension(fileName) {
    return cleanText(fileName).replace(/\.[^.]+$/, "");
  }

  function stripIndustryFromName(baseName, industries) {
    let text = baseName;
    if (!Array.isArray(industries) || !industries.length) return text;
    const sorted = industries
      .map((item) => cleanText(typeof item === "string" ? item : item?.name))
      .filter((name) => name.length >= 2)
      .sort((a, b) => b.length - a.length);
    for (const ind of sorted) {
      if (text.includes(ind)) {
        text = text.split(ind).join(" ");
      }
    }
    return text;
  }

  function detectProvinceInText(text) {
    for (const item of PROVINCE_TOKENS) {
      if (text.includes(item.token)) return item.province;
    }
    return "";
  }

  function matchFromFileName(fileName, industries) {
    const rawBase = normalizeText(stripExtension(fileName));
    if (!rawBase) return { province: "", city: "", source: "" };

    // Try with industry terms removed first so industry keywords never interfere, then fall back to raw base
    const candidates = [normalizeText(stripIndustryFromName(rawBase, industries)), rawBase];

    for (const text of candidates) {
      if (!text) continue;
      const explicitProvince = detectProvinceInText(text);

      // Special case: "吉林市" vs "吉林省" + other city vs bare "吉林"
      if (text.includes("吉林市")) {
        return { province: "吉林省", city: "吉林市", source: "filename" };
      }

      // 1. Check prefecture-level cities (prefer city belonging to explicitProvince if present)
      const cityHits = [];
      for (const entry of CITY_TOKENS) {
        if (!text.includes(entry.token)) continue;
        // Avoid matching direct municipality as city if another province's city also matches? Direct municipalities are valid.
        cityHits.push(entry);
      }

      if (cityHits.length) {
        // Filter out direct-municipality false hits if an explicit non-direct province is present
        let filtered = cityHits;
        if (explicitProvince) {
          const sameProv = cityHits.filter((item) => item.province === explicitProvince);
          if (sameProv.length) filtered = sameProv;
        }
        // Prefer longer token, then full-suffix token, then non-direct over direct only if longer
        filtered.sort((a, b) => {
          if (b.token.length !== a.token.length) return b.token.length - a.token.length;
          if (b.isFull !== a.isFull) return b.isFull ? 1 : -1;
          return 0;
        });
        return {
          province: filtered[0].province,
          city: filtered[0].city,
          source: "filename"
        };
      }

      // 2. Check county-level cities / prominent counties in filename (e.g. 昆山汽修.csv, 醴陵汽修.csv, 义乌小商品.xlsx)
      const subHits = [];
      for (const entry of SUBCITY_TOKENS) {
        if (!text.includes(entry.token)) continue;
        subHits.push(entry);
      }
      if (subHits.length) {
        let filtered = subHits;
        if (explicitProvince) {
          const sameProv = subHits.filter((item) => item.province === explicitProvince);
          if (sameProv.length) filtered = sameProv;
        }
        filtered.sort((a, b) => b.token.length - a.token.length || (b.isFull ? 1 : 0) - (a.isFull ? 1 : 0));
        return {
          province: filtered[0].province,
          city: filtered[0].city,
          source: "filename"
        };
      }

      // 3. Direct municipalities / SARs or bare "吉林"
      if (explicitProvince && DIRECT_PROVINCES.has(explicitProvince)) {
        return { province: explicitProvince, city: explicitProvince, source: "filename" };
      }
      if (explicitProvince === "吉林省" && !text.includes("吉林省")) {
        // Filename had bare "吉林" and no other city -> could be 吉林市 or 吉林省; return province only so table content can refine city
        return { province: "吉林省", city: "", source: "filename-province" };
      }
      if (explicitProvince) {
        return { province: explicitProvince, city: "", source: "filename-province" };
      }
    }

    return { province: "", city: "", source: "" };
  }

  function detectFullAddressLocation(address) {
    const value = normalizeText(address);
    if (!value) return null;
    const province = PROVINCE_LIST.find((item) => value.includes(item)) || "";
    if (!province) return null;
    if (DIRECT_PROVINCES.has(province)) return { province, city: province };
    const remainder = value.slice(value.indexOf(province) + province.length);
    const match = remainder.match(/^(.{2,20}?(?:自治州|地区|盟|林区|市))/);
    if (match?.[1]) return { province, city: match[1] };
    return null;
  }

  const ROAD_OR_BRAND_FOLLOW_RE = /^(?:路|街|大道|巷|胡同|桥|广场|北路|南路|东路|西路|中路|轮胎|汽配|花园|小区|公馆|大厦|酒店|宾馆|公园|小学|中学|医院|学校|银行)/;

  function hasCleanBoundaryAfter(text, index, length) {
    const after = text.slice(index + length);
    if (!after) return true;
    return !ROAD_OR_BRAND_FOLLOW_RE.test(after);
  }

  function extractAreaCodes(phone) {
    const raw = cleanText(phone);
    if (!raw) return [];
    const matches = raw.match(/(?:^|[^0-9])(0(?:10|2\d|[3-9]\d{2}))[-\s]?\d{7,8}(?:$|[^0-9])/g) || [];
    const codes = [];
    for (const m of matches) {
      const codeMatch = m.match(/(0(?:10|2\d|[3-9]\d{2}))/);
      if (codeMatch) codes.push(codeMatch[1]);
    }
    return codes;
  }

  function matchFromRecords(records, provinceHint = "") {
    if (!Array.isArray(records) || !records.length) {
      return { province: provinceHint, city: "", matchedRows: 0, source: "" };
    }

    const votes = new Map();
    const rowHits = new Map();

    const addVote = (province, city, weight, rowIndex) => {
      if (!province || !city) return;
      if (provinceHint && province !== provinceHint) return;
      const key = `${province}\t${city}`;
      votes.set(key, (votes.get(key) || 0) + weight);
      if (!rowHits.has(key)) rowHits.set(key, new Set());
      rowHits.get(key).add(rowIndex);
    };

    for (let i = 0; i < records.length; i++) {
      const row = records[i] || {};
      const addr = normalizeText(row.address);
      const name = normalizeText(row.name);

      // 1. Exact full province + city in address (highest confidence)
      const fullLoc = detectFullAddressLocation(addr);
      if (fullLoc) {
        addVote(fullLoc.province, fullLoc.city, 4, i);
        continue;
      }

      // 2. Unique landline area code in phone
      for (const code of extractAreaCodes(row.phone)) {
        const mapped = UNIQUE_AREA_CODES[code];
        if (mapped) addVote(mapped[0], mapped[1], 4, i);
      }

      const combined = `${addr} ${name}`;

      // 3. Full-suffix prefecture-level cities in address or name (e.g. 株洲市, 宜春市)
      let matchedStrict = false;
      for (const entry of CITY_TOKENS) {
        if (!entry.isFull) continue;
        const pos = combined.indexOf(entry.token);
        if (pos >= 0 && hasCleanBoundaryAfter(combined, pos, entry.token.length)) {
          addVote(entry.province, entry.city, 3, i);
          matchedStrict = true;
          break;
        }
      }

      // 4. Full-suffix county-level cities/counties/districts (e.g. 醴陵市, 炎陵县, 丰城市, 袁州区, 渌口区)
      if (!matchedStrict) {
        for (const entry of SUBCITY_TOKENS) {
          if (!entry.isFull) continue;
          const pos = combined.indexOf(entry.token);
          if (pos >= 0 && hasCleanBoundaryAfter(combined, pos, entry.token.length)) {
            addVote(entry.province, entry.city, 3, i);
            matchedStrict = true;
            break;
          }
        }
      }

      // 5. Bare city/subcity tokens in shop name or address (excluding road/brand noise)
      if (!matchedStrict) {
        for (const entry of CITY_TOKENS) {
          if (entry.isFull || TABLE_BARE_BLOCKLIST.has(entry.token)) continue;
          const pos = combined.indexOf(entry.token);
          if (pos >= 0 && hasCleanBoundaryAfter(combined, pos, entry.token.length)) {
            // Slightly prefer matches inside branch parentheses like (株洲店) / (宜春小曾店)
            const inParen = pos > 0 && /[（(]/.test(combined[pos - 1]);
            addVote(entry.province, entry.city, inParen ? 2.5 : 1.5, i);
            break;
          }
        }
        for (const entry of SUBCITY_TOKENS) {
          if (entry.isFull || TABLE_BARE_BLOCKLIST.has(entry.token)) continue;
          const pos = combined.indexOf(entry.token);
          if (pos >= 0 && hasCleanBoundaryAfter(combined, pos, entry.token.length)) {
            const inParen = pos > 0 && /[（(]/.test(combined[pos - 1]);
            addVote(entry.province, entry.city, inParen ? 2.5 : 1.5, i);
            break;
          }
        }
      }
    }

    const ranked = [...votes.entries()].sort((a, b) => b[1] - a[1]);
    if (!ranked.length) {
      return { province: provinceHint, city: "", matchedRows: 0, source: "" };
    }
    const [topKey] = ranked[0];
    const [province, city] = topKey.split("\t");
    return {
      province,
      city,
      matchedRows: rowHits.get(topKey)?.size || 0,
      source: "records"
    };
  }

  function resolveProvinceByCity(cityInput) {
    const cleaned = normalizeText(cityInput);
    if (!cleaned) return null;
    const hit = CITY_BY_EXACT.get(cleaned);
    return hit ? { province: hit.province, city: hit.city } : null;
  }

  function detectFileLocation(fileName, records, industries = []) {
    const fromFile = matchFromFileName(fileName, industries);
    const fromRecords = matchFromRecords(records, fromFile.province && !fromFile.city ? fromFile.province : "");

    if (fromFile.province && fromFile.city) {
      return {
        province: fromFile.province,
        city: fromFile.city,
        matchedRows: fromRecords.city === fromFile.city ? fromRecords.matchedRows : 0,
        locationSource: "filename"
      };
    }

    if (fromRecords.province && fromRecords.city) {
      return {
        province: fromRecords.province,
        city: fromRecords.city,
        matchedRows: fromRecords.matchedRows,
        locationSource: fromFile.province ? "filename+records" : "records"
      };
    }

    if (fromFile.province) {
      // Bare "吉林" in filename with no table hints -> default to 吉林省 吉林市 only if "吉林市" wasn't ruled out
      if (fromFile.province === "吉林省" && !normalizeText(fileName).includes("吉林省")) {
        return { province: "吉林省", city: "吉林市", matchedRows: 0, locationSource: "filename" };
      }
      return { province: fromFile.province, city: "", matchedRows: 0, locationSource: "filename-province" };
    }

    return { province: "", city: "", matchedRows: 0, locationSource: "" };
  }

  return {
    PROVINCE_LIST,
    matchFromFileName,
    matchFromRecords,
    detectFileLocation,
    resolveProvinceByCity
  };
});

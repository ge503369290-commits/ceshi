import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const matcher = require("../public/merchant-data/region-matcher.js");

const SAMPLE_INDUSTRIES = [
  { id: "ind_1", name: "汽修" },
  { id: "ind_2", name: "汽车维修" },
  { id: "ind_3", name: "餐饮" },
  { id: "ind_4", name: "美容美发" }
];

const ZHUZHOU_RECORDS = [
  { name: "我爱我车汽车美容服务中心(时代路店)", phone: "13762398322", address: "时代路157号时代路文体中心对面" },
  { name: "邓禄普轮胎(醴陵市城区中兴轮胎店)", phone: "13975348572", address: "国家税务总局醴陵市税务局第二税务分局东南侧180米" },
  { name: "炎陵县广场汽配修理厂", phone: "15115384578", address: "城西路与炎陵路交叉口南40米" },
  { name: "株洲品修行", phone: "19973306597", address: "三鑫路23号2号厂房1楼" },
  { name: "美孚1号车养护(株洲创汇龙腾国际店)", phone: "13973350368", address: "规划150路与黄山西路交叉口北120米" },
  { name: "朝阳轮胎(株洲市汽车城店)", phone: "13574288929", address: "株洲市汽车城C区7楼13" },
  { name: "朝阳轮胎(万久加油站店)", phone: "13975398336", address: "123县道与112乡道交叉口西南160米" },
  { name: "朝阳轮胎(攸州大道店)", phone: "13789076358", address: "攸州大道" },
  { name: "骆驼蓄电池(株洲总代理)", phone: "0731-28456658", address: "红港路汽车城A区1栋骆驼蓄电池门面" },
  { name: "小拇指汽车快修工场店(茶陵县犀城大道店)", phone: "13055111928", address: "下东乡虎塘社区财富一号122-126号" },
  { name: "广州连顺自动变速箱专修连锁(株洲店)", phone: "0731-27588988;17267617888", address: "湘江大道辅路与008县道交叉口南180米处" },
  { name: "小拇指汽车快修工场店(渌口区店)", phone: "18684558058", address: "伏波大道伏波港湾8-13号" },
  { name: "朝阳轮胎(醴陵店)", phone: "13786384027", address: "湖南亿达通电子科技有限公司东侧70米" }
];

const YICHUN_RECORDS = [
  { name: "车乐园养车连锁", phone: "18770950020", address: "恒大御景31栋105号" },
  { name: "邓禄普轮胎D驾族(宜春小曾店)", phone: "18279507111", address: "瑞阳大道与八角亭路交叉口东北80米" },
  { name: "小拇指汽车快修保养工场店(宜春晨阳绿城店)", phone: "15879559520", address: "宜春大道2598号附10号幢1-2层附10号(晨阳绿城)" },
  { name: "普利司通轮胎车之翼(丰城市小罗轮胎批发店)", phone: "15079590470", address: "河州街道剑邑大道934号" },
  { name: "车咖卓越汽车维修轮胎养护", phone: "13755883946", address: "中山东路明主小区33栋" },
  { name: "袁州区城西永辉轮胎店", phone: "18797859717", address: "永辉轮胎店韩泰轮胎" },
  { name: "绿动工坊新能源汽车维修(万载县顺龙店)", phone: "15779537656", address: "建成大道(新源小区)544号.542号" },
  { name: "高安市九心轿车修配厂", phone: "19870577237", address: "高安大道瑞洲医院对面" },
  { name: "铜鼓县途顺汽修", phone: "13970575954", address: "城南东路" },
  { name: "朝阳轮胎(樟树市杏佛路店)", phone: "18779981636", address: "樟树桥头谭家仓64号" },
  { name: "车必优汽车维修服务中心", phone: "0795-7888881;18162221066", address: "药市路137号" },
  { name: "上高县永荣行汽车服务部", phone: "19195096499", address: "正通路与阳霞路交叉口东南220米" }
];

test("detects province and city from city + industry filenames", () => {
  const cases = [
    ["株洲汽修.csv", "湖南省", "株洲市"],
    ["宜春-汽车维修.xlsx", "江西省", "宜春市"],
    ["苏州餐饮.xlsx", "江苏省", "苏州市"],
    ["北京美容美发.csv", "北京市", "北京市"],
    ["呼和浩特汽修.xlsx", "内蒙古自治区", "呼和浩特市"],
    ["恩施汽修.csv", "湖北省", "恩施土家族苗族自治州"],
    ["西双版纳餐饮.xlsx", "云南省", "西双版纳傣族自治州"],
    ["乌鲁木齐-汽修.csv", "新疆维吾尔自治区", "乌鲁木齐市"],
    ["昆山汽修.csv", "江苏省", "苏州市"],
    ["醴陵汽修.csv", "湖南省", "株洲市"],
    ["朝阳汽修.csv", "辽宁省", "朝阳市"],
    ["中山汽车维修.xlsx", "广东省", "中山市"],
    ["湖南株洲汽修.csv", "湖南省", "株洲市"],
    ["青海海南州汽修.csv", "青海省", "海南藏族自治州"],
    ["海南三亚餐饮.csv", "海南省", "三亚市"],
    ["吉林市汽修.csv", "吉林省", "吉林市"],
    ["吉林长春汽修.csv", "吉林省", "长春市"]
  ];
  for (const [fileName, expectedProvince, expectedCity] of cases) {
    const result = matcher.detectFileLocation(fileName, [], SAMPLE_INDUSTRIES);
    assert.equal(result.province, expectedProvince, `province mismatch for ${fileName}`);
    assert.equal(result.city, expectedCity, `city mismatch for ${fileName}`);
    assert.equal(result.locationSource, "filename", `source mismatch for ${fileName}`);
  }
});

test("does not confuse Hainan province with Qinghai Hainan prefecture", () => {
  const result = matcher.detectFileLocation("海南汽修.csv", [], SAMPLE_INDUSTRIES);
  assert.equal(result.province, "海南省");
  assert.equal(result.city, "");
});

test("falls back to table records for real Zhuzhou & Yichun samples without city in filename", () => {
  const zhuzhou = matcher.detectFileLocation("汽修数据1.csv", ZHUZHOU_RECORDS, SAMPLE_INDUSTRIES);
  assert.equal(zhuzhou.province, "湖南省");
  assert.equal(zhuzhou.city, "株洲市");
  assert.equal(zhuzhou.locationSource, "records");
  assert.ok(zhuzhou.matchedRows >= 6);

  const yichun = matcher.detectFileLocation("汽修数据2.csv", YICHUN_RECORDS, SAMPLE_INDUSTRIES);
  assert.equal(yichun.province, "江西省");
  assert.equal(yichun.city, "宜春市");
  assert.equal(yichun.locationSource, "records");
  assert.ok(yichun.matchedRows >= 6);
});

test("uses filename priority and confirms record count when both match", () => {
  const result = matcher.detectFileLocation("株洲汽修.csv", ZHUZHOU_RECORDS, SAMPLE_INDUSTRIES);
  assert.equal(result.province, "湖南省");
  assert.equal(result.city, "株洲市");
  assert.equal(result.locationSource, "filename");
  assert.ok(result.matchedRows >= 6);
});

test("resolves province when user enters a city name", () => {
  assert.deepEqual(matcher.resolveProvinceByCity("株洲"), { province: "湖南省", city: "株洲市" });
  assert.deepEqual(matcher.resolveProvinceByCity("宜春市"), { province: "江西省", city: "宜春市" });
  assert.deepEqual(matcher.resolveProvinceByCity("北京"), { province: "北京市", city: "北京市" });
});

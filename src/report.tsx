import { Divider, H1, H2, Link, Row, Select, Stack, Table, Text, useHostTheme, useState } from "./components";

const sources = {
  coverage: "https://aiya2026.democc.com/#store-coverage-title",
  features: "https://aiya2026.democc.com/#features",
  fulfillmentAcceptance: "https://aiya2026.democc.com/#acceptance-title",
  youzanChain: "https://www.xinlingshou.com/products/liansuo",
  youzanStorePrice: "https://www.youzan.com/intro/wsc/price/stores",
  youzanMallPrice: "https://www.youzan.com/intro/wsc/price",
  youzanService: "https://help.youzan.com/displaylist/detail_5_5-1-25433",
  youzanUsage: "https://help.youzan.com/displaylist/detail_5_5-1-41528",
  wmsProduct: "https://www.wangdian.cn/newWms/",
  wmsPricing: "https://www.wangdian.cn/special/52137/",
  kingdeeServices: "https://www.kingdee.com/services/concentrate",
};

const storePlans = {
  basic: { name: "基础版", annual: 6_800, quota: 1_000, notes: "基础交易及会员管理，会员储值和收银管理按需付费开通。" },
  professional: { name: "专业版", annual: 15_800, quota: 20_000, notes: "含全渠道管理、进出存与会员储值，新签赠送商城搭建指导，限时赠送一个 POS 点。" },
  flagship: { name: "旗舰版", annual: 26_800, quota: 40_000, notes: "含更多营销及人群运营能力，新签赠送驻店实施。" },
  supreme: { name: "至尊版", annual: 59_800, quota: 60_000, notes: "高阶营销和分析，新签赠送驻店实施及个性化装修。" },
};
type StorePlanKey = keyof typeof storePlans;

const mallPlans = [
  {
    name: "专业版",
    annual: 16_800,
    orderQuota: 20_000,
    staffAccounts: 10,
    audience: "适合成长型电商和门店拓展线上经营。",
    benefits: "新签赠送商城搭建指导。同城配送、品牌范 Pro 和数据大屏按需付费开通。",
  },
  {
    name: "旗舰版",
    annual: 32_800,
    orderQuota: 40_000,
    staffAccounts: 30,
    audience: "适合扩大分销或品牌经营规模，支持人群画像、商品洞察、数据大屏和高级管家。",
    benefits: "分销方案支持进阶分销，新签赠送分销启动服务。品牌方案支持品牌范 Pro，新签赠送实操搭建。同城配送按需付费开通。",
  },
  {
    name: "至尊版",
    annual: 59_800,
    orderQuota: 60_000,
    staffAccounts: 100,
    audience: "适合多场景私域经营，支持同城配送、品牌范 Pro、进阶分销和高级管家。",
    benefits: "新签赠送商城实操搭建、分销启动服务和个性化装修。",
  },
];
const mallProfessional = mallPlans[0];

const price = {
  orderingStores: 130,
  orderingPerStore: 299,
  supplyHeadquarters: 3_999,
  warehouseModule: 1_999,
  warehouseAccountThreeYears: 3_599,
  headquartersBiAnnual: 4_999,
  notificationsPerStore: 360,
  warehouseSites: 1,
  warehousePerSiteAnnual: 100_000,
  scale: 1_699,
  payDevice: 129,
  implementationDayRateLow: 2_500,
  implementationDayRateHigh: 3_500,
};

const storePackageShare = { membership: 0.30, cashier: 0.50, manager: 0.10, headquarters: 0.10 };
const warehouseAnnual = price.warehouseSites * price.warehousePerSiteAnnual;

const implementation = [
  { title: "调研与总部规则配置", low: 12, high: 18, scope: "统一商品、门店权限、会员权益与直营加盟口径" },
  { title: "数据清洗、迁移和核对", low: 12, high: 18, scope: "迁移会员余额、商品、价格、库存和历史数据" },
  { title: "仓配与云星瀚接口联调", low: 24, high: 36, scope: "线路发货、实发重量、差异退款、财务单据及异常补偿" },
  { title: "试点、分批培训及上线验收", low: 12, high: 18, scope: "按区域分批上线，含关键门店试点和上线支持" },
];

const lowDays = implementation.reduce((days, item) => days + item.low, 0);
const highDays = implementation.reduce((days, item) => days + item.high, 0);
const implementationLow = lowDays * price.implementationDayRateLow;
const implementationHigh = highDays * price.implementationDayRateHigh;
const implementationDayRate = `${price.implementationDayRateLow.toLocaleString("zh-CN")}～${price.implementationDayRateHigh.toLocaleString("zh-CN")} 元／人天`;
const basicWarehousePackage = price.warehouseModule + price.warehouseAccountThreeYears;
const payroll = {
  development: { people: 6, monthlyWage: 20_000, months: 12 },
  operations: { people: 3, monthlyWage: 10_000 },
};

function marketEstimate(stores: number, annualStorePrice: number, separateMall: boolean, replaceHardware: boolean) {
  const storeSoftware = stores * annualStorePrice;
  const mallSoftware = separateMall ? mallProfessional.annual : 0;
  const ordering = price.orderingStores * price.orderingPerStore;
  const hardware = replaceHardware ? stores * (price.scale + price.payDevice) : 0;
  const annualBySystem = {
    membership: storeSoftware * storePackageShare.membership + mallSoftware,
    cashier: storeSoftware * storePackageShare.cashier,
    manager: storeSoftware * storePackageShare.manager + ordering,
    headquarters: storeSoftware * storePackageShare.headquarters + price.headquartersBiAnnual,
    warehouse: warehouseAnnual,
  };
  const annual = Object.values(annualBySystem).reduce((total, amount) => total + amount, 0);
  const upfrontLow = price.supplyHeadquarters + implementationLow + hardware;
  const upfrontHigh = price.supplyHeadquarters + implementationHigh + hardware;
  return {
    storeSoftware, mallSoftware, ordering, hardware, annual, annualBySystem,
    firstLow: annual + upfrontLow,
    firstHigh: annual + upfrontHigh,
  };
}

function wan(amountInYuan: number) {
  return (amountInYuan / 10_000).toFixed(2);
}

function annualAmount(amountInYuan: number) {
  return `${wan(amountInYuan)} 万元／年`;
}

function range(low: number, high: number) {
  return wan(low) + "～" + wan(high);
}

const valueRows = [
  ["总部与店长经营数据", "银豹六店方案中 BI 年费为 4,999 元，按总部一套。高级 BI 另列 1.5 万／3 万元的历史档位，计费周期与已有权益待核。", "用活动配置、报表编制和门店复核的节省工时乘岗位全成本。"],
  ["线路发货和业财联动", "单仓发货授权参考慧策旺店通 WMS 市场区间。线路封包、实发差异退款与云星瀚异常处理进入实施包。", "按每单处理耗时、实发差错率和对账返工次数取样，并按可比订单量年度化。"],
  ["外部系统接口", "银豹历史报价列示 API 调用量档位。301～3,000 次 2,000 元，3,001～6,000 次 2,500 元，6,001～10,000 次 3,000 元。周期和接口范围待询价。", "按收银、订单、库存和财务的实际接口调用分开取数，确认是否已包含在套餐中。"],
  ["库存与盘点", "已有称重、批量调价、订货、盘点和库存规则；软件授权入采购基线。", "盘点节省工时与可归因的短发、漏发、报损差额按实际记录核算。"],
];

const feeRows = [
  ["订单收款管理", "0.02%～0.10%", "每 1,000 万元适用流水约 0.20～1.00 万元"],
  ["余额划转或补贴发放", "0.10%～0.60%", "每 1,000 万元该场景流水约 1.00～6.00 万元"],
  ["借记卡或支付宝余额支付", "0.20%～0.60%", "每 1,000 万元该渠道流水约 2.00～6.00 万元"],
  ["有赞超额订单云服务费（标准）", "收费订单低于 25 元按 2%，单笔最低 0.01 元。25 元及以上按 0.50 元／笔。", "1 万笔收费订单，每笔 20 元，约 0.40 万元。"],
  ["有赞云服务费扶持（截至 2026 年 12 月 31 日）", "低于 50 元按 1%，每笔最高 0.50 元。适用范围按扶持计划核对。", "同为 1 万笔收费订单，每笔 20 元，约 0.20 万元。"],
];

export default function AiyaFiveEndSystemValue() {
  const theme = useHostTheme();
  const [storeScope, setStoreScope] = useState("80");
  const [storePlanKey, setStorePlanKey] = useState<StorePlanKey>("professional");
  const [mallMode, setMallMode] = useState("included");
  const [hardwareMode, setHardwareMode] = useState("reuse");

  const stores = Number(storeScope);
  const storePlan = storePlans[storePlanKey];
  const basicPlan = storePlanKey === "basic";
  const separateMall = mallMode === "separate";
  const replaceHardware = hardwareMode === "replace";
  const model = marketEstimate(stores, storePlan.annual, separateMall, replaceHardware);
  const planScope = basicPlan ? "基础授权价，收银管理和门店会员储值加购待报价。" : "套餐涉及收银、商城和店长经营。";
  const developmentWages = payroll.development.people * payroll.development.monthlyWage * payroll.development.months;
  const monthlyOperationsWages = payroll.operations.people * payroll.operations.monthlyWage;
  const yearlyOperationsWages = monthlyOperationsWages * 12;
  const panelStyle = { border: `1px solid ${theme.stroke.secondary}`, borderRadius: 10, padding: 18 };
  const estimateRows = [
    [`有赞门店${storePlan.name}套餐`, `${stores} 店 × ${storePlan.annual.toLocaleString("zh-CN")} 元／店／年。按单店标价外推。${planScope}`, annualAmount(model.storeSoftware)],
    ["有赞微商城（独立网店）", separateMall ? "另开 1 套微商城专业版网店" : "采用有赞门店套餐内的小程序与会员权益", separateMall ? `${wan(model.mallSoftware)} 万元／年` : "沿用门店套餐"],
    ["总部连锁及加盟授权", "按实际接入门店数、跨店会员与储值、门店履约、加盟结算及总部权限询价，核对与单店套餐重叠的权益。", "待确认集团报价"],
    ["银豹供应链门店端", `历史报价参考 · ${price.orderingStores} 家订货门店 × ${price.orderingPerStore} 元／店／年`, annualAmount(model.ordering)],
    ["银豹供应链总部", "历史报价参考 · 总部供应链买断 3,999 元", `${wan(price.supplyHeadquarters)} 万元首年支付`],
    ["银豹总部 BI", "历史报价参考 · 经营分析按总部一套 4,999 元／年测算", annualAmount(price.headquartersBiAnnual)],
    ["单仓发货软件", `市场估算 · ${price.warehouseSites} 个工厂仓 × ${annualAmount(price.warehousePerSiteAnnual)}。按慧策旺店通披露的 WMS 市场区间取预算值。`, annualAmount(warehouseAnnual)],
    [<a href="#implementation-savings">外部实施预算</a>, `${lowDays}～${highDays} 人天，按 ${implementationDayRate} 暂估，正式单价待询价`, `${range(implementationLow, implementationHigh)} 万元首年`],
    ["称重硬件", replaceHardware ? `历史报价参考 · ${stores} 套 ×（一体秤 1,699 元＋支付盒子 129 元）` : "复用现有设备，需验证秤、支付盒子及打印机兼容性", replaceHardware ? `${wan(model.hardware)} 万元首年` : "复用情景"],
  ];
  const notificationRow = [
    "会员与储值",
    `历史报价参考 · 银豹微信通知 ${price.notificationsPerStore} 元／店／年，按当前 ${stores} 家收银门店折合 ${annualAmount(stores * price.notificationsPerStore)}。采购时核对实际开通门店和套餐权益。`,
    "活动净贡献＝增量订单贡献毛利－赠额、优惠券、奖励和触达成本。充值本金按储值余额管理。",
  ];
  const sharedAmount = (share: number) => annualAmount(model.storeSoftware * share);
  const percent = (share: number) => `${Math.round(share * 100)}%`;
  const allocated = model.annualBySystem;
  const annualValueRows = [
    ["会员商城", "小程序点单、到店自提、会员储值、礼品卡和营销。", wan(allocated.membership), `门店套餐分摊 ${percent(storePackageShare.membership)}，即 ${sharedAmount(storePackageShare.membership)}。${separateMall ? `已加独立网店 ${annualAmount(model.mallSoftware)}。` : ""}${basicPlan ? "门店会员储值加购待报价。" : "跨店专项授权按接入范围核价。"}`],
    ["门店收银", "称重、扫码支付、核销、退款与盘点。", wan(allocated.cashier), `门店套餐分摊 ${percent(storePackageShare.cashier)}。${basicPlan ? "收银管理加购待报价。" : "POS 点位续费按合同核价。"}`],
    ["店长助手", "手机接单、核销、结算与门店订货。", wan(allocated.manager), `门店套餐分摊 ${percent(storePackageShare.manager)}，即 ${sharedAmount(storePackageShare.manager)}，加银豹 ${price.orderingStores} 家门店订货 ${annualAmount(model.ordering)}。`],
    ["运营管理后台", "总部商品与营销管理、经营分析和报表。", wan(allocated.headquarters), `门店套餐分摊 ${percent(storePackageShare.headquarters)}，即 ${sharedAmount(storePackageShare.headquarters)}，加总部 BI 一套 ${annualAmount(price.headquartersBiAnnual)}。`],
    ["仓储发货", "工厂仓手持扫码、分拣、实发称重、封包及出库复核。", wan(allocated.warehouse), `${price.warehouseSites} 个工厂仓 × ${annualAmount(price.warehousePerSiteAnnual)}，按 WMS 市场区间取预算值。线路发货、差异退款和业财联调列为首年实施。`],
  ];

  return (
    <Stack gap={24} style={{ maxWidth: 1040, margin: "0 auto", padding: "28px clamp(14px, 4vw, 40px)", color: theme.text.primary }}>
      <Stack gap={7}>
        <H1>爱鸭五端系统价值测算</H1>
        <Text size="small" tone="secondary">门店规模取 2026 年 12 月 1 日项目统计 · 厂商报价与实施参考于 2026 年 12 月 15 日复核</Text>
      </Stack>

      <section className="value-overview" aria-labelledby="annual-value-title">
        <div className="value-overview-main">
          <div className="annual-value">
            <h2 id="annual-value-title">五端系统每年度总价值</h2>
            <p className="annual-value-amount" aria-live="polite" aria-atomic="true">
              <strong>{wan(model.annual)}</strong>{" "}<span>万元／年</span>
            </p>
            <Text size="small" tone="secondary">{stores} 家收银门店 · {price.orderingStores} 家订货门店 · {price.warehouseSites} 个工厂仓</Text>
            <Text size="small" tone="secondary">{basicPlan ? planScope : "按年度替代采购估算，共用授权计一次。"}</Text>
          </div>
          <div className="scenario-fields">
            <label>
              <Text as="span" weight="semibold">收银门店规模</Text>
              <Select value={storeScope} onChange={setStoreScope} options={[{ value: "80", label: "约 80 家已部署" }, { value: "30", label: "约 30 家常用" }]} />
            </label>
            <label>
              <Text as="span" weight="semibold">有赞门店版本</Text>
              <Select value={storePlanKey} onChange={value => setStorePlanKey(value as StorePlanKey)} options={Object.entries(storePlans).map(([key, plan]) => ({ value: key, label: `${plan.name} ¥${plan.annual.toLocaleString("zh-CN")}/年` }))} />
            </label>
            <label>
              <Text as="span" weight="semibold">线上商城情景</Text>
              <Select value={mallMode} onChange={setMallMode} options={[{ value: "included", label: "采用门店套餐" }, { value: "separate", label: "另购独立微商城" }]} />
            </label>
            <label>
              <Text as="span" weight="semibold">硬件采购情景</Text>
              <Select value={hardwareMode} onChange={setHardwareMode} options={[{ value: "reuse", label: "沿用现有硬件" }, { value: "replace", label: "全量换机" }]} />
            </label>
          </div>
        </div>
        <div className="first-year-value">
          <p className="first-year-amount" aria-live="polite" aria-atomic="true">
            外购首年总费用 <strong>{range(model.firstLow, model.firstHigh)} 万元</strong>
          </p>
          <Text size="small" tone="secondary">年度费用＋总部买断 {wan(price.supplyHeadquarters)} 万元＋实施预算 {range(implementationLow, implementationHigh)} 万元{replaceHardware ? `＋换机 ${wan(model.hardware)} 万元` : ""}。连锁专项授权与按量交易费另行核价。</Text>
          <div className="overview-links">
            <a href="#annual-breakdown">五端价值明细</a>
            <a href="#implementation-savings">实施节省测算</a>
          </div>
        </div>
      </section>

      <Stack gap={9}>
        <H2>汇报摘要</H2>
        <Text>爱鸭五端覆盖顾客下单、门店交易、店长作业、总部经营与工厂发货，并衔接退款及云星瀚单据。当前按 {stores} 家收银门店外推有赞门店{storePlan.name}年费，套餐合计 <strong>{annualAmount(model.storeSoftware)}</strong>。{planScope}{separateMall ? `已计入 1 套独立微商城专业版 ${annualAmount(model.mallSoftware)}。` : "当前采用门店套餐内的商城权益。"}总部连锁商城按实际接入门店数及跨店功能询价。</Text>
        <Text>前期 6 人负责开发上线，现保留 3 人承担日常运维与迭代。自研价值还体现在对线路发货、实发重量差异、加盟结算及云星瀚单据规则的控制。这些差异需用同一批订单验收，并用实际成本核定净节省。发货板块二期迁移在项目复盘中标为已启动。</Text>
        <Row gap={13} wrap><Link href={sources.coverage}>项目门店规模</Link><Link href={sources.features}>五端功能清单</Link></Row>
      </Stack>

      <Stack gap={10}>
        <H2>厂商报价与外购明细参考</H2>
        <Table headers={["采购项", "计价口径", "金额"]} rows={estimateRows} columnAlign={["left", "left", "right"]} />
        <Text size="small" tone="secondary">有赞部分采用官网单店标价按门店数外推。银豹部分采用卤味项目报价与增值报价表，续费和授权覆盖需重新询价。厂家若能覆盖同一订货、仓配或实施流程，按正式报价去重。</Text>
        <Row gap={13} wrap><Link href={sources.youzanStorePrice}>有赞门店官方价格</Link><Link href={sources.youzanMallPrice}>有赞微商城官方价格</Link><Link href={sources.youzanChain}>有赞连锁产品</Link></Row>
        <H2>有赞门店官网版本对照</H2>
        <Table headers={["版本", "官网单店年费", `${stores} 店年费`, "参考权益"]} rows={Object.values(storePlans).map(plan => [plan.name, `${plan.annual.toLocaleString("zh-CN")} 元`, `${wan(plan.annual * stores)} 万元`, plan.notes])} columnAlign={["left", "right", "right", "left"]} />
        <section className="stack mall-comparison" aria-labelledby="mall-comparison-title">
          <h2 id="mall-comparison-title">有赞微商城官网版本对照</h2>
          <Text size="small" tone="secondary">三个版本均支持微信及支付宝小程序、商品与订单管理、会员储值、积分和基础营销。</Text>
          <Table headers={["版本与年费", "订单与账号", "适用场景与差异权益"]} rows={mallPlans.map(plan => [
            <>{plan.name}<strong className="mall-plan-price">{plan.annual.toLocaleString("zh-CN")} 元</strong></>,
            <>{plan.orderQuota.toLocaleString("zh-CN")} 单<span className="mall-plan-accounts">{plan.staffAccounts} 个员工账号</span></>,
            <><p>{plan.audience}</p><p className="mall-plan-benefits">{plan.benefits}</p></>,
          ])} columnAlign={["left", "left", "left"]} />
          <Text size="small" tone="secondary">免费订单额度用于抵扣云服务费，按店按年计算，超出额度后按规则计费。员工账号可增购。</Text>
          <Text size="small" tone="secondary">以上为单套网店官网年费。本测算的独立网店情景按 1 套专业版计入。连锁项目按接入门店数量、跨店会员、门店履约和加盟结算等范围向厂商询价。</Text>
        </section>
      </Stack>

      <Divider />
      <Stack gap={10}>
        <H2>自研投入</H2>
        <section aria-label="自研工资投入" style={panelStyle}>
          <Stack gap={8}>
            <Text weight="semibold">自研工资投入</Text>
            <Text>开发上线期 <strong>{wan(developmentWages)} 万元</strong>，按 6 人 × 2 万元／人／月 × 12 个月计算。</Text>
            <Text>当前运维迭代 <strong>{wan(monthlyOperationsWages)} 万元／月</strong>，按 3 人 × 1 万元／人／月计算，全年折合 <strong>{wan(yearlyOperationsWages)} 万元</strong>。</Text>
            <Text size="small" tone="secondary">金额按工资口径计算。社保、公积金、奖金及云资源按实际支出另计。</Text>
          </Stack>
        </section>
      </Stack>

      <Divider />
      <Stack gap={10}>
        <H2>附件中可计价的功能价值</H2>
        <Table headers={["现有能力", "报价参照", "可计量的经营成效"]} rows={[notificationRow, ...valueRows]} />
        <Text size="small" tone="secondary">引自银豹报价「一体秤套餐」第 7、18 行及「可选增值产品」第 8、11～14 行。有赞方案第 18、27、38～39、73、76～77 页用于复核跨店会员、储值礼品卡、分佣归集和总部管理。</Text>
        <H2>可变交易费用</H2>
        <Table headers={["交易费用", "附件或厂商费率", "统一业务量下的费用示例"]} rows={feeRows} />
        <Text>分账示例按相同流水展示，实际费用按各项适用流水、合同费率和活动门槛核算。订单收款管理和提现只收一项，同一流水涉及余额划转或支付费时按合同核对。</Text>
        <Text>有赞门店{storePlan.name}的云服务费赠送额度为 {storePlan.quota.toLocaleString("zh-CN")} 单／店／年。{separateMall && `独立微商城专业版的赠送额度为 ${mallProfessional.orderQuota.toLocaleString("zh-CN")} 单／店／年，按对应店铺和商品订单渠道核算。`}符合官方条件的「小程序点单宝」堂食、自提订单在上述扶持期内免收云服务费，续期规则以有赞后续公告为准。</Text>
        <Link href={sources.youzanUsage}>有赞 2026 年订单云服务费规则</Link>
      </Stack>

      <Divider />
      <Stack gap={7}>
        <H2>附件依据</H2>
        <Text size="small">卤味项目称重报价方案 8.14 · 「一体秤套餐」第 6～25 行，六店软硬件合计 28,366 元；「可选增值产品」第 4～9、11～19 行，含供应链、API 和 BI。API 批次及用量单价按实际调用明细和合同核价。</Text>
        <Text size="small">分账标准手续费测算及报价模板 · 「收费项目及规则」第 2～13 行及「年手续费测算」第 3～11 行。</Text>
        <Text size="small">有赞连锁标准版解决方案 · 2024 年 1 月版，第 3、27、39、73、77、81 页，分别核对功能、资金归集及培训和上线服务说明。</Text>
      </Stack>

      <section id="implementation-savings" className="stack implementation-savings" aria-labelledby="implementation-savings-title">
        <h2 id="implementation-savings-title">实施费用节省价值测算</h2>
        <Text>同等范围由自研团队交付且无需另付实施费时，预计可避免的一次性外购支出为 <strong className="implementation-figure">{range(implementationLow, implementationHigh)} 万元</strong>。按 <strong className="implementation-figure">{lowDays}～{highDays} 人天</strong>及预算假设 <strong className="implementation-figure">{implementationDayRate}</strong>估算。</Text>
        <ul className="value-list">
          {implementation.map(item => (
            <li key={item.title}>
              <p className="value-list-row">
                <span>{item.title}</span>
                <strong>{range(item.low * price.implementationDayRateLow, item.high * price.implementationDayRateHigh)} 万元</strong>
              </p>
              <Text size="small" tone="secondary">{item.low}～{item.high} 人天 · {item.scope}</Text>
            </li>
          ))}
        </ul>
        <Text size="small" tone="secondary">30 家和 80 家情景暂按同一套实施工作量估算。正式报价时，按培训批次、现场覆盖和验收范围复核。工厂发货二期已启动，实际交付以验收记录为准。</Text>
        <Text size="small" tone="secondary">该实施预算计入外购首年费用。实际净节省按同范围厂商正式报价，扣除报价中与套餐重复的服务费、实际外聘实施费和自研增量实施成本后核算。</Text>
        <Row gap={13} wrap><Link href={sources.youzanService}>有赞交付服务说明</Link><Link href={sources.kingdeeServices}>金蝶官方专项服务说明</Link><Link href={sources.fulfillmentAcceptance}>发货二期验收重点</Link></Row>
      </section>

      <section id="annual-breakdown" className="stack annual-breakdown" aria-labelledby="annual-breakdown-title">
        <h2 id="annual-breakdown-title">五端年度价值测算</h2>
        <Text>按 {stores} 家门店外推的有赞门店套餐共 <strong>{annualAmount(model.storeSoftware)}</strong>。分摊比例为本次估算假设。{basicPlan && "基础版分摊仅以基础授权价为基数，收银管理和门店会员储值加购待报价。"}{separateMall ? `当前已计入独立微商城专业版 ${annualAmount(model.mallSoftware)}。` : "当前采用门店套餐内的商城权益。"}</Text>
        <div className="annual-value-table">
          <Table headers={["爱鸭端口", "功能范围", "金额（万元／年）", "测算依据"]} rows={annualValueRows} columnAlign={["left", "left", "right", "left"]} />
        </div>
        <ul className="value-list annual-value-list">
          {annualValueRows.map(([system, functions, amount, basis]) => (
            <li key={system}>
              <p className="value-list-row"><span>{system}</span><strong>{amount} 万元／年</strong></p>
              <Text size="small" tone="secondary">{functions}</Text>
              <Text size="small">{basis}</Text>
            </li>
          ))}
        </ul>
        <Text>五端年度测算合计 <strong>{annualAmount(model.annual)}</strong>。</Text>
        <Text size="small" tone="secondary">慧策旺店通公开材料列示国内 WMS 授权为每年几万元至十几万元，按单仓取 {annualAmount(price.warehousePerSiteAnnual)} 估算。银豹基础仓库模块和账号合计 {wan(basicWarehousePackage)} 万元，供轻量方案比价。首年实施另计，具体覆盖范围及年费以厂商报价为准。</Text>
        <Row gap={13} wrap><Link href={sources.wmsProduct}>慧策旺店通 WMS 功能</Link><Link href={sources.wmsPricing}>WMS 授权费用参考</Link></Row>
      </section>
    </Stack>
  );
}

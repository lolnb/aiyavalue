import { Divider, H1, H2, Link, Row, Select, Stack, Table, Text, useHostTheme, useState } from "./components";

const sources = {
  coverage: "https://lolnb.github.io/aiya2026/#store-coverage-title",
  features: "https://lolnb.github.io/aiya2026/#features",
  youzanChain: "https://www.xinlingshou.com/products/liansuo",
  youzanStorePrice: "https://www.youzan.com/intro/wsc/price/stores",
  youzanMallPrice: "https://www.youzan.com/intro/wsc/price",
  historicChainPrice: "https://www.szmailang.cn/news/342.html",
  youzanService: "https://help.youzan.com/displaylist/detail_5_5-1-25433",
  youzanUsage: "https://help.youzan.com/displaylist/detail_5_5-1-41528",
  implementation: "https://www.sohu.com/a/1079960556_122985295",
};

const storePlans = {
  basic: { name: "基础版", annual: 6_800, quota: 1_000, notes: "基础交易及会员管理，会员储值和收银管理按需付费开通。" },
  professional: { name: "专业版", annual: 15_800, quota: 20_000, notes: "含全渠道管理、进出存与会员储值，新签赠送商城搭建指导，限时赠送一个 POS 点。" },
  flagship: { name: "旗舰版", annual: 26_800, quota: 40_000, notes: "含更多营销及人群运营能力，新签赠送驻店实施。" },
  supreme: { name: "至尊版", annual: 59_800, quota: 60_000, notes: "高阶营销和分析，新签赠送驻店实施及个性化装修。" },
};
type StorePlanKey = keyof typeof storePlans;

const mallPlans = [
  { name: "专业版", annual: 16_800 },
  { name: "旗舰版", annual: 32_800 },
  { name: "至尊版", annual: 59_800 },
];
const mallProfessional = mallPlans[0];

const price = {
  orderingStores: 130,
  orderingPerStore: 299,
  supplyHeadquarters: 3_999,
  warehouseModule: 1_999,
  warehouseAccountThreeYears: 3_599,
  scale: 1_699,
  payDevice: 129,
  trainingDayLow: 2_500,
  trainingDayHigh: 3_500,
};

const implementation = [
  { title: "调研与总部规则配置", low: 12, high: 18, scope: "统一商品、门店权限、会员权益与直营加盟口径" },
  { title: "数据清洗、迁移和核对", low: 12, high: 18, scope: "迁移会员余额、商品、价格、库存和历史数据" },
  { title: "仓配与云星瀚接口联调", low: 24, high: 36, scope: "线路发货、实发重量、差异退款、财务单据及异常补偿" },
  { title: "试点、分批培训及上线验收", low: 12, high: 18, scope: "按区域分批上线，含关键门店试点和上线支持" },
];

const lowDays = implementation.reduce((days, item) => days + item.low, 0);
const highDays = implementation.reduce((days, item) => days + item.high, 0);
const implementationLow = lowDays * price.trainingDayLow;
const implementationHigh = highDays * price.trainingDayHigh;
const oneTimeSupply = price.supplyHeadquarters + price.warehouseModule + price.warehouseAccountThreeYears;

function marketEstimate(stores: number, annualStorePrice: number, separateMall: boolean, replaceHardware: boolean) {
  const storeSoftware = stores * annualStorePrice;
  const mallSoftware = separateMall ? mallProfessional.annual : 0;
  const ordering = price.orderingStores * price.orderingPerStore;
  const hardware = replaceHardware ? stores * (price.scale + price.payDevice) : 0;
  const annual = storeSoftware + mallSoftware + ordering;
  const upfrontLow = oneTimeSupply + implementationLow + hardware;
  const upfrontHigh = oneTimeSupply + implementationHigh + hardware;
  return {
    storeSoftware, mallSoftware, ordering, hardware, annual,
    firstLow: annual + upfrontLow,
    firstHigh: annual + upfrontHigh,
    threeLow: annual * 3 + upfrontLow,
    threeHigh: annual * 3 + upfrontHigh,
  };
}

function wan(amountInYuan: number) {
  return (amountInYuan / 10_000).toFixed(2);
}

function range(low: number, high: number) {
  return wan(low) + "～" + wan(high);
}

function validDriver(value: string) {
  const number = Number(value);
  return value.trim() !== "" && Number.isFinite(number) && number > 0 ? number : null;
}

const scopeRows = [
  ["会员商城", "在线点单、自提与外卖、储值、礼品卡、积分和卡券", "有赞门店和微商城专业版均含小程序与会员储值。仅在独立运营时另购微商城，专业版同城配送按需开通。"],
  ["门店收银", "称重去皮、支付、扫码核销、退款与盘点", "有赞门店官网价格作为软件参照。正式报价核对 POS 点位续费和称重设备适配。"],
  ["店长助手", "接单、移动核销、移动经营与结算、门店订货", "按有赞门店经营与银豹供应链门店端的实际授权范围核对。"],
  ["运营管理后台", "总部商品、会员营销、定价、门店权限、订单、财务对账和金蝶单据", "有赞总部连锁、银豹总部供应链，以及云星瀚单据联调和迁移。"],
  ["仓储发货", "PDA 作业、按线路拣货、实发称重、封包与差异退款", "银豹仓库基础能力及专属规则联调。以真实订单对照仓配和财务结果。"],
];

const valueRows = [
  ["会员与储值", "银豹微信通知 360 元／店／年，80 店折合 2.88 万元／年。若已包含于套餐或不需要额外开通，按报价去重。", "活动净贡献＝增量订单贡献毛利－赠额、优惠券、奖励和触达成本。充值本金按储值余额管理。"],
  ["总部与店长经营数据", "银豹六店方案中 BI 年费为 4,999 元，按总部一套。高级 BI 另列 1.5 万／3 万元的历史档位，计费周期与已有权益待核。", "用活动配置、报表编制和门店复核的节省工时乘岗位全成本。"],
  ["线路发货和业财联动", "银豹仓库模块和账号可作为采购参照，线路封包、实发差异退款与云星瀚异常处理进入实施包。", "按每单处理耗时、实发差错率和对账返工次数取样，并按可比订单量年度化。"],
  ["外部系统接口", "银豹历史报价列示 API 调用量档位。301～3,000 次 2,000 元，3,001～6,000 次 2,500 元，6,001～10,000 次 3,000 元。周期和接口范围待询价。", "按收银、订单、库存和财务的实际接口调用分开取数，确认是否已包含在套餐中。"],
  ["库存与盘点", "已有称重、批量调价、订货、盘点和库存规则；软件授权入采购基线。", "盘点节省工时与可归因的短发、漏发、报损差额按实际记录核算。"],
];

const feeRows = [
  ["订单收款管理", "0.02%～0.10%", "每 1,000 万元适用流水约 0.20～1.00 万元"],
  ["余额划转或补贴发放", "0.10%～0.60%", "每 1,000 万元该场景流水约 1.00～6.00 万元"],
  ["借记卡或支付宝余额支付", "0.20%～0.60%", "每 1,000 万元该渠道流水约 2.00～6.00 万元"],
  ["有赞超额订单云服务费", "收费订单低于 25 元按 2%，单笔最低 0.01 元；25 元及以上按 0.50 元／笔", "每 1 万笔实际收费订单，若均为 20 元客单价，约 0.40 万元；若均为 25 元及以上，约 0.50 万元"],
];

export default function AiyaFiveEndSystemValue() {
  const theme = useHostTheme();
  const [storeScope, setStoreScope] = useState("80");
  const [storePlanKey, setStorePlanKey] = useState<StorePlanKey>("professional");
  const [mallMode, setMallMode] = useState("included");
  const [hardwareMode, setHardwareMode] = useState("reuse");
  const [months, setMonths] = useState("6");
  const [buildMonthlyCost, setBuildMonthlyCost] = useState("3");
  const [runMonthlyCost, setRunMonthlyCost] = useState("3");

  const stores = Number(storeScope);
  const storePlan = storePlans[storePlanKey];
  const model = marketEstimate(stores, storePlan.annual, mallMode === "separate", hardwareMode === "replace");
  const buildMonths = validDriver(months);
  const buildRate = validDriver(buildMonthlyCost);
  const runRate = validDriver(runMonthlyCost);
  const buildEstimate = buildMonths !== null && buildRate !== null ? 6 * buildMonths * buildRate : null;
  const yearlyRunEstimate = runRate !== null ? 3 * 12 * runRate : null;
  const panelStyle = { border: `1px solid ${theme.stroke.secondary}`, borderRadius: 10, padding: 18 };
  const labelStyle = { flex: "1 1 175px", display: "grid", gap: 5 };
  const metricStyle = { fontSize: 24, color: theme.accent.primary };
  const estimateRows = [
    [`有赞门店${storePlan.name}`, `${stores} 店 × ${storePlan.annual.toLocaleString("zh-CN")} 元／店／年，按单店公示价逐店外推`, `${wan(model.storeSoftware)} 万元／年`],
    ["有赞微商城", mallMode === "separate" ? "独立品牌商城 × 1 套微商城专业版" : "沿用有赞门店套餐内的小程序与会员能力", mallMode === "separate" ? `${wan(model.mallSoftware)} 万元／年` : "已合并到门店套餐"],
    ["总部连锁及加盟授权", "按集团正式报价核对覆盖范围、折扣，以及与单店套餐重叠的权益", "待确认集团报价"],
    ["银豹供应链门店端", "130 家订货门店 × 299 元／店／年", `${wan(model.ordering)} 万元／年`],
    ["银豹总部与单仓授权", "总部买断 3,999 元＋仓库模块买断 1,999 元＋仓库账号三年 3,599 元", `${wan(oneTimeSupply)} 万元首年支付`],
    ["外部实施预算", `${lowDays}～${highDays} 人天，按 2,500～3,500 元／人天`, `${range(implementationLow, implementationHigh)} 万元首年`],
    ["称重硬件", hardwareMode === "replace" ? `${stores} 套 ×（一体秤 1,699 元＋支付盒子 129 元）` : "复用现有设备，需验证秤、支付盒子及打印机兼容性", hardwareMode === "replace" ? `${wan(model.hardware)} 万元首年` : "复用情景"],
  ];

  return (
    <Stack gap={24} style={{ maxWidth: 1040, margin: "0 auto", padding: "28px clamp(14px, 4vw, 40px)", color: theme.text.primary }}>
      <Stack gap={7}>
        <H1>爱鸭五端系统价值测算</H1>
        <Text size="small" tone="secondary">领导汇报用 · 门店规模取 2026 年 12 月 1 日项目统计 · 厂商报价与实施参考于 2026 年 12 月 15 日复核</Text>
      </Stack>

      <section aria-label="外购首年总费用" style={{ ...panelStyle, background: theme.bg.elevated }}>
        <Stack gap={15}>
          <Row gap={24} wrap style={{ alignItems: "end" }}>
            <Stack gap={3} style={{ flex: "1 1 235px" }}>
              <H2>外购首年总费用</H2>
              <div aria-live="polite"><Text weight="bold" style={metricStyle}>{range(model.firstLow, model.firstHigh)} 万元</Text></div>
              <Text size="small" tone="secondary">按有赞门店{storePlan.name}、所选商城情景、银豹供应链和实施预算估算。总部连锁授权及待核交易费单列。</Text>
            </Stack>
            <Row gap={12} wrap style={{ flex: "2 1 320px" }}>
              <label style={labelStyle}>
                <Text as="span" weight="semibold">收银门店规模</Text>
                <Select value={storeScope} onChange={setStoreScope} options={[{ value: "80", label: "约 80 家已部署门店" }, { value: "30", label: "约 30 家常用门店" }]} />
              </label>
              <label style={labelStyle}>
                <Text as="span" weight="semibold">有赞门店版本</Text>
                <Select value={storePlanKey} onChange={value => setStorePlanKey(value as StorePlanKey)} options={Object.entries(storePlans).map(([key, plan]) => ({ value: key, label: `${plan.name} · ${plan.annual.toLocaleString("zh-CN")} 元／年` }))} />
              </label>
              <label style={labelStyle}>
                <Text as="span" weight="semibold">线上商城情景</Text>
                <Select value={mallMode} onChange={setMallMode} options={[{ value: "included", label: "沿用门店套餐商城能力" }, { value: "separate", label: "另购一套微商城专业版" }]} />
              </label>
              <label style={labelStyle}>
                <Text as="span" weight="semibold">硬件采购情景</Text>
                <Select value={hardwareMode} onChange={setHardwareMode} options={[{ value: "reuse", label: "沿用现有硬件" }, { value: "replace", label: "收银门店全量换机" }]} />
              </label>
            </Row>
          </Row>
          <Divider />
          <Row gap={24} wrap>
            <Text>年度经常性授权 <strong>{wan(model.annual)} 万元／年</strong></Text>
            <Text>三年外购预算 <strong>{range(model.threeLow, model.threeHigh)} 万元</strong></Text>
          </Row>
          <Text size="small" tone="secondary">区间来自实施预算。三年按相同订阅价，仓库三年账号、实施与换机费用在首年列支。集团采购折扣、收银点位续费、赠送服务、税率与按量费用按正式报价核定。</Text>
        </Stack>
      </section>

      <Stack gap={9}>
        <H2>汇报摘要</H2>
        <Text>爱鸭五端把顾客下单、称重收银、店长核销和总部经营，与门店订货、仓储实发、退款及云星瀚单据衔接。按 {stores} 家收银门店分别订购有赞门店{storePlan.name}，门店软件标价合计 <strong>{wan(model.storeSoftware)} 万元／年</strong>。如需独立线上品牌商城，另加一套微商城专业版，门店与商城软件合计 <strong>{wan(model.storeSoftware + mallProfessional.annual)} 万元／年</strong>。两种情景按所需功能择一；小程序、订单和会员权益按实际授权去重。</Text>
        <Text>前期 6 人负责开发上线，现保留 3 人承担日常运维与迭代。自研价值还体现在对线路发货、实发重量差异、加盟结算及云星瀚单据规则的控制。这些差异需用同一批订单验收，并用实际成本核定净节省。发货板块二期迁移在项目复盘中标为已启动。</Text>
        <Row gap={13} wrap><Link href={sources.coverage}>项目门店规模</Link><Link href={sources.features}>五端功能清单</Link><Link href={sources.youzanStorePrice}>有赞门店官方价格</Link><Link href={sources.youzanMallPrice}>有赞微商城官方价格</Link></Row>
      </Stack>

      <Stack gap={10}>
        <H2>一线厂商报价与外购明细</H2>
        <Table headers={["采购项", "计价口径", "金额"]} rows={estimateRows} columnAlign={["left", "left", "right"]} />
        <Text size="small" tone="secondary">有赞部分采用官网单店标价按门店数外推。此前引用的 2,500 元／店／年，是 2024 年连锁标准版在总部订阅基础上增购的「同城云店＋门店收银管理」经营单元，权利范围按当年公告。银豹部分采用 2024 年卤味项目报价与增值报价表，续费和授权覆盖需重新询价。厂家若能覆盖同一订货、仓配或实施流程，按正式报价去重。</Text>
        <Row gap={13} wrap><Link href={sources.youzanStorePrice}>有赞门店官方价格</Link><Link href={sources.youzanMallPrice}>有赞微商城官方价格</Link><Link href={sources.historicChainPrice}>2024 年连锁历史计费公告</Link><Link href={sources.youzanChain}>有赞连锁产品</Link></Row>
        <H2>有赞门店官网版本对照</H2>
        <Table headers={["版本", "官网单店年费", `${stores} 店年费`, "参考权益"]} rows={Object.values(storePlans).map(plan => [plan.name, `${plan.annual.toLocaleString("zh-CN")} 元`, `${wan(plan.annual * stores)} 万元`, plan.notes])} columnAlign={["left", "right", "right", "left"]} />
        <H2>有赞微商城官网版本对照</H2>
        <Table headers={["版本", "单套官网年费"]} rows={mallPlans.map(plan => [plan.name, `${plan.annual.toLocaleString("zh-CN")} 元`])} columnAlign={["left", "right"]} />
        <Text size="small" tone="secondary">微商城面向线上商品、交易与会员营销。专业版覆盖小程序、会员储值、积分及人群运营；同城配送按需开通。统筹测算如需独立商城，只计一个总部商城账号。</Text>
      </Stack>

      <Divider />
      <Stack gap={10}>
        <H2>实施预算与自研投入</H2>
        <Table headers={["实施工作", "工作量（人天）", "交付范围"]} rows={implementation.map(item => [item.title, `${item.low}～${item.high}`, item.scope])} columnAlign={["left", "right", "left"]} />
        <Text>按 <strong>{lowDays}～{highDays} 人天</strong>、<strong>2,500～3,500 元／人天</strong>测算，外部实施预算为 <strong>{range(implementationLow, implementationHigh)} 万元</strong>。人天是本项目估算，单价是行业文章披露的金蝶原厂实施参考，深度开发及现场覆盖范围按合同归并。已随软件包含的培训或实施应从预算中扣除。</Text>
        <Row gap={13} wrap><Link href={sources.youzanService}>有赞交付服务说明</Link><Link href={sources.implementation}>金蝶实施人天市场参考</Link></Row>
        <section aria-label="自研人力成本测算" style={panelStyle}>
          <Stack gap={12}>
            <Text weight="semibold">自研人力成本测算</Text>
            <Text size="small" tone="secondary">实际人数为上线期 6 人、当前 3 人。默认 6 个月及人均月全成本 3 万元是演示参数，可填写财务实际数。月全成本按公司口径包含薪酬及雇主承担费用。</Text>
            <Row gap={12} wrap>
              <label style={labelStyle}><Text as="span">开发期（月）</Text><input type="number" min="0.1" step="0.5" value={months} onChange={(event: { currentTarget: HTMLInputElement }) => setMonths(event.currentTarget.value)} /></label>
              <label style={labelStyle}><Text as="span">开发月全成本（万元／人）</Text><input type="number" min="0.01" step="0.1" value={buildMonthlyCost} onChange={(event: { currentTarget: HTMLInputElement }) => setBuildMonthlyCost(event.currentTarget.value)} /></label>
              <label style={labelStyle}><Text as="span">运维月全成本（万元／人）</Text><input type="number" min="0.01" step="0.1" value={runMonthlyCost} onChange={(event: { currentTarget: HTMLInputElement }) => setRunMonthlyCost(event.currentTarget.value)} /></label>
            </Row>
            <div aria-live="polite">
              <Row gap={22} wrap>
                <Text>开发上线期人力 <strong>{buildEstimate === null ? "待录入" : buildEstimate.toFixed(2) + " 万元"}</strong></Text>
                <Text>当前年度运维迭代人力 <strong>{yearlyRunEstimate === null ? "待录入" : yearlyRunEstimate.toFixed(2) + " 万元／年"}</strong></Text>
              </Row>
            </div>
            <Text size="small" tone="secondary">上线期支出用于回顾建设投入。后续方案比较以同周期、同交付范围核算，分别加上云资源、内部管理、第三方增购以及实际交易费用。</Text>
          </Stack>
        </section>
      </Stack>

      <Divider />
      <Stack gap={10}>
        <H2>附件中可计价的功能价值</H2>
        <Table headers={["现有能力", "报价参照", "可计量的经营成效"]} rows={valueRows} />
        <Text size="small" tone="secondary">引自银豹报价「一体秤套餐」第 7、18 行及「可选增值产品」第 8、11～14 行。有赞方案第 18、27、38～39、73、76～77 页用于复核跨店会员、储值礼品卡、分佣归集和总部管理。</Text>
        <H2>可变交易费用</H2>
        <Table headers={["交易费用", "附件或厂商费率", "统一业务量下的费用示例"]} rows={feeRows} />
        <Text>分账附件的年手续费测算量栏为 0，示例公式需要按实填入有效流水。订单收款管理和提现只收一项；同一流水是否分别产生余额划转或支付费按合同确认。分账补贴和预存低消须核对门槛及有效期。有赞门店{storePlan.name}官网标注云服务费赠送额度为 {storePlan.quota.toLocaleString("zh-CN")} 单／店／年，实付金额按适用渠道、超额订单与减免规则核定。</Text>
        <Link href={sources.youzanUsage}>有赞 2026 年订单云服务费规则</Link>
      </Stack>

      <Divider />
      <Stack gap={9}>
        <H2>五端对应的交付范围</H2>
        <Table headers={["爱鸭端口", "现有关键能力", "替代采购与验收要点"]} rows={scopeRows} />
        <Text size="small" tone="secondary">核心验收串联两笔业务。顾客订单核对支付、称重收银、核销与店长结算。工厂订货核对订单确认、线路发货、实发差异、退款和云星瀚入账。</Text>
      </Stack>

      <Stack gap={7}>
        <H2>附件依据</H2>
        <Text size="small">卤味项目称重报价方案 8.14 · 「一体秤套餐」第 6～25 行，六店软硬件合计 28,366 元；「可选增值产品」第 4～9、11～19 行，含供应链、API 和 BI。API 批次及用量单价按实际调用明细和合同核价。</Text>
        <Text size="small">分账标准手续费测算及报价模板 · 「收费项目及规则」第 2～13 行及「年手续费测算」第 3～11 行。</Text>
        <Text size="small">有赞连锁标准版解决方案 · 2024 年 1 月版，第 3、27、39、73、77、81 页，分别核对功能、资金归集及培训和上线服务说明。</Text>
      </Stack>
    </Stack>
  );
}

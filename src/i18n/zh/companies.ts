import type { CompaniesStrings } from '../companies';

/** Chinese (Simplified) strings for `src/i18n/companies.ts`, translated from its English branch. */
export const zh: CompaniesStrings = {
  seoTitle: '企业客户：中国至乌兹别克斯坦货运 — GSR Logistics',
  seoDescription: '面向工厂、经销商和长期进口商：整箱、汽运拼货、设备与过境运输。一份合同，一位客户经理，清关单证齐全。',
  navLabel: '企业客户',
  eyebrow: '企业客户',
  h1: '长期进口，只需一个物流伙伴。',
  intro: '为工厂、经销商和长期进口商提供中国至乌兹别克斯坦货运：整箱、汽运拼货、设备与过境运输。一份合同，一位客户经理，并为财务和清关准备整套单证。',
  facts: [
    '个集装箱每月从中国运往塔什干',
    '家客户',
    '年起与中国开展业务',
  ],
  offerHeading: '我们运输什么？',
  offer: [
    { title: '整箱（FCL）', text: '20 英尺和 40 英尺集装箱走铁路，从车站发出后约 20–35 天。价格按需求核算。' },
    { title: '定期拼货', text: '1 m³ 起，多家供应商的货物合并为一票。义乌至塔什干约 15–25 天。' },
    { title: '设备与生产线', text: '从寻找和核查工厂到清关与安装，一份合同完成。' },
    { title: '过境运输与阿富汗', text: '办理经乌兹别克斯坦过境的单证，卡车运至海拉顿和马扎里沙里夫。' },
  ],
  docsHeading: '供财务和法务参考',
  docsIntro: '以贵公司名义进口货物时，将准备以下单证。',
  docs: [
    '书面合同：价格、大致时效、责任和付款方式',
    '服务发票和完工验收单',
    '商业发票、装箱单和运输单证：CMR、SMGS 或 AWB',
    '海关申报单（GTD），并在发货前算好关税和增值税',
    '可选保险：约为申报价值的 1%',
    '每次收货均有照片报告；每箱状态可在 Telegram 机器人中查看',
  ],
  stepsHeading: '如何开始？',
  steps: [
    { title: '提出需求', text: '告诉我们公司、货物、数量和期限。技术要求或发票可通过电子邮件发送。' },
    { title: '核算', text: '我们在一份报价中列明路线、价格和海关税费。' },
    { title: '第一票货', text: '先从一票货开始，用自己的货物了解我们的工作。' },
    { title: '长期合作', text: '后续各批货物的计划和条件在合同中约定。' },
  ],
  form: {
    title: '企业需求',
    lead: '填写表单后将打开 Telegram，消息已为您写好，由您亲自发送给客户经理。如有文件，请使用电子邮件按钮。',
    company: '公司名称',
    tin: '税号（选填）',
    volume: '货量',
    volumes: [
      '一个集装箱或一车',
      '每月定期',
      '设备或项目货物',
      '尚未确定',
    ],
    cargo: '货物信息',
    cargoHint: '货物、体积或重量、中国城市和所需期限。',
    email: '通过电子邮件发送',
    emailSubject: '企业需求',
    errCompany: '请输入公司名称。',
    errPhone: '请输入带国家代码的完整号码。',
  },
};

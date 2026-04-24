"use client";

import { useState } from "react";

export default function Home() {
  const [showWeChatModal, setShowWeChatModal] = useState(false);
  
  const clientLogos = [
    "amazon.jpeg",
    "apsp.png",
    "bp.jpeg",
    "dw.png",
    "fenghua.png",
    "gfls.png",
    "gyjt.png",
    "hljt.png",
    "illy.png",
    "jingying.png",
    "lee.png",
    "lfx.png",
    "mitsubishi.png",
    "rhzd.jpeg",
    "shfz.jpeg",
    "shjg.png",
    "shyy.jpeg",
    "smjt.jpeg",
    "tongji.jpeg",
    "uniqlo.png",
    "xc.jpeg",
    "zgdx.png",
    "zgnk.jpeg",
    "zgyh.png",
    "zlkjsws.png",
    "zszq.png",
  ];
  const teamMembers = [
    {
      name: "徐洲",
      rolePrimary: "创始人",
      roleSecondary: "美国UMT工商管理博士",
      bio: "18年上海市税务局稽查经验，精于高端税务筹划。",
      image: "/team/xuzhou.png",
    },
    {
      name: "吕蒙",
      rolePrimary: "合伙人",
      roleSecondary: "CFA",
      bio: "曾任基金产品设计总监，主导研发多项创新型金融产品。",
      image: "/team/lumeng.png",
    },
    {
      name: "黄世炼",
      rolePrimary: "合伙人",
      roleSecondary: "",
      bio: "资深市场运营与公关专家，在政府关系及危机公关领域经验极其丰富。",
      image: "/team/huangshilian.png",
    },
    {
      name: "陈业祥",
      rolePrimary: "注册税务师",
      roleSecondary: "高级管理会计师",
      bio: "10余年审计经验，精通企业内控体系构建。",
      image: "/team/chenyexiang.png",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-gray-200 bg-white">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-8 py-5 md:px-14">
          <div className="flex items-center">
            <img
              src="/logos/gslogo.png"
              alt="津康财税 Logo"
              className="h-8 w-auto mr-3 object-contain"
            />
            <p className="text-sm font-medium tracking-tight text-gray-800 md:text-base">
              津康财税 JinKang Tax Consulting
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowWeChatModal(true)}
            className="rounded-full bg-[#4285F4] px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-md"
          >
            联系专家
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-8 pt-28 pb-24 md:px-14 md:pt-32 md:pb-32">
        <section className="relative isolate flex min-h-screen items-center justify-center">
          <div className="w-full max-w-4xl py-16 text-center">
            <h1 className="animate-fade-in-up animation-delay-150 text-6xl font-extrabold tracking-tighter md:text-8xl">
              <span className="text-gray-800">税，</span>
              <span className="text-[#4285F4]">无界</span>
            </h1>
            <div className="animate-fade-in-up animation-delay-300 mx-auto mt-8 flex h-1 w-24 overflow-hidden rounded-full">
              <span className="h-full w-1/4 bg-[#4285F4]" />
              <span className="h-full w-1/4 bg-[#EA4335]" />
              <span className="h-full w-1/4 bg-[#FBBC05]" />
              <span className="h-full w-1/4 bg-[#34A853]" />
            </div>
            <p className="animate-fade-in-up animation-delay-300 mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-gray-500 md:text-xl">
              专注投资、并购与复杂税务争议解决，为逾百家头部企业重塑商业边界
            </p>
            <div className="animate-fade-in-up animation-delay-300 mt-8 flex flex-wrap items-center justify-center gap-y-3 text-xs md:text-sm">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-gray-800">26年</span>
                <span className="text-gray-500">深耕财税咨询</span>
              </div>
              <span className="mx-6 hidden h-4 w-px bg-gray-300 sm:block" />
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-gray-800">100+</span>
                <span className="text-gray-500">头部企业选择</span>
              </div>
              <span className="mx-6 hidden h-4 w-px bg-gray-300 sm:block" />
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-gray-800">百亿级</span>
                <span className="text-gray-500">重组并购护航</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-32">
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-800">赢得全球顶尖企业的长期信任</p>
          </div>

          <div className="mt-10 grid grid-cols-4 gap-4 md:grid-cols-4 lg:grid-cols-4 lg:gap-6">
            {clientLogos.map((logoFile) => (
              <div
                key={logoFile}
                className="flex h-24 items-center justify-center rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <img
                  src={`/logos/${logoFile}`}
                  alt={logoFile}
                  className="h-full w-full object-contain mix-blend-multiply opacity-90"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="mt-32">
          <h2 className="text-center text-3xl font-bold text-gray-800">重塑合规与商业价值</h2>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-[2rem] border border-gray-100 bg-white p-10 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
              <div className="mb-6 h-1.5 w-12 rounded-full bg-[#4285F4]" />
              <h3 className="text-2xl font-bold text-gray-800">复杂争议解决与风控</h3>
              <p className="mt-4 text-base leading-relaxed text-gray-500">
                应对突发税务稽查与风控评估，精准剥离历史风险，重构合规路径。
              </p>
            </article>
            <article className="rounded-[2rem] border border-gray-100 bg-white p-10 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
              <div className="mb-6 h-1.5 w-12 rounded-full bg-[#EA4335]" />
              <h3 className="text-2xl font-bold text-gray-800">投资与并购重组</h3>
              <p className="mt-4 text-base leading-relaxed text-gray-500">
                全周期护航企业上市、跨境并购与股权变更涉税审查。
              </p>
            </article>
            <article className="rounded-[2rem] border border-gray-100 bg-white p-10 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
              <div className="mb-6 h-1.5 w-12 rounded-full bg-[#FBBC05]" />
              <h3 className="text-2xl font-bold text-gray-800">顶层架构与战略规划</h3>
              <p className="mt-4 text-base leading-relaxed text-gray-500">
                定制企业中长期税务战略，搭建高效且安全的商业架构体系。
              </p>
            </article>
            <article className="rounded-[2rem] border border-gray-100 bg-white p-10 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
              <div className="mb-6 h-1.5 w-12 rounded-full bg-[#34A853]" />
              <h3 className="text-2xl font-bold text-gray-800">高净值与 CRS 咨询</h3>
              <p className="mt-4 text-base leading-relaxed text-gray-500">
                聚焦核心高管薪酬、分红筹划及全球范围内的税务合规申报。
              </p>
            </article>
          </div>
        </section>

        <section className="mt-32">
          <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center">
            <div className="h-80 w-full flex-shrink-0 overflow-hidden rounded-3xl bg-gray-100 lg:w-1/2 shadow-lg">
              <img
                src="/company-dna.jpg"
                alt="Company DNA"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex-1 lg:pl-12">
              <h2 className="text-3xl font-bold text-gray-800">立足上海，服务全球</h2>
              <p className="mt-6 text-base leading-relaxed text-gray-600 text-justify">
                自 1998 年开启咨询业务以来，津康财税始终致力于为企业提供有效的投资、并购及财税方案。基于对客户业务的深度理解，我们通过遍布全国的专家服务网络，为逾百家客户提供个性化的高质量方案。
              </p>
            </div>
          </div>
        </section>

        <section className="mt-32">
          <h2 className="text-center text-3xl font-bold text-gray-800">关键战役与商业破局</h2>
          <div className="mx-auto mt-8 max-w-6xl px-4">
            <div className="hide-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-8 pt-4">
              <article className="w-[320px] shrink-0 snap-center rounded-3xl border border-gray-100 bg-white p-8 shadow-md">
                <p className="mb-2 text-xl font-bold tracking-wide text-gray-800">携程集团</p>
                <p className="mb-4 text-5xl font-extrabold text-[#4285F4]">16 亿</p>
                <p className="text-sm leading-relaxed text-gray-600 text-justify">
                  中美财税披露差异触发危机，深度介入并精准剥离风险，零潜在损失捍卫数字标杆商誉。
                </p>
              </article>

              <article className="w-[320px] shrink-0 snap-center rounded-3xl border border-gray-100 bg-white p-8 shadow-md">
                <p className="mb-2 text-xl font-bold tracking-wide text-gray-800">得物 (Poizon)</p>
                <p className="mb-4 text-5xl font-extrabold text-[#EA4335]">40 亿/年</p>
                <p className="text-sm leading-relaxed text-gray-600 text-justify">
                  规整百亿级平台退货环节的深层税务争议，扫除增值税及所得税雷区，赋能互联网巨头产业升级。
                </p>
              </article>

              <article className="w-[320px] shrink-0 snap-center rounded-3xl border border-gray-100 bg-white p-8 shadow-md">
                <p className="mb-2 text-xl font-bold tracking-wide text-gray-800">illy 咖啡</p>
                <p className="mb-4 text-5xl font-extrabold text-[#FBBC05]">18 个月</p>
                <p className="text-sm leading-relaxed text-gray-600 text-justify">
                  一亿规模跨国直营重组，妥善安置海量代理商利益，精准估值护航外资品牌在华战略重构。
                </p>
              </article>

              <article className="w-[320px] shrink-0 snap-center rounded-3xl border border-gray-100 bg-white p-8 shadow-md">
                <p className="mb-2 text-xl font-bold tracking-wide text-gray-800">中国农垦 x A2</p>
                <p className="mb-4 text-5xl font-extrabold text-[#34A853]">近百亿</p>
                <p className="text-sm leading-relaxed text-gray-600 text-justify">
                  排摸长达三年以上的跨境贸易深层税务风险，改进国企底层业务结构，阻断下游经销商连带损失。
                </p>
              </article>

              <article className="w-[320px] shrink-0 snap-center rounded-3xl border border-gray-100 bg-white p-8 shadow-md">
                <p className="mb-2 text-xl font-bold tracking-wide text-gray-800">卫宁健康</p>
                <p className="mb-4 text-5xl font-extrabold text-[#4285F4]">3.71 亿元</p>
                <p className="text-sm leading-relaxed text-gray-600 text-justify">
                  2011年深交所挂牌上市全案辅导，涵盖股权治理、财务合规及顶层筹划，护航企业顺利募集3.71亿元。
                </p>
              </article>

              <article className="w-[320px] shrink-0 snap-center rounded-3xl border border-gray-100 bg-white p-8 shadow-md">
                <p className="mb-2 text-xl font-bold tracking-wide text-gray-800">光和光学</p>
                <p className="mb-4 text-5xl font-extrabold text-[#EA4335]">解除刑事风险</p>
                <p className="text-sm leading-relaxed text-gray-600 text-justify">
                  规整出口退税业务实质，完美解除重大涉税争议。工作成效获上海市税务局局长马正文及杨浦区区委书记李跃旗亲自批示表扬。
                </p>
              </article>

              <article className="w-[320px] shrink-0 snap-center rounded-3xl border border-gray-100 bg-white p-8 shadow-md">
                <p className="mb-2 text-xl font-bold tracking-wide text-gray-800">录润置业（同济科技）</p>
                <p className="mb-4 text-5xl font-extrabold text-[#FBBC05]">11.15 亿元</p>
                <p className="text-sm leading-relaxed text-gray-600 text-justify">
                  2023年破产重整涉税咨询。协助重整投资方"同济科技"制定税收方案，通过11.15亿元出资额收购100%股权，成功获取核心地块开发权。
                </p>
              </article>

              <article className="w-[320px] shrink-0 snap-center rounded-3xl border border-gray-100 bg-white p-8 shadow-md">
                <p className="mb-2 text-xl font-bold tracking-wide text-gray-800">爱普食品</p>
                <p className="mb-4 text-5xl font-extrabold text-[#34A853]">3500 万元</p>
                <p className="text-sm leading-relaxed text-gray-600 text-justify">
                  解决重组兼并过程中的股权转让涉税争议。通过优化股权结构并利用国家税收优惠政策，成功消除3500万元税额的潜在风险。
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="mt-32">
          <h2 className="text-center text-3xl font-bold text-gray-800">精英智库，护航合规</h2>
          <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-4">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="flex h-full flex-col items-start rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-md"
              >
                <div className="relative h-28 w-28 overflow-hidden rounded-full bg-gray-100 border border-gray-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="absolute inset-0 h-full w-full object-cover object-[center_top]"
                  />
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-gray-900">{member.name}</h3>
                <p className="mb-4 mt-1 text-sm font-semibold text-gray-700">
                  <span>{member.rolePrimary}</span>
                  {member.roleSecondary ? (
                    <span className="font-normal text-gray-400"> | {member.roleSecondary}</span>
                  ) : null}
                </p>
                <p className="text-sm leading-relaxed text-gray-500 text-justify">{member.bio}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-32 bg-gray-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-8 py-14 md:flex-row md:items-center md:justify-between md:px-14">
          <div>
            <p className="text-lg font-bold text-gray-800">津康财税 Jinkang Consulting</p>
            <p className="mt-2 text-sm text-gray-600">税，无界。重塑企业商业边界。</p>
          </div>

          <div className="text-sm leading-7 text-gray-600">
            <p>📍 上海市静安区普善横路 27 号二层</p>
            <p>📞 <a href="tel:18621664010" className="text-gray-600 underline underline-offset-4 transition-colors hover:text-[#4285F4]">186 2166 4010</a></p>
            <p>✉️ <a href="mailto:xuzhou@china2asx.com" className="text-gray-600 underline underline-offset-4 transition-colors hover:text-[#4285F4]">xuzhou@china2asx.com</a></p>
          </div>

          <button
            type="button"
            onClick={() => setShowWeChatModal(true)}
            className="rounded-full bg-[#4285F4] px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-md"
          >
            立即预约专家咨询
          </button>
        </div>
        <div className="border-t border-gray-200 py-5 text-center text-xs text-gray-500">
          © 2025 上海津康财税咨询有限公司. All Rights Reserved.
        </div>
      </footer>

      {showWeChatModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/40 transition-opacity duration-300"
          onClick={() => setShowWeChatModal(false)}
        >
          <div
            className="w-full max-w-sm animate-scale-in rounded-[2.5rem] bg-white p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowWeChatModal(false)}
              className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
            
            <div className="text-center">
              <p className="mb-6 text-sm font-medium text-gray-500">扫码添加专家微信</p>
              <div className="mx-auto mb-6 flex h-64 w-64 items-center justify-center rounded-2xl bg-gray-100">
                <img
                  src="/wechat-qr.jpg"
                  alt="微信二维码"
                  className="h-full w-full object-contain p-4"
                />
              </div>
              <p className="text-sm text-gray-500">专业的财税顾问将为您提供 1 对 1 咨询服务</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import styles from "./page.module.css";

const TOTAL_INVESTMENT = 150000;

type SectorAllocation = {
  name: string;
  percent: number;
  theme: string;
  rationale: string;
  expectedCagr: string;
};

type RiskProfile = {
  id: string;
  label: string;
  description: string;
  minReturn: number;
  maxReturn: number;
  volatility: string;
  sectors: SectorAllocation[];
};

const RISK_PROFILES: RiskProfile[] = [
  {
    id: "balanced",
    label: "Balanced Growth",
    description:
      "Blends large-cap stability with selective growth themes for investors seeking consistent wealth creation.",
    minReturn: 9,
    maxReturn: 12,
    volatility: "Moderate",
    sectors: [
      {
        name: "Large-Cap Equity",
        percent: 28,
        theme: "Nifty 50 blue-chip leaders",
        rationale:
          "Core allocation to market leaders keeps the portfolio resilient while capturing India’s structural growth story.",
        expectedCagr: "10-12%",
      },
      {
        name: "Mid & Small Cap Equity",
        percent: 15,
        theme: "Domestic expansion champions",
        rationale:
          "Selective exposure to agile businesses with high earnings momentum adds alpha over the long term.",
        expectedCagr: "12-15%",
      },
      {
        name: "International Equity",
        percent: 12,
        theme: "US tech & global innovators",
        rationale:
          "Dollar diversification plus access to global innovators smooths out India-specific drawdowns.",
        expectedCagr: "9-11%",
      },
      {
        name: "Target Maturity Debt",
        percent: 15,
        theme: "AAA PSU & SDL ladders",
        rationale:
          "Predictable cash flows from high-quality bonds reduce drawdowns and act as dry powder for rebalancing.",
        expectedCagr: "6-7%",
      },
      {
        name: "Gold & Commodities",
        percent: 10,
        theme: "Sovereign-backed gold ETFs",
        rationale:
          "Acts as a hedge against inflation spikes and rupee depreciation during global risk-off phases.",
        expectedCagr: "6-8%",
      },
      {
        name: "Digital Innovation",
        percent: 8,
        theme: "AI, cloud, and fintech",
        rationale:
          "Captures secular themes in AI, cloud, and digital payments with measured conviction.",
        expectedCagr: "14-18%",
      },
      {
        name: "Infrastructure & PSU",
        percent: 7,
        theme: "Make-in-India capex cycle",
        rationale:
          "Riding government spending in defense, railways, and power with disciplined allocation keeps upside optionality.",
        expectedCagr: "9-11%",
      },
      {
        name: "Cash & Ultra Short",
        percent: 5,
        theme: "Liquid funds",
        rationale:
          "Gives flexibility for tactical buying and shields against unforeseen cash requirements.",
        expectedCagr: "3-4%",
      },
    ],
  },
  {
    id: "growth",
    label: "Accelerated Growth",
    description:
      "Higher equity tilt for investors comfortable with interim volatility in pursuit of superior long-term compounding.",
    minReturn: 11,
    maxReturn: 15,
    volatility: "High",
    sectors: [
      {
        name: "Large-Cap Equity",
        percent: 22,
        theme: "Core Nifty & private banks",
        rationale:
          "Provides ballast while still letting growth sleeves compound; overweight financials and consumer leaders.",
        expectedCagr: "11-13%",
      },
      {
        name: "Mid & Small Cap Equity",
        percent: 20,
        theme: "Manufacturing & specialty chemicals",
        rationale:
          "Captures India’s manufacturing renaissance and premium export niches with higher upside.",
        expectedCagr: "14-18%",
      },
      {
        name: "International Equity",
        percent: 15,
        theme: "US tech megatrends",
        rationale:
          "Access to Nasdaq leaders balances domestic cyclicals and benefits from USD appreciation.",
        expectedCagr: "10-12%",
      },
      {
        name: "Thematic Disruptors",
        percent: 12,
        theme: "AI, EV, clean energy",
        rationale:
          "Forward-looking allocation to AI, EV supply chains, and climate tech for exponential growth pockets.",
        expectedCagr: "16-20%",
      },
      {
        name: "Target Maturity Debt",
        percent: 10,
        theme: "5-7 yr PSU ladders",
        rationale:
          "Keeps a defensive sleeve for rebalancing while earning predictable accrual income.",
        expectedCagr: "6-7%",
      },
      {
        name: "Gold & Commodities",
        percent: 8,
        theme: "Gold + strategic commodities",
        rationale:
          "Acts as macro hedge against inflation, geopolitics, and dollar strength.",
        expectedCagr: "6-8%",
      },
      {
        name: "India Infra & PSU",
        percent: 8,
        theme: "Capex and logistics",
        rationale:
          "Supports the government’s infrastructure pipeline with strong order books and cash flows.",
        expectedCagr: "10-12%",
      },
      {
        name: "Cash & Tactical",
        percent: 5,
        theme: "Liquid & arbitrage funds",
        rationale:
          "Dry powder for opportunistic averaging during corrections.",
        expectedCagr: "3-4%",
      },
    ],
  },
  {
    id: "defensive",
    label: "Stability First",
    description:
      "Capital preservation with measured equity participation for conservative investors or shorter horizons.",
    minReturn: 7,
    maxReturn: 9,
    volatility: "Low",
    sectors: [
      {
        name: "Large-Cap Equity",
        percent: 30,
        theme: "Dividend aristocrats",
        rationale:
          "Stable compounders with strong cash flows and dividend support dampen drawdowns.",
        expectedCagr: "8-10%",
      },
      {
        name: "Mid & Small Cap Equity",
        percent: 8,
        theme: "Quality mid-cap leaders",
        rationale:
          "Limited but focused exposure to high ROE names to keep upside optionality without excess risk.",
        expectedCagr: "11-13%",
      },
      {
        name: "International Equity",
        percent: 10,
        theme: "Developed market defensives",
        rationale:
          "Global diversification plus sectors like healthcare and staples that are resilient across cycles.",
        expectedCagr: "8-10%",
      },
      {
        name: "Target Maturity Debt",
        percent: 30,
        theme: "AAA PSU roll-down",
        rationale:
          "High quality accrual with visibility on maturity dates anchors the portfolio during volatility.",
        expectedCagr: "6.2-6.8%",
      },
      {
        name: "Gold & Commodities",
        percent: 12,
        theme: "Sovereign gold bonds mix",
        rationale:
          "Provides insurance during equity stress events and benefits from rupee weakness.",
        expectedCagr: "6-8%",
      },
      {
        name: "Dynamic Asset Allocation",
        percent: 5,
        theme: "Balanced advantage funds",
        rationale:
          "Tactically shifts between debt and equity using valuation signals to smoothen returns.",
        expectedCagr: "8-9%",
      },
      {
        name: "Cash & Overnight",
        percent: 5,
        theme: "Overnight + liquid",
        rationale:
          "Maintains emergency buffer and facilitates periodic rebalancing.",
        expectedCagr: "3-4%",
      },
    ],
  },
];

const ETF_RECOMMENDATIONS = [
  {
    name: "Nippon India Nifty 50 ETF",
    ticker: "NIFTYBEES",
    role: "Core large-cap anchor",
    expenseRatio: "0.05%",
    thesis:
      "Tracks India’s 50 biggest listed companies with high liquidity and a two-decade track record of resilient compounding.",
    link: "https://www.nipponindiaetf.com/FundsAndPerformance/nifty-bees",
  },
  {
    name: "Motilal Oswal Nasdaq 100 ETF",
    ticker: "MON100",
    role: "Global innovation sleeve",
    expenseRatio: "0.49%",
    thesis:
      "Provides dollar exposure to US tech mega-caps and secular growth themes like AI, cloud, and consumer internet.",
    link: "https://www.motilaloswalmf.com/our-funds/etfs/",
  },
  {
    name: "Bharat Bond ETF – April 2033",
    ticker: "BBETF0433",
    role: "Fixed income core",
    expenseRatio: "0.0005%",
    thesis:
      "AAA-rated PSU debt with defined maturity offers predictable accruals and tax efficiency for the debt sleeve.",
    link: "https://bharatbond.in/",
  },
];

const CRYPTO_RECOMMENDATIONS = [
  {
    name: "Bitcoin",
    ticker: "BTC",
    allocationHint: "60% of crypto sleeve",
    thesis:
      "Flagship digital asset with growing institutional adoption and supply halving tailwinds; use SIPs to manage volatility.",
  },
  {
    name: "Ethereum",
    ticker: "ETH",
    allocationHint: "30% of crypto sleeve",
    thesis:
      "Smart-contract leader with deflationary mechanics post-merge and dominant developer mindshare across DeFi and tokenization.",
  },
  {
    name: "Chainlink",
    ticker: "LINK",
    allocationHint: "10% of crypto sleeve",
    thesis:
      "Oracle infrastructure powering real-world asset tokenization and institutional DeFi pilots; offers asymmetric upside.",
  },
];

const COLORS = [
  "#4f46e5",
  "#0ea5e9",
  "#22c55e",
  "#f97316",
  "#facc15",
  "#a855f7",
  "#14b8a6",
  "#64748b",
];

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

type ChartDatum = {
  name: string;
  value: number;
  percent: number;
  theme: string;
  rationale: string;
  expectedCagr: string;
};

export default function Home() {
  const [selectedProfile, setSelectedProfile] = useState<string>(
    RISK_PROFILES[0].id,
  );

  const activeProfile = useMemo(() => {
    const profile = RISK_PROFILES.find((item) => item.id === selectedProfile);
    return profile ?? RISK_PROFILES[0];
  }, [selectedProfile]);

  const chartData: ChartDatum[] = useMemo(
    () =>
      activeProfile.sectors.map((sector) => ({
        ...sector,
        value: Math.round((sector.percent / 100) * TOTAL_INVESTMENT),
      })),
    [activeProfile],
  );

  const avgReturn = (activeProfile.minReturn + activeProfile.maxReturn) / 2;
  const fiveYearProjection = Math.round(
    TOTAL_INVESTMENT * Math.pow(1 + avgReturn / 100, 5),
  );

  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroHeader}>
          <span className={styles.badge}>
            ₹{numberFormatter.format(TOTAL_INVESTMENT)} plan
          </span>
          <h1 className={styles.title}>Strategic Allocation Blueprint</h1>
          <p className={styles.subtitle}>
            Deploy ₹{numberFormatter.format(TOTAL_INVESTMENT)} across equity, debt, and digital assets with sector weights tuned to your risk appetite. Toggle the profile to see how allocations and projected returns shift.
          </p>
        </div>
        <div className={styles.profileSwitcher}>
          {RISK_PROFILES.map((profile) => (
            <button
              key={profile.id}
              type="button"
              className={`${styles.profileButton} ${
                profile.id === activeProfile.id
                  ? styles.profileButtonActive
                  : ""
              }`}
              onClick={() => setSelectedProfile(profile.id)}
            >
              <span className={styles.profileLabel}>{profile.label}</span>
              <span className={styles.profileMeta}>
                {profile.volatility} volatility · {profile.minReturn}-{profile.maxReturn}% CAGR
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className={styles.gridSection}>
        <div className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <h2>Sector Allocation</h2>
            <p>{activeProfile.description}</p>
          </div>
          <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={2}
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                      stroke="var(--stroke-color)"
                      strokeWidth={1}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  formatter={(value) => (
                    <span className={styles.legendText}>{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className={styles.metricsRow}>
            <div>
              <span className={styles.metricLabel}>Projected 5-year value*</span>
              <span className={styles.metricValue}>
                {currencyFormatter.format(fiveYearProjection)}
              </span>
            </div>
            <div>
              <span className={styles.metricLabel}>Expected CAGR band</span>
              <span className={styles.metricValue}>
                {activeProfile.minReturn}% – {activeProfile.maxReturn}%
              </span>
            </div>
            <div>
              <span className={styles.metricLabel}>Suggested rebalance</span>
              <span className={styles.metricValue}>Every 6 months</span>
            </div>
          </div>
        </div>

        <div className={styles.tableCard}>
          <div className={styles.cardHeader}>
            <h2>₹{numberFormatter.format(TOTAL_INVESTMENT)} Deployment Plan</h2>
            <p>Amounts are rounded to the nearest ₹500 for execution convenience.</p>
          </div>
          <div className={styles.tableWrapper}>
            <table>
              <thead>
                <tr>
                  <th>Sector</th>
                  <th>Weight</th>
                  <th>Amount</th>
                  <th>Expected CAGR</th>
                  <th>Investment Rationale</th>
                </tr>
              </thead>
              <tbody>
                {chartData.map((sector, index) => (
                  <tr
                    key={sector.name}
                    style={{
                      borderLeft: `4px solid ${COLORS[index % COLORS.length]}`,
                    }}
                  >
                    <td>
                      <strong>{sector.name}</strong>
                      <span className={styles.secondaryText}>{sector.theme}</span>
                    </td>
                    <td>{sector.percent}%</td>
                    <td>
                      {currencyFormatter.format(
                        Math.round(sector.value / 500) * 500,
                      )}
                    </td>
                    <td>{sector.expectedCagr}</td>
                    <td>{sector.rationale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={styles.cardsSection}>
        <div className={styles.cardHeader}>
          <h2>ETF Shortlist</h2>
          <p>Blend these ETFs to mirror the sector strategy while keeping costs lean.</p>
        </div>
        <div className={styles.cardsGrid}>
          {ETF_RECOMMENDATIONS.map((etf) => (
            <article key={etf.ticker} className={styles.recommendationCard}>
              <div className={styles.cardTitleRow}>
                <h3>{etf.name}</h3>
                <span className={styles.ticker}>{etf.ticker}</span>
              </div>
              <p className={styles.cardRole}>{etf.role}</p>
              <p className={styles.cardBody}>{etf.thesis}</p>
              <div className={styles.cardMeta}>
                <span>Expense ratio: {etf.expenseRatio}</span>
                <a href={etf.link} target="_blank" rel="noreferrer">
                  Factsheet ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.cardsSection}>
        <div className={styles.cardHeader}>
          <h2>Crypto Sleeve (5-10% Optional)</h2>
          <p>Use SIPs or staggered entries; rebalance back to target weights annually.</p>
        </div>
        <div className={styles.cardsGrid}>
          {CRYPTO_RECOMMENDATIONS.map((asset) => (
            <article key={asset.ticker} className={styles.recommendationCard}>
              <div className={styles.cardTitleRow}>
                <h3>{asset.name}</h3>
                <span className={styles.ticker}>{asset.ticker}</span>
              </div>
              <p className={styles.cardRole}>{asset.allocationHint}</p>
              <p className={styles.cardBody}>{asset.thesis}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.notesSection}>
        <div className={styles.notesCard}>
          <h2>Execution Checklist</h2>
          <ul>
            <li>
              Implement via monthly SIPs or two staggered tranches to average market levels.
            </li>
            <li>
              Rebalance to the target weights when any sector deviates by ±5 percentage points.
            </li>
            <li>
              Route international exposure through LRS or domestic feeder funds depending on limits.
            </li>
            <li>
              For debt, ladder entries near quarter-end auctions to capture better yields.
            </li>
            <li>
              Review crypto custody, taxation (30% on gains), and maintain a multi-signature wallet or exchange + cold wallet split.
            </li>
          </ul>
          <p className={styles.disclaimer}>
            *Projection assumes reinvestment of returns and does not guarantee
            performance. Conduct your own due diligence or consult a
            SEBI-registered advisor before investing.
          </p>
        </div>
      </section>
    </main>
  );
}

type TooltipProps = {
  active?: boolean;
  payload?: Array<{
    payload: ChartDatum;
  }>;
};

function CustomTooltip({ active, payload }: TooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const data = payload[0].payload;

  return (
    <div className={styles.tooltip}>
      <h4>{data.name}</h4>
      <p>
        Allocation: {data.percent}% ({currencyFormatter.format(data.value)})
      </p>
      <p>Theme: {data.theme}</p>
      <p>Expected CAGR: {data.expectedCagr}</p>
    </div>
  );
}

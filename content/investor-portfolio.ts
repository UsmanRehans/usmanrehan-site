import "server-only";

export type Tone = "pos" | "neg" | undefined;
export type Stat = { label: string; value: string; note?: string; tone?: Tone };
export type PropertyRow = {
  label: string;
  value: string;
  est?: boolean;
  tone?: Tone;
};
export type Property = {
  name: string;
  address: string;
  status: string;
  tone: Tone;
  bigStats: { label: string; value: string; tone?: Tone }[];
  rows: PropertyRow[];
  note: string;
};

export type InvestorPortfolio = {
  asOf: string;
  ttFund: Stat[];
  ttRevenueMonthly: { m: string; v: number }[];
  ttPlatforms: { name: string; value: string }[];
  twistedTreatz: {
    seed: string;
    channels: string[];
    revenueHeadline: string;
    revenueNote: string;
    note: string;
  };
  reSummary: Stat[];
  properties: Property[];
};

function isInvestorPortfolio(value: unknown): value is InvestorPortfolio {
  if (!value || typeof value !== "object") return false;
  const data = value as Partial<InvestorPortfolio>;
  return (
    typeof data.asOf === "string" &&
    Array.isArray(data.ttFund) &&
    Array.isArray(data.ttRevenueMonthly) &&
    Array.isArray(data.ttPlatforms) &&
    typeof data.twistedTreatz === "object" &&
    data.twistedTreatz !== null &&
    Array.isArray(data.reSummary) &&
    Array.isArray(data.properties)
  );
}

export function getInvestorPortfolio(): InvestorPortfolio {
  const raw = process.env.INVESTOR_PORTFOLIO_JSON;
  if (!raw) {
    throw new Error("INVESTOR_PORTFOLIO_JSON is not configured");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("INVESTOR_PORTFOLIO_JSON is not valid JSON");
  }

  if (!isInvestorPortfolio(parsed)) {
    throw new Error("INVESTOR_PORTFOLIO_JSON does not match the expected shape");
  }
  return parsed;
}

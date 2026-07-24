export const sentimentClasses: Record<string, string> = {
  positive: "bg-[#e7f7ef] text-[#238052]",
  neutral: "bg-[#fff4dc] text-[#a76a09]",
  negative: "bg-[#feecec] text-[#b63a3a]",
};

export const urgencyClasses: Record<string, string> = {
  low: "bg-[#edf5f0] text-[#527060]",
  medium: "bg-[#fff4dc] text-[#a76a09]",
  high: "bg-[#feecec] text-[#b63a3a]",
};

export const analysisValueClasses: Record<string, string> = {
  positive: "text-success",
  low: "text-[#527060]",
  neutral: "text-[#b47818]",
  medium: "text-[#b47818]",
  negative: "text-danger",
  high: "text-danger",
};

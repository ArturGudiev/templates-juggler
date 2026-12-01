import { Template } from "../../types/template.interface.js";

export default [
  {
    title: "Series get a sum",
    aliases: ["pandas-series-sum", "series-sum"],
    syntaxHighlightLanguage: "python",
    content: `
      s = pd.Series([1, 2, 3, 4, 5])
      total = s.sum()
      print(total)  # 15
`,
  },
] as Template[];

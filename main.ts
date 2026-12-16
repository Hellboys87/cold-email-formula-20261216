import * as fs from "fs";
import * as path from "path";

const ENTRY = `COLD EMAIL FORMULA (copy, fill brackets, send)

SUBJECT (pick one)
1. Quick idea for [Company]
2. [Name], [pain point] fix?
3. 15 min to cut [cost/time]?
4. Saw [trigger] — thought of you
5. One tweak, [result] for [Company]

OPENER
Hi [Name] — saw [Company] [specific trigger: launch/hire/post]. Teams like yours often lose [time/money] to [pain point]. We help [audience] get [result] with [Product], no [big change] needed. [Proof: e.g. "Acme cut X by 30% in 2 weeks."]

CTA
Open to a 15-min look this week? I'll show exactly how it'd work for [Company] — if it's not useful, no follow-up from me.
— [Your name], [Role]

FOLLOW-UP (3 days later)
Hi [Name], floating this up — worth a quick look, or should I close the loop? Happy to send a 2-line summary instead.

RULES
Swap every bracket, keep it under 125 words, one idea per email, send Tue-Thu morning, personalize line 1 or don't send.
`;

const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
fs.mkdirSync(outDir, { recursive: true });
const output = ENTRY.endsWith("\n") ? ENTRY : `${ENTRY}\n`;
fs.writeFileSync(path.join(outDir, "entry.txt"), output, "utf8");

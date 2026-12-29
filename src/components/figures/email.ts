// The checks pwork runs on every email the model writes, ported from app/drafter.py in its repo.
// The facts are those of its made-up sample papers.

export const FACTS = [
  "Policy number: MH-4471",
  "Premium went up by ₹1,400 (17.9%): from ₹7,800 to ₹9,200",
  "Discount is missing: it was 20%, now it is not applied",
];
const OLD = "7800";
const NEW = "9200";

/** What pwork's model wrote for these papers. */
export const DRAFT =
  "My policy MH-4471 had a premium change from ₹7,800 to ₹9,200, which is an increase of ₹1,400 (17.9%). My policy also had a discount change from 20% to not applied. Why did the premium go up? Why did the discount change? If it is a mistake, please correct the premium.";

/** Mistakes to try. pwork refuses each one for a different reason. */
export const MISTAKES: { name: string; text: string }[] = [
  { name: "Swap the amounts", text: DRAFT.replace("from ₹7,800 to ₹9,200", "from ₹9,200 to ₹7,800") },
  { name: "Invent a number", text: DRAFT.replace("₹1,400 (17.9%)", "₹1,500 (17.9%)") },
  { name: "Bring up a claim", text: `${DRAFT} I did not make a claim last year.` },
  { name: "Forget the discount", text: DRAFT.replace(" My policy also had a discount change from 20% to not applied.", "").replace(" Why did the discount change?", "") },
];

const numbersIn = (text: string) => new Set((text.match(/\d+(?:,\d+)*(?:\.\d+)?/g) ?? []).map((n) => n.replaceAll(",", "")));

/** Everything wrong with a draft, in the words the model gets back. An empty list means it may be shown. */
export function findProblems(body: string): string[] {
  const facts = FACTS.join("\n");
  const text = body.toLowerCase();
  const plain = body.replaceAll(",", "");
  const problems: string[] = [];

  const known = numbersIn(facts);
  const unknown = [...numbersIn(body)].filter((n) => !known.has(n)).sort();
  if (unknown.length) problems.push(`these numbers are not in the facts: ${unknown.join(", ")}`);
  if (/\[.*?\]|<.*?>|_{3,}/.test(body)) problems.push("it has a blank to fill in");
  if (/^(dear|hello|hi)\b/i.test(body.trim())) problems.push("it starts with a greeting");
  if (/\b(regards|sincerely|yours truly|best wishes)\b|\b(best|thanks|thank you),?\s*$/i.test(body)) problems.push("it has a sign-off");

  for (const [word, wrong] of [["from", NEW], ["to", OLD]]) {
    const found = [...plain.matchAll(new RegExp(`(compared )?\\b(${word} (?:₹|Rs\\.? ?)?${wrong})(?![\\d.]*\\d)`, "g"))].find((m) => !m[1]);
    if (found) {
      problems.push(`it says '${found[2]}', but that is the wrong way around`);
      break;
    }
  }
  if (text.includes("claim")) problems.push("it talks about a claim, which is not in the facts");
  for (const [name, needed] of [["MH-4471", "mh-4471"], ["₹7,800", OLD], ["₹9,200", NEW], ["discount", "discount"]]) {
    if (!plain.toLowerCase().includes(needed)) problems.push(`the body must mention ${name}`);
  }
  return problems;
}

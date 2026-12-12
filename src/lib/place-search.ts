import type { Stop } from "@/lib/guide-format";

// Aliases belong to place categories and tags, not the prose. A nearby café
// mentioned in a temple's description doesn't make the temple a café.
const aliases: Record<string, string[]> = {
  Cafe: ["cafe", "coffee", "coffee shop", "カフェ", "喫茶店", "喫茶", "珈琲", "コーヒー"],
  Coffee: ["coffee", "珈琲", "コーヒー"],
  Tea: ["tea", "お茶", "抹茶", "日本茶", "茶屋"],
  Bakery: ["bakery", "パン", "パン屋", "ベーカリー"],
  Books: ["books", "bookshop", "bookstore", "本屋", "書店", "古本", "古本屋"],
  Temple: ["temple", "お寺", "寺院"],
  Garden: ["garden", "庭園"],
  Sento: ["sento", "bathhouse", "銭湯"],
  Onsen: ["onsen", "温泉"],
  Sushi: ["sushi", "寿司", "すし", "鮨"],
  Soba: ["soba", "そば", "蕎麦"],
  Udon: ["udon", "うどん"],
  Sweets: ["sweets", "甘味", "和菓子", "スイーツ"],
  Craft: ["craft", "工芸", "工芸品", "手仕事"],
  Market: ["market", "市場"],
};

function normalize(value: string) {
  return value.normalize("NFKC").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’'.,-]/g, "");
}

const typedAliases = new Map<string, Set<string>>();
for (const [label, names] of Object.entries(aliases)) {
  for (const name of [label, ...names]) {
    const word = normalize(name);
    const targets = typedAliases.get(word) ?? new Set<string>();
    targets.add(label);
    typedAliases.set(word, targets);
  }
}

const japaneseAliases = [...typedAliases.keys()].filter(word => word.length >= 2 && /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(word))
  .sort((a,b) => b.length - a.length);

export function placeMatcher(query: string) {
  const queryText = normalize(query.trim());
  // Allow "coffee shop" as an alias and combine typed words with a place name.
  const fullAlias = typedAliases.get(queryText);
  const terms = (fullAlias ? [queryText] : queryText.split(/\s+/)).filter(Boolean);
  return (stop: Stop) => {
    if (!terms.length) return true;
    const text = normalize(stop.searchable);
    const names = normalize([stop.name, stop.title, stop.titleJa, stop.areaName].join(" "));
    return terms.every(term => {
      const targets = typedAliases.get(term);
      const matchesType = (types: Set<string>) => [...stop.category, ...stop.tags].some(label => types.has(label));
      if (targets) return matchesType(targets) || names.includes(term);
      if (text.includes(term)) return true;
      // Japanese users commonly join the area and type: 祇園カフェ.
      const suffix = japaneseAliases.find(alias => term.endsWith(alias) && term.length - alias.length >= 2);
      return !!suffix && text.includes(term.slice(0,-suffix.length)) && matchesType(typedAliases.get(suffix)!);
    });
  };
}

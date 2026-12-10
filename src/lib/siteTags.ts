/** 掲載メタデータ用。`tags` は `data-tags` と `#me-search-tag-catalog` に出力する表示ラベル（UI の絞り込みは未実装）。 */
export function normalizeTags(tags: unknown): string[] {
	if (!Array.isArray(tags)) return [];
	const out: string[] = [];
	const seen = new Set<string>();
	for (const raw of tags) {
		const label = String(raw).replace(/\s+/g, ' ').trim();
		if (!label || seen.has(label)) continue;
		seen.add(label);
		out.push(label);
	}
	return out;
}

export function collectAllTags(sites: { tags?: unknown }[]): string[] {
	const seen = new Set<string>();
	for (const site of sites) {
		for (const tag of normalizeTags(site.tags)) {
			seen.add(tag);
		}
	}
	return [...seen].sort((a, b) => a.localeCompare(b, 'ja'));
}
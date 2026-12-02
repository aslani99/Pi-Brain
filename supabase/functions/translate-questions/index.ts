// Admin-only batch translation for existing public.questions rows.
// Translated questions are saved as draft with the same slug and a new locale.
import { handleOptions, json } from "../_shared/http.ts";
import { SUPPORTED_LOCALES, normalizeSupportedLocale } from "../_shared/locale.ts";
import { getAdminClient } from "../_shared/supabase.ts";

const LOCALE_NAMES: Record<string, string> = {
  en: "English", fa: "Persian (Farsi)", ar: "Arabic", de: "German",
  es: "Spanish", fr: "French", ru: "Russian", tr: "Turkish",
  hi: "Hindi", zh: "Simplified Chinese", ja: "Japanese", pt: "Portuguese",
};

type SourceQuestionRow = {
  id: string; slug: string; category: string; difficulty: string;
  locale: string; prompt: string; options: string[]; answer_index: number;
  explanation: string; source_refs: unknown; review_status: string;
};

async function sameSecret(a: string, b: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const [left, right] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(a)),
    crypto.subtle.digest("SHA-256", encoder.encode(b)),
  ]);
  const x = new Uint8Array(left);
  const y = new Uint8Array(right);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

async function fingerprint(value: string): Promise<string> {
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value.trim().toLocaleLowerCase().replace(/\s+/g, " ")),
  );
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function translateBatch(
  apiKey: string,
  sourceLocale: string,
  targetLocale: string,
  batch: SourceQuestionRow[],
) {
  const sourceName = LOCALE_NAMES[sourceLocale] ?? sourceLocale;
  const targetName = LOCALE_NAMES[targetLocale] ?? targetLocale;
  const payload = batch.map((q) => ({
    slug: q.slug, category: q.category, prompt: q.prompt,
    options: q.options, answer_index: q.answer_index, explanation: q.explanation,
  }));
  const prompt = [
    `Translate these educational multiple-choice quiz questions from ${sourceName} (${sourceLocale}) into natural, idiomatic ${targetName} (${targetLocale}).`,
    "Keep the exact factual meaning, keep all 4 options in the exact same order so answer_index stays unchanged, and return every slug verbatim.",
    'Return JSON only: {"translations":[{"slug":"...","prompt":"...","options":["...","...","...","..."],"explanation":"..."}]}',
    JSON.stringify(payload),
  ].join("\n");

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: Deno.env.get("OPENAI_MODEL") || "gpt-4.1-mini",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "You are a careful educational translator. Preserve exact option order and factual fidelity." },
        { role: "user", content: prompt },
      ],
    }),
    signal: AbortSignal.timeout(45_000),
  });
  if (!response.ok) throw new Error(`AI translation request failed (${response.status}).`);
  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (typeof content !== "string") throw new Error("AI translation returned empty content.");
  const parsed = JSON.parse(content);
  if (!Array.isArray(parsed.translations)) throw new Error("Missing translations array.");
  return parsed.translations;
}

Deno.serve(async (req) => {
  const early = handleOptions(req);
  if (early) return early;
  try {
    const configuredSecret = Deno.env.get("PI_BRAIN_ADMIN_SECRET") || "";
    const providedSecret = req.headers.get("x-pi-admin-secret") || "";
    if (!configuredSecret || !(await sameSecret(providedSecret, configuredSecret))) {
      return json(req, { error: "Admin authorization failed." }, 401);
    }

    const body = await req.json().catch(() => ({}));
    const action = typeof body.action === "string" ? body.action : "coverage";
    const sourceLocale = normalizeSupportedLocale(body.source_locale ?? "en") ?? "en";
    const statusFilter = ["approved", "draft", "all"].includes(body.status_filter) ? String(body.status_filter) : "approved";
    const category = typeof body.category === "string" && body.category.trim() ? body.category.trim().slice(0, 64) : null;
    const difficulty = ["easy", "medium", "hard"].includes(body.difficulty) ? String(body.difficulty) : null;

    const admin = getAdminClient();
    const sources: SourceQuestionRow[] = [];
    for (let from = 0; ; from += 1000) {
      let sourceQuery = admin.from("questions")
        .select("id,slug,category,difficulty,locale,prompt,options,answer_index,explanation,source_refs,review_status")
        .eq("locale", sourceLocale).neq("review_status", "rejected")
        .order("created_at", { ascending: true })
        .range(from, from + 999);
      if (statusFilter === "approved" || statusFilter === "draft") sourceQuery = sourceQuery.eq("review_status", statusFilter);
      if (category) sourceQuery = sourceQuery.eq("category", category);
      if (difficulty) sourceQuery = sourceQuery.eq("difficulty", difficulty);
      const { data: page, error: sourceError } = await sourceQuery;
      if (sourceError) throw sourceError;
      const rows = (page ?? []) as SourceQuestionRow[];
      sources.push(...rows);
      if (rows.length < 1000) break;
    }

    const requestedTargets = Array.isArray(body.target_locales) && body.target_locales.length > 0
      ? [...new Set(body.target_locales.map((x: unknown) => normalizeSupportedLocale(x)).filter((c: string | null): c is string => Boolean(c && c !== sourceLocale)))]
      : SUPPORTED_LOCALES.filter((c) => c !== sourceLocale);
    if (!requestedTargets.length) return json(req, { error: "Provide at least one target locale." }, 400);

    const existingByLocale = new Map<string, Set<string>>();
    for (const l of requestedTargets) existingByLocale.set(l, new Set());
    if (sources.length > 0) {
      const sourceSlugs = new Set(sources.map((r) => r.slug));
      for (const targetLocale of requestedTargets) {
        for (let from = 0; ; from += 1000) {
          const { data: existingRows, error: existingError } = await admin.from("questions")
            .select("slug").eq("locale", targetLocale).range(from, from + 999);
          if (existingError) throw existingError;
          const rows = existingRows ?? [];
          for (const r of rows) {
            if (sourceSlugs.has(r.slug)) existingByLocale.get(targetLocale)?.add(r.slug);
          }
          if (rows.length < 1000) break;
        }
      }
    }

    if (action === "coverage") {
      return json(req, {
        status: "ok",
        source_locale: sourceLocale,
        source_question_count: sources.length,
        coverage: requestedTargets.map((locale) => {
          const existing = existingByLocale.get(locale)?.size ?? 0;
          return { locale, existing_translations: existing, missing_translations: Math.max(0, sources.length - existing) };
        }),
      });
    }

    if (action !== "translate") return json(req, { error: "Action must be 'coverage' or 'translate'." }, 400);
    if (Deno.env.get("PI_BRAIN_AI_AUTOMATION_ENABLED") !== "true") {
      return json(req, { error: "AI translation is paused.", code: "AI_AUTOMATION_PAUSED" }, 503);
    }
    const apiKey = Deno.env.get("OPENAI_API_KEY");
    if (!apiKey) return json(req, { error: "OPENAI_API_KEY is not configured." }, 503);

    const limitPerLocale = Math.min(25, Math.max(1, Number.isInteger(body.limit) ? body.limit : 10));
    const results = [];
    for (const targetLocale of requestedTargets) {
      const existingSlugs = existingByLocale.get(targetLocale) ?? new Set();
      const missing = sources.filter((r) => !existingSlugs.has(r.slug)).slice(0, limitPerLocale);
      if (!missing.length) { results.push({ locale: targetLocale, attempted: 0, saved: 0, skipped: 0 }); continue; }
      try {
        const translated = await translateBatch(apiKey, sourceLocale, targetLocale, missing);
        const bySlug = new Map(missing.map((r) => [r.slug, r]));
        const insertRows = [];
        for (const item of translated) {
          const orig = typeof item?.slug === "string" ? bySlug.get(item.slug) : undefined;
          if (!orig || typeof item.prompt !== "string" || item.prompt.trim().length < 8
            || !Array.isArray(item.options) || item.options.length !== 4
            || item.options.some((o: unknown) => typeof o !== "string" || !o.trim())
            || typeof item.explanation !== "string" || !item.explanation.trim()) continue;
          const normOpts = item.options.map((o: string) => o.trim().toLocaleLowerCase().replace(/\s+/g, " "));
          if (new Set(normOpts).size !== 4) continue;
          const notes = `Translated from ${sourceLocale} (${orig.slug}) into ${targetLocale}. Human QA required before approval.`;
          insertRows.push({
            slug: orig.slug, category: orig.category, difficulty: orig.difficulty, locale: targetLocale,
            prompt: item.prompt.trim(), options: item.options.map((o: string) => o.trim()),
            answer_index: orig.answer_index, explanation: item.explanation.trim(),
            provenance: "ai-generated-original", review_status: "draft",
            fact_check_notes: notes, automated_review_status: "needs_review", automated_review_notes: notes,
            source_refs: Array.isArray(orig.source_refs) ? orig.source_refs : [],
            prompt_fingerprint: await fingerprint(item.prompt.trim()),
          });
        }
        if (!insertRows.length) { results.push({ locale: targetLocale, attempted: missing.length, saved: 0, skipped: missing.length }); continue; }
        const { data: saved, error: insErr } = await admin.from("questions")
          .upsert(insertRows, { onConflict: "slug,locale", ignoreDuplicates: true }).select("id");
        if (insErr) throw insErr;
        const savedCount = saved?.length ?? 0;
        results.push({ locale: targetLocale, attempted: missing.length, saved: savedCount, skipped: missing.length - savedCount });
      } catch (err) {
        results.push({ locale: targetLocale, attempted: missing.length, saved: 0, skipped: missing.length, error: err instanceof Error ? err.message : "Failed" });
      }
    }
    return json(req, { status: "draft_translations_saved", source_locale: sourceLocale, review_status: "draft", results });
  } catch (error) {
    return json(req, { error: error instanceof Error ? error.message : "Translation failed." }, 500);
  }
});

import { useMemo, useState } from "react";
import {
  FiChevronRight,
  FiMessageCircle,
  FiSearch,
  FiZap,
  FiGitMerge,
} from "react-icons/fi";
import {
  PROMPT_KIND_LABELS,
  PROMPT_TOPIC_LABELS,
  type PromptKind,
  type PromptTopic,
  type SuggestedPrompt,
} from "../promptCatalog";

const KIND_TABS: PromptKind[] = ["query", "action", "hybrid"];
const FEATURED_COUNT = 6;

interface PromptBrowsePanelProps {
  catalog: SuggestedPrompt[];
  disabled?: boolean;
  onSelectPrompt: (prompt: string) => void;
}

export default function PromptBrowsePanel({
  catalog,
  disabled = false,
  onSelectPrompt,
}: PromptBrowsePanelProps) {
  const [kind, setKind] = useState<PromptKind>("query");
  const [topic, setTopic] = useState<PromptTopic | "all">("all");
  const [search, setSearch] = useState("");

  const kindCounts = useMemo(() => {
    const counts: Record<PromptKind, number> = {
      query: 0,
      action: 0,
      hybrid: 0,
    };
    for (const item of catalog) counts[item.kind] += 1;
    return counts;
  }, [catalog]);

  const topicsForKind = useMemo(() => {
    const seen = new Set<PromptTopic>();
    for (const item of catalog) {
      if (item.kind === kind) seen.add(item.topic);
    }
    return Array.from(seen);
  }, [catalog, kind]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return catalog.filter((item) => {
      if (item.kind !== kind) return false;
      if (topic !== "all" && item.topic !== topic) return false;
      if (q && !item.text.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [catalog, kind, topic, search]);

  const isDefaultBrowse = !search.trim() && topic === "all";
  const featured = isDefaultBrowse
    ? filtered.filter((p) => p.featured).slice(0, FEATURED_COUNT)
    : [];
  const featuredTexts = new Set(featured.map((p) => p.text));
  const listItems = isDefaultBrowse
    ? filtered.filter((p) => !featuredTexts.has(p.text))
    : filtered;

  const kindIcon = (k: PromptKind) => {
    if (k === "action") return <FiZap size={13} aria-hidden />;
    if (k === "hybrid") return <FiGitMerge size={13} aria-hidden />;
    return <FiMessageCircle size={13} aria-hidden />;
  };

  return (
    <div className="prompt-browse">
      <div className="prompt-browse-search-wrap">
        <FiSearch className="prompt-browse-search-icon" size={15} aria-hidden />
        <input
          type="search"
          className="prompt-browse-search"
          placeholder="Search questions…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          disabled={disabled}
          aria-label="Search questions"
        />
      </div>

      <div className="prompt-browse-kind-tabs" role="tablist" aria-label="Question type">
        {KIND_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={kind === tab}
            className={`prompt-browse-kind-tab${kind === tab ? " is-active" : ""}`}
            onClick={() => {
              setKind(tab);
              setTopic("all");
            }}
            disabled={disabled}
          >
            {kindIcon(tab)}
            <span>{PROMPT_KIND_LABELS[tab]}</span>
            <span className="prompt-browse-kind-count">{kindCounts[tab]}</span>
          </button>
        ))}
      </div>

      {topicsForKind.length > 0 ? (
        <div className="prompt-browse-topics" role="list" aria-label="Topics">
          <button
            type="button"
            className={`prompt-browse-topic${topic === "all" ? " is-active" : ""}`}
            onClick={() => setTopic("all")}
            disabled={disabled}
          >
            All
          </button>
          {topicsForKind.map((t) => (
            <button
              key={t}
              type="button"
              className={`prompt-browse-topic${topic === t ? " is-active" : ""}`}
              onClick={() => setTopic(t)}
              disabled={disabled}
            >
              {PROMPT_TOPIC_LABELS[t]}
            </button>
          ))}
        </div>
      ) : null}

      <div className="prompt-browse-list suggested-prompts-scroll">
        {featured.length > 0 ? (
          <>
            <p className="prompt-browse-group-label">For you</p>
            {featured.map((item) => (
              <PromptChip
                key={item.text}
                item={item}
                disabled={disabled}
                onSelect={onSelectPrompt}
              />
            ))}
            {listItems.length > 0 ? (
              <p className="prompt-browse-group-label">Browse all</p>
            ) : null}
          </>
        ) : null}

        {filtered.length === 0 ? (
          <p className="prompt-browse-empty">
            {kind === "action"
              ? "No Do prompts match this filter — try Ask or Ask & Do."
              : kind === "hybrid"
                ? "No Ask & Do prompts match this filter."
                : "No questions match your search."}
          </p>
        ) : (
          listItems.map((item) => (
            <PromptChip
              key={item.text}
              item={item}
              disabled={disabled}
              onSelect={onSelectPrompt}
            />
          ))
        )}
      </div>
    </div>
  );
}

function PromptChip({
  item,
  disabled,
  onSelect,
}: {
  item: SuggestedPrompt;
  disabled?: boolean;
  onSelect: (prompt: string) => void;
}) {
  return (
    <button
      type="button"
      className="suggested-prompt-chip"
      onClick={() => onSelect(item.text)}
      disabled={disabled}
    >
      <FiMessageCircle className="home-prompt-icon" size={15} aria-hidden />
      <span className="home-prompt-text">{item.text}</span>
      <FiChevronRight className="home-prompt-chevron" size={15} aria-hidden />
    </button>
  );
}

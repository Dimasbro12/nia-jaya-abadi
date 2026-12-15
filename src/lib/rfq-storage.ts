import { RfqMessage } from "@/data/products";

const RFQ_REDIS_KEY = "nja:rfqs:v1";

// In-memory fallback when no cloud Redis/KV is connected yet
const globalForRfq = globalThis as unknown as { __njaMemoryRfqs?: RfqMessage[] };
if (!globalForRfq.__njaMemoryRfqs) {
  globalForRfq.__njaMemoryRfqs = [];
}

function getRedisConfig() {
  const url =
    process.env.KV_REST_API_URL?.trim() ||
    process.env.UPSTASH_REDIS_REST_URL?.trim() ||
    "";
  const token =
    process.env.KV_REST_API_TOKEN?.trim() ||
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ||
    "";
  return {
    enabled: Boolean(url && token),
    url: url.replace(/\/+$/, ""),
    token,
  };
}

export function getRfqStorageMode(): "redis" | "memory" {
  return getRedisConfig().enabled ? "redis" : "memory";
}

export async function listRfqs(): Promise<RfqMessage[]> {
  const cfg = getRedisConfig();
  if (!cfg.enabled) {
    return globalForRfq.__njaMemoryRfqs || [];
  }

  const res = await fetch(`${cfg.url}/get/${encodeURIComponent(RFQ_REDIS_KEY)}`, {
    headers: { Authorization: `Bearer ${cfg.token}` },
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Redis GET gagal (${res.status})`);
  }
  const data = (await res.json()) as { result?: string | null };
  if (!data.result) return [];
  try {
    const parsed = JSON.parse(data.result);
    return Array.isArray(parsed) ? (parsed as RfqMessage[]) : [];
  } catch {
    return [];
  }
}

export async function saveRfqs(items: RfqMessage[]): Promise<void> {
  const cfg = getRedisConfig();
  if (!cfg.enabled) {
    globalForRfq.__njaMemoryRfqs = items;
    return;
  }

  const res = await fetch(`${cfg.url}/set/${encodeURIComponent(RFQ_REDIS_KEY)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(items),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Redis SET gagal (${res.status})`);
  }
}

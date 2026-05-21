type Entry<T> = { value: T; expiresAt?: number };
export class RedisMock {
  private hashes = new Map<string, Entry<Record<string, string>>>();
  private sortedSets = new Map<string, Entry<Map<string, number>>>();
  public logs: string[] = [];
  hset(key: string, value: Record<string, string>, ttlMs?: number) { this.hashes.set(key, { value, expiresAt: ttlMs ? Date.now() + ttlMs : undefined }); this.log(`HSET ${key}`); }
  hgetall(key: string) { this.gc(); return this.hashes.get(key)?.value ?? {}; }
  zadd(key: string, score: number, member: string, ttlMs?: number) { const set = this.sortedSets.get(key)?.value ?? new Map<string, number>(); set.set(member, score); this.sortedSets.set(key, { value: set, expiresAt: ttlMs ? Date.now() + ttlMs : undefined }); this.log(`ZADD ${key} ${member}`); }
  zcard(key: string) { this.gc(); return this.sortedSets.get(key)?.value.size ?? 0; }
  zremrangebyscore(key: string, maxScore: number) { const set = this.sortedSets.get(key)?.value; if (!set) return; for (const [m, s] of set) if (s <= maxScore) set.delete(m); this.log(`ZREMRANGEBYSCORE ${key}`); }
  inspect() { this.gc(); return { hashes: this.hashes.size, sortedSets: this.sortedSets.size, logs: this.logs.slice(-30) }; }
  private log(message: string) { this.logs.push(`${new Date().toISOString()} ${message}`); }
  private gc() { const now = Date.now(); for (const [k, v] of this.hashes) if (v.expiresAt && v.expiresAt < now) this.hashes.delete(k); for (const [k, v] of this.sortedSets) if (v.expiresAt && v.expiresAt < now) this.sortedSets.delete(k); }
}
export const redisMock = new RedisMock();

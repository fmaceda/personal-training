# System Design Interview Checklist

**Type**: Pattern  
**Referenced by**: system-design

---

## The Framework (use in order)

### Step 1: Clarify Requirements (3–5 min)
**Functional requirements** — what does the system DO?
- "Users can post tweets"
- "Users can follow other users"
- "Users can view a feed of tweets"

**Non-functional requirements** — how well must it perform?
- Scale: DAU, reads/s, writes/s
- Latency: "Feed loads in < 200ms"
- Availability: "99.9% uptime" (eight hours downtime/year)
- Consistency: strong vs eventual
- Durability: can data be lost?

**Out of scope**: explicitly state what you're NOT designing

---

### Step 2: Capacity Estimation (2–3 min)
Back-of-envelope math. Interviewers want to see the reasoning, not exact numbers.

Useful constants:
- 1M DAU × 10 req/day = 10M req/day ≈ 116 req/s
- 1 tweet = ~280 chars ≈ 300 bytes
- 1MB = 10⁶ bytes, 1GB = 10⁹ bytes, 1TB = 10¹²

---

### Step 3: High-Level Design (5–8 min)
Draw the major components:
- **Clients** (web, mobile)
- **API Gateway / Load Balancer**
- **Application servers**
- **Database(s)**
- **Cache**
- **CDN** (for static assets)
- **Message queue** (if async processing)

---

### Step 4: Data Model & API Design (5 min)
- Define core entities and their relationships
- Define key API endpoints (REST or RPC)
- Choose SQL vs NoSQL and justify why

---

### Step 5: Deep Dive on Key Components (10–15 min)
Pick 1–2 components to go deep on (interviewer often guides this):
- How does the feed generation work? (push vs pull model)
- How do you handle hot keys in the cache?
- How do you shard the database?
- How do you handle failures?

---

### Step 6: Bottlenecks & Trade-offs (3–5 min)
- Where are the single points of failure?
- What happens under 10× load?
- What are you sacrificing? (CAP theorem trade-offs)

---

## Key Trade-offs to Know Cold

### SQL vs NoSQL
| | SQL | NoSQL |
|---|---|---|
| Schema | Rigid | Flexible |
| Transactions | Strong ACID | Eventual consistency (usually) |
| Scale | Vertical + sharding | Horizontal |
| Use when | Complex queries, strong consistency | High write throughput, flexible schema |

### Cache Strategies
- **Cache-aside (lazy loading)**: app checks cache, fetches from DB on miss
- **Write-through**: write to cache and DB simultaneously
- **Write-behind**: write to cache, async to DB (risk of data loss)
- **TTL**: always set a TTL to prevent stale data

### Push vs Pull (Feed / Notification)
- **Push (fan-out on write)**: precompute feed on write; fast reads, expensive for celebrities
- **Pull (fan-out on read)**: compute feed on read; cheap writes, slow reads
- **Hybrid**: pull for celebrities, push for normal users

---

## Common Numbers to Memorize
| Operation | Latency |
|---|---|
| L1 cache read | 0.5 ns |
| Main memory read | 100 ns |
| SSD random read | 100 µs |
| Network round trip (same DC) | 500 µs |
| HDD seek | 10 ms |
| Network round trip (cross-continent) | 150 ms |

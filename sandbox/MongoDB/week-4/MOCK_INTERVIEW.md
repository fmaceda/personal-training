# Mock Interview

1. (Schema design): You're building a note-taking app. Each note can have multiple tags, and each tag can be applied to thousands of notes. Separately, each note has a revision history — every edit creates a new version, and revisions are viewed almost exclusively as "show me the last 10 edits to this note," never queried across notes. How would you model (a) notes-to-tags and (b) notes-to-revisions? Justify each choice.

    - On revisions, default to the simplest design (plain one-to-many reference) and only reach for bucketing when actual write volume/frequency justifies the document-count/overhead savings, rather than reflexively carrying over the pattern from the last exercise.
    - On tags, a tag array within the note plus a multikey index for the reverse lookup would work here, I was just thinking on having high volume of tags per note, as it was not really mentioned, but embedding the tag array would plus the index would work in this case, and keep the junction pattern for later, in case tags count grows quickly. The junction collection allows quickly querying from both sides, notes and tags, but with the index in the embedded array would be enough

2. (Indexing + Aggregation): An admin dashboard needs, for each customer, their total order count and total amount spent over the last 30 days, sorted by total spent descending, top 20 only. Design the index(es) and the aggregation pipeline for this.

    ```
    customers: { _id, name, email, ... }
    orders: { _id, customerId, orderDate, totalAmount, lineItems: [ { productId, name, unitPrice, qty } ] }
    ```

    For supporting the 30-day rollup:
    ```javascript
    db.orders.createIndex({ orderDate: -1, customerId: 1, totalAmount: 1 })
    ```

    `orderDate` leads because the `$match` is a range filter (last 30 days) — that's the selective part MongoDB needs to seek into. Including `customerId` and `totalAmount` in the index means the `$match`/`$group` can be satisfied without touching the actual documents (a covered scan) — no random I/O to fetch orders, just an index walk.

    ```javascript
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    db.orders.aggregate([
        { $match: { orderDate: { $gte: since } } },
        {
            $group: {
                _id: "$customerId",
                orderCount: { $sum: 1 },
                totalSpent: { $sum: "$totalAmount" }
            }
        },
        { $sort: { totalSpent: -1 } },
        { $limit: 20 },
        {
            $lookup: {
                from: "customers",
                localField: "_id",
                foreignField: "_id",
                as: "customer"
            }
        },
        { $unwind: "$customer" },
        {
            $project: {
                customerId: "$_id",
                name: "$customer.name",
                email: "$customer.email",
                orderCount: 1,
                totalSpent: 1
            }
        }
    ])
    ```

    **Follow-up baked in:** the dashboard then also needs the line-item details of each of those top-20 customers' most recent order. How would you fetch that efficiently, given what you already have?

    For supporting the follow-up (most-recent-order-per-customer):

    ```javascript
    db.orders.createIndex({ customerId: 1, orderDate: -1 })
    ```

    Equality on `customerId` + sort on `orderDate` descending — this is the classic "top-N per group" index shape.

    You'll want both; they serve different access patterns (range-scan-then-group vs. per-customer point lookup).

    For including the most recent order to the top-20 customers, I would include the following stages to the main pipeline:

    ```javascript
    {
        $lookup: {
            from: "orders",
            let: { cid: "$customerId" },
            pipeline: [
                { $match: { $expr: { $eq: ["$customerId", "$$cid"] } } },
                { $sort: { orderDate: -1 } },
                { $limit: 1 },
                { $project: { lineItems: 1, orderDate: 1, totalAmount: 1 } }
            ],
            as: "mostRecentOrder"
        }
    },
    { $unwind: "$mostRecentOrder" }
    ```

3. (Transactions): A social app lets users "gift" credits to each other — this means debiting the sender's user document and crediting the receiver's user document (two separate documents, one per user). Design this operation: does it need a multi-document transaction? What's the concrete failure mode if you did it as two separate, non-transactional writes?

    I needs a multi-document transaction, given that way MongoDB handles failures. In case treating it as two different writes, in case the debit to A is done, but the credit to B fails, it can try refunding to A, but if that last operation fails, then that money is gone for ever.

    **Follow-up:** two users simultaneously gift credits to each other in opposite directions (A->B and B->A, running as two concurrent transactions). Is this a write-write conflict, write skew, both, or neither — and what actually happens when they collide?

    Regarding the follow-up question, it would be a write-write conflict, given both transactions are mutating the same two documents. It aborts one transaction and retries it.

4. (Replication + Sharding): Video streaming platform, two collections: videos (metadata: title, description, viewCount) and watchEvents (one document per playback: userId, videoId, timestamp, watchDurationSec — a huge, ever-growing collection, billions of documents).

    **Replication:** What read preference and write concern would you choose for each of these, and why:
    1. Fetching video metadata to render the playback page
        - w: majority because this information will probably be set once per video, so it's required to have store in at least majority of the nodes
        - r: secondary, given this information will probably not change so often, so from secondary, it will be up-to-date most of the time.
    2. Incrementing videos.viewCount on every play
        - w: 1 because this information will required low latency, and it doesn't hurt to lose one increment.
    3. A "trending now" dashboard that aggregates watchEvents from the last 24 hours
        - r: secondaryPreferred because this information is getting updated quickly

    **Sharding:** Access patterns on watchEvents are mostly (a) "last 100 watch events for this video" (for the trending calc) and (b) "this user's full watch history." Design a shard key for watchEvents — and watch out for the same class of issue you caught in the capstone's GPSPings collection.

    watchEvents: { _id, userId, videoId, timestamp, watchDurationSec }

    {videoId: "hashed", timestamp: 1}: hashing videoId alone (the only field that can be hashed) spreads write traffic evenly across shards for normal cases, while including timestamp as a range suffix means even a viral video's chunk (same hashed videoId value) still has an internal ordering it can be split along as it grows — so it's never an unsplittable jumbo chunk, just possibly a temporarily busy one, which is a fundamentally different (and much more tolerable) problem. Query (a) targets a single shard via equality on the hashed prefix. Query (b) correctly identified as still broadcasting — no way around that without userId in the key — but backing it with a local secondary index {userId: 1, timestamp: -1} per shard means the broadcast is still efficient at each shard rather than falling back to a full collection scan on every one of them.
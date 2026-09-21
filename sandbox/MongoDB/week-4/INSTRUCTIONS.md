# Capstone
Capstone scenario (~30–45 min, narrate your reasoning as you go):

Design the data layer for a ride-sharing app's trip history and driver location tracking. Riders request trips; drivers accept them; each trip has a start/end location, fare, rating, and a list of GPS pings recorded every few seconds while the trip is in progress.

The app needs to:
(a) show a rider their trip history,
(b) show a driver their earnings by day/week,
(c) support "nearby drivers" queries for dispatch, and
(d) let support staff pull up a trip's full GPS breadcrumb trail for disputes.

Walk me through, out loud, in order:
1. Schema — entities, and your embed vs. reference calls (and why)
2. Indexes — what you'd create and for which query
3. One aggregation pipeline — pick one of the access patterns above and write it
4. Replication/sharding posture — read preference, write concern, and shard key if this were sharded

## Solution
1. **Schema**

driver: { _id, name, tripsCount, ratingAvg, location: { type: "Point", coordinates: [lat, lng]} }
trip: { _id, startLocation, endLocation, tripDate, driverId, riderId, fare, rating, currentBucketSeq }
GPSPings : { _id, tripId, bucketSeq, pings }

2. **Indexes**
(a) trip (riderId, tripDate DESC)
(b) trip (driverId), and probably adding a date field to this collection, and include in the compound index
(c) driver (Geospatial index on lat and lng)
(d) GPSPings (tripId, bucketSeq ASC)

3. **Aggregate**
db.gpsPings.aggregate([
    { $match: { tripId: "tripIdToSearch" } },
    { $sort: { bucketSeq: 1 } },
    { $unwind: "$pings" }
])

4. **Replication/sharding**
read preference: secondary, historical data, staleness doesn't matter for disputes. primary/primaryPreferred for nearby-drivers dispatch, since dispatch needs current, not lagged, data.

write concern: w:"majority" for the fare (durability worth the latency, since it's a rare/high-value write), w:1 for pings (frequent, low-value-per-write, not worth the cost).

Regarding sharding, the shard key for:
- tripInfo: driverId targets earnings, but broadcasts the rider-history query to every shard. I would be trading off broadcast cost on the less-frequent query for shard-targeting on the more-frequent one
- GPSPings: tripId (hashing because tripId is monotonic). Hashing distributes new trip writes evenly across shards (killing the hot-chunk risk), while still keeping all of one trip's GPSPings buckets co-located on the same shard (since hash(tripId) is deterministic per value), preserving the locality that makes the dispute-trail read a single-shard query.
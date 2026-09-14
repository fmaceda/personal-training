# Checkpoint
## Instructions
I want you to design the schema end-to-end and name the access pattern behind each embed/reference decision, the way the plan's checkpoint describes.

**Scenario:** You're designing the data layer for a community Q&A platform (like a lightweight Stack Overflow). Users post questions. Each question can receive any number of answers, and each answer can receive a handful of short comments. Users can upvote or downvote both questions and answers — any user can vote on any number of questions/answers, and the platform needs to prevent a user from voting twice on the same item and to quickly show a question's current vote count. Questions are also tagged with topics (a question typically has 2–5 tags, but a popular tag like "javascript" is applied to tens of thousands of questions), and the UI needs to show the asker's username next to every question without a separate lookup.

**Take it end-to-end:** for each relationship tell me embed vs. reference (and which specific pattern, if any) and why — the access pattern (read frequency, write frequency, growth/cardinality) that drove it. No rush — narrate your thinking the way you would in an interview.

- questions <-> answers: Considering that answer can have their own vote count, it means it needs its own independent document, and use the reference pattern.
- answers <-> comments: comments can be embedded inside an answer, given it mentions a handful of short comments.
- users <-> votes: A junction collection with userId, resourceType (question, answer), and resourceId, given this pattern let us make queries in many directions (by user, by resource). Also I would keep a counter of votes in teh comments and answer collections.
- questions <-> tags: Tags embedded inside question, and adding a multikey index on tags makes "find all questions tagged X" fast without ever needing a junction collection.
- question <-> asker: I would use the extended reference pattern here, given we can have the information of the asker inside the question document (username, maybe avatar), and askerId as a reference to get the rest of the asker's information.




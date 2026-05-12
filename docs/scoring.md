# Scoring Utilities

The scoring engine lives in `src/domain/scoring` and exports pure TypeScript helpers from `index.ts`.

Included utilities:

- district qualification round points using the inverse error function and the FRC district alpha value of `1.07`
- alliance selection points for alliance captains and draft order acceptance
- district playoff points, including double-elimination beta values and finals win participation
- judged team award points
- rookie and second-year team age bonuses
- average match score tiebreakers
- OPR tiebreaker aggregation with simple average, match-weighted average, and best OPR

The fantasy constants follow the product scoring spec: qualification points are capped at 22, alliance selection points are `17 - position`, Impact is 45 points, Engineering Inspiration is 28 points, Rookie All Star is 8 points, other judged team awards are 5 points each, rookies receive 10 points, and second-year teams receive 5 points.

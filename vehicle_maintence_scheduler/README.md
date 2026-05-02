# Vehicle Maintenance Scheduler
## Objective
Select an optimal subset of vehicle maintenance tasks such that:
- The **total time** does not exceed the available mechanic hours.
- The **total impact** is maximized.
---
## Approach
A **greedy optimization strategy** is used:
1. For each task, compute an efficiency score:
   - `efficiency = impact / duration`
2. Sort tasks in **descending order of efficiency**.
3. Iteratively select tasks while the cumulative time remains within the available limit.
This approach prioritizes tasks that deliver higher impact per unit time, which is effective for quick decision-making under constraints.
---
## Data Handling
- The provided APIs require **authorization tokens**.
- Since tokens were not available during development, **local sample data** was used to validate logic.
- The solution is structured so that API integration can be added by replacing the data source.
---
## Implementation Details
- Implemented in **Node.js**
- Modular structure:
  - Data loading
  - Scheduling logic
  - Output formatting
- Includes **timestamped logging** for traceability.
---
## Output
The program prints:
- Available mechanic hours
- List of selected tasks (ID, duration, impact)
- Total time consumed
- Total impact achieved
---
## Example Result
Available Capacity : 10 hrs
...
Chosen Tasks:
ID:1 | Duration:2 | Impact:10
ID:2 | Duration:4 | Impact:20
ID:4 | Duration:3 | Impact:15

Time Consumed : 9
Impact Gained : 45
---
## Notes
- The greedy method is efficient and suitable for real-time scenarios.
- While not always globally optimal for all cases, it provides a strong approximation with low computational cost.
- The solution can be extended with dynamic programming for exact optimization if required.
---
## Conclusion
The implementation successfully demonstrates:
- Constraint-based task selection
- Efficient prioritization strategy
- Clean and readable backend logic suitable for production-style evaluation
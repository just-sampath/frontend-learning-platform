# Day 5 feedback

intended weekday: Friday

Attempt every question closed book before reading these answers.

## Model answers

**Q173: How would you debug a frontend request that returns 500?**

Mental model: The server validates params, query, and body before domain logic. A consistent error envelope contains a machine code, safe message, optional field details, and request ID.

Example: In IssueOps, finish IssueOps issue endpoints, replace core development mocks with Express, keep MSW in tests, and complete IO-13 through IO-18. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: reproduce, Network request/response/request ID, server log/stack, contract, repair/test.

**Q174: What belongs in an API contract document?**

Mental model: An API contract names method and path, authentication, params/query/body schemas, success body, error envelope, status codes, idempotency or concurrency rules, and examples.

Example: In IssueOps, finish IssueOps issue endpoints, replace core development mocks with Express, keep MSW in tests, and complete IO-13 through IO-18. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: method/path, auth, params/body, success, errors, examples.

**Q175: Why retain MSW after a real server exists?**

Mental model: The real API proves integration, while MSW keeps tests fast and deterministic and makes rare failures easy to reproduce. Because interception stays at the HTTP boundary, the component, store, RTK Query endpoint, cache, and error mapping still run.

Example: IssueOps renders its real RTK Query hooks and store while MSW returns a delayed 500, an empty list, or a validation envelope at the HTTP boundary.

Failure or tradeoff: Mocking a generated hook can make a test pass while request serialisation, providers, middleware, cache updates, and error mapping are broken.

Check that the answer also covers: deterministic tests, rare failures, speed/isolation, same contract.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Could you trace one failed mutation from visible message to request ID to exact server branch?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).

The capstone of the whole path: a small social network. It combines nearly everything you've learned: React on the front end, an Express API, PostgreSQL with Prisma, authentication, file uploads, tests and deployment.

## Features

- **Accounts**: sign up and log in (and a guest login, so people who look at your portfolio can try it without signing up), with a profile photo and a short bio.
- **Following**: send follow requests; the other person accepts or declines.
- **Posts**: text (and optionally images); like and comment.
- **Feed**: recent posts from you and the people you follow, newest first.
- **People**: a page of users with follow buttons, and suggestions.
- **Profiles**: a user's info and their posts.

## Part 1: the core rules (checked)

The exercise checks the social graph and feed logic: follow requests and their answers, unfollowing, posting, toggling likes on posts you can see, building the feed, and suggesting people followed by the people you follow. Model the follow graph carefully; most features read from it.

## Part 2: the app

1. **Schema**: users, follows (follower, followee, status: pending or accepted), posts, likes (a unique pair of user and post), comments.
2. **API**: REST endpoints for each resource, with validation, authorisation and pagination.
3. **Feed query**: posts where the author is the user or someone they follow (accepted), newest first, with like and comment counts and whether the current user liked each. Write it as one query with joins and counts rather than a loop of queries, and add indexes for it.
4. **Front end**: React with routing, data fetching with loading and error states, optimistic updates for likes.
5. **Tests**: route tests for permissions (no seeing posts from people you don't follow, no accepting requests meant for someone else).
6. **Deploy** it all, and seed it with realistic fake data (the Faker library) so it doesn't look empty.

## Things to think about

- Privacy: can non-followers see a profile? A post?
- Performance: what happens to the feed query with 10,000 users? Look at it with `EXPLAIN`.
- Abuse: rate limits on posting and following, and a way to block users.

## You've finished the path

You can build full-stack JavaScript applications: semantic, accessible, responsive front ends; React apps; Node and Express servers with databases, authentication and APIs; and tests for all of it. Keep building things you care about, read other people's code, and contribute to open source. That's how the learning continues.

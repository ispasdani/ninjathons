---
title: How ranked 1v1 coding races work
description: Two developers, one problem, a clock. How matchmaking, ratings, languages and tie-breaks work in a ranked 1v1 coding race.
date: 2026-11-28
tags: 1v1, ranked, competitive programming
---

A 1v1 race is the simplest way to find out how you code under pressure: you and another developer get the same problem at the same moment, and the first accepted solution wins. Here's everything that happens between pressing **Find match** and seeing the result.

## Finding an opponent

When you join the queue, we look for someone within 100 rating points of you. Every 5 seconds of waiting widens that range by 50, so after about a minute anyone in the queue is a fair match. The player who has waited longest is paired first.

If nobody is online, you can race a **ghost**: a real player's solve from an earlier match, replayed Submit by Submit with the same timing. You can also skip the queue and challenge a friend by username or with a link.

## Picking the problem

The difficulty follows your average rating:

| Average rating | Difficulty | Time limit |
|---|---|---|
| Below 1400 | Easy | 15 minutes |
| 1400 to 1900 | Medium | 25 minutes |
| Above 1900 | Hard | 40 minutes |

The problem is always one neither of you has solved before, so nobody walks in with an answer ready.

## Each player picks their own language

You can write JavaScript, TypeScript, Python, Java, C#, C++ or Rust, whatever your opponent chooses. Slower runtimes get more time per test (Python ×2, Java and C# ×1.5), so the language you know best is never a handicap.

## How the winner is decided

- **The first accepted Submit wins**, judged by when you *sent* it, not when its verdict came back. A slow compile never costs you the race.
- **No penalty for a wrong Submit**, but there are 10 seconds between Submits, so guessing doesn't pay.
- **At time up, the best Submit wins**: most hidden tests passed, then whoever sent it first. No passes, or a full tie, is a draw.
- You can see your opponent's Submit count and best test count as the race goes, but never their code.

## Ratings

Ranked 1v1 uses **Glicko-2**, the same family of rating systems used by chess sites. Everyone starts at 1500. Your rating is provisional until you've played 10 ranked games, and only then does it appear on leaderboards.

To keep ratings honest, at most three games a day between the same two players count, and players more than 400 points apart don't affect each other's rating.

## The docs are allowed

Every match has a **Docs** tab with the official references for your language. Using it isn't cheating: real work means looking things up. The result page just notes how many pages you opened.

## After the match

Wins give 25 XP, losses and draws 10, on top of the normal XP for a first solve. Every finished match gets a shareable result page with a card for social media.

Ready? [Find a match](/play), or warm up on the [problem library](/problems) first.

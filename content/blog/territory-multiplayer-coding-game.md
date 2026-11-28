---
title: "Territory: a multiplayer coding game on a hex map"
description: Three to six players, one hexagon map, a 30-minute clock. How claiming, attacking and winning work in Territory.
date: 2026-11-27
tags: territory, multiplayer, game modes
---

Most coding practice is a solo activity. Territory turns it into a board game: 3 to 6 players share one hexagon map, and every region you take costs you an accepted solution.

## The map

Games of 3 or 4 players use a 37-region map; 5 or 6 players get 61 regions. Each player starts on a **home base** in a corner of the hexagon, which can never be captured.

Regions are worth more the closer they are to the centre:

- **Edge** regions are Easy problems, worth 1 point.
- **The middle rings** are Medium (2 points) and Hard (3 points).
- **The Core**, in the centre, is worth 5.

## Claiming and attacking

You can **claim** any empty region next to one you already hold by solving a problem of its difficulty. To **attack** a rival's region, you solve a problem one level harder: a Medium region taken from another player needs a Hard solve.

A freshly captured region is **shielded for 60 seconds**, so nobody can snatch it straight back. If two players race for the same region, the Submit that was sent first wins, even if a compile made it finish later.

## Problems come in decks

Every game deals one deck per difficulty, in the same order for everyone. Problems nobody in the game has solved come first. You can skip a problem, but it's gone for good, and once a deck runs out you can't take regions of that level.

## Winning

The game ends the moment someone holds **more than half the points**. Otherwise it ends at 30 minutes, and players are ranked by points, then regions held, then who reached their final score first.

## Ratings and rewards

Ranked games use an **OpenSkill** rating, which works for free-for-all games with several players. XP is 15 for playing, 20 for 2nd place and 40 for 1st. Holding the Core at the end of a ranked game earns the **Core holder** badge.

## Ways in

Find a ranked match from [Play](/play/territory), or open a lobby and share the link. Groups get their own lobbies, so a team or a class can play together.

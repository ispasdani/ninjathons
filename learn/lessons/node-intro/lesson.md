Everything you've built so far runs in the browser. But the browser can't keep secrets, can't store data everyone shares, and can't be trusted: anyone can open DevTools and change your code. A **back end** is the part of an application that runs on a server you control.

## What a back end does

- **Stores data** in a database, shared between all users and safe across restarts.
- **Enforces the rules**: who can see what, who can change what, what counts as valid input. The front end can *suggest* rules; only the server can *enforce* them.
- **Keeps secrets**: API keys, database passwords, payment credentials.
- **Does work** the browser shouldn't: sending emails, processing payments and uploads, running scheduled jobs.

## How they talk

The browser sends an **HTTP request** (a method like `GET` or `POST`, a path, headers, sometimes a body) and the server sends back an **HTTP response** (a status code, headers and a body: HTML, JSON, an image).

```text
GET /api/products?category=tea HTTP/1.1
Host: shop.example.com

HTTP/1.1 200 OK
Content-Type: application/json

[{"id":1,"name":"Sencha"}]
```

There are two common ways to build web apps on that:

- **Server-rendered**: the server builds full HTML pages (with a template engine) and the browser displays them. Simple and fast to load.
- **API + front end**: the server returns JSON, and a React app renders it. Good for rich, interactive interfaces and mobile apps sharing one back end.

This course does both: server-rendered apps with Express and templates first, then APIs.

## Why Node.js?

Node runs JavaScript outside the browser, so you can use one language on both sides, share code like validation, and use npm's enormous ecosystem. It's particularly good at handling many simultaneous connections that mostly wait on databases and networks, which is most web servers.

## Your first useful module: path

A server deals constantly with files and URLs, and gluing paths together with `+` is a classic source of bugs: doubled slashes, leftover `..`, the wrong separator on Windows. Node's `path` module handles it:

```js
import path from "node:path";

path.join("/srv/app", "public/", "./css", "../img/logo.png"); // "/srv/app/public/img/logo.png"
path.resolve("src", "/etc", "nginx");                         // "/etc/nginx": an absolute part restarts
path.extname("photo.final.jpg");                              // ".jpg"
```

The exercise has you implement the joining rules, which is a good warm-up for the string handling servers do all day.

## What you'll build in this course

A basic information site with Node alone; then Express apps with routes, templates, forms and a PostgreSQL database; authentication with sessions and passwords; REST APIs with tokens; tests; and finally a messaging app and a social network.

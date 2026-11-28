**npm** is the package manager that comes with Node.js. It installs code other people have published (date libraries, testing tools, bundlers, React) and keeps track of which versions your project uses.

## Starting a project

```bash
npm init -y
```

creates `package.json`, the file that describes your project:

```json
{
  "name": "weather-app",
  "version": "1.0.0",
  "scripts": {
    "dev": "webpack serve",
    "build": "webpack --mode production",
    "test": "jest"
  },
  "dependencies": {
    "date-fns": "^4.1.0"
  },
  "devDependencies": {
    "webpack": "^5.97.1"
  }
}
```

## Installing

```bash
npm install date-fns            # a dependency the app uses at runtime
npm install --save-dev webpack  # a tool only needed while developing
npm install                     # install everything listed in package.json
```

Packages go into `node_modules/`, which can be huge. **Never commit it**: add `node_modules` to `.gitignore`. Anyone who clones your project runs `npm install` to recreate it.

- **dependencies** ship with your app (React, date-fns).
- **devDependencies** are only used while building or testing (webpack, Jest, ESLint).

## The lock file

`package-lock.json` records the **exact** version of every package installed, including the dependencies of your dependencies. Commit it. It's what makes `npm install` give everyone on the team (and the deployment server) exactly the same code. `npm ci` installs strictly from the lock file, which is what CI pipelines use.

## Scripts

`npm run dev` runs the `dev` script from `package.json`. Scripts can use tools installed in `node_modules/.bin` by name, so `"build": "webpack"` works without a global install. `npm test` and `npm start` work without `run`.

`npx some-tool` runs a package's command without adding it to your project, handy for one-off generators.

## Semantic versioning

Packages use **semver**: `MAJOR.MINOR.PATCH`.

- **PATCH** (1.4.**2** → 1.4.**3**): bug fixes only.
- **MINOR** (1.**4**.2 → 1.**5**.0): new features, nothing broken.
- **MAJOR** (**1**.4.2 → **2**.0.0): breaking changes; you may need to update your code.

`package.json` stores **ranges**, not exact versions:

| Range | Means |
|---|---|
| `^1.4.2` | 1.4.2 up to, but not including, 2.0.0 (the default `npm install` writes) |
| `~1.4.2` | 1.4.2 up to 1.5.0: patches only |
| `1.4.2` | exactly that |

Versions starting with `0.` are treated as unstable, so `^0.4.2` only allows 0.4.x. The lock file pins what you actually got; `npm outdated` shows what newer versions exist, and `npm update` moves within your ranges.

## Be choosy

Every package is code you're trusting, along with everything it depends on. Before installing, check it's maintained, widely used, and that you need it at all: a ten-line function you write yourself is often better than a package.

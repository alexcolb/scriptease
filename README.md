# Intentionally Vulnerable Front-End Application

## Security Warning

This repository contains an **intentionally vulnerable front-end application** for **educational and testing purposes only**.

**Do not use this code in production or with real data.**  
Running it in a public environment may expose your system or users to risk.

Use only in isolated or disposable environments.  
The maintainers are not responsible for any misuse or resulting damage.


## Vulnerabilities

### XssDemo

**Vulnerabilities showcased:**
- Cross-site scripting

**Malicious sink:** Uses `innerHTML`.

**Payload source:** User input (`textarea.value`).


**Hint:**

```html
<img src=x onerror=alert('XSS') />
```

---

### EvalDemo

**Vulnerabilities showcased:**
- Command injection

**Malicious sink:** Executes any JS via `eval`.

**Payload source:** User-provided expression (`input.value`).


**Hint:**

```js
alert('XSS')
```

---

### RedirectDemo

**Vulnerabilities showcased:**
- Open redirect

**Malicious sink:** Redirect using `redirectUrl` cookie.

**Payload source:** `document.cookie`.


**Hint:**

```js
// In the console:
document.cookie = "redirectUrl=http://evil.local"
// then refresh the page
```

---

### PersistentXssDemo

**Vulnerabilities showcased:**
- Vulnerable dependency
- Persistent cross-site scripting

**Malicious sink:** Vulnerable library (ends up in `innerHTML`)

**Payload source:** Data from `localStorage`.


**Hint:**

```js
// In dev tools:
localStorage.setItem('config', '<![CDATA[ ><img src onerror=alert(1)> ]]>')
```

---

### ProtoPollutionDemo

**Vulnerabilities showcased:**
- Prototype pollution

**Malicious sink:** Global object prototype modified via `postMessage`.

**Payload source:** `postMessage` data (`event.data`).


**Hint:**

```json
{
  "constructor": {
    "prototype": {
      "isAdmin": true
    }
  }
}
// send from the dev console with `window.postMessage(...)`.
```

---

### ReDoSDemo

**Vulnerabilities showcased:**
- RegExp Denial of Service

**Malicious sink:** `RegExp.test(...)`

**Payload source:** `window.location.search`

**Hint:**

```json
Add an exclamation mark (!) to the end of the generated (long) username found in the URL query parameters.
```


## Prerequisites
* Node.js v14 or higher
* npm (or Yarn)

## Setup
```bash
# Clone the repo
git clone git@github.com:alexcolb/scriptease.git
cd scriptease/my-spa

# Install dependencies
npm install    # or yarn install
```

## Development

### Using Vite
```bash
npm run dev:vite
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Using Webpack
```bash
npm run dev:webpack
```
Open the URL displayed in your terminal (typically http://localhost:8080) in your browser.

## Production Build

### Using Vite
```bash
npm run build:vite
```
Output is in the `dist/` folder.

### Using Webpack
```bash
npm run build:webpack
```
Output is in the `dist/` folder.

## Linting
```bash
npm run lint
```

## Preview (after building with Vite)
```bash
npm run preview
```
Open [http://localhost:4173](http://localhost:4173) to view the production build.

## Testing

- **`npm test`**  
  Runs Vitest in watch mode (with interactive UI).

- **`npm run test:ci`**  
  Single‐run for CI; outputs coverage (lcov + text).

Tests live alongside code under `src/` as `*.test.ts(x)` files.

# Intentionally Vulnerable Front-End Application

## Security Warning

This repository contains an **intentionally vulnerable front-end application** for **educational and testing purposes only**.

**Do not use this code in production or with real data.**  
Running it in a public environment may expose your system or users to risk.

Use only in isolated or disposable environments.  
The maintainers are not responsible for any misuse or resulting damage.


## Vulnerabilities


### CommentsDemo

**Vulnerabilities showcased:**
- Cross-site scripting

**Malicious sink:** `innerHTML` property setter

**Payload source:** textarea `value` property

<details>
  <summary>Solution</summary>
  
  ```html
  <img src=x onerror=alert('XSS') />
  ```
</details>

---

### CalculatorDemo

**Vulnerabilities showcased:**
- Command injection

**Malicious sink:** `eval` function call

**Payload source:** input field `value` property



<details>
  <summary>Solution</summary>
  
  ```js
  alert('XSS')
  ```
</details>

---

### LoginDemo

**Vulnerabilities showcased:**
- Open redirect

**Malicious sink:** `window.location.href` setter

**Payload source:** `document.cookie` ("redirectUrl")

<details>
  <summary>Solution</summary>
  
  In the dev console, set:
  ```js
  document.cookie = "redirectUrl=http://evil.local"
  ```
  
  Then reload the page.
</details>

---

### ConfigurationDemo

**Vulnerabilities showcased:**
- Vulnerable dependency
- (Persistent cross-site scripting)

**Malicious sink:** vulnerable library -> `innerHTML` property setter

**Payload source:** `localStorage` ("config")

<details>
  <summary>Solution</summary>
  
  In the dev console, set:
  ```js
  localStorage.setItem('config', '<![CDATA[ ><img src onerror=alert(1)> ]]>')
  ```
</details>

---

### ThemeLoaderDemo

**Vulnerabilities showcased:**
- Prototype pollution

**Malicious sink:** Global `Object` prototype

**Payload source:** `postMessage` data (`event.data`).

<details>
  <summary>Solution</summary>
  
  In the dev console,  send this json with `window.postMessage(...)`;
  ```json
  {
    "constructor": {
      "prototype": {
        "isAdmin": true
      }
    }
  }
  ```
</details>

---

### ValidatorDemo

**Vulnerabilities showcased:**
- RegExp Denial of Service

**Malicious sink:** `RegExp.test(...)`

**Payload source:** `window.location.search`

<details>
  <summary>Solution</summary>
  
  Add a disallowed chracter (e.g. `?`) to the end of the generated (long) username found in the URL query parameters.
</details>


---

### WorkbookDemo

**Vulnerabilities showcased:**
- DOM Clobbering
- (Open Redirect)

**Malicious sink:** global varialbe (`window.config`)

**Payload source:** `prompt()`

<details>
  <summary>Solution</summary>
  
  Overwrite `window.config.logoutUrl` by adding the following workbook item:
  ```html
    <a href="http://evil.local" id="config" name="logoutUrl"></a><div id="config" />
  ```

  Then click the logout button.
</details>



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

# Local Page UI Tester (Playwright)

## 📌 Overview

This project demonstrates **local UI testing using Playwright** without using the internet or Live Server. The HTML page is opened using a **local `file:///` path**, a button is found by its <p>Hello</p>, clicked, and the page text is verified.

This setup fulfills the assignment requirement:

> *Test a webpage without needing the internet.*

##  Local File Path Used

The webpage is loaded using a **local file path**, not `http://localhost`.

Example path used by Playwright:

```
file:///C:/Users/HP/Desktop/Ritu/index.html 
```

This path is dynamically generated in the script using Node.js `path` module:

```js
const filePath = path.resolve(__dirname, '../index.html');
const fileUrl = 'file:///' + filePath.replace(/\\/g, '/');
```



##  Test Steps Performed

The Playwright script performs the following steps:

1. Launches Chromium browser (non-headless)
2. Opens the local HTML file using `file:///` path
3. Finds the `<button>` using **tag name selector**
4. Clicks the button
5. Reads text from `<p>` tag
6. Verifies the text equals **"Hello"**
7. Prints execution logs in terminal

---

##  How to Run the Test

From the project root directory:

powershell
node tests/test.spec.js



## ✅ Expected Terminal Output

```text
Opening file: file:///C:/Users/HP/Desktop/Ritu/index.html
Found Button
Button Clicked
Test Passed
```

---

## 📸 Screenshots (Proof)

Screenshots included in the `Screenshot/` folder show:

![Script Execution](./Screenshot/Testing.png)

![Successful Test Run](./Screenshot/RunSuccessfully.png)

![Project Structure](./Screenshot/Desboard.png)


These screenshots serve as proof of successful execution as required by the assignment.


https://drive.google.com/file/d/1RHFPZyYU11Y9em7IFoue9jM1G7mlwGG_/view?usp=drive_link
---

## 📝 Assignment Checklist

* [x] Local HTML file used (`file:///`)
* [x] Button found by tag name
* [x] Button clicked via Playwright
* [x] Text assertion performed
* [x] Execution logs captured
* [x] Screenshot proof attached

---

Project Demo Video
A complete working demo of this project is available here:
Google Drive Video Link :- https://drive.google.com/file/d/1RHFPZyYU11Y9em7IFoue9jM1G7mlwGG_/view?usp=drive_link



## 👤 Author

**Ritu**

---

✅ *This project fully satisfies the “Local Page UI Tester” assignment requirements.*


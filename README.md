# CodePath (Albanian)

**Learn to code in Albanian, one station at a time. 14 lessons in JavaScript, Python and HTML/CSS, with a code editor and automatic tests in the browser.**

![JavaScript](https://img.shields.io/badge/JavaScript-14161a?style=flat-square)
![Python in the browser](https://img.shields.io/badge/Python-Pyodide-2a6bdb?style=flat-square)
![Tests](https://img.shields.io/badge/browser_tests-17-14161a?style=flat-square)

**[Open the live app](https://shehunida07.github.io/codepath-albanian/)** (in Albanian) · **[Read the case study](https://shehunida07.github.io/work/codepath.html)**

![The course drawn as a metro map, with a line for each language](docs/home.png)

## The problem

Most interactive coding courses are in English. A beginner in Albania has to learn the language of the course and the programming language at the same time.

## The solution

The course is a metro map. Each language is a line and each lesson is a station, with theory, an example, an exercise and instant feedback, all in Albanian.

- **14 lessons:** 6 in JavaScript, 4 in Python, 4 in HTML and CSS
- **Real code execution** with a pass or fail for each test, and the value that was expected
- **Three levels and three styles** of explanation: examples, analogies or step by step
- **Quizzes** with an explanation after every answer
- **XP, levels, streaks and badges**, saved in the browser

![A finished exercise: the learner's loop passes all four tests](docs/lesson.png)

## How it works

| Language | How the learner's code runs |
| --- | --- |
| JavaScript | In a Web Worker that is stopped after 2 seconds, so an endless loop cannot freeze the page |
| Python | In [Pyodide](https://pyodide.org), a full Python running in the browser. It downloads on first use |
| HTML/CSS | In a sandboxed frame, checked against the resulting page |

No learner code is sent to a server. The browser tests complete all 14 lessons the way a learner would, so every exercise is known to be solvable.

## Run it

Download the repository and open `index.html`. There is nothing to install or build. Python lessons need an internet connection.

To run the tests (Node.js 20 or newer):

```bash
npm install
npx playwright install chromium
npm test
```

## Limits

- The lesson page has a tutor box. Its AI replies work only when the app runs inside Claude. On the public site it shows the lesson's built-in explanation or hint instead, and says so.
- Progress stays in one browser.

## My role

I directed the concept and the product. The lessons, interface and code were built with AI assistance (Claude).

An independent student project, not affiliated with CodePath.org.

---

© 2026 Nida Shehu

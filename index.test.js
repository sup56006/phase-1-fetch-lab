/**
 * @jest-environment jsdom
 */

const fs = require("fs");
const path = require("path");

// Mock fetch globally
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([
      { name: "A Game of Thrones" },
      { name: "A Clash of Kings" }
    ]),
  })
);

beforeEach(() => {
  // Load the HTML into jsdom
  const html = fs.readFileSync(path.resolve(__dirname, "../index.html"), "utf8");
  document.documentElement.innerHTML = html;

  // Clear require cache before re-importing index.js
  jest.resetModules();
  require("../index.js");
});

test("renders book titles using renderBooks", async () => {
  // Wait for fetchBooks to resolve and DOM to update
  await new Promise(setImmediate);

  const headings = document.querySelectorAll("h2");
  expect(headings.length).toBe(2);
  expect(headings[0].textContent).toBe("A Game of Thrones");
  expect(headings[1].textContent).toBe("A Clash of Kings");
});

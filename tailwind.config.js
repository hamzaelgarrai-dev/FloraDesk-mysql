/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  theme: {
    extend: {colors: {
        bg: "var(--bg)",
        card: "var(--card)",
        raised: "var(--raised)",
        line: "var(--line)",
        tx: "var(--tx)",
        tx2: "var(--tx2)",
        tx3: "var(--tx3)",
        ac: "var(--ac)",
        acfg: "var(--acfg)",
        bad: "var(--bad)",
        tag: "var(--tag)",
      },},
  },
  plugins: [],
}


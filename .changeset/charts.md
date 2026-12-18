---
"@galarap/ui": minor
---

Charts, drawn by the kit itself in SVG and CSS: no charting library, no new dependency.

- `BarChart` compares amounts across categories; with several series, each category
  holds a bar of each. Bars always grow from zero.
- `LineChart` shows a number over time, one line per series on one value axis. `area`
  washes under the line, `fitDomain` lets the axis leave zero, and a `null` breaks the
  line instead of dropping it to zero.
- `DonutChart` shows how one whole splits into up to five parts, with a list beside the
  ring that prints each part's name, value and share.
- `Sparkline` is the shape of a number, small enough to sit in a `Stat` or a table cell.

Every value can be read without seeing a colour: a bar or line chart's plot is one tab
stop whose arrow keys, Home and End read a category at a time, the same readout follows
the pointer, and a table with every number sits in the page for a screen reader. They
are laid out in percentages, so they render on the server at any width and mirror under
`dir="rtl"`. A chart takes up to five series and throws on a sixth; `color` on a series
keeps its colour when the list is filtered. `ChartSeries` and `ChartColor` are exported.

New in `tokens.css`: `--ui-chart-1` to `--ui-chart-5`, with the utilities `bg-chart-1`,
`fill-chart-1`, `stroke-chart-1` and so on. The same five hues for every brand — blue,
orange, purple, green, magenta — in a cycle each brand starts at its own hue, with
steps of their own for the dark scheme. Each clears 3:1 against `--ui-surface` and
`--ui-canvas` in all six combinations (tightest painted pair: 3.23:1 in light, green on the purple canvas; 4.00:1 in dark), and any two of
the five stay apart under simulated protanopia and deuteranopia (OKLab distance of 8.9
or more in light, 9.4 in dark). A host that restates them should restate all five.

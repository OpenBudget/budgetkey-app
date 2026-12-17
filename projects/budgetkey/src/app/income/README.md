# ״מקור הכסף״ - the income page (`/income`)

The state's income: what it's made of (by category, with their biggest items as bubbles), what taxes are and how
progressive they are, breakdowns by industry and by city, and a game of changing the taxes' rates.

It used to be an app of its own ([budgetkey-app-source-of-money](https://github.com/OpenBudget/budgetkey-app-source-of-money)),
served at the same path.

## Keeping the data up to date

Most of the page updates itself: the year shown, the income categories, the total income and the tax game's
amounts all come from the BudgetKey API, for the latest budget year that has its income loaded
(see `getYear()` in `income-api.service.ts`).

What can't be fetched lives in `income-manual-data.json`, each entry with the year it is correct for and its source:

| Entry | What | Shown in |
|---|---|---|
| `taxRates` | The current rate of each of the tax game's taxes, and its budget code | The tax game |
| `incomeTaxBrackets` | Monthly income tax brackets (the last one is the surtax) | The "direct taxes are progressive" chart |
| `industryData` | The year of `income-industries.json` (tax income by industry) | "Taxes by industry" |
| `mapData` | The year of `assets/income/cities.geo.json` (income tax from employees, by city) | The map |

Run `node scripts/check-income-data-freshness.js` to see what is out of date. The
[income page data freshness](../../../../../.github/workflows/income-data-freshness.yml) workflow runs the same check
on the 1st of every month, and opens an "Income page: data needs updating" issue (or comments on the open one) when
something is stale. To fix it, update the value **and its `year`** in `income-manual-data.json`, and for
`industryData` / `mapData` replace the data file too.

The map's file is made from the cities' boundaries (from OpenStreetMap) with their income tax, by
`scripts/make-income-cities-map.py`, which slims and simplifies them for drawing; see the script for its input.

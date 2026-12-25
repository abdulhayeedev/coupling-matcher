# Coupling matcher: Arrow vs Acorn

A small web tool that compares Arrow Engineering's Flexible Couplings with Acorn Industrial Services' coupling listings, so you can see where prices differ.

## How it works

1. The page loads Arrow's Flexible Couplings category through a small serverless function (`api/arrow.js`). It reads the public WooCommerce Store API on arrowengineering.com, 100 products per page, and caches the response for an hour.
2. You copy the coupling listings from the Acorn site and paste them into the box on the page. You can paste several pages one after another.
3. Click **Match**. Each Acorn product is matched to an Arrow product.
4. The results table shows both prices, the difference in £ and %, how the match was made, and any flags that need a manual check.
5. **Download CSV** exports the table. **Clear** resets the page.

## Results table

| Column | Meaning |
| --- | --- |
| Arrow SKU, Arrow product, Arrow £ | The Arrow product and its price |
| Acorn product, Acorn £ | The matched Acorn product and its price |
| Diff £, Diff % | Price difference between the two |
| Match basis | How the pair was matched |
| Flags | Pairs to double-check by hand |

Acorn products that were not matched are listed separately with their code, description and price.

## Project layout

- `index.html`: the whole front end (HTML, CSS and JavaScript in one file)
- `api/arrow.js`: serverless function that fetches the Arrow catalogue

## Run it

It is a static page plus one serverless function in the Vercel `api/` format. To try it locally, use `vercel dev` so that `/api/arrow` works.

Built by [Abdul Hayee](https://abdulhayeedev.com).

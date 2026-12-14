#cart bugs fixes explaination

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|---|---|---|---|---|
| 1 | `addToCart` | Adding a second product overwrites the first item's ID | Used assignment `item.id = product.id` instead of comparison | Changed `=` to `===` | Added two different items and inspected `cart` in Console |
| 2 | `addToCart` | Clicking Add to cart twice on the same item keeps quantity at 1 | `existing.qty + 1;` did not save the incremented value | Changed to `existing.qty += 1;` | Logged `cart` in DevTools Console after clicking twice |
| 3 | `removeFromCart` | Removing a non-existent ID (`P99`) deletes the last item in the cart | `findIndex` returned `-1`, and `splice(-1)` removed the last item | Added `if (index !== -1)` check before `splice` | Tested `removeFromCart("P99")` in Console |
| 4 | `removeFromCart` | Removing one item deletes all items after it in the cart | `cart.splice(index)` omitted the delete count `1` | Changed to `cart.splice(index, 1)` and called `renderCart()` | Added 3 items and ran `removeFromCart("P04")` in Console |
| 5 | `getCartTotal` | `TypeError: Cannot read properties of undefined` when adding an item | Loop used `i <= cart.length`, reading past the last array index | Changed loop condition to `i < cart.length` | Saw red `TypeError` in Chrome DevTools Console |
| 6 | `renderCart` | Cart item count shows unique products instead of total quantity (and missing `₹`) | Used `cart.length` instead of summing `item.qty` | Summed `item.qty` with `reduce` and prefixed `₹` | Added Foxtail Millet twice and saw `1 items` instead of `2 items` |
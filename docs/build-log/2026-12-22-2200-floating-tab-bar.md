# Floating phone tab bar

David saw a thin strip of the page under the phone tab bar while scrolling in iPhone Safari. The first fix (#2417) did not work, so the bar now floats.

## What shipped

- The bar has rounded corners, an outline, a small shadow and space all around it. The four tabs are the same. Computers do not change.
- The picks bar on `/topics/` carries on behind the floating bar, so no page shows between the two.
- The rule from #2417 came out.

## What we learned

In Safari on iOS 27.3 (simulator), a full-width bar at the bottom edge shows a strip of the page under it while Safari's toolbar shrinks or grows. We compared six ways to cover it, and all six showed the same strip. Safari seems to cut off anything fixed or sticky at that edge. It also cut off a large shadow in a hard line, so the shadow must fade out within the 10px under the bar.

To see it, flick fast and change direction. Slow scrolling did not show it. We did not try fast flicks on iOS 18.

## What I considered

- **Leaving it alone.** The strip is brief and only cosmetic.
- **Scrolling inside a box.** It loses the tap at the top of the screen that scrolls up.

Cost: $0.

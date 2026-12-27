# Santa's Secret Delivery

A Christmas festival game collection made for the Coding in Christmas competition (UIC, SRM University AP) on Unstop.

**Link To Play online:https://mnsasidharreddy.github.io/santas-secret-delivery/** 

## Objective and concept
Christmas is about noticing what others need. In the main game, *Midnight Santa*, you explore five sleeping children's bedrooms by torchlight, work out what each child really needs, and deliver it before sunrise. Nine shorter games add variety.

## Games and mechanics
| Game | How it plays |
|---|---|
| Midnight Santa | Investigate, choose one of 8 unique gifts, deliver to sock or floor |
| Snow Path | Path puzzle: visit every house without retracing |
| Sock It to Me | Catch gifts, avoid bombs, 3 lives |
| Snowman Peekaboo | Timed target tapping |
| Chimney Drop | Time the drop into a moving chimney |
| Sky-High Sleigh | Endless flying |
| Frosty Skyscraper | Endless block stacking |
| Twinkle Recall | Endless light memory |
| Present Pairs | Card matching with levels |
| Jingle Jigsaw | Swap puzzle of the campus |

## Technology
HTML5, CSS3, vanilla JavaScript, Canvas 2D, inline SVG, Google Fonts (Mountains of Christmas, Nunito). Python (Pillow, SciPy, Playwright) was used to prepare images and test. Built with help from Claude AI.

## Architecture and structure
`index.html` loads the scripts. A shared `screen()` function renders menus, and a shared `arcade()` loop runs the canvas games.

```
index.html    page layout
style.css     all styling
game.js       menus, instructions, background, credits
rooms.js      Midnight Santa
arcade.js     canvas and card games
games.js      Snow Path
assets/       images
```

## Run locally
No installation or build step. Download the repository and open `index.html` in a modern browser.


## Credits and references
- Games by Naga Sasidhar Reddy Munnam
- SRM University AP and UIC logos belong to their owners
- Gift image and SVG drawings: created for this project with Claude AI

## License
This project's code is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

The SRM University AP and UIC logos, and any third-party images or GIFs, belong to their respective owners and are not covered by this license.

# FeedSam

Small browser games about attention, gossip and trust. Each game is a single HTML file with no dependencies and no build step.

## Play

Play in your browser with the links below, or download the repo and open any of the `.html` files.

| Game | Link | What you do |
|---|---|---|
| **Seen** | [Play](https://vipinsoni38.github.io/FeedSam/seen.html) | You are the feed. Show Sam calm posts or loud ones, and see what they do to Sam's life. There are several endings. |
| **Seen (short)** | [Play](https://vipinsoni38.github.io/FeedSam/seen-short.html) | A shorter version of the same idea, with 13 posts and one room. |
| **Psst!** | [Play](https://vipinsoni38.github.io/FeedSam/psst.html) | Gossip behind the boss's back, and stop before he turns around. |
| **Psst (park)** | [Play](https://vipinsoni38.github.io/FeedSam/park.html) | Spread a secret through the park without the keeper catching you. Five secrets, each harder than the last. |
| **Whisper** | [Play](https://vipinsoni38.github.io/FeedSam/whisper.html) | Pick one of two happy villages and break it apart with rumors within 20 days, without being found out. |

## Controls

- **Seen:** click or tap a post. The left and right arrow keys also work.
- **Seen (short):** click or tap a post.
- **Psst!:** hold the mouse button, a finger, Space or Enter to gossip. Let go to bank your points.
- **Psst (park):** click or tap to walk, or use the arrow keys or WASD. Click a person, or press Space or Enter, to tell the nearest one. Press `1` for the ice cream cart and `2` to call the keeper away.
- **Whisper:** click or tap villagers and tools.

## Balance scripts

Three games have a script that plays them automatically and prints the results, which helps when tuning difficulty. They need [Node.js](https://nodejs.org) and nothing else.

```sh
node balance.mjs [games] [wait|random|greedy|sensible]   # whisper.html
node park-balance.mjs [games]                            # park.html
node psst-balance.mjs [rounds]                           # psst.html
```

Each script runs the game logic straight from its HTML file, so changes to the `CONFIG` block at the top of a game's script show up on the next run.

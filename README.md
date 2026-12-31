# FeedSam

Small browser games about attention and gossip. Each game is a single HTML file with no dependencies and no build step.

## Play

Play in your browser with the links below, or download the repo and open either `.html` file.

| Game | Link | What you do |
|---|---|---|
| **Seen** | [Play](https://vipinsoni38.github.io/FeedSam/seen.html) | You are the feed. Show Sam calm posts or loud ones, and see what they do to Sam's life. There are several endings. |
| **Psst!** | [Play](https://vipinsoni38.github.io/FeedSam/psst.html) | Gossip behind the boss's back, and stop before he turns around. |

## Controls

- **Seen:** click or tap a post. The left and right arrow keys also work.
- **Psst!:** hold the mouse button, a finger, Space or Enter to gossip. Let go to bank your points.

## Balance script

Psst! has a script that plays it automatically and prints the results, which helps when tuning difficulty. It needs [Node.js](https://nodejs.org) and nothing else.

```sh
node psst-balance.mjs [rounds]
```

The script runs the game logic straight from `psst.html`, so changes to the `CONFIG` block at the top of the game's script show up on the next run.

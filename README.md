<p align="center">
  <img src="media/avatar.png" alt="Martin Utils header" width="100%">
</p>

<table>
<tr>
<td valign="middle">

# Martin Utils

A Discord bot built with [discord.js](https://discord.js.org/), put together as a set of lightweight utility and fun slash commands for a server: 
image processing (wrapping a picture in a frame) and small joke commands (demoralizing facts, a "gay meter", absurd real-world laws).
I'll be add new fun stuff when i find a good idea for this. You also can contribute to this project, see more at [CONTRIBUTING.md](CONTRIBUTING.md).

</td>
<td width="140" align="right" valign="middle">
  <img src="media/header.jpeg" alt="Martin Utils avatar" width="120" height="120" style="border-radius:50%">
</td>
</tr>
</table>

---

### Project structure

```
martin-utils/
├── package.json
└── src/
    ├── bot.js                  # entry point: loads commands/events, registers slash commands, logs in
    ├── deploy-commands.js      # standalone script to (re)register slash commands
    ├── commands/
    │   ├── image/
    │   │   ├── framethis.js     # /framethis
    │   │   ├── gif.js           # /gif
    │   │   └── omglook.js       # /omglook
    │   └── misc/
    │       ├── demoralize.js    # /demoralize
    │       ├── gaymetr.js       # /gaymetr
    │       └── stupidlaw.js     # /stupidlaw
    ├── events/
    │   ├── ready.js             # logs a message once the bot is logged in
    │   └── interactionCreate.js # handles slash command invocations
    └── media/
        ├── frame.png            # golden frame used by /framethis
        └── omglook/             # left.png / right.png used by /omglook
```

### Commands

| Command | Category | Description |
|---|---|---|
| `/framethis image:<file>` | image | Wraps the supplied image in a golden frame (`media/frame.png`), automatically detecting the frame's transparent area |
| `/omglook image:<file>` | image | Puts the supplied image between two surprised guys (`media/omglook/left.png` and `right.png`) on a white background |
| `/gif image:<file>` | image | Converts the supplied image to a single-frame GIF, downscaling anything longer than 2048 px on a side |
| `/demoralize` | misc | Sends a random demoralizing fact from a predefined list |
| `/gaymetr [user:<user>]` | misc | Joke command: replies with a random "% gay" value for the chosen user (or yourself) |
| `/stupidlaw` | misc | Sends an embed with a random weird real-world law and its punishment |

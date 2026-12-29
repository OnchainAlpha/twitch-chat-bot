# Twitch chat bot simulator with per-viewer cooldowns

**[Try the live demo →](https://onchainalpha.github.io/twitch-chat-bot/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Replay eight fictional chat messages from a printmaking stream. Change the cooldown to see how each viewer’s command history affects the reply preview.

![A 20-second cooldown allows four reply previews, defers two attempts and ignores two unrecognized messages.](preview.png)

## Try it in your browser

Fern asks for the topic at second zero. A second request at second four must wait another 16 seconds. Quill can ask for equipment at second five because the timer belongs to Fern.

At second 20, Fern’s next recognized command is eligible. Neither the blocked attempt at second four nor the unknown command at second 11 extended the wait. Blocked commands are discarded instead of queued.

Select **No cooldown** to see six reply previews. The ordinary chat message and unknown command remain unmatched. Move the slider to 60 seconds and only the first recognized request from each viewer receives a preview.

This offline replay uses fictional viewers and fixed command replies. The cooldown applies to each viewer across all recognized commands. The simulator never connects to Twitch or posts a reply.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { replay, messages, replies } = require("./model.js");
const rows = replay(messages, 20);
console.log(rows[1].remaining, rows[2].reply === replies["!gear"]); // 16 true
```

[Download the demo](https://github.com/OnchainAlpha/twitch-chat-bot/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20twitch-chat-bot) to request access. Mention `twitch-chat-bot` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)

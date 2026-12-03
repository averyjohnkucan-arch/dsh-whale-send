# Whale Send for DeepSeek Harness

## Install or restore

Use the official DeepSeek Harness web profile with Node.js 24.9.0 or newer. Whale Send 0.1.9 supports the 0.2.2 release line starting with RC4 and has been tested on RC4 and RC5.

1. Open **Plugins → Add plugin**, choose **Git repository**, and paste `https://github.com/averyjohnkucan-arch/dsh-whale-send`. For a versioned download, use the attached `.tgz` from the [0.1.9 release](https://github.com/averyjohnkucan-arch/dsh-whale-send/releases/tag/v0.1.9).
2. Install the plugin, choose **Enable now**, and restart Harness when prompted.
3. Open **Settings → Whale Send**, choose a style, and send the first message in a new chat.

The official brand plugin supplies the whale animation atlas with Harness. The lettering and LED renderer ship in Whale Send. The animation runs in the browser and requires no model weights, API key, separate asset download, or build step. Chat replies use your regular Harness provider.

## First-send animation

Send the first message in a new web chat with the Send button or Enter. The message is submitted immediately. The conversation controls and welcome heading fade away over the first 500 milliseconds as your message moves to the center. The whale moves behind it at 27% opacity in the stock theme. The sidebar stays interactive. The last 500 milliseconds of the 5.7-second animation reveal the live chat. Click or press a key in the conversation to reveal it sooner. The effect respects the browser’s reduced-motion preference. Subsequent messages use the standard chat UI.

Open **Settings → Whale Send → Whale style** to choose how the whale appears.

- **LED matrix** draws the whale in dots. This is the default.
- **Text/code** fills the moving silhouette with DeepSeek’s original code lettering.
- **Random per chat** gives each style an equal chance on the first send in a new chat. The selected style lasts for the whole animation.

**Dithering** makes the LED dots flicker independently at up to 40 updates per second. **Water ripple background** adds a shifting pool-light pattern behind either style. Both switches start on. Preferences live in the current browser’s local storage under `dsh-whale-send.preferences`. After a wipe, select your preferred options again.

## Maintaining compatibility

Run `npm ci`, `npm run check`, and `npm test` with Chrome available to Puppeteer. To use an existing Chrome installation, set `PUPPETEER_EXECUTABLE_PATH` to its executable. Package a release with `npm pack --ignore-scripts`.

When updating Harness support, update the two `@deepseek-ai` development dependencies together. The tests check the host’s version gate and exercise the packaged brand atlas in Chrome. On a fresh web profile, verify the install, enable, restart, and first send with each style before publishing the archive. The atlas asset path and the conversation selectors are in `client.js`.

**Web accessibility** (often written *a11y*: 11 letters between the a and the y) means building sites that everyone can use, including people with disabilities. Around one in six people worldwide has a significant disability; many more have temporary or situational ones: a broken arm, bright sunlight on a phone, a noisy train, a slow connection.

## How people use the web

- **Blind** people often use a **screen reader** (VoiceOver on Apple devices, NVDA or JAWS on Windows, TalkBack on Android), which reads the page aloud and lets them jump between headings, links, landmarks and form fields.
- **Low-vision** people zoom the page (often to 200% or more), use high-contrast modes, or a screen magnifier.
- People with **motor** disabilities may use only a keyboard, a switch, voice control or eye tracking. Anything that needs a mouse locks them out.
- **Deaf and hard-of-hearing** people need captions and transcripts for audio and video.
- People with **cognitive** disabilities benefit from clear language, consistent layouts, and no time pressure.

## It's mostly HTML

The good news: most accessibility comes free with **correct, semantic HTML**. A `<button>` is focusable, works with Enter and Space and is announced as a button. A `<label>` connected to its input is read with it. Headings create a navigable outline. Problems usually start when we rebuild native elements from `<div>`s.

## Alt text

Images need a text alternative in `alt`, read by screen readers and shown if the image fails to load. Writing it is a judgement call:

- **Informative** image: describe what it conveys, briefly. "Bowl of lentil soup topped with yoghurt", not "image of soup.jpg".
- **Functional** image (the only content of a link or button): describe the **action** or destination. A logo linking home: "Spoonful home".
- **Decorative** image: `alt=""`. Screen readers then skip it entirely. Leaving `alt` out is different and worse: many screen readers read the file name instead.
- **Complex** image (a chart): a short alt saying what it is, and the full data in nearby text or a table.

Don't start with "image of" (screen readers already say it's an image), and don't stuff keywords in.

## Try it yourself

Turn on your device's screen reader for five minutes and use a site you know: VoiceOver on a Mac is Cmd+F5; on Windows, NVDA is free. Then try your own pages using only the keyboard. Nothing teaches accessibility faster.

## Why it matters

It's the right thing to do, it's a legal requirement in many countries for many sites (the European Accessibility Act covers a lot of online services from 2025), and it makes sites better for everyone: captions help in noisy places, clear focus styles help power users, good structure helps search engines.

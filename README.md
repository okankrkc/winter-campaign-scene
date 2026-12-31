# Winter Campaign Scene

A campaign banner where each lit window of a snowy house is an offer.

**Okan Karakoç** · [LinkedIn](https://www.linkedin.com/in/okankarakoc/) · [All projects](https://github.com/okankrkc/commerce-toolkit)

**[Open the live demo](https://okankrkc.github.io/winter-campaign-scene/)**

![Snowy house with four lit windows, each showing an offer](screenshots/desktop.png)

## Why it exists

Four offers were running in the last days of the year and two of them ended at midnight. Four banner cards side by side looked like every other sale. The products are worn at home, so the idea became: "We are staying in tonight. Pick a window."

## What I built

- Windows light up one by one, and curtains open on hover
- Everything is CSS and inline SVG, with no external library
- Offers with a deadline disappear on their own, and the headline changes with them

![The scene after two offers expired](screenshots/after-deadline.png)

![The scene on a phone](screenshots/mobile.png)

## What changed along the way

The first concept was a clock counting down to midnight. I rejected it because it felt like a template with a new skin. The house came next. Later versions with a street of four houses and different colors were tried, and I went back to the first house because its idea was clearest.

## Limits and next steps

- **Height.** On a phone the banner pushes the product list down. A shorter mobile version is the next step.
- **Two-window layout.** When two offers expire, the remaining windows become very wide. They should keep their proportions.
- **No measured result.** It went live on the last day of the campaign, so there is no reliable comparison.

## Türkçe hikâye

Yılın son günlerinde dört kampanya aynı anda sürüyordu, ikisi gece yarısı bitiyordu. İlk fikir geri sayan bir saatti, beğenmedim. Ürünler evde giyildiği için fikir "Bu gece evdeyiz, bir pencere seç" oldu. Süresi biten pencereler kendiliğinden kalkıyor.

## Technical notes

Call `WinterScene.mount(element, { windows, endsAt })`. Add `?after` to the demo address to see the state after the deadline.

Built in December 2026.

## About this repository

- Brand names, credentials and business data have been removed. Products, prices and people are fictional, and product photos are replaced with drawings.
- Interface text and code comments are in Turkish, as in the original.
- I defined the need, the rules and the priorities, reviewed each version and made the decisions. Code and visuals were developed with Claude (AI).
- No license is granted yet. Please contact me before reusing the code.

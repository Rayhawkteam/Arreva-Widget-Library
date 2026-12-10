# Arreva Widget Library

Portable, dependency-free website widgets for older Liferay-era CMS pages. This repository is an initial personal development workspace, intended for later transfer to Arreva if approved.

## Countdown v1

Script: [countdown/countdown.js](countdown/countdown.js)

### Existing Give-Education Web Content article

Keep the current countdown HTML and CSS. Remove the inline JavaScript block and use this external reference **after enabling GitHub Pages**:

```html
<script src="https://rayhawkteam.github.io/Arreva-Widget-Library/countdown/countdown.js" defer></script>
```

The script supports existing IDs `arreva-event-countdown`, `ac-days`, `ac-hours`, `ac-minutes`, and `ac-seconds`. The default target is March 4, 2027 at midnight EST. For new instances, put `data-countdown-target="2027-03-04T00:00:00-05:00"` on the `.arreva-countdown` root; it uses an explicit ISO timestamp with timezone offset.

### Enable Pages

Open repository **Settings > Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then **Save**. GitHub will publish the [demo page](https://rayhawkteam.github.io/Arreva-Widget-Library/) and [JavaScript file](https://rayhawkteam.github.io/Arreva-Widget-Library/countdown/countdown.js). Deployment is not verified until the URLs respond.

### Production checks

- Test external script inclusion on staging: Liferay may change or block scripts depending on how content is rendered.
- If JavaScript is disabled, placeholder values remain; do not misrepresent them as a running countdown.
- Watch browser Console/Network for security policy and loading errors.
- Before transferring this repository, identify published CMS pages referencing the old GitHub Pages hostname; ownership transfer can change their URLs.
- This repository contains only public client-side code. Do not commit secrets or customer-sensitive data.

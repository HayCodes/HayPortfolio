# Hussein Yusuf portfolio

React and Vite. The phone in the hero runs web builds of two Flutter apps.

```bash
npm install
npm run dev
```

## Updating your details

Edit `src/data/profile.js`. It holds the bio, experience, toolkit, projects, socials, testimonials and the phone's chat.
Screenshots live in `public/work`, and the CV lives in `public`.

The contact form uses EmailJS. Copy the variable names from `.env.example`. Anything starting with `VITE_` is public.

## Rebuilding the phone apps

The builds in `public/apps` were made with Flutter 3.50.4 from
[Gamblr-App](https://github.com/HayCodes/Gamblr-App) and [Oasis-App](https://github.com/HayCodes/Oasis-App).
In each app, run `flutter create --platforms web .` once, then:

```bash
flutter build web --release --base-href /apps/gamblr/
flutter build web --release --base-href /apps/oasis/ --dart-define=BASE_URL_DEV=/apps/oasis/api
```

Oasis needs `dio` pinned to 5.9.2, then `tools/oasis-shop.patch` (the Shop screen and two fixes, until they are merged
into Oasis-App) and `tools/oasis-web.patch` applied, in that order. The second makes it web-safe and points it at
the sample products in `public/apps/oasis/api`. Copy each `build/web` over the matching folder, leaving out `canvaskit`
(Flutter loads it from Google's CDN) and keeping `api`.

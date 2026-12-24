---
title: Famili-compte — Privacy Policy
updated: Last updated: December 24, 2026
---

## Your privacy, simply explained

- Your children's pocket money accounts, your settings and the state of your purchase stay on your phone. The App works offline.
- If you choose "Sharing between parents", the accounts are sent to the other parent's phone through a relay server, end-to-end encrypted with a key that only the two phones hold: the server cannot read them. Without it, the App sends nothing.
- Apart from that sharing, only Google's ad software contacts the network, to show ads.
- One banner ad at the bottom of the screen, through Google AdMob, with your consent where the law requires it, which you can remove with a one-time €2.99 purchase handled by Apple or Google: we receive no payment data.

## Introduction

Famili-compte ("the App") is developed and operated by Inflexion AI (SASU), 47 Rue Vivienne, 75002 Paris, France. This privacy policy explains how the App handles your information on Android and iOS.

In short: the App keeps the accounts on your phone, with no account to create and no sign-in. Inflexion AI collects nothing from the App itself. Only if you turn on "Sharing between parents" do your accounts travel to the other parent's phone, encrypted so that our relay server cannot read them (see "Sharing between parents" below). The App is free; it is funded by a banner ad provided by Google AdMob, which collects some data to show the ads, as described below. A one-time purchase removes this ad.

## Information kept on your device

The App keeps only the following on your device:

- **Your family's accounts**: the children (first name, colour, savings goal), their pocket money rules (amounts, pay days, bonuses, savings jar), and each line you note (type, amount, date, note, label and the name of the parent who wrote it). They are stored in the App's own storage on your phone.
- **Your settings**: Language, Currency, Reminder on pay day and Reminder time, and the Sharing between parents state.
- **Secrets of the sharing**, if you use it: a random device token and the family key, kept in the iOS Keychain or the Android Keystore, outside the App's database.
- **Counters and flags**: the counter that decides when to invite you to rate the App and, for the ads, the day a "no ads" suggestion was last shown. They stay on your device.
- **The state of your "Remove ads" purchase** (bought or not), so that no ad is shown once you have bought it.

You can erase this data at any time by uninstalling the App. If you reinstall it, "Restore purchases" (in Settings) finds your purchase again with the store.

## Permissions requested

- **Notifications**: if you turn on "Reminder on pay day", your phone is asked to allow notifications. They are local notifications scheduled by your phone, which go through no server; they show the children's first names and the amount due. You can refuse or withdraw this permission in your phone's settings; the App stays usable. On Android, the App also declares that it reschedules its reminders after the phone restarts.
- **Camera**: the App does not use it. To read an invitation code, the other parent points their phone's own camera at it.

## Sharing between parents (optional)

This feature is off until you use "Invite the other parent" or "I received an invitation" in Settings → Sharing between parents. Nothing in this section applies if you never use it.

- **What is sent.** Each change made on one phone (a child, a rule, a line, a confirmed month) is turned into an operation, **encrypted on your phone with AES-256-GCM** using a 256-bit family key, and sent over HTTPS to a relay server operated by Inflexion AI at play.inflexion-ai.com, hosted by OVHcloud in France. The other phone downloads the operations and decrypts them. When you start sharing, the whole history of the phone is sent this way.
- **The key.** The family key is created on the first parent's phone and **is never sent to the server**. It travels only inside the invitation (a link, or a code or QR shown to the other parent), after the "#" sign of the link, which web browsers and the system do not send to a server. Anyone who can read the invitation message can read your family's accounts: send it only to the other parent, through a channel you trust. The invitation link also contains the first name of the parent who invites, so that the other sees whose family it is.
- **What the server holds.** Only encrypted operations that it cannot read, and technical data: a random family identifier, a random identifier and the SHA-256 fingerprint of the token of each of the two phones (at most two phones per family), their status (waiting, active), the invitation code (valid 24 hours, then deleted), the order and size of the operations and the dates they were received. The children's names, the amounts and the notes are inside the encrypted operations: neither Inflexion AI nor the host can read them. There is no account, and no name, phone number or mail address is asked or stored. When a parent asks to join a family, their first name is sent encrypted with the family key, so the server cannot read it.
- **The connection.** Like any internet service, the server sees the IP address of the connection. Our server uses it only in memory, to limit abuse, and does not write it down or log it; no request content or token is logged either.
- **A second parent must be approved.** A phone that uses an invitation only joins after the first parent taps "Accept" on their own phone.
- **How long it is kept.** The encrypted operations stay on the server as long as the family exists; a family with no activity for 24 months (no request from any of its phones) is erased automatically, with its phones, its pending invitations and all its encrypted operations; the check runs every day. "Leave the family" removes this phone from the family: it keeps its accounts but no longer shares them, the other parent keeps theirs, and the family is deleted when no active parent remains. "Erase the shared data" deletes the family and all its encrypted operations from the server for both phones at once; each phone keeps its own accounts. Uninstalling the App does not by itself erase what is on the server: use "Erase the shared data" or "Leave the family" first. The server is backed up every night; each backup holds the same data as the server and is deleted after 30 days, so erased data can remain in a backup for up to 30 days. Backups stay on the same server in France, with no copy elsewhere.
- **Opening an invitation link** on a phone where the App is not installed shows a page on play.inflexion-ai.com that asks you to install the App; the part after the "#" is not sent to that page.

## Export, backup and sharing

Nothing leaves the App by itself outside Sharing between parents. "Export a backup" and "Export as CSV" create a file with your accounts, handed to your device's share sheet: you choose where to send it (a messaging app, online storage, a printer, another phone), and it is then governed by the rules of the service you chose. A backup holds your children's accounts in readable form, so keep it somewhere safe. Depending on your phone's settings, the backups built into iOS (iCloud) or Android (Google) may include the App's data, but not the sharing keys, which stay on the device. They are handled by Apple or Google, not by Inflexion AI.

## Deleting your data

On your phone, "Erase all data" in Settings → Data erases the children and the lines from this phone, or you can uninstall the App. Data on the relay server is deleted as described above. Files you exported stay where you sent them: deleting them is up to you.

## Advertising

Until you remove the ads, the App shows one banner ad at the bottom of the screen (Google AdMob "anchored adaptive banner"). It is not shown during the first-launch setup, before a child exists, in the children's view, or while the keyboard is open, and never once you have bought the purchase. Ads are provided by Google AdMob, offered by Google Ireland Limited to users in the European Economic Area, the United Kingdom and Switzerland, and by Google LLC elsewhere.

The App itself has no account, no sign-in and no form, and your accounts stay on your phone unless you use Sharing between parents, as described above. Inflexion AI receives none of the data collected by Google.

To show ads, measure them and prevent fraud, the Google advertising software built into the App collects, for advertising, analytics and fraud-prevention purposes:

- Approximate location, derived from your IP address
- App interactions (ads shown, taps and use of the App)
- Diagnostics (crashes, performance and other technical data)
- Device identifiers, including the advertising ID (on iOS, only if you allow tracking)

If you are in the EEA, the United Kingdom or Switzerland, a Google consent form (UMP) asks for your choice the first time you open the App, before any personalised ad. You can reopen it at any time in the App: Settings → Privacy and ads. If you decline, Google may still show non-personalised ads, which use limited data such as approximate location and device information.

On iOS, the system asks your permission to track (App Tracking Transparency) before your advertising ID can be used. You can change it at any time in iOS Settings → Privacy & Security → Tracking.

You can reset or delete your advertising ID at any time in your device settings: on Android, Settings → Google → Ads (or Settings → Privacy → Ads, depending on the device); on iOS, turn tracking off for the App as described above.

Ads are limited to content suitable for ages 13 and over, and some sensitive categories are excluded. The App is intended for ages 13 and over.

Google processes this data as an independent controller. To learn more, see [how Google uses data for advertising](https://policies.google.com/technologies/ads) and [Google's Privacy Policy](https://policies.google.com/privacy).

## The "Remove ads" purchase

The App offers a one-time €2.99 purchase ("Remove ads", not a subscription) that removes the ads. It is made only through Apple's App Store or Google Play:

The « No ads » purchase is handled by Apple or Google; no data is sent to us.

- Payment is handled by Apple or Google, under their own privacy rules. Inflexion AI does not see, receive or keep any payment data (card, billing address, identity).
- On your device, the App keeps only the state of the purchase (bought or not), so that no ad is shown.
- "Restore purchases", in Settings, asks the store to confirm your purchase, for example after a reinstall or on a new device, with the same Apple or Google account.
- Refunds are requested from Apple or Google, under their terms; we have no access to your payments.

After the purchase, the App no longer shows ads, nor asks for advertising consent in order to show them.


## Your rights

Under the GDPR, you have the right to access, correct and erase your personal data, and to withdraw your consent at any time (in the App: Settings → Privacy and ads). Without Sharing between parents, Inflexion AI holds no personal data about you. With it, Inflexion AI holds only encrypted operations it cannot read, plus the technical identifiers listed above, and you can erase them yourself at any time with "Erase the shared data". Requests about advertising data should go to Google through the links above, those about your payment to Apple or Google, and the data kept on your phone is yours to erase. You may also lodge a complaint with the [CNIL](https://www.cnil.fr).

## Children's privacy

The app is made for parents, to keep their children's pocket money accounts. A child can see their own account on a parent's phone; the app asks nothing of them and collects nothing from them. The first names and amounts you enter about your children stay on your phone, or travel encrypted if you use Sharing between parents. Ads are limited to content suitable for ages 13 and over.

## Changes to this policy

We may update this policy from time to time, for example when new features are added. Any change will be posted on this page with a new revision date.

## Contact us

The App never asks for your contact details. The "Your feedback" button in Settings opens your mail app so you can write to us: your message then leaves from your own mail app, and the App only adds its version, the platform and the language. For any question about this privacy policy, you can reach Inflexion AI through our website:

[Contact Inflexion AI](https://www.inflexion-ai.com/contact.html)

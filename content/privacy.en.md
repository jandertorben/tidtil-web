---
title: "Privacy"
slug: "privacy"
updated: "28 December 2026"
description: "Privacy at TidTil – transparent information about the app and website."
---

This privacy policy describes the processing of personal data when using the **TidTil app** and this **TidTil website**. It reflects the current technical implementation of the app and website.

## Data controller

The controller responsible for TidTil and this website is:

{{< legal >}}

No data protection officer is currently designated because, based on the present size of the business, we do not assume that a statutory appointment requirement applies. We will update this policy if that changes.

## In short

- TidTil requires **no separate TidTil account** and no additional TidTil password.
- Calendar and profile data are processed locally on the device and through **Apple iCloud/CloudKit**.
- Family sharing uses **CloudKit Sharing**. Shared content is accessible to the people you invite.
- TidTil has no ads or ad tracking.
- **Optional subscription statistics** stay off until you give consent. Once enabled, the app reports individual steps towards a subscription (section 1.2).
- **Trial counts** are independent of this setting. We use the start dates and status of trial records to count how many trials start and how many lead to a subscription (sections 1.1 and 1.7).
- There are **no third-party SDKs**.
- For the **calendar import**, TidTil reads Apple Calendar on your device only with your permission. Only the **title, start and end** of the events you select are taken over, from version 2.8 also the **location and notes**. None of this is sent to us.
- Event reminders and notifications about new family events are generated as **local iOS notifications**.
- **“Time for us”** is visible only to you and your partner. A photo of you is **optional** there and can be turned off or removed at any time (from version 2.8.6, section 1.4).
- **TidTil Family** can be tried once free of charge for 14 days. The trial access ends automatically and does not convert into a paid subscription.
- Purchases and subscriptions are handled through **Apple StoreKit/App Store**.
- The **app lock** with Face ID, Touch ID or device passcode is off by default. iOS performs the check; TidTil receives no biometric data.
- **Widgets** only show family events from a protected file on the device. **Siri** works through Apple's App Intents interface.
- The website uses **no externally loaded web fonts, proprietary web analytics or advertising trackers**.

## 1. Privacy in the TidTil app

### 1.1 What data does TidTil process?

Depending on the features you use, the app processes the following categories of data in particular.

### Events and calendar data

An event may contain, among other things:

- event title,
- start and end date and time,
- multi-day status,
- repeat rule, from version 2.8 also the interval, end date and skipped days of a series,
- location and notes, if you enter them (from version 2.8),
- selected reminder,
- event type, such as regular event, birthday or anniversary,
- a person's name for birthdays or anniversaries,
- assignments to family members or locally created people,
- technical identifiers of assigned CloudKit participants,
- a technical identifier of the family member who created the event,
- a technical identifier of the family member who last changed the event, and the time of that change (from version 2.7.3). The event view shows the name of that family member.

Location and notes are stored and synced like the rest of the event. For a family event, the invited family members can see them too. The location is text you type yourself; TidTil does not request your device location. If you tap the location in the event view, Apple Maps opens and searches for that text. Apple’s privacy policy applies to this.

### Family members and locally created people

TidTil distinguishes between people participating through their own app/iCloud account and locally created people, such as children without their own iPhone. Data may include:

- name,
- internal technical identifier,
- optional image data,
- relationship to a family and to events.

When family sharing is active, names and event assignments of people belonging to the family may be synchronised with invited family members.

### User profile

Your own profile may contain:

- name,
- custom text for the home card,
- optional profile photo,
- optional photo of yourself for “Time for us” (from version 2.8.6, see 1.4).

Versions before 2.4 could also store a telephone number and an email address in the profile. From version 2.6, TidTil clears these two fields when the app starts; the cleared fields are also synchronised through iCloud.

These profile details are generally associated with the user's private CloudKit area. When you use a shared family calendar, your **profile name is additionally published within the shared family area** so that other family members can identify you in the participant list. This name publication does not automatically share your profile photo or home-card text with family members. Only your partner sees your own photo for “Time for us”, and only if you share it.

### CloudKit participant data

For invitations and management of a shared calendar, Apple provides technical participant information through CloudKit. Depending on invitation and acceptance status, this may include:

- CloudKit user/record identifier,
- display name or name components,
- invitation status,
- role as owner or participant,
- for pending invitations, an email address or telephone number made available by Apple where applicable.

TidTil uses this information only to support invitations, participant lists and event assignments inside the shared calendar. Such information may also form part of an internal stable participant identifier until Apple provides a permanent CloudKit record identifier.

### Trial access and technical entitlement data

For the one-time 14-day trial access to **TidTil Family**, the app processes technical entitlement data. This includes in particular:

- the start and end of the trial period,
- the current status of the trial access,
- whether the trial access has already been used,
- a hashed iCloud identifier.

This information is stored in the public database of our iCloud container; other users cannot read the record. For the free trial, the hashed iCloud identifier is stored in CloudKit. The information may be cached on the device. It contains no calendar content. We use it to provide the trial access, determine the remaining trial period and prevent repeated use. We also evaluate the start and status of these records in aggregate to count how many trials were started and converted into a subscription – without names, Apple ID or calendar content, and not for advertising or tracking. This aggregate count is separate from the optional subscription statistics, which still only happen with your consent.

### 1.2 Local storage and iCloud/CloudKit

TidTil uses **Core Data** for local storage and **Apple CloudKit** for synchronisation. The app uses a private CloudKit scope for a user's own data and a shared CloudKit scope for data shared with that user by others.

The local database is protected using the iOS file-protection class `CompleteUntilFirstUserAuthentication`. After a device restart, the data therefore becomes available only after the first unlock; afterwards iOS can access it as necessary for background synchronisation.

Apple's privacy and security terms also apply to CloudKit. TidTil does not operate a proprietary application server to which private calendar content is sent for analytics or advertising.

There is no tracking for advertising and there are no third-party SDKs. For the free trial, a hashed iCloud identifier is stored in CloudKit.

### Subscription statistics (optional, off by default)

In the app, go to “Privacy & Data” to find the **“Share subscription statistics”** switch. It is **off** by default. Only when you enable it does the app send brief entries for the following four events to the public database of our iCloud container. The app reports the same event with the same details at most once per calendar day. If the details differ, for example when you open the subscription page from two different places, it may send several entries on the same day.

- the subscription screen was opened (with where it was opened from),
- the free trial was started,
- the trial expired,
- a subscription was purchased (with whether a trial came first).

Each entry includes the time, app version, build number, iOS version and device model. The entry itself contains no identifier. CloudKit does, however, automatically record an identifier of the creator that is valid only for our app; this links the entry pseudonymously to your iCloud account. It does not tell us your name, Apple ID or email address. Events, names, family members or other calendar content are **never** included. Other users cannot read these entries.

We use these optional statistics to understand how people go from opening the subscription page to subscribing. We do not use the entries for advertising, tracking activity across apps or profiling. Section 1.9 explains how to stop sharing and request deletion.

We rely on your consent under Article 6(1)(a) GDPR for these optional statistics. You can withdraw it at any time using the switch. This does not affect the lawfulness of processing before withdrawal.

### 1.3 Family sharing and synchronisation

Family sharing is based on **Apple CloudKit Sharing**. When you share a family calendar, invited and authorised participants can view and – under the sharing permissions used by TidTil – edit the shared calendar data.

Sharing is managed through Apple's system interface. Only people included in the share receive access to the shared calendar. Owners can remove participants through Apple's sharing controls, and participants can leave a share.

With an active share, shared events, locally created family people and the profile-name directory used to identify participants may be synchronised between participating devices.

### 1.4 Profile photos and photo selection

TidTil uses Apple's **system photo picker (PhotosPicker)** to select a profile photo. The app receives access only to the image you select and does not automatically gain access to your entire photo library.

The selected image is resized for use as a profile image and stored with the profile data. It is not uploaded to a proprietary TidTil server.

### “Time for us”: invitations, messages and photos

For the date invitation (“Time for us”), TidTil creates a **separate CloudKit share for just two people**. The invitation, the response and the resulting event are kept in their own area that only you and the invited person can access. Other family members cannot see it, because CloudKit does not deliver this data to them at all. We cannot view the content either.

**Invitation and messages.** Stored are the proposed time, a counter-proposal if any, an optional message with the invitation, the status (open, counter-proposal, accepted, declined), timestamps and the technical participant identifiers of the two people. From version 2.8.6, you can both add a message to a counter-proposal as well; this is also optional. The app automatically deletes open invitations whose time has passed, and completed invitations after 30 days. The messages are deleted with them.

**Your photo (from version 2.8.6).** You can show your partner a photo of yourself in “Time for us”. This is optional. Without a photo, your initial is shown.

- **Choosing:** You can do this under “My family” or directly in an invitation. When you choose a photo for the first time, you share it with your partner. The app tells you this before you choose. The profile photo on your home screen is separate and is not shared here.
- **What is shared:** TidTil stores the photo in your profile, i.e. on your device and in your private iCloud area, reduced in size and without location, camera details or time taken. Your partner receives a copy of it in the shared area for two people. If this area does not exist yet, the copy is shared with your first invitation. If iCloud was not available when you chose the photo, TidTil shares it when you next open the app.
- **Turning it off:** If you turn off “Show my profile photo” under “My family”, TidTil deletes the shared copy. The photo in your own profile stays until you remove it.
- **Deleting:** “Remove Photo” deletes the photo from your profile and the shared copy. The shared copy is also deleted when you choose a different partner.
- **Without an internet connection**, the photo only disappears for your partner once both devices have synced with iCloud again. TidTil cannot delete screenshots your partner has taken.

**Encryption.** TidTil stores the photo, and the message the invited person writes with a counter-proposal, in additionally encrypted fields in iCloud. The other details, including the message from the person who sent the invitation, are covered by iCloud's standard encryption.

**Ending the share.** You can end a date share under “Privacy & Data”. If you created the shared area, it is deleted for both of you with all invitations, messages, events and photos. If the other person created it, you leave it: your photo is deleted there, while the other person keeps the invitations, messages and events. If you only choose a different partner, the earlier share remains until you end it.

**Notifications.** TidTil tells you about new invitations and responses with an **iOS notification**. From version 2.8.6, Apple also delivers it through iCloud when the app is closed; TidTil creates the exact text on your device. The notification may contain the other person's name, the type of response, the date and the time, but neither your messages nor photos. A number on the app icon shows how many invitations are waiting for your answer. For this, TidTil keeps technical identifiers of these invitations on the device.

Versions before 2.7 additionally created a short record for date invitations (hash of the recipient identifier, kind, timestamp) in the public database of our iCloud container. The current version no longer creates such records and, on launch, removes the CloudKit subscriptions that were previously set up for them.

### Calendar import from Apple Calendar (from version 2.6)

The calendar import lets you take over events from Apple's Calendar app into TidTil. TidTil uses Apple's **EventKit** interface for this. Only when you tap “Allow access” in the import does iOS ask whether TidTil may access your calendars. Without this permission, TidTil reads no calendar data. You can revoke it at any time in the iOS Settings under TidTil.

- **Read only:** TidTil reads the calendar only while you use the calendar import, and does not change, delete or add anything in Apple Calendar.
- **On the device only:** The import shows the calendars set up in Apple Calendar on your device (including those from other accounts, if any) and their events within the period you choose, starting today. Reading, displaying and selecting happen on your device only. Calendar data from Apple Calendar is not sent to us.
- **Only these details:** For the events you select, TidTil takes over the title, start and end, from version 2.8 also the location and notes. Very long locations and notes are shortened. Attendees, alerts, colours and other details are not taken over.
- **Private first:** Imported events are stored like private events you create yourself, i.e. locally and in your private iCloud/CloudKit scope (see 1.2). Your family sees an event only once you share it yourself.
- **One-off:** There is no ongoing sync. Later changes in Apple Calendar are not taken over automatically.

### 1.5 Notifications and reminders

TidTil uses Apple's notification system for:

- reminders you choose for events,
- notifications about newly synchronised family events that concern you,
- notifications about invitations and responses in “Time for us” (see 1.4),
- if you want, a daily overview (off by default, can be switched on under “Notifications”): one local notification in the morning with everything on today. On free days it stays quiet.

These notifications are generated on the device using `UNUserNotificationCenter`. Notification content may include the event title, date, time and, where available, the name of the family member who created the event.

CloudKit may wake the app through system/background notifications when changes occur. TidTil does not operate its own push-notification server for this purpose.

Notification permission is controlled through the iOS system dialog. Notifications about new family events can also be disabled in TidTil's settings.

### 1.6 Device settings and UserDefaults

Some non-content settings are stored locally through Apple's `UserDefaults` / SwiftUI `AppStorage`, in particular:

- selected accent colour,
- preference for notifications about new family events,
- a technical progress token that prevents already processed CloudKit changes from generating duplicate notifications,
- the public holiday setting (off, nationwide or a federal state, optionally with local holidays such as Assumption Day, the Augsburg Peace Festival or Corpus Christi in parts of Saxony and Thuringia),
- the “Work week” setting (early or late shift, reference week and individually changed weeks),
- daily overview settings (on or off, time),
- app lock settings (on or off, waiting time, see 1.15),
- your choice regarding subscription statistics and technical timestamps that prevent an event from being sent more than once.

Holidays and work week are stored on this device only. They are neither shared with your family nor synchronised through iCloud/CloudKit.

These settings are used only for app functionality and not for advertising or profiling.

### 1.7 Purchases, subscriptions and free trial access

**TidTil's private calendar is and remains completely free.** From version 2.2, the shared family calendar can be unlocked with an optional subscription (**TidTil Family**). Invited family members never need their own subscription.

Before taking out a paid family subscription, the owner of the family share can **try TidTil Family once free of charge for 14 days**. The trial period starts only when family sharing is deliberately activated and ends automatically. It does not automatically convert into a paid subscription.

The technical entitlement data required for the trial access is processed in the public database of our iCloud container; other users cannot read the record. The legal basis is Art. 6(1)(b) GDPR because the processing is necessary to provide the trial access you request and administer the access entitlement. The legal basis for evaluating the start and status of these records in aggregate is Art. 6(1)(f) GDPR (legitimate interest).

Purchase, renewal, restoration and cancellation run **exclusively through Apple and the App Store**. Payment details such as credit-card or bank information are neither processed nor stored by us and never reach us at any point.

Whether a valid paid subscription exists is checked **entirely on your device** via Apple's StoreKit. No proprietary TidTil server is involved, and no payment data is transmitted to us. The separate check for the one-time trial access uses the technical entitlement data in iCloud/CloudKit described above. Anyone who used TidTil before version 2.2 keeps the family calendar free permanently; that check is also performed locally, based on the purchase receipt signed by Apple.

### 1.8 No advertising, no ad tracking and no third-party SDKs

TidTil does not track you for advertising (including in the sense of Apple's App Tracking Transparency) and uses no third-party SDKs.

- TidTil contains no advertising SDKs,
- TidTil contains no third-party SDKs,
- TidTil does not use an advertising identifier for tracking,
- TidTil does not create user profiles for advertising or marketing purposes,
- TidTil does not send calendar content to a proprietary analytics or tracking service.

Apple may process its own technical data in connection with operating-system, iCloud, CloudKit and App Store services. Apple's privacy policy applies to that processing.

### 1.9 Retention and deletion in the app

The current app version handles data in particular as follows:

- Your own one-off events are generally retained until deletion; one-off events whose end is more than **30 days** in the past are automatically removed from your own private store.
- Recurring events, birthdays and anniversaries are not removed by this automatic 30-day cleanup.
- Events in a calendar shared by another person are not automatically deleted by your device for all participants.
- Individual events can be deleted directly in the app.
- “Delete all my events” removes your own events from the private area.
- “Reset app completely” removes or clears your own events, your own person entries and profile data. It does not indiscriminately delete other participants' data from the shared calendar.
- **“Time for us”:** Section 1.4 explains when invitations, messages and your photo are deleted. “Reset app completely” also removes your photo and its shared copy and ends your date shares. If you only delete the app, the shared copy stays with your partner. Turn the photo off first if you do not want this.
- An existing CloudKit share may additionally need to be ended or left through the family/sharing controls.
- Simply deleting the app from the iPhone does **not necessarily** delete data already stored in iCloud/CloudKit.
- The start, end and status of trial access are retained for as long as necessary to provide and administer it. The same storage allows us to carry out the aggregate count described above. The information that the one-time trial access has already been used is retained for as long as necessary to prevent repeated use. Statutory rights to erasure remain unaffected.
- **Optional subscription statistics** (section 1.2). Turning off “Share subscription statistics” stops the app from sending new statistics. The switch does not automatically delete entries already sent to CloudKit. The app sets no fixed deletion period for those entries. To request access or deletion, email us at {{< email >}}. Please do not send calendar content or passwords.

### 1.10 Children and other people without their own device

Parents or other authorised users can create people within a family – particularly children without their own device – and assign events to them. Depending on use, this may process a name, internal identifier, optional image data and event assignments.

If the calendar is shared with other family members, these details may be visible to and editable by invited participants. Please enter personal data about other people only where you are authorised to do so.

TidTil does not use this information for advertising, tracking or profiling.

### 1.11 Feedback form in the app

The app contains a form for reporting a problem or sending us an idea. Data is transmitted **only if you deliberately submit the form**.

The following are processed:

- the **title and message** you write yourself
- a **screenshot**, if you attach one yourself
- **app version, build number, iOS version and device model**, so that a reported problem can be reproduced
- the time of submission

These reports are stored in the **public database of our iCloud container**. Only we as the provider have access, in order to reply to you and fix the problem; other users of the app cannot view your report. The legal basis is Art. 6(1)(f) GDPR (legitimate interest in fixing errors and improving the app), or your consent through deliberate submission.

CloudKit assigns a pseudonymous creator ID to each report. This links the text, technical details and any attached screenshot to the same iCloud account within TidTil. The ID does not tell us your name or email address.

TidTil does not automatically include your name, profile photo, events or family members’ details. When writing your message or choosing a screenshot, check which personal details you want to share with us.

We keep reports only as long as needed to process them. On request we will delete your report — simply write to the address given below.

### 1.12 Home Screen widgets

TidTil offers Home Screen widgets (“Up Next” and “Family Today”). So that a widget can show something, the app stores a small file in an area on the device that only TidTil and its widgets can access (App Group). It contains only:

- title, start and end of **family events** in the next seven days,
- the name of the assigned person, if any,
- the chosen accent colour and an expiry time.

**Private events and events from “Time for us” never appear in the widget.** Without a confirmed family share, the widget shows no events. The file is stored with the strictest iOS file protection (`complete`), so it can only be read while the device is unlocked, and it is not sent to us. The widget does not access iCloud itself. The event details are marked as private so that iOS can hide them on the Lock Screen.

Please note: whatever a widget shows on the Home Screen is visible to anyone holding the unlocked device.

### 1.13 Siri and Shortcuts

You can add events with Siri or the Shortcuts app. TidTil uses Apple's **App Intents** interface for this. Speech recognition is handled by Apple, under Apple's privacy policy. TidTil itself only receives the result: title, start, end if given, “private or family” and a family member if named.

So that Siri can recognise family members by name, TidTil makes the **names of family members** available to Siri. An event is only saved after you confirm the summary, and only while the **device is unlocked**. It is saved like an event created in the app (see 1.2 and 1.3).

### 1.14 Diagnostics

Under “Good to know” there is a diagnostics view. It shows technical states of synchronisation and notifications, for example whether registering for notifications worked and when something was last received. This information is stored **only on your device**.

The diagnostics contain no names and no event content, never the notification token in plain text, and at most the first six characters and the length of account identifiers. They only leave your device if you copy them to the clipboard yourself with “Copy all” and send them to us, for example by email.

### 1.15 App lock (Face ID, Touch ID or device passcode)

Under “App Lock” in the app settings, you can protect TidTil with Face ID, Touch ID, Optic ID or your device passcode. The app lock is **off by default**.

- The check is carried out by iOS through Apple's **LocalAuthentication** interface. TidTil only receives the result “successful” or “not successful”. **TidTil never receives face or fingerprint data**; it does not leave the device.
- The check always falls back to the device passcode. Without a passcode the lock cannot be turned on; if the passcode is removed later, the lock turns itself off the next time you open the app.
- Only your settings are stored (on or off, waiting time “Immediately”, “After 1 minute” or “After 15 minutes”), locally on the device. They are not synchronised.
- The lock covers the app's interface, including the preview in the app switcher. It does not add any extra encryption; your data is protected by iOS file protection regardless (see 1.2). Synchronisation, reminders, notifications and widgets keep running and may still show event content.

## 2. Privacy on the TidTil website

### 2.1 Hosting through GitHub Pages

When you open tidtil.app, your browser requests the page and its files from **GitHub Pages**. The server needs your IP address to deliver them. GitHub logs visitor IP addresses for security. The time of access, file requested and technical browser details may also be processed.

This processing serves the secure, stable and reliable provision of the website and is based on our legitimate interests under Art. 6(1)(f) GDPR.

GitHub determines retention based on the purpose and legal obligations. GitHub does not specify a fixed number of days for Pages security logs. See the [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) and [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

### 2.2 Fonts and images

The website loads the fonts **Cormorant Garamond and Jost** and its images directly from tidtil.app. Image selection and enlarged app views work in your browser. We do not embed external font or video services.

The font files are used under their respective **SIL Open Font License (OFL)**. The licence texts are delivered together with the font files.

### 2.3 No proprietary web analytics or advertising trackers

At present, we use **no proprietary web analytics, Google Analytics, advertising cookies or advertising trackers** on the website.

On pages with the “Appearance” setting your browser stores your explicit choice of “Light” or “Dark” locally (`localStorage`, key `tt-theme`). These pages read the preference on later visits. It is not sent to anyone. Selecting “Automatic” or clearing site data removes it. The homepage does not access it. Storage and access are necessary for the setting you request (section 25(2) no. 2 of the German TDDDG).

### 2.4 Contact by email

If you contact us by email, we process the information you provide, in particular your email address, message content and, where supplied, your name, in order to respond to your enquiry.

Where the enquiry relates to a contract or pre-contractual steps, processing is based on Art. 6(1)(b) GDPR. In other cases it is based on our legitimate interest in responding to enquiries under Art. 6(1)(f) GDPR.

Contact by email is voluntary. We need your address and enquiry to reply. Retention depends on how long we need to handle the enquiry and follow-up questions. Legal record-keeping duties or specific legal claims may require longer retention.

### 2.5 App Store and social links

Links to Apple, Instagram, Threads, TikTok and Pinterest lead to external services. We embed no social plug-ins. When you follow a link, the provider receives your IP address to serve the page and may associate your visit with your account if you are signed in.

App Store links contain fixed identifiers for the provider and link placement, such as the top of the homepage. They are the same for everyone using that link. Apple may attribute downloads and provide aggregated [campaign statistics](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/). Our legitimate interest is understanding which links help people find TidTil (Article 6(1)(f) GDPR).

## 3. Recipients and international processing

Depending on the function used, technically necessary data may in particular be processed by:

- **Apple** for iCloud, CloudKit, CloudKit Sharing, push/system notifications, Siri/Shortcuts and StoreKit/App Store,
- **family members you invite** for jointly shared calendar data,
- **the person you choose as your partner or whose date invitation you receive** for invitations, messages, events and the photo you share in “Time for us”,
- **GitHub** for hosting this website,
- **our email provider** for sending and receiving messages.

**Transfers outside the EEA.** GitHub and Apple may process data in the US and elsewhere. The [European Commission’s adequacy decision](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en) applies to covered transfers to participating US companies under the EU-US Data Privacy Framework (Article 45 GDPR). GitHub states that it is [certified](https://www.dataprivacyframework.gov/list) under this framework. For transfers to countries without adequate protection, GitHub generally relies on [EU standard contractual clauses](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj) (Article 46 GDPR). See [GitHub’s privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) for details and contact options.

For people in the EEA, [Apple](https://www.apple.com/legal/privacy/en-ww/) identifies Apple Distribution International Limited in Ireland as the controller for the processing it describes. Apple refers to standard contractual clauses for international transfers. You can [request a copy from Apple](https://www.apple.com/privacy/contact/) or contact us about the safeguards.

## 4. Legal bases

Where the GDPR applies, we rely in particular on:

- **Article 6(1)(a) GDPR** for optional subscription statistics,
- **Art. 6(1)(b) GDPR** where processing is necessary to provide app functionality, synchronisation, trial access, purchases and subscriptions or to handle contract-related enquiries,
- **Art. 6(1)(f) GDPR** where processing is necessary for secure and reliable website operation or handling general enquiries,
- **Art. 6(1)(f) GDPR** where the start and status of the trial-access records are evaluated in aggregate to count how many trials were started and converted into a subscription.

Where processing is triggered solely by an optional feature – such as selecting a profile photo, sharing a photo or message in “Time for us”, enabling a reminder, taking over events from Apple Calendar, inviting family members, adding a widget, adding an event with Siri or turning on the app lock – processing occurs only when you actively use that feature.

## 5. Your rights

Where the legal requirements are met, you have rights including:

- access to your personal data,
- rectification of inaccurate data,
- erasure,
- restriction of processing,
- data portability,
- objection to processing based on legitimate interests,
- withdrawal of consent with effect for the future,
- the right to lodge a complaint with a competent data protection supervisory authority.

**Your right to object.** Where we rely on legitimate interests, you can object at any time on grounds relating to your particular situation. Email {{< email >}}. We will stop that processing unless we can demonstrate compelling legitimate grounds overriding your interests, rights and freedoms or need the data for legal claims.

You can, for example, [file a complaint with the Bremen data protection authority](https://www.datenschutz.bremen.de/wir-ueber-uns/online-meldungen/beschwerdeformular-15253).

A substantial part of private app data resides exclusively within your Apple/iCloud environment. Because TidTil does not operate a proprietary backend server for this calendar content, we cannot centrally retrieve that content for you in the way a conventional cloud provider could. Many data items can be managed directly through the app and Apple's iCloud functions.

## 6. Changes to this privacy policy

We update this privacy policy when features, technical processes, services used or legal requirements change. The current version is always available on this page. The update date appears at the beginning of the policy.

## Contact

For privacy questions, contact us at: {{< email >}}

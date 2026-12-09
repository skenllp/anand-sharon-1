# Cloud Firestore Guestbook Setup (Wishes & Blessings)

RSVP submissions remain on Google Sheets (`rsvpEndpoint` in `js/config.js`).
The Christian Edition wishes guestbook uses the same **`anand-sharon`** Cloud Firestore project and `wishes` collection as the main edition.

## 1. Create the Firestore database
1. In Firebase Console (**Build → Firestore Database → Create database**):
   - **Select edition:** Choose **Standard edition** → click **Next**.
   - **Database ID & location:** Keep `(default)` and pick any nearby location (e.g. `asia-south1 (Mumbai)` or `asia-southeast1 (Singapore)`) → click **Next**.
   - **Configure:** Choose **Start in production mode** → click **Create**.

## 2. Confirm the project settings
Open [`js/config.js`](js/config.js) and confirm:

```javascript
guestbook: {
  firestoreProjectId: 'anand-sharon',
  firestoreCollection: 'wishes',
}
```

## 3. Set Firestore security rules
In **Firestore Database → Rules**, paste these rules so visitors can read wishes and submit wishes up to 500 characters, but cannot edit or delete entries:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /wishes/{wishId} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasAll(['name', 'wish', 'approved', 'createdAt'])
                    && request.resource.data.wish is string
                    && request.resource.data.wish.size() > 0
                    && request.resource.data.wish.size() <= 500
                    && request.resource.data.approved is bool
                    && request.resource.data.createdAt is int;
      allow update, delete: if false;
    }
  }
}
```

Click **Publish**.

## 4. Test the guestbook
1. Deploy or run the Christian Edition (`npm run dev`).
2. Open the **Wishes & Blessings** section.
3. Click **Leave Your Wishes**.
4. Optionally enter a name (up to 60 characters), then enter a wish (up to 500 characters) and submit it.
5. Confirm the wish and its name appear on the website and that the entry is visible under `wishes` in Firebase Console. Older entries without a name display as Anonymous; no migration is needed.
6. If wishes do not appear, verify the project ID, database ID `(default)`, collection name, and published rules.

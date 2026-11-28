Build a stripped-down personal storage service, like a tiny Google Drive: users sign in, create folders, upload files, and download or share them.

## The pieces

- **Prisma** with tables for users, sessions, folders and files (name, size, MIME type, storage URL, folder).
- **Authentication** with sessions (the next module covers it in depth; use `express-session` with a Prisma session store, and Passport's local strategy).
- **Uploading** with **multer**, middleware that parses `multipart/form-data` forms:

```js
import multer from "multer";
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

router.post("/folders/:id/files", requireAuth, upload.single("file"), async (req, res) => { … });
```

```html
<form method="post" enctype="multipart/form-data" action="/folders/3/files">
  <input type="file" name="file" required>
  <button>Upload</button>
</form>
```

- **Storage**: keep files out of your server's disk (servers are replaced on every deploy). Upload them to a storage service such as Supabase Storage, Cloudinary or an S3-compatible bucket, and store the URL in the database.

## Part 1: never trust an upload (checked)

Uploaded files are a favourite attack route, so the exercise checks the validation step:

- **Names**: the client sends whatever name it likes, including `../../server.js` or names with odd characters. Build a safe name yourself; never use the original as a path.
- **Types**: allow a list of types, and check the extension and the reported MIME type agree. (Checking the file's first bytes is stronger; the `file-type` package does it.)
- **Sizes**: enforce a per-file limit (multer's `limits`) and a per-user or per-folder quota.
- **Collisions**: two files with the same name in one folder get distinct names.

## Part 2: the app

1. Sign up, log in and out.
2. Create, rename and delete folders (deleting a folder deletes its files, in storage too).
3. Upload a file into a folder; list a folder's files with name, size and upload date.
4. A details page with a download button.
5. **Share links**: generate a link to a folder that works without logging in, and expires after a chosen time (store a random token and an expiry date).

## Stretch goals

- Drag-and-drop uploads with progress bars (a little client-side JavaScript with `fetch` and `FormData`).
- Image thumbnails.
- Virus scanning or type sniffing on upload.

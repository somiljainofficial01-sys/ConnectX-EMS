# 🚀 InfinityFree Live Deployment Guide - ConnectX EMS

Your application has been configured directly with your live InfinityFree MySQL database:
- **Database Host**: `sql109.infinityfree.com`
- **Database Name**: `if0_43223283_EMS`
- **Database User**: `if0_43223283`
- **Port**: `3306`

All static demo credentials have been completely removed from the login screen and authentication pipeline. The app now authenticates directly against your live database.

---

## 📦 Ready-to-Upload Files

| File / Folder | Path | Description |
| :--- | :--- | :--- |
| **`infinityfree_deploy.zip`** | Root & subfolder | Complete 1.5 MB ZIP bundle ready to upload and extract in `htdocs`. |
| **`database_infinityfree.sql`** | Root & subfolder | 40 KB SQL file to import into your `if0_43223283_EMS` database via phpMyAdmin. |
| **`infinityfree_htdocs/`** | `Elexoplus-EMS-main/infinityfree_htdocs` | Unpacked folder if uploading via FTP (FileZilla). |

---

## 🔑 Registered Accounts (in `database_infinityfree.sql`)

Once you import `database_infinityfree.sql`, the following accounts will be in your live database with password **`ConnectX@123`**:

| Role | Email |
| :--- | :--- |
| **Administrator** | `admin@connectx.com` |
| **HR Manager** | `sakshi@connectx.com` |
| **Area Sales Manager (ASM)** | `gaurav@connectx.com` |
| **Sales Executive** | `nisha.se@connectx.com` |
| **Sales Executive** | `niyati.se@connectx.com` |

---

## 🛠️ Final 2 Steps to Go Live

### Step 1: Import Database in phpMyAdmin

1. Log in to your [InfinityFree Client Area](https://dash.infinityfree.com/) and open **vPanel (Control Panel)**.
2. In the Databases section, click **phpMyAdmin** next to your database: `if0_43223283_EMS`.
3. In phpMyAdmin, click `if0_43223283_EMS` on the left panel.
4. Click the **Import** tab at the top.
5. Choose [`database_infinityfree.sql`](file:///d:/Web/Elexoplus-EMS-main/database_infinityfree.sql) and click **Import** (or **Go**).
   *(This creates all 15 tables, roles, and initial users in seconds).*

---

### Step 2: Upload Files to `htdocs`

#### Option A: Via Online File Manager (Recommended)
1. In the InfinityFree Client Area, click **File Manager**.
2. Navigate into the **`htdocs`** folder.
3. If there are default files (e.g. `index2.html`), delete them.
4. Upload **`infinityfree_deploy.zip`** directly into `htdocs`.
5. Right-click `infinityfree_deploy.zip` and select **Extract** (Unzip).
6. Delete the `.zip` file once extracted.

#### Option B: Via FTP (FileZilla)
- **Host**: `ftpupload.net`
- **Username**: `if0_43223283`
- **Password**: `whx7fd8cP7`
- **Port**: `21`
- Upload everything inside `infinityfree_htdocs/` into `/htdocs`.

---

## 🌐 Verify Your Live Site

1. Open your live domain in your browser:
   ```text
   https://<your-subdomain>.infinityfreeapp.com
   ```
2. Check backend health:
   ```text
   https://<your-subdomain>.infinityfreeapp.com/api/health
   ```
   *(Expected response: `{"success": true, "data": {"status": "healthy", ...}}`)*
3. Sign in on the redesigned login screen with:
   - Email: `admin@connectx.com`
   - Password: `ConnectX@123`

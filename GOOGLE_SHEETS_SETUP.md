# Google Sheets Setup Guide (Both Forms)

This project saves both website forms (**Business Enquiry** and **Join Our Network**) into two separate tabs inside the Google Sheet (`1z3DSd5inuLNYTEfvaueYwkXn1I66x8JGgio3VXTz0-c`):

1. **`Business Enquiries` (`gid=0`)** — `Submission ID` (`BUS-0001`), `Submitted At (IST)`, `Full Name`, `Email Address`, `Phone Number`, `Company / Firm Name`, `Service Required`, `Message`, `Status`
2. **`Network Applications` (`gid=1001`)** — `Submission ID` (`NET-0001`), `Submitted At (IST)`, `Full Name`, `Email Address`, `Phone Number`, `Qualification`, `Community / Program`, `Message`, `Status`

## Step-by-Step Setup

1. **Create a Google Sheet**
   - Go to [Google Sheets](https://sheets.google.com) and create a new blank spreadsheet (e.g. `Visionary Women Form Submissions`).

2. **Open Apps Script**
   - In the Google Sheet menu, click **Extensions → Apps Script**.
   - Delete any existing code in `Code.gs`.
   - Copy the entire contents of `google-apps-script/Code.gs` from this project and paste it into the Apps Script editor.
   - Click **Save** (`Ctrl+S`).

3. **Initialize Both Tabs (Optional)**
   - In the Apps Script toolbar, select `setupSheets` from the function dropdown and click **Run**.
   - Grant permissions when prompted (Click *Review Permissions → Advanced → Go to ... (unsafe) → Allow*).
   - Both `Business Enquiries` and `Network Applications` tabs will be created with styled headers, frozen top row, and filters. (Even if you skip this step, they are created automatically on the first submission.)

4. **Deploy as Web App**
   - Click **Deploy → New deployment**.
   - Click the gear icon next to *Select type* and choose **Web app**.
   - Set **Execute as**: `Me`.
   - Set **Who has access**: `Anyone`.
   - Click **Deploy**, authorize if asked, and copy the **Web app URL** (ends with `/exec`).

5. **Add the URL to Your Website**
   - Create a `.env` file in the project root (you can copy `.env.example`):
     ```env
     VITE_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_ACTUAL_ID/exec
     ```
   - Restart `npm run dev` (or rebuild with `npm run build` before deploying).

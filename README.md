# Email Filtering Bot

This Node.js application automates the process of filtering important emails from your Gmail inbox, sending notifications to a Discord channel, and logging them in a Google Sheet.

## Features

- **Gmail Integration**: Fetches unread emails from your inbox.
- **Keyword Filtering**: Filters emails based on specific keywords related to job opportunities and networking (e.g., "job", "offer", "linkedin", "connect").
- **Discord Notifications**: Sends a formatted message to a specified Discord channel for every important email found.
- **Google Sheets Logging**: Saves details (Date, Sender, Subject, ID) of important emails to a Google Sheet to prevent duplicate notifications.
- **Duplicate Prevention**: Checks the Google Sheet to ensure the same email is not processed twice.

## Prerequisites

Before running this project, ensure you have the following:

- **Node.js**: Installed on your machine.
- **Google Cloud Project**:
  - Enabled **Gmail API**.
  - Enabled **Google Sheets API**.
  - Created OAuth 2.0 Client credentials and downloaded the `credentials.json` file.
- **Discord Bot**:
  - Created a bot on the [Discord Developer Portal](https://discord.com/developers/applications).
  - Added the bot to your server.
  - Obtained the **Bot Token** and **Channel ID**.

## Installation

1.  Clone the repository:

    ```bash
    git clone <repository-url>
    cd email-filtering-bot
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

## Configuration

1.  **Google Credentials**:
    - Place your downloaded `credentials.json` file in the root directory of the project.

2.  **Environment Variables**:
    - Create a `.env` file in the root directory.
    - Add the following variables:

    ```env
    DISCORD_TOKEN=your_discord_bot_token
    CLIENT_ID=your_discord_client_id
    CHANNEL_ID=your_discord_channel_id
    SPREADSHEET_ID=your_google_sheet_id
    ```

3.  **Google Sheet Setup**:
    - Create a new Google Sheet.
    - Note the **Spreadsheet ID** from the URL (e.g., `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`).
    - Ensure the sheet has a tab named `Emails`.
    - (Optional) Add headers to the first row: `Date`, `From`, `Subject`, `ID`.

## Usage

1.  Start the application:

    ```bash
    node index.js
    ```

2.  **First Run Authorization**:
    - On the first run, the terminal will prompt you to authorize the application by visiting a URL.
    - Follow the link, sign in with your Google account, and grant the necessary permissions.
    - A `token.json` file will be generated automatically to store your session.

3.  **Operation**:
    - The bot will log in to Discord.
    - It will fetch unread emails from your Gmail.
    - It will filter them based on the keywords defined in `filter.js`.
    - New important emails will be sent to your Discord channel and saved to the Google Sheet.

## Customization

- **Keywords**: You can modify the filtering keywords in `filter.js` to suit your needs.
  ```javascript
  const IMPORTANT_KEYWORDS = [
    "connect",
    "linkedin",
    "job",
    "opportunity",
    // Add your own keywords here
  ];
  ```

## Dependencies

- `discord.js`: interacting with the Discord API.
- `googleapis`: interacting with Gmail and Google Sheets APIs.
- `dotenv`: managing environment variables.
- `@google-cloud/local-auth`: handling local authentication for Google APIs.

## License

This project is licensed under the ISC License.

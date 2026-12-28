# EmailJS automatic reply setup

The portfolio's **Let's Talk** form sends the visitor's contact message through EmailJS. An **automatic acknowledgement email to the visitor** must be configured inside your own EmailJS dashboard using **Linked Template**; website code cannot enable this account setting.

## Steps
1. Sign in at https://dashboard.emailjs.com/admin/templates .
2. Create a new email template (choose **Auto-Reply** or create a plain text template).
3. Set **To Email** to `{{email}}`. Set Reply-To to your address in the EmailJS dashboard, not in public source code.
4. Example subject: `Thanks for contacting Mugesh, {{name}}`.
5. Example body:
   `Hi {{name}},\n\nThanks for reaching out about {{title}}. I've received your message and will reply as soon as possible.\n\n— Mugesh Prithiv.J`
6. Save the new template.
7. Open the existing primary contact template, select **Auto-Reply** or **Linked Template**, link the new acknowledgement template, and save.
8. Submit one real test enquiry from the published website using an email account you can check. Confirm you receive the original enquiry in your inbox and the sender receives the acknowledgement.
9. Review EmailJS Email History for any rejected or undelivered messages.

The website now provides `from_name`, `reply_to`, `subject`, `message`, `name`, `email`, and `title` variables. The primary template can continue using its existing variables.

**Security:** Never place your EmailJS account password, Gmail password, private API key, or SMTP password in GitHub, a website file, environment variables prefixed `VITE_`, or an issue. Rotate any password that has been shared in a conversation. Browser-visible EmailJS public identifiers are not the same as account credentials.

EmailJS documentation: https://www.emailjs.com/docs/user-guide/auto-reply/

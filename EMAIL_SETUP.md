# Email Verification Setup Guide

## Quick Setup

### 1. Configure Email Settings

Edit your `backend/.env` file and add:

```env
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"
FRONTEND_URL="http://localhost:5173"
```

### 2. For Gmail Users

**Step 1: Enable 2-Factor Authentication**
1. Go to https://myaccount.google.com/security
2. Click on "2-Step Verification"
3. Follow the setup instructions

**Step 2: Generate App Password**
1. Go to https://myaccount.google.com/apppasswords
2. Select "Mail" and "Other (Custom name)"
3. Name it "KIMANGA App"
4. Copy the 16-character password
5. Use this password in `EMAIL_PASSWORD`

### 3. Test Email Sending

Register a new account and check your email for the verification link.

## Email Flow

### Registration
```
User registers → Email sent with verification link
```

### Email Content
- **Subject:** "Verify Your Email Address"
- **Content:** Welcome message with verification button
- **Link:** `http://localhost:5173/verify-email?token=xxx`
- **Expiry:** 24 hours

### Verification
```
User clicks link → Token validated → Email marked verified → Redirect to login
```

## For Other Email Providers

### Gmail
```env
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
```

### Outlook/Hotmail
```env
EMAIL_HOST="smtp-mail.outlook.com"
EMAIL_PORT="587"
```

### Yahoo
```env
EMAIL_HOST="smtp.mail.yahoo.com"
EMAIL_PORT="587"
```

### Custom SMTP
```env
EMAIL_HOST="smtp.yourdomain.com"
EMAIL_PORT="587"
EMAIL_USER="noreply@yourdomain.com"
EMAIL_PASSWORD="your-smtp-password"
```

## Troubleshooting

### Email Not Sending
1. Check console logs for email errors
2. Verify SMTP credentials are correct
3. Ensure 2FA and App Password are set up (for Gmail)
4. Check spam folder

### Invalid Token
1. Link may have expired (24 hours)
2. User may have already verified
3. Token may be malformed

### User Can't Receive Email
1. Check email address is correct
2. Check spam/junk folder
3. Verify SMTP server is accessible
4. Check email service quotas

## Production Considerations

### Use a Transactional Email Service
For production, consider using:
- **SendGrid** - 100 emails/day free
- **Mailgun** - 5,000 emails/month free
- **AWS SES** - Pay per email, very cheap
- **Postmark** - Reliable transactional emails

### Example: SendGrid Setup
```env
EMAIL_HOST="smtp.sendgrid.net"
EMAIL_PORT="587"
EMAIL_USER="apikey"
EMAIL_PASSWORD="your-sendgrid-api-key"
```

### Security
- Never commit `.env` files to git
- Use different credentials for dev/production
- Rotate API keys regularly
- Monitor email sending quotas

## Optional Enhancements

### Enforce Email Verification
To require email verification before login, add to `login` function:

```typescript
if (!user.emailVerified) {
  return res.status(403).json({ 
    error: 'Please verify your email before logging in' 
  });
}
```

### Resend Verification Email
Add an endpoint to resend verification emails:

```typescript
export const resendVerification = async (req: Request, res: Response) => {
  const { email } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  
  if (!user || user.emailVerified) {
    return res.status(400).json({ error: 'Invalid request' });
  }
  
  await sendVerificationEmail(user.email, user.name, user.verificationToken!);
  return res.json({ message: 'Verification email sent' });
};
```

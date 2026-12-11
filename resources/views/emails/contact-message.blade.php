<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>New Portfolio Inquiry</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #080807; color: #f5f1e8; padding: 24px;">
    <div style="max-width: 600px; margin: 0 auto; border: 1px solid #302a1e; border-radius: 10px; background-color: #12110e; padding: 24px;">
        <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #d9b36f;">
            MDL Portfolio · New Inquiry
        </p>
        <h2 style="margin: 0 0 20px; font-size: 20px; color: #f5f1e8;">
            {{ $contactMessage->subject }}
        </h2>

        <p style="margin: 0 0 8px; font-size: 14px;"><strong>Name:</strong> {{ $contactMessage->full_name }}</p>
        <p style="margin: 0 0 8px; font-size: 14px;"><strong>Email:</strong> {{ $contactMessage->email }}</p>
        <p style="margin: 0 0 16px; font-size: 14px;"><strong>Project Type:</strong> {{ $contactMessage->project_type }}</p>

        <div style="border-top: 1px solid #302a1e; padding-top: 16px; font-size: 14px; line-height: 1.6; white-space: pre-line;">
            {{ $contactMessage->project_details }}
        </div>
    </div>
</body>
</html>

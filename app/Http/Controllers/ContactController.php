<?php

namespace App\Http\Controllers;

use App\Http\Requests\ContactSubmissionRequest;
use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class ContactController extends Controller
{
    public function store(ContactSubmissionRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $contactMessage = ContactMessage::create([
            'full_name' => trim($validated['full_name']),
            'email' => trim($validated['email']),
            'subject' => trim($validated['subject']),
            'project_type' => $validated['project_type'],
            'project_details' => trim($validated['project_details']),
            'ip_address' => $request->ip(),
            'user_agent' => mb_substr((string) $request->userAgent(), 0, 512),
        ]);

        try {
            Mail::to('michaeld000021@gmail.com')->send(new ContactMessageReceived($contactMessage));
            $contactMessage->forceFill(['mailed_at' => now()])->save();
        } catch (Throwable $exception) {
            // Inquiry is safely persisted in MySQL; log mail transport failure without blocking the user
            Log::warning('Portfolio contact email delivery failed.', [
                'contact_message_id' => $contactMessage->id,
                'error' => $exception->getMessage(),
            ]);
        }

        return response()->json([
            'status' => 'ok',
            'message' => "Thank you! Your message has been sent. I'll get back to you soon.",
        ], 201);
    }
}

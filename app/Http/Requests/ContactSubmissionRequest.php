<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ContactSubmissionRequest extends FormRequest
{
    public const PROJECT_TYPES = [
        'Website Design & Development',
        'Custom Web Application',
        'System Development',
        'Funnels & Automation',
        'UI/UX & Graphic Design',
        'Other',
    ];

    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'string', 'email:rfc', 'max:180'],
            'subject' => ['required', 'string', 'min:2', 'max:180'],
            'project_type' => ['required', 'string', Rule::in(self::PROJECT_TYPES)],
            'project_details' => ['required', 'string', 'min:10', 'max:4000'],
            // Honeypot field for basic spam protection
            'website' => ['nullable', 'string', 'max:0'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'full_name.required' => 'Please enter your full name.',
            'email.required' => 'Please enter your email address.',
            'email.email' => 'Please enter a valid email address (e.g. you@example.com).',
            'subject.required' => 'Please enter a subject for your inquiry.',
            'project_type.required' => 'Please select a project type.',
            'project_type.in' => 'Please select a valid project type from the list.',
            'project_details.required' => 'Please share a brief overview of your project.',
            'project_details.min' => 'Please provide at least 10 characters about your project.',
            'website.max' => 'Spam detection triggered. Please leave the hidden field empty.',
        ];
    }
}

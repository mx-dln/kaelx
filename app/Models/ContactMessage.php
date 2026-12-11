<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactMessage extends Model
{
    protected $fillable = [
        'full_name',
        'email',
        'subject',
        'project_type',
        'project_details',
        'ip_address',
        'user_agent',
        'mailed_at',
    ];

    protected function casts(): array
    {
        return [
            'mailed_at' => 'datetime',
        ];
    }
}

<?php

namespace App\Http\Controllers\Api;

use App\Models\Project;
use App\Models\Service;
use App\Models\Contact;
use Illuminate\Http\JsonResponse;

class DashboardController extends BaseController
{
    public function index(): JsonResponse
    {
        $stats = [
            'total_projects' => Project::count(),
            'total_services' => Service::count(),
            'unread_messages' => Contact::where('is_read', false)->count(),
            'total_messages' => Contact::count(),
        ];

        $recent_messages = Contact::orderBy('created_at', 'desc')->take(5)->get();

        return $this->sendResponse([
            'stats' => $stats,
            'recent_messages' => $recent_messages
        ], 'Dashboard data retrieved successfully.');
    }
}

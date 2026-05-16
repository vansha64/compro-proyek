<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\BaseController;
use Illuminate\Http\JsonResponse;

class HealthCheckController extends BaseController
{
    public function index(): JsonResponse
    {
        return $this->sendResponse(
            ['status' => 'online'],
            'API is running smoothly'
        );
    }
}

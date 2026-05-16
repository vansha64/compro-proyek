<?php

namespace App\Http\Controllers\Api;

use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ServiceController extends BaseController
{
    public function index(): JsonResponse
    {
        $services = Service::all();
        return $this->sendResponse($services, 'Services retrieved successfully.');
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required',
            'icon' => 'nullable|string',
        ]);

        $service = Service::create($request->all());
        return $this->sendResponse($service, 'Service created successfully.', 201);
    }

    public function show($id): JsonResponse
    {
        $service = Service::find($id);

        if (!$service) {
            return $this->sendError('Service not found.');
        }

        return $this->sendResponse($service, 'Service retrieved successfully.');
    }

    public function update(Request $request, $id): JsonResponse
    {
        $service = Service::find($id);

        if (!$service) {
            return $this->sendError('Service not found.');
        }

        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required',
        ]);

        $service->update($request->all());
        return $this->sendResponse($service, 'Service updated successfully.');
    }

    public function destroy($id): JsonResponse
    {
        $service = Service::find($id);

        if (!$service) {
            return $this->sendError('Service not found.');
        }

        $service->delete();
        return $this->sendResponse([], 'Service deleted successfully.');
    }
}

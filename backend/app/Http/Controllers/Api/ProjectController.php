<?php

namespace App\Http\Controllers\Api;

use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class ProjectController extends BaseController
{
    public function index(): JsonResponse
    {
        $projects = Project::orderBy('created_at', 'desc')->get();
        return $this->sendResponse($projects, 'Projects retrieved successfully.');
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string',
            'status' => 'required|string',
            'description' => 'nullable|string',
            'image_file' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $data = $request->all();

        if ($request->hasFile('image_file')) {
            $path = $request->file('image_file')->store('projects', 'public');
            $data['image'] = asset('storage/' . $path);
        }

        $project = Project::create($data);
        return $this->sendResponse($project, 'Project created successfully.', 201);
    }

    public function show($id): JsonResponse
    {
        $project = Project::find($id);

        if (!$project) {
            return $this->sendError('Project not found.');
        }

        return $this->sendResponse($project, 'Project retrieved successfully.');
    }

    public function update(Request $request, $id): JsonResponse
    {
        $project = Project::find($id);

        if (!$project) {
            return $this->sendError('Project not found.');
        }

        $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string',
            'status' => 'required|string',
        ]);

        $data = $request->all();

        if ($request->hasFile('image_file')) {
            // Delete old image if it exists
            if ($project->image) {
                $oldPath = str_replace(asset('storage/'), '', $project->image);
                Storage::disk('public')->delete($oldPath);
            }

            $path = $request->file('image_file')->store('projects', 'public');
            $data['image'] = asset('storage/' . $path);
        }

        $project->update($data);
        return $this->sendResponse($project, 'Project updated successfully.');
    }

    public function destroy($id): JsonResponse
    {
        $project = Project::find($id);

        if (!$project) {
            return $this->sendError('Project not found.');
        }

        if ($project->image) {
            $oldPath = str_replace(asset('storage/'), '', $project->image);
            Storage::disk('public')->delete($oldPath);
        }

        $project->delete();
        return $this->sendResponse([], 'Project deleted successfully.');
    }
}

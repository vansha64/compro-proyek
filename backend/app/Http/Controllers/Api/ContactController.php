<?php

namespace App\Http\Controllers\Api;

use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\JsonResponse;

class ContactController extends BaseController
{
    public function index(): JsonResponse
    {
        $messages = Contact::latest()->get();
        return $this->sendResponse($messages, 'Contact messages retrieved successfully.');
    }

    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        if ($validator->fails()) {
            return $this->sendError('Validation Error.', $validator->errors()->all());
        }

        $contact = Contact::create($request->all());

        return $this->sendResponse($contact, 'Message sent successfully.');
    }

    public function show($id): JsonResponse
    {
        $contact = Contact::find($id);

        if (is_null($contact)) {
            return $this->sendError('Message not found.');
        }

        $contact->update(['is_read' => true]);

        return $this->sendResponse($contact, 'Message retrieved successfully.');
    }

    public function destroy($id): JsonResponse
    {
        $contact = Contact::find($id);

        if (is_null($contact)) {
            return $this->sendError('Message not found.');
        }

        $contact->delete();

        return $this->sendResponse([], 'Message deleted successfully.');
    }
}

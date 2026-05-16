<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('projects', function (Blueprint $col) {
            $col->id();
            $col->string('title');
            $col->string('category');
            $col->string('status');
            $col->text('description')->nullable();
            $col->string('image')->nullable();
            $col->date('date')->nullable();
            $col->timestamps();
        });

        Schema::create('services', function (Blueprint $col) {
            $col->id();
            $col->string('title');
            $col->text('description')->nullable();
            $col->string('icon')->nullable();
            $col->timestamps();
        });

        Schema::create('blogs', function (Blueprint $col) {
            $col->id();
            $col->string('title');
            $col->string('slug')->unique();
            $col->text('content');
            $col->string('image')->nullable();
            $col->string('status')->default('draft');
            $col->foreignId('author_id')->constrained('users')->onDelete('cascade');
            $col->timestamps();
        });

        Schema::create('teams', function (Blueprint $col) {
            $col->id();
            $col->string('name');
            $col->string('position');
            $col->string('image')->nullable();
            $col->text('bio')->nullable();
            $col->timestamps();
        });

        Schema::create('contacts', function (Blueprint $col) {
            $col->id();
            $col->string('name');
            $col->string('email');
            $col->string('subject');
            $col->text('message');
            $col->boolean('is_read')->default(false);
            $col->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('projects');
        Schema::dropIfExists('services');
        Schema::dropIfExists('blogs');
        Schema::dropIfExists('teams');
        Schema::dropIfExists('contacts');
    }
};

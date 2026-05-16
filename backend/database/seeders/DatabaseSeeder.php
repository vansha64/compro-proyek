<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Project;
use App\Models\Service;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        // Admin User
        User::create([
            'name' => 'Admin Construction',
            'email' => 'admin@construction.com',
            'password' => Hash::make('password123'),
        ]);

        // Projects
        Project::create([
            'title' => 'Skyline Residence',
            'category' => 'Residential',
            'status' => 'Completed',
            'description' => 'A premium residential complex with sustainable design and modern amenities.',
            'image' => 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=2070',
            'date' => '2025-01-15'
        ]);

        Project::create([
            'title' => 'Modern Industrial Park',
            'category' => 'Industrial',
            'status' => 'Ongoing',
            'description' => 'State-of-the-art industrial facility designed for maximum efficiency.',
            'image' => 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=2070',
            'date' => '2025-03-20'
        ]);

        Project::create([
            'title' => 'Elite Corporate Center',
            'category' => 'Commercial',
            'status' => 'Completed',
            'description' => 'High-tech office space for leading global enterprises.',
            'image' => 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=2070',
            'date' => '2024-11-10'
        ]);

        // Services
        Service::create([
            'title' => 'General Construction',
            'description' => 'Complete building solutions from foundation to finishing for commercial and residential sectors.',
            'icon' => 'Building2'
        ]);

        Service::create([
            'title' => 'Architectural Design',
            'description' => 'Modern and functional designs tailored to your vision and environmental sustainability.',
            'icon' => 'Layout'
        ]);

        Service::create([
            'title' => 'Industrial Projects',
            'description' => 'Specialized construction for factories, warehouses, and industrial infrastructure.',
            'icon' => 'HardHat'
        ]);
    }
}

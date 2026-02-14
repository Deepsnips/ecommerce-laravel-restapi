<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Admin
        \App\Models\User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => bcrypt('password'),
            'role' => 'admin',
        ]);

        // Customer
        \App\Models\User::factory()->create([
            'name' => 'Customer User',
            'email' => 'customer@example.com',
            'password' => bcrypt('password'),
            'role' => 'customer',
        ]);

        // Categories
        \App\Models\Category::create(['name' => 'Electronics', 'slug' => 'electronics']);
        \App\Models\Category::create(['name' => 'Clothing', 'slug' => 'clothing']);
        \App\Models\Category::create(['name' => 'Books', 'slug' => 'books']);
    }
}

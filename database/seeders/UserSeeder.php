<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::query()->updateOrCreate(
            ['email' => 'sploitspace@gmail.com'],
            [
                'name' => 'Erza Si Admin Roti Ma',
                'password' => 'password123',
                'role' => 'admin',
                'email_verified_at' => now(),
            ]
        );

        User::query()->updateOrCreate(
            ['email' => 'erzasyahrilpandera@gmail.com'],
            [
                'name' => 'Pembeli Test',
                'password' => 'password123',
                'role' => 'customer',
                'email_verified_at' => now(),
            ]
        );
    }
}

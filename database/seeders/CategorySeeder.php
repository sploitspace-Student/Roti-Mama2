<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admin = User::query()->where('role', 'admin')->firstOrFail();

        $categories = ['Roti Manis', 'Roti Gurih', 'Roti Tawar', 'Pastry'];

        foreach ($categories as $categorys) {
            Category::query()->updateOrCreate(
                ['slug' => Str::slug($categorys)],
                [
                    'user_id' => $admin->id,
                    'name' => $categorys,
                ],
            );
        }  
    }
}

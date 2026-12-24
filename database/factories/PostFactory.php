<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Post>
 */
class PostFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'category_id' => Category::factory(),
            'name' => 'Roti'.ucwords(fake()->words(2, true)),
            'price' => fake()->numberBetween(8, 25) * 1000,
            'description' => fake()->sentence(12),
            'weight' => fake()->randomElement(['100 gr', '115 gr', '150 gr', '340 gr']),
            'baked_at' => fake()->randomElement(['06:30 & 14:00', '08:00 & 13:30', '09:30 & 15:30']),
            'badge' => fake()->optional()->randomElement(['Terlaris', 'Menu Baru', 'Favorit', 'Batch Terbatas']),
            'image' => fake()->randomElement([
                '/images/bakery/roti-cokelat.jpg',
                '/images/bakery/roti-keju.jpg',
                '/images/bakery/roti-tawar.jpg',
                '/images/bakery/roti-sobek.jpg',
                '/images/bakery/roti-abon.jpg',
                '/images/bakery/roti-cokelat.jpg',
                '/images/bakery/croissant-pastry.jpg',
            ]),
            'is_available' => fake()->boolean(85),
        ];
    }
}

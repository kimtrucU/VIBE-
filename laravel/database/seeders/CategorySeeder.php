<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Áo Thun',      'slug' => 'tee-shirt',       'sort_order' => 1],
            ['name' => 'Loungewear',   'slug' => 'loungewear',      'sort_order' => 2],
            ['name' => 'Quần Ngắn',    'slug' => 'shorts',          'sort_order' => 3],
            ['name' => 'Áo Khoác Nỉ', 'slug' => 'sweatshirt',      'sort_order' => 4],
            ['name' => 'Quần Dài',     'slug' => 'bottoms',         'sort_order' => 5],
            ['name' => 'Bomber',       'slug' => 'bomber',          'sort_order' => 6],
            ['name' => 'Áo Vest',      'slug' => 'blazer',          'sort_order' => 7],
            ['name' => 'Áo Len',       'slug' => 'knit',            'sort_order' => 8],
            ['name' => 'Sơ Mi',        'slug' => 'so-mi',           'sort_order' => 9],
            ['name' => 'Robe Coat',    'slug' => 'robe-coat',       'sort_order' => 10],
            ['name' => 'Whenever Active', 'slug' => 'whenever-active', 'sort_order' => 11],
            ['name' => 'Phụ Kiện',     'slug' => 'accessories',     'sort_order' => 12],
            ['name' => 'Handmade',     'slug' => 'handmade',        'sort_order' => 13],
            ['name' => 'Raw Denim',    'slug' => 'raw-denim',       'sort_order' => 14],
            ['name' => 'Cloudline',    'slug' => 'cloudline',       'sort_order' => 15],
        ];

        foreach ($categories as $cat) {
            Category::firstOrCreate(['slug' => $cat['slug']], $cat);
        }
    }
}

<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            // ---- ÁO THUN ----
            [
                'category_slug'   => 'tee-shirt',
                'name'            => 'Whenever Classic Tee',
                'slug'            => 'whenever-classic-tee',
                'description'     => 'Áo thun classic với chất liệu cotton 100% cao cấp, form dáng unisex thoải mái. Logo Whenever thêu tỉ mỉ. Phù hợp mọi hoàn cảnh, từ đi học đến dạo phố.',
                'care_instructions' => 'Giặt máy 30°C. Không sấy. Ủi nhiệt độ thấp.',
                'price'           => 350000,
                'original_price'  => 450000,
                'sizes'           => ['S','M','L','XL','2XL'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/122a4156-5252-4885-9ef5-0fa69621e55f_7ac97994a4194d8fba69d9cf9caee5d2_master.jpg','https://cdn.hstatic.net/products/200001023102/eb949095-5ee4-4655-80e9-c7a2afcf65be_fbfdbec847de47d6a54ef7f308c002b2_master.jpg'],
                'stock'           => 50,
                'is_featured'     => true,
                'is_new_arrival'  => false,
                'is_best_seller'  => true,
            ],
            [
                'category_slug'   => 'tee-shirt',
                'name'            => 'Whenever Oversized Tee',
                'slug'            => 'whenever-oversized-tee',
                'description'     => 'Áo thun oversized với phom rộng trendy. Cotton 100%, dày dặn, không bị mỏng khi giặt nhiều lần. Available in nhiều màu sắc.',
                'care_instructions' => 'Giặt máy 30°C. Phơi bóng.',
                'price'           => 390000,
                'original_price'  => null,
                'sizes'           => ['S','M','L','XL','2XL'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/9747d756-9e93-4cf9-a9b7-51eb8853ca9f_cd9db265c4ee43ffa746883de5e85887_master.jpg','https://cdn.hstatic.net/products/200001023102/b0cb8eaf-a8a5-4a46-a0d2-66ae3a21a81f_c0555f724ac9437abd16e1306d128825_master.jpg'],
                'stock'           => 40,
                'is_featured'     => false,
                'is_new_arrival'  => true,
                'is_best_seller'  => false,
            ],

            // ---- LOUNGEWEAR ----
            [
                'category_slug'   => 'loungewear',
                'name'            => 'Loungewear Set Premium',
                'slug'            => 'loungewear-set-premium',
                'description'     => 'Bộ loungewear 2 món: áo + quần dài. Chất liệu modal cao cấp, mềm mại và thoáng khí. Phù hợp mặc ở nhà và dạo phố casual.',
                'care_instructions' => 'Giặt tay. Không vắt mạnh. Phơi phẳng.',
                'price'           => 890000,
                'original_price'  => 1100000,
                'sizes'           => ['XS','S','M','L','XL'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/fe498875-b9ad-464b-9290-8447b1fe9623_9c35ba22f4014dd09cf24660db2602a8_master.jpg','https://cdn.hstatic.net/products/200001023102/59e7e761-c8e2-4570-aa71-d9138ceb5526_99424c6a052746418a5c6092a75391e9_master.jpg'],
                'stock'           => 20,
                'is_featured'     => true,
                'is_new_arrival'  => false,
                'is_best_seller'  => true,
            ],

            // ---- SHORTS ----
            [
                'category_slug'   => 'shorts',
                'name'            => 'Raw Denim Shorts',
                'slug'            => 'raw-denim-shorts',
                'description'     => 'Quần short raw denim nguyên bản, chưa qua xử lý hóa chất. Vải denim Nhật 12oz, màu sắc sẽ fade tự nhiên theo thời gian — mỗi chiếc là unique.',
                'care_instructions' => 'Giặt ít lần. Để fade tự nhiên. Không dùng nước nóng.',
                'price'           => 520000,
                'original_price'  => null,
                'sizes'           => ['28','30','32','34'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/whenever8304_9cb34536b5af4ff785494b2e3ae4e137_master.jpg','https://cdn.hstatic.net/products/200001023102/02746b6b-6b2f-401c-88de-692334ba5c3e_1db6c8cefb1d4d04a120b4cbb85f9bfc_master.jpg'],
                'stock'           => 15,
                'is_featured'     => false,
                'is_new_arrival'  => true,
                'is_best_seller'  => false,
            ],

            // ---- SWEATSHIRT ----
            [
                'category_slug'   => 'sweatshirt',
                'name'            => 'Whenever Origin Hoodie',
                'slug'            => 'whenever-origin-hoodie',
                'description'     => 'Hoodie với chất liệu French Terry dày dặn, form oversize trendy. Logo Whenever thêu tay tỉ mỉ tại ngực trái. Túi kangaroo rộng rãi.',
                'care_instructions' => 'Giặt tay hoặc giặt máy chế độ nhẹ. Phơi bóng.',
                'price'           => 750000,
                'original_price'  => null,
                'sizes'           => ['S','M','L','XL'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/9747d756-9e93-4cf9-a9b7-51eb8853ca9f_cd9db265c4ee43ffa746883de5e85887_master.jpg','https://cdn.hstatic.net/products/200001023102/b0cb8eaf-a8a5-4a46-a0d2-66ae3a21a81f_c0555f724ac9437abd16e1306d128825_master.jpg'],
                'stock'           => 30,
                'is_featured'     => true,
                'is_new_arrival'  => true,
                'is_best_seller'  => false,
            ],

            // ---- BOTTOMS ----
            [
                'category_slug'   => 'bottoms',
                'name'            => 'Cloudline Trackpant',
                'slug'            => 'cloudline-trackpant',
                'description'     => 'Quần track với công nghệ Cloudline – siêu nhẹ, co giãn 4 chiều. Phù hợp luyện tập thể thao lẫn street style. Có túi kéo khóa 2 bên.',
                'care_instructions' => 'Giặt máy 30°C. Phơi bóng.',
                'price'           => 680000,
                'original_price'  => null,
                'sizes'           => ['S','M','L','XL','2XL'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/122a4156-5252-4885-9ef5-0fa69621e55f_7ac97994a4194d8fba69d9cf9caee5d2_master.jpg','https://cdn.hstatic.net/products/200001023102/9747d756-9e93-4cf9-a9b7-51eb8853ca9f_cd9db265c4ee43ffa746883de5e85887_master.jpg'],
                'stock'           => 45,
                'is_featured'     => false,
                'is_new_arrival'  => true,
                'is_best_seller'  => false,
            ],

            // ---- BOMBER ----
            [
                'category_slug'   => 'bomber',
                'name'            => 'Whenever Bomber Jacket',
                'slug'            => 'whenever-bomber-jacket',
                'description'     => 'Áo bomber với chất liệu nylon cao cấp, lót bông ấm áp. Thiết kế tối giản, ribbing ở cổ, tay và gấu áo. Túi ngực và 2 túi bên có khóa kéo.',
                'care_instructions' => 'Giặt khô. Không giặt máy.',
                'price'           => 1200000,
                'original_price'  => 1500000,
                'sizes'           => ['S','M','L','XL'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/e0c9bebd-c009-4a93-8c1e-5cdaa7c713b4_4f9de1f454cb4cfbbc014245ab1e4c64_master.jpg','https://cdn.hstatic.net/products/200001023102/7ddf38e4-1af6-4ef6-aed8-e999980f03ca_2af7a973a4214291ba52f8066cdcf803_master.jpg'],
                'stock'           => 12,
                'is_featured'     => true,
                'is_new_arrival'  => false,
                'is_best_seller'  => true,
            ],

            // ---- BLAZER ----
            [
                'category_slug'   => 'blazer',
                'name'            => 'Whenever Blazer Structured',
                'slug'            => 'whenever-blazer-structured',
                'description'     => 'Blazer cấu trúc với đường may sắc nét. Vải tweed Italy nhập khẩu. 2 nút, ve áo notched lapel cổ điển. Phù hợp công sở và dự tiệc.',
                'care_instructions' => 'Giặt khô.',
                'price'           => 1350000,
                'original_price'  => null,
                'sizes'           => ['S','M','L','XL'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/7ddf38e4-1af6-4ef6-aed8-e999980f03ca_2af7a973a4214291ba52f8066cdcf803_master.jpg','https://cdn.hstatic.net/products/200001023102/122a4156-5252-4885-9ef5-0fa69621e55f_7ac97994a4194d8fba69d9cf9caee5d2_master.jpg'],
                'stock'           => 10,
                'is_featured'     => false,
                'is_new_arrival'  => true,
                'is_best_seller'  => false,
            ],

            // ---- KNIT ----
            [
                'category_slug'   => 'knit',
                'name'            => 'Whenever Knit Sweater',
                'slug'            => 'whenever-knit-sweater',
                'description'     => 'Áo len dệt với sợi merino wool Úc. Form boxy oversized, cổ tròn rộng. Texture đan chéo đặc trưng. Mặc cả 4 mùa, đặc biệt phù hợp thu đông.',
                'care_instructions' => 'Giặt tay với nước lạnh. Phơi phẳng ngang.',
                'price'           => 980000,
                'original_price'  => null,
                'sizes'           => ['S','M','L','XL'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/fe498875-b9ad-464b-9290-8447b1fe9623_9c35ba22f4014dd09cf24660db2602a8_master.jpg','https://cdn.hstatic.net/products/200001023102/whenever8304_9cb34536b5af4ff785494b2e3ae4e137_master.jpg'],
                'stock'           => 18,
                'is_featured'     => true,
                'is_new_arrival'  => true,
                'is_best_seller'  => false,
            ],

            // ---- SƠ MI ----
            [
                'category_slug'   => 'so-mi',
                'name'            => 'Whenever Sơ Mi Linen',
                'slug'            => 'whenever-so-mi-linen',
                'description'     => 'Sơ mi linen 100% tự nhiên, thoáng mát mùa hè. Kiểu dáng relaxed fit, có thể mặc thả ngoài quần. Form rộng thoải mái, không nhăn sau khi giặt.',
                'care_instructions' => 'Giặt máy chế độ linen. Ủi khi còn hơi ẩm.',
                'price'           => 590000,
                'original_price'  => 720000,
                'sizes'           => ['S','M','L','XL','2XL'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/e0c9bebd-c009-4a93-8c1e-5cdaa7c713b4_4f9de1f454cb4cfbbc014245ab1e4c64_master.jpg','https://cdn.hstatic.net/products/200001023102/122a4156-5252-4885-9ef5-0fa69621e55f_7ac97994a4194d8fba69d9cf9caee5d2_master.jpg'],
                'stock'           => 35,
                'is_featured'     => false,
                'is_new_arrival'  => false,
                'is_best_seller'  => true,
            ],

            // ---- ROBE COAT ----
            [
                'category_slug'   => 'robe-coat',
                'name'            => 'Whenever Robe Coat',
                'slug'            => 'whenever-robe-coat',
                'description'     => 'Áo robe coat dài, chất liệu wool-blend cao cấp. Phong cách editorial sang trọng. Belt thắt eo điều chỉnh được. Phù hợp styling trang trọng lẫn casual.',
                'care_instructions' => 'Giặt khô chuyên nghiệp.',
                'price'           => 1850000,
                'original_price'  => 2200000,
                'sizes'           => ['S','M','L','XL'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/59e7e761-c8e2-4570-aa71-d9138ceb5526_99424c6a052746418a5c6092a75391e9_master.jpg','https://cdn.hstatic.net/products/200001023102/02746b6b-6b2f-401c-88de-692334ba5c3e_1db6c8cefb1d4d04a120b4cbb85f9bfc_master.jpg'],
                'stock'           => 8,
                'is_featured'     => true,
                'is_new_arrival'  => false,
                'is_best_seller'  => true,
            ],

            // ---- WHENEVER ACTIVE ----
            [
                'category_slug'   => 'whenever-active',
                'name'            => 'Whenever Active Jogger',
                'slug'            => 'whenever-active-jogger',
                'description'     => 'Quần jogger performance moisture-wicking, cạp cao co giãn tối đa. Túi kéo khóa 2 bên, logo Whenever phản quang. Phù hợp gym và street style.',
                'care_instructions' => 'Giặt máy 30°C. Không dùng nước xả vải.',
                'price'           => 720000,
                'original_price'  => null,
                'sizes'           => ['S','M','L','XL','2XL'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/eb949095-5ee4-4655-80e9-c7a2afcf65be_fbfdbec847de47d6a54ef7f308c002b2_master.jpg','https://cdn.hstatic.net/products/200001023102/b0cb8eaf-a8a5-4a46-a0d2-66ae3a21a81f_c0555f724ac9437abd16e1306d128825_master.jpg'],
                'stock'           => 60,
                'is_featured'     => false,
                'is_new_arrival'  => true,
                'is_best_seller'  => false,
            ],

            // ---- PHỤ KIỆN ----
            [
                'category_slug'   => 'accessories',
                'name'            => 'Handmade Tote Bag',
                'slug'            => 'handmade-tote-bag',
                'description'     => 'Túi tote handmade canvas 14oz bền chắc. Quai da thật, logo Whenever dập nổi. Sức chứa lớn, có túi phụ bên trong. Phù hợp dùng hàng ngày.',
                'care_instructions' => 'Lau sạch bằng khăn ẩm.',
                'price'           => 320000,
                'original_price'  => null,
                'sizes'           => ['OneSize'],
                'images'          => ['https://cdn.hstatic.net/products/200001023102/eb949095-5ee4-4655-80e9-c7a2afcf65be_fbfdbec847de47d6a54ef7f308c002b2_master.jpg','https://cdn.hstatic.net/products/200001023102/e0c9bebd-c009-4a93-8c1e-5cdaa7c713b4_4f9de1f454cb4cfbbc014245ab1e4c64_master.jpg'],
                'stock'           => 40,
                'is_featured'     => false,
                'is_new_arrival'  => true,
                'is_best_seller'  => false,
            ],
        ];

        foreach ($products as $data) {
            $category = Category::where('slug', $data['category_slug'])->first();
            if (!$category) continue;

            unset($data['category_slug']);
            $data['category_id'] = $category->id;
            $data['is_active']   = true;

            Product::firstOrCreate(
                ['slug' => $data['slug']],
                $data
            );
        }
    }
}

<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BookSeeder extends Seeder
{
    public function run()
    {
        DB::table('books')->insert([
            ['title' => 'Bumi', 'author_id' => 1, 'genre' => 'Fantasi', 'price' => 80000],
            ['title' => 'Laskar Pelangi', 'author_id' => 2, 'genre' => 'Drama', 'price' => 75000],
            ['title' => 'Bumi Manusia', 'author_id' => 3, 'genre' => 'Sejarah', 'price' => 90000],
            ['title' => 'Supernova', 'author_id' => 4, 'genre' => 'Fiksi', 'price' => 85000],
            ['title' => 'Ayat-Ayat Cinta', 'author_id' => 5, 'genre' => 'Romantis', 'price' => 70000],
        ]);
    }
}

<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MainController extends Controller
{
    public function genres()
    {
        $genres = [
            ["id"=>1,"name"=>"Fiction","description"=>"Cerita fiksi"],
            ["id"=>2,"name"=>"Non-Fiction","description"=>"Kisah nyata"],
            ["id"=>3,"name"=>"Science","description"=>"Ilmu pengetahuan"],
            ["id"=>4,"name"=>"Fantasy","description"=>"Dunia imajinasi"],
            ["id"=>5,"name"=>"Horror","description"=>"Cerita seram"],
        ];

        return view('genres', compact('genres'));
    }

    public function authors()
    {
        $authors = [
            ["id"=>1,"name"=>"Andrea Hirata","country"=>"Indonesia"],
            ["id"=>2,"name"=>"Tere Liye","country"=>"Indonesia"],
            ["id"=>3,"name"=>"J.K Rowling","country"=>"UK"],
            ["id"=>4,"name"=>"Stephen King","country"=>"USA"],
            ["id"=>5,"name"=>"Agatha Christie","country"=>"UK"],
        ];

        return view('authors', compact('authors'));
    }
}
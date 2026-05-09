<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MainController;
use App\Http\Controllers\BookController;

Route::get('/books', [BookController::class, 'index']);
Route::get('/', [MainController::class, 'genres']);
Route::get('/authors', [MainController::class, 'authors']);


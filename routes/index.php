<?php
require_once "controllers/MainController.php";

$controller = new MainController();

$page = isset($_GET['page']) ? $_GET['page'] : 'genres';

if ($page == 'authors') {
    $controller->showAuthors();
} else {
    $controller->showGenres();
}
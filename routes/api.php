<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TodoController;

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('list-todo', [TodoController::class, 'index']);
Route::post('add-todo', [TodoController::class, 'store']);
Route::get('show-todo/{id}', [TodoController::class, 'show']);
Route::put('update-todo/{id}', [TodoController::class, 'update']);
Route::delete('delete-todo/{id}', [TodoController::class, 'destroy']);

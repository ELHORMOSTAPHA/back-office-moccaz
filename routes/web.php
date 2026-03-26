<?php

use App\Http\Controllers\Auth\LoginController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

// Route::inertia('/', 'welcome', [
//     'canRegister' => Features::enabled(Features::registration()),
// ])->name('home');

// Route::middleware(['auth', 'verified'])->group(function () {
//     Route::inertia('dashboard', 'dashboard')->name('dashboard');
// });
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/', function () {
    sleep(2);
    return inertia('welcome',[
        'name' => 'Mostafa',
        'age' => 30,
        'email' => 'mostafa@example.com'
    ]);
})->name('welcome');
Route::get('/products', function () {
    sleep(2);
    return inertia('products');
})->name('products');
Route::get('/clients', function () {
    sleep(2);
    return inertia('clients/index');
})->name('clients');
Route::get('/boutiques', function () {
    sleep(2);
    return inertia('boutiques');
})->name('boutiques');
Route::get('/announces', function () {
    sleep(2);
    return inertia('announces');
})->name('announces');
});

Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'create'])->name('login');
    Route::post('/login', [LoginController::class, 'store'])
        ->middleware('throttle:6,1')
        ->name('login.store');
});
Route::get('/calendar', function () {
    sleep(2);
    return inertia('calendar/index');
})->name('calendar');
// require __DIR__.'/settings.php';

# Laravel React Todo

A simple todo-list application built with Laravel 8 and React. Laravel serves the page and provides a JSON API; React renders the interface and calls that API. Todo records are stored in MySQL.

## Stack

- PHP `^7.3` or `^8.0`
- Laravel `^8.75`
- React and React DOM `17`
- Laravel Mix `6` / Webpack `5` for compiling the frontend
- MySQL

## How the project is set up

- The Laravel web route at `/` returns `resources/views/welcome.blade.php`, which provides the `#reactapp` mount point.
- `resources/js/app.js` loads the frontend bootstrap code and `resources/js/components/ReactApp.js`. React mounts into that page element.
- Laravel Mix is configured in `webpack.mix.js` to compile the React-enabled JavaScript bundle and Sass into `public/js` and `public/css`.
- `app/Models/Todo.php` and the database migrations define todo records. The API routes in `routes/api.php` provide list, create, show, update, and delete operations under `/api`.
- The React components use Axios to call the API. Bootstrap is included in the React app for styling.

## Requirements

Install the following before setting up the project:

- PHP and Composer
- Node.js and npm
- MySQL

Ensure PHP has the extensions required by Laravel and the MySQL PDO driver enabled.

## Install and run after cloning

Run these commands from the project directory.

1. Install PHP dependencies:

   ```sh
   composer install
   ```

2. Create your local environment file. On macOS/Linux:

   ```sh
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Configure the database in `.env`. Create a MySQL database first, then set the connection values to match your local setup. For example:

   ```dotenv
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=laravel
   DB_USERNAME=root
   DB_PASSWORD=
   ```

   Replace the database name, username, and password as needed.

4. Generate the application key and create the database tables:

   ```sh
   php artisan key:generate
   php artisan migrate
   ```

5. Install frontend dependencies and compile the React assets:

   ```sh
   npm install
   npm run dev
   ```

6. Start the Laravel development server:

   ```sh
   php artisan serve
   ```

   Open the URL printed by Artisan (typically `http://127.0.0.1:8000`).

Keep the frontend build command and Laravel server running in separate terminals while developing. Re-run `npm run dev` after frontend changes, or use `npm run watch` to rebuild assets when files change.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Compile frontend assets for development |
| `npm run watch` | Watch frontend files and rebuild on changes |
| `npm run prod` | Compile minified production assets |
| `php artisan migrate` | Apply pending database migrations |
| `vendor/bin/phpunit` | Run the PHP test suite |

## Todo API

The API is served by the same Laravel application:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/list-todo` | List todos |
| `POST` | `/api/add-todo` | Create a todo (`task`, optional `description`) |
| `GET` | `/api/show-todo/{id}` | Get one todo |
| `PUT` | `/api/update-todo/{id}` | Update a todo |
| `DELETE` | `/api/delete-todo/{id}` | Delete a todo |

New databases start empty; the project does not include todo seed data.

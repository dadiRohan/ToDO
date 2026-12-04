<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

class MakeTodoDescriptionNullable extends Migration
{
    public function up()
    {
        DB::statement('ALTER TABLE `todos` MODIFY `description` TEXT NULL');
    }

    public function down()
    {
        DB::statement('ALTER TABLE `todos` MODIFY `description` TEXT NOT NULL');
    }
}

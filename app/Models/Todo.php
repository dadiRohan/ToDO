<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Todo extends Model
{
    use HasFactory;

    protected $fillable = ['task', 'description'];

    protected $hidden = ['created_at', 'updated_at'];

    public function getRouteKeyName()
    {
        return 'id';
    }

    public function scopeSearch($query, $searchTerm)
    {
        return $query->where('task', 'like', '%' . $searchTerm . '%')
                     ->orWhere('description', 'like', '%' . $searchTerm . '%');
    }

    public function scopeSort($query, $sortBy, $sortOrder)
    {
        return $query->orderBy($sortBy, $sortOrder);
    }

    public function scopePaginateResults($query, $perPage)
    {
        return $query->paginate($perPage);
    }

    public function scopeFilter($query, $filters)
    {
        if (isset($filters['search'])) {
            $query->search($filters['search']);
        }

        if (isset($filters['sort_by']) && isset($filters['sort_order'])) {
            $query->sort($filters['sort_by'], $filters['sort_order']);
        }

        return $query;
    }

    public function scopeGetPaginatedResults($query, $filters, $perPage)
    {
        return $query->filter($filters)->paginateResults($perPage);
    }

    public function scopeGetAllResults($query, $filters)
    {
        return $query->filter($filters)->get();
    }

    public function scopeGetSingleResult($query, $id)
    {
        return $query->find($id);
    }

    public function scopeCreateNew($query, $data)
    {
        return $query->create($data);
    }

    public function scopeUpdateExisting($query, $id, $data)
    {
        $todo = $query->find($id);
        if ($todo) {
            $todo->update($data);
        }
        return $todo;
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\Todo;
use Illuminate\Http\Request;

class TodoController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $todo = Todo::getAllResults(request()->all());
        
        return response()->json([
            'data' => $todo,
            'message' => 'List fetched successfully.'
        ]);
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create(Request $request)
    {

    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'task'        => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        $todo = Todo::createNew($validated);

        return response()->json([
            'message' => 'Task created successfully.',
            'data'    => $todo,
        ], 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Todo  $todo
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $todo = Todo::getSingleResult($id);
        return response()->json([
            'message' => 'Task fetched successfully.',
            'data'    => $todo,
        ], 200);
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\Todo  $todo
     * @return \Illuminate\Http\Response
     */
    public function edit(Todo $todo)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Todo  $todo
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        $todo = Todo::getSingleResult($id);
        if (!$todo) {
            return response()->json([
                'message' => 'Task not found.',
            ], 404);
        }
    
        $validated = $request->validate([
            'task'        => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        $todo = Todo::updateExisting($todo->id, $validated);

        return response()->json([
            'message' => 'Task updated successfully.',
            'data'    => $todo,
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Todo  $todo
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $todo = Todo::getSingleResult($id);
        if (!$todo) {
            return response()->json([
                'message' => 'Task not found.',
            ], 404);
        }

        $todo->delete();

        return response()->json([
            'message' => 'Task deleted successfully.',
        ], 200);
    }
}

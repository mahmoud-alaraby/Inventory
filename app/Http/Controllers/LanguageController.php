<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Auth;

class LanguageController extends Controller
{
    /**
     * Switch the application language.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function switch(Request $request)
    {
        $request->validate([
            'locale' => 'required|string|in:en,ar'
        ]);

        $locale = $request->input('locale');

        // Store the locale in session
        Session::put('locale', $locale);

        // If user is authenticated, update their preference
        if (Auth::check()) {
            $user = Auth::user();
            $user->locale = $locale;
            $user->save();
        }

        return response()->json([
            'success' => true,
            'locale' => $locale,
            'message' => __('Language switched successfully')
        ]);
    }
}
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Session;

class SetLocale
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure(\Illuminate\Http\Request): (\Illuminate\Http\Response|\Illuminate\Http\RedirectResponse)  $next
     * @return \Illuminate\Http\Response|\Illuminate\Http\RedirectResponse
     */
    public function handle(Request $request, Closure $next)
    {
        $locale = Session::get('locale', config('app.locale'));

        // Check if the requested locale is supported
        if (in_array($locale, config('app.supported_locales', ['en']))) {
            App::setLocale($locale);

            // Set RTL direction for Arabic
            if ($locale === 'ar') {
                Session::put('direction', 'rtl');
                Session::put('text_direction', 'right');
                Session::put('float_direction', 'right');
                Session::put('margin_direction', 'left');
                Session::put('padding_direction', 'left');
            } else {
                Session::put('direction', 'ltr');
                Session::put('text_direction', 'left');
                Session::put('float_direction', 'left');
                Session::put('margin_direction', 'right');
                Session::put('padding_direction', 'right');
            }
        }

        return $next($request);
    }
}
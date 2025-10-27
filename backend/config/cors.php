<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Ici vous configurez les chemins, méthodes et origines autorisées pour
    | les requêtes cross-origin.
    |
    */

    // Les chemins pour l'API et la route CSRF de Sanctum sont déjà corrects.
    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => ['*'],
    // NOTE: En production, remplacez '*' par l'URL de votre frontend Next.js (ex: 'https://votre-domaine.com')

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    
    'supports_credentials' => true,

];

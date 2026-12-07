class ApiConstants {
  // Override per platform with --dart-define=API_BASE_URL=... :
  //  - Android emulator: http://10.0.2.2:3000 (localhost is the emulator itself)
  //  - Physical device:  http://<LAN-IP-of-your-PC>:3000
  //  - Production:       https://your-api-domain
  static const String baseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: 'http://localhost:3000',
  );
  static const String apiPrefix = '/api/v1';

  static String get fullBaseUrl => '$baseUrl$apiPrefix';

  /// Resolves a product/image URL coming from the API. Absolute URLs
  /// (https://images.unsplash.com…, S3…) are returned untouched; relative
  /// paths are prefixed with [baseUrl].
  static String resolveImageUrl(String url) {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }
    return '$baseUrl${url.startsWith('/') ? '' : '/'}$url';
  }

  // Auth endpoints
  static const String register = '/auth/register';
  static const String login = '/auth/login';
  static const String refresh = '/auth/refresh';

  // Catalog endpoints
  static const String products = '/products';
  static const String categories = '/categories';
}

class StorageKeys {
  static const String accessToken = 'access_token';
  static const String refreshToken = 'refresh_token';
  static const String user = 'user_data';
}

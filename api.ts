const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || '';

export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  errorAr?: string;
  statusCode?: number;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { token?: string | null; timeoutMs?: number } = {}
): Promise<ApiResult<T>> {
  if (!API_BASE_URL) {
    return {
      ok: false,
      errorAr: 'لم يتم تهيئة عنوان الخادم (EXPO_PUBLIC_API_URL).',
      statusCode: 0,
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? 8000);

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> | undefined),
    };
    if (options.token) {
      headers.Authorization = `Bearer ${options.token}`;
    }

    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
      signal: controller.signal,
    });

    if (res.status === 429) {
      return {
        ok: false,
        errorAr: 'تم تجاوز حد الطلبات المسموح به (Rate Limit). يرجى الانتظار قليلاً.',
        statusCode: 429,
      };
    }

    const json = await res.json().catch(() => null);
    if (!res.ok) {
      return {
        ok: false,
        errorAr: json?.messageAr || 'تعذر إتمام الطلب من الخادم.',
        statusCode: res.status,
      };
    }

    return { ok: true, data: json as T, statusCode: res.status };
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      errorAr: isTimeout
        ? 'انتهت مهلة الاتصال بالخادم (Timeout).'
        : 'الخادم غير متصل حالياً أو لا يوجد اتصال بالإنترنت.',
      statusCode: 0,
    };
  } finally {
    clearTimeout(timeout);
  }
}

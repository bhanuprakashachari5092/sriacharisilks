const LOCAL_COLLECTIONS_KEY = 'sri_achari_local_collections';
const COLLECTIONS_CACHE_KEY = 'sri_achari_collections_cache';
const LOCAL_BOOKINGS_KEY = 'sri_achari_local_bookings';
const SHEETS_URL_KEY = 'sri_achari_sheets_url';
const WHATSAPP_NUMBER_KEY = 'sri_achari_whatsapp_number';
const DEFAULT_WHATSAPP_NUMBER = '919121397095';
const DEFAULT_SHEETS_WEBAPP_URL =
    'https://script.google.com/macros/s/AKfycbzBhLbGybm4Ssk5LumataFvBgauUmJHv_BHXQUZE7P7YVya-cnyaZ3rPTm4BmtGeCoW_A/exec';

const OLD_BROKEN_URLS = new Set([
    'https://script.google.com/macros/s/AKfycbyX2ncIW-RjSEBUUQDvDUxFShoWWbHougyHjr0tFz3E38fX8e0bnTUpya-P0mXW-iCK7A/exec',
    'https://script.google.com/macros/s/AKfycbyAeK43NpWn4OcO9DLPsxLsjMUsGGLUxRZIBDldTWzIl5YZN8O1nvUkqjqv4BSku4ugeg/exec',
    'https://script.google.com/macros/s/AKfycby04FRXvZx5zKm11lH3mGqaZ2C8fJgoLT4YIPqbIvCm-L-lIQyJA-QSkyp6pl-fDW9FIA/exec'
]);

export const getSheetsWebAppUrl = () => {
    const envUrl = import.meta.env.VITE_GSHEETS_WEBAPP_URL;
    if (envUrl && typeof envUrl === 'string' && envUrl.trim()) {
        return envUrl.trim();
    }
    try {
        const saved = (localStorage.getItem(SHEETS_URL_KEY) || '').trim();
        if (saved && !OLD_BROKEN_URLS.has(saved)) return saved;
    } catch {
        // ignore storage errors
    }
    return DEFAULT_SHEETS_WEBAPP_URL;
};

export const setSheetsWebAppUrl = (url) => {
    try {
        if (url && url.trim()) {
            localStorage.setItem(SHEETS_URL_KEY, url.trim());
        } else {
            localStorage.removeItem(SHEETS_URL_KEY);
        }
    } catch {
        // ignore storage errors
    }
};

export const getWhatsAppNumber = () => {
    try {
        const saved = (localStorage.getItem(WHATSAPP_NUMBER_KEY) || '').replace(/[^0-9]/g, '');
        if (saved && saved !== '123456789') {
            return saved.length === 10 ? `91${saved}` : saved;
        }
    } catch {
        // ignore storage errors
    }
    return DEFAULT_WHATSAPP_NUMBER;
};

export const setWhatsAppNumber = (num) => {
    try {
        const cleaned = (num || '').replace(/[^0-9]/g, '');
        if (cleaned) {
            localStorage.setItem(WHATSAPP_NUMBER_KEY, cleaned);
        } else {
            localStorage.removeItem(WHATSAPP_NUMBER_KEY);
        }
    } catch {
        // ignore storage errors
    }
};

const readLocal = (key) => {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
};

const writeLocal = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch {
        // ignore storage errors
    }
};

async function postToSheets(webAppUrl, body) {
    // Use text/plain to avoid CORS preflight OPTIONS on Google Apps Script
    const res = await fetch(webAppUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(body)
    });
    if (!res.ok) {
        throw new Error(`Google Sheets request failed (${res.status})`);
    }
    const json = await res.json();
    if (!json.ok) {
        throw new Error(json.error || 'Google Sheets returned an error');
    }
    return json;
}

let inFlightCollectionsPromise = null;

export const getCachedCollections = ({ includeDrafts = false } = {}) => {
    const cached = readLocal(COLLECTIONS_CACHE_KEY);
    if (!Array.isArray(cached)) return [];
    return includeDrafts ? cached : cached.filter((item) => item.status !== 'Draft');
};

export async function fetchCollections({ includeDrafts = false, forceRefresh = false } = {}) {
    const webAppUrl = getSheetsWebAppUrl();
    if (webAppUrl) {
        if (!inFlightCollectionsPromise || forceRefresh) {
            inFlightCollectionsPromise = fetch(`${webAppUrl}?action=getCollections`)
                .then(async (res) => {
                    if (!res.ok) {
                        throw new Error(`Failed to load collections (${res.status})`);
                    }
                    const json = await res.json();
                    if (!json.ok) throw new Error(json.error || 'Error loading collections');
                    const items = json.data || [];
                    writeLocal(COLLECTIONS_CACHE_KEY, items);
                    return items;
                })
                .finally(() => {
                    inFlightCollectionsPromise = null;
                });
        }
        const items = await inFlightCollectionsPromise;
        return includeDrafts ? items : items.filter((item) => item.status !== 'Draft');
    }

    const local = readLocal(LOCAL_COLLECTIONS_KEY);
    return includeDrafts ? local : local.filter((item) => item.status !== 'Draft');
}

export async function fetchCollectionById(id) {
    const cachedAll = getCachedCollections({ includeDrafts: true });
    const cachedMatch = cachedAll.find((item) => String(item.id) === String(id));
    if (cachedMatch) {
        // Refresh cache silently in background
        fetchCollections({ includeDrafts: true }).catch(() => {});
        return cachedMatch;
    }

    const all = await fetchCollections({ includeDrafts: true });
    return all.find((item) => String(item.id) === String(id)) || null;
}

export async function addCollection(payload) {
    const webAppUrl = getSheetsWebAppUrl();
    if (webAppUrl) {
        return postToSheets(webAppUrl, { action: 'addCollection', payload });
    }

    const local = readLocal(LOCAL_COLLECTIONS_KEY);
    const item = {
        id: `local-${Date.now()}`,
        ...payload,
        created_at: new Date().toISOString()
    };
    writeLocal(LOCAL_COLLECTIONS_KEY, [item, ...local]);
    return { ok: true, id: item.id, local: true };
}

export async function updateCollection(id, payload) {
    const webAppUrl = getSheetsWebAppUrl();
    if (webAppUrl) {
        return postToSheets(webAppUrl, { action: 'updateCollection', id, payload });
    }

    const local = readLocal(LOCAL_COLLECTIONS_KEY);
    const updated = local.map((item) =>
        String(item.id) === String(id) ? { ...item, ...payload } : item
    );
    writeLocal(LOCAL_COLLECTIONS_KEY, updated);
    return { ok: true, local: true };
}

export async function deleteCollection(id) {
    const webAppUrl = getSheetsWebAppUrl();
    if (webAppUrl) {
        return postToSheets(webAppUrl, { action: 'deleteCollection', id });
    }

    const local = readLocal(LOCAL_COLLECTIONS_KEY);
    writeLocal(
        LOCAL_COLLECTIONS_KEY,
        local.filter((item) => String(item.id) !== String(id))
    );
    return { ok: true, local: true };
}

export async function fetchBookings() {
    const webAppUrl = getSheetsWebAppUrl();
    if (webAppUrl) {
        const res = await fetch(`${webAppUrl}?action=getBookings`);
        if (!res.ok) {
            throw new Error(`Failed to load bookings (${res.status})`);
        }
        const json = await res.json();
        if (!json.ok) throw new Error(json.error || 'Error loading bookings');
        return json.data || [];
    }

    return readLocal(LOCAL_BOOKINGS_KEY);
}

export async function addBooking(payload) {
    const webAppUrl = getSheetsWebAppUrl();
    if (webAppUrl) {
        return postToSheets(webAppUrl, { action: 'addBooking', payload });
    }

    const local = readLocal(LOCAL_BOOKINGS_KEY);
    const booking = {
        id: `booking-${Date.now()}`,
        ...payload,
        status: payload.status || 'New',
        created_at: new Date().toISOString()
    };
    writeLocal(LOCAL_BOOKINGS_KEY, [booking, ...local]);
    return { ok: true, id: booking.id, local: true };
}

export async function updateBookingStatus(id, status) {
    const webAppUrl = getSheetsWebAppUrl();
    if (webAppUrl) {
        return postToSheets(webAppUrl, { action: 'updateBookingStatus', id, status });
    }

    const local = readLocal(LOCAL_BOOKINGS_KEY);
    const updated = local.map((b) =>
        String(b.id) === String(id) ? { ...b, status } : b
    );
    writeLocal(LOCAL_BOOKINGS_KEY, updated);
    return { ok: true, local: true };
}

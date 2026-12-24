import {APIRequestContext, APIResponse, request} from "@playwright/test";
import {LoggerHelper} from "./LoggerHelper";
import {After, Before} from "@cucumber/cucumber";
import {Config} from "../../Config";

const ID_TYPES = [
    "maxID",
    "minID",
    "randomID",
    "nonExistingID",
    "nonExtensionsID",   // senin yaziminla
    "addedID",
    "updatedID",
    "deletedID",
] as const;

type IdType = typeof ID_TYPES[number];

interface CustomWorld {
    apiContext?: APIRequestContext;
    baseURL?: string;
    token?: string;
    tokenType?: string;
    pathParam?: string;
    response?: APIResponse;
    requestBody?: Record<string, any>;
    idList?: number[];
    scopeIDs?: Record<string, number | undefined>;
    ids: Record<IdType, number | undefined>;
}


// ---------------------------------------------------------------------------
// World lifecycle
// ---------------------------------------------------------------------------

Before(async function (this: CustomWorld) {
    this.apiContext = await request.newContext();
    this.ids = {
        maxID: undefined,
        minID: undefined,
        randomID: undefined,
        nonExistingID: undefined,
        nonExtensionsID: undefined,
        addedID: undefined,
        updatedID: undefined,
        deletedID: undefined,
    };
});

After(async function (this: CustomWorld) {
    await this.apiContext?.dispose();
});

export type SupportedHttpMethod =
    | "GET"
    | "POST"
    | "PUT"
    | "PATCH"
    | "DELETE"
    | "HEAD"
    | "OPTIONS";

export interface IDMetricsResult {
    idList: number[];
    minID: number;
    maxID: number;
    nonExistingID: number;
    randomID: number;
}

/**
 * CustomWorld üzerindeki baseURL, pathParam, token ve requestBody bilgilerine göre
 * ilgili HTTP isteğini gönderir ve response'u world.response içine yazar.
 */
export async function sendHttpRequest(
    world: CustomWorld,
    method: string
): Promise<APIResponse> {
    if (!world.apiContext || !world.baseURL || !world.pathParam) {
        throw new Error("API context, baseURL veya pathParam hazir degil.");
    }

    const cleanBaseUrl = world.baseURL.replace(/\/+$/, "");
    const cleanPath = world.pathParam.replace(/^\/+/, "");
    const fullUrl = `${cleanBaseUrl}/${cleanPath}`;

    const headers: Record<string, string> = world.token
        ? Config.getAuthHeaders(world.token)
        : Config.getDefaultHeaders();

    const httpMethod = method.toUpperCase() as SupportedHttpMethod;
    let response: APIResponse;

    switch (httpMethod) {
        case "GET":
            response = await world.apiContext.get(fullUrl, {headers});
            break;
        case "POST":
            response = await world.apiContext.post(fullUrl, {
                headers,
                data: world.requestBody,
            });
            break;
        case "PUT":
            response = await world.apiContext.put(fullUrl, {
                headers,
                data: world.requestBody,
            });
            break;
        case "PATCH":
            response = await world.apiContext.patch(fullUrl, {
                headers,
                data: world.requestBody,
            });
            break;
        case "DELETE":
            response = await world.apiContext.delete(fullUrl, {headers});
            break;
        case "HEAD":
            response = await world.apiContext.head(fullUrl, {headers});
            break;
        case "OPTIONS":
            response = await world.apiContext.fetch(fullUrl, {
                method: "OPTIONS",
                headers,
            });
            break;
        default:
            throw new Error(`Desteklenmeyen HTTP metodu: ${method}`);
    }

    world.response = response;
    LoggerHelper.logInfo(
        `${httpMethod} ${fullUrl} -> Status: ${response.status()}`
    );

    return response;
}

/**
 * Verilen APIResponse gövdesinden path'e göre ID listesini çıkarır ve
 * minID, maxID, nonExistingID, randomID metriklerini hesaplar.
 */
export async function getIDMetrics(
    response: APIResponse,
    jsonPath: string
): Promise<IDMetricsResult> {
    const body = await response.json();

    // Başında "$." varsa temizle
    const normalizedPath = jsonPath.replace(/^\$\./, "");
    const segments = normalizedPath.split(".");

    // 1. Path'e göre ID listesini çıkar (hem [0] gibi indeksleri hem [*] hem düz array'i destekler)
    const idList = segments
        .reduce(
            (acc: any[], rawSegment: string) =>
                acc.flatMap((item) => {
                    if (item === null || item === undefined) return [];

                    // Örnek: "coursefaqs[0]" -> key = "coursefaqs", index = 0
                    // Örnek: "coursefaqs[*]" -> key = "coursefaqs", index = "*"
                    // Örnek: "coursefaqs"    -> key = "coursefaqs", index = undefined
                    const match = rawSegment.match(/^([^\[\]]+)(?:\[(\d+|\*)\])?$/);
                    if (!match) return [];

                    const [, key, indexToken] = match;
                    const value = item[key];

                    if (value === null || value === undefined) return [];

                    if (Array.isArray(value)) {
                        if (indexToken === undefined || indexToken === "*") {
                            return value; // Tüm elemanlar
                        }
                        const idx = Number(indexToken);
                        return idx >= 0 && idx < value.length ? [value[idx]] : [];
                    }

                    return [value];
                }),
            [body]
        )
        .filter((val) => val !== undefined && val !== null && !Number.isNaN(Number(val)))
        .map(Number);

    if (idList.length === 0) {
        throw new Error(`'${jsonPath}' yolunda herhangi bir ID bulunamadi!`);
    }

    // 2. İhtiyacınız olan tüm değerleri hesapla
    const minID = Math.min(...idList);
    const maxID = Math.max(...idList);
    const nonExistingID = maxID + 5;
    const randomID = idList[Math.floor(Math.random() * idList.length)];

    LoggerHelper.logInfo(
        `Min: ${minID}, Max: ${maxID}, Random: ${randomID}, NonExisting: ${nonExistingID}`
    );

    // 3. Hepsini tek bir obje olarak döndür
    return {
        idList,
        minID,
        maxID,
        nonExistingID,
        randomID,
    };
}
/**
 * Dışarıdan tek noktadan çağrılabilen API yardımcı metotları
 */
export const API_METHODS = {
    sendRequest: sendHttpRequest,
    getIDMetrics,
};


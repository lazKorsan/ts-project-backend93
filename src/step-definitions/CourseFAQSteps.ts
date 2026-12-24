import {After, Before, Given, Then, When} from "@cucumber/cucumber";
import {APIRequestContext, APIResponse, expect, request} from "@playwright/test";
import {Config} from "../../Config";
import {getIDMetrics} from "../utils/API_Methods";

import {TestData} from "../utils/TestData";

/**
 * ID tipleri tek yerde tanimli.
 * Yeni ID eklenecekse sadece buraya bir satir ekle.
 */
const ID_TYPES = [
    "maxID",
    "minID",
    "randomID",
    "nonExistingID",
    "nonExtensionsID",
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

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getByJsonPath(obj: any, path: string): any {
    // "translations[0].locale" -> ["translations", "0", "locale"]
    const keys = path
        .replace(/\[(\d+)\]/g, ".$1")   // [0] -> .0
        .split(".")
        .filter(k => k.length > 0);

    return keys.reduce((current, key) => {
        if (current === undefined || current === null) return undefined;
        return current[key];
    }, obj);
}

function isIdType(key: string): key is IdType {
    return (ID_TYPES as readonly string[]).includes(key);
}

function resolveScopeValue(world: CustomWorld, key: string): number | undefined {
    if (isIdType(key)) {
        return world.ids[key];
    }
    // geriye donuk uyumluluk: "nonExisthingID" yazimi
    if (key === "nonExisthingID") {
        return world.ids.nonExistingID;
    }
    return undefined;
}

function mapFieldToIdType(fieldName: string): IdType | undefined {
    const normalized = fieldName.toLowerCase().replace(/\s+/g, "");

    if (normalized.includes("added")) return "addedID";
    if (normalized.includes("updated")) return "updatedID";
    if (normalized.includes("deleted")) return "deletedID";
    if (normalized.includes("max")) return "maxID";
    if (normalized.includes("min")) return "minID";
    if (normalized.includes("random")) return "randomID";
    if (normalized.includes("nonexisting") || normalized.includes("nonextensions")) {
        return "nonExistingID";
    }

    return undefined;
}


Given(/^userType (admin|invalid)$/,
    async function (this: CustomWorld, tokenType: string) {
        this.baseURL = Config.baseURL;
        this.tokenType = tokenType.toLowerCase();

        if (this.tokenType === "admin") {
            this.token = Config.token;
        } else if (this.tokenType === "invalid") {
            this.token = Config.invalidToken || "invalid-token-12345";
        } else {
            throw new Error(
                `Desteklenmeyen token tipi: "${tokenType}". Beklenenler: "admin", "invalid".`
            );
        }


});
Given(/^endPoint "([^"]*)"$/,
    async function (this: CustomWorld, pathParam: string) {
        let resolvedPath = pathParam.trim();

        for (const idType of ID_TYPES) {
            const regex = new RegExp(`\\b${idType}\\b`, "g");
            if (regex.test(resolvedPath)) {
                const value = this.ids[idType];
                if (value === undefined) {
                    throw new Error(
                        `Path icinde ${idType} kullanildi ama this.ids.${idType} tanimli degil.`
                    );
                }
                resolvedPath = resolvedPath.replace(regex, String(value));
            }
        }

        this.pathParam = resolvedPath.replace(/^\/+/, "");
        console.log("Olusturulan pathParam:", this.pathParam);


});
Given(/^method (\w+)$/, async function (this: CustomWorld, method: string) {
    if (!this.apiContext || !this.baseURL || !this.pathParam) {
        throw new Error("API context, baseURL veya pathParam hazir degil.");
    }

    const fullUrl = `${this.baseURL.replace(/\/+$/, "")}/${this.pathParam}`;
    const headers: Record<string, string> = this.token
        ? Config.getAuthHeaders(this.token)
        : Config.getDefaultHeaders();

    const httpMethod = method.toUpperCase();

    switch (httpMethod) {
        case "GET":
            this.response = await this.apiContext.get(fullUrl, {headers});
            break;
        case "POST":
            this.response = await this.apiContext.post(fullUrl, {
                headers,
                data: this.requestBody,
            });
            break;
        case "PUT":
            this.response = await this.apiContext.put(fullUrl, {
                headers,
                data: this.requestBody,
            });
            break;
        case "PATCH":
            this.response = await this.apiContext.patch(fullUrl, {
                headers,
                data: this.requestBody,
            });
            break;
        case "DELETE":
            this.response = await this.apiContext.delete(fullUrl, {headers});
            break;
        case "HEAD":
            this.response = await this.apiContext.head(fullUrl, {headers});
            break;
        case "OPTIONS":
            this.response = await this.apiContext.fetch(fullUrl, {
                method: "OPTIONS",
                headers,
            });
            break;
        default:
            throw new Error(`Desteklenmeyen HTTP metodu: ${method}`);
    }

});
Given(/^print (\w+)$/,
    async function (this: CustomWorld,action: string) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const body = await this.response.json();
        console.log(`${action} Body:`, JSON.stringify(body, null, 2));

});
Given(/^statusCode (\d+)$/, async function (this: CustomWorld, expectedStatus: number) {
    if (!this.response) {
        throw new Error("Henuz bir response alinmadi.");
    }

    expect(this.response.status()).toBe(expectedStatus);


});
Given(/^match response (.+) == (.+)$/, async function (this: CustomWorld, fieldName: string, expectedValue: string) {
    if (!this.response) {
        throw new Error("Henuz bir response alinmadi.");
    }

    const body = await this.response.json();
    const actualValue = getByJsonPath(body, fieldName);

    expect(actualValue).toBe(expectedValue);

});
Given(/^print (\w+) with jsonPath "([^"]*)"$/,
    async function (this: CustomWorld,varName: string ,jsonPath: string) {
    if (!this.response) {
        throw new Error("Henuz bir response alinmadi.");
    }

    const metrics = await getIDMetrics(this.response, jsonPath);

    this.idList = metrics.idList;
    this.ids.minID = metrics.minID;
    this.ids.maxID = metrics.maxID;
    this.ids.randomID = metrics.randomID;
    this.ids.nonExistingID = metrics.nonExistingID;


    console.log(`${varName}:`, metrics.idList);

});
Given(/^extract and print "([^"]*)" as (\w+)"$/,
    async function (this: CustomWorld, jsonPath: string,varName: string) {
    if (!this.response) {
        throw new Error("Henuz bir response alinmadi.");
    }

    const metrics = await getIDMetrics(this.response, jsonPath);

    this.idList = metrics.idList;
    this.ids.minID = metrics.minID;
    this.ids.maxID = metrics.maxID;
    this.ids.randomID = metrics.randomID;
    this.ids.nonExistingID = metrics.nonExistingID;


    console.log(`${varName}:`, metrics.idList);

});
Given(/^extract and print "([^"]*)" as (\w+)$/,
    async function (this: CustomWorld, jsonPath: string, varName: string) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const metrics = await getIDMetrics(this.response, jsonPath);

        // Tüm metrikleri World üzerinde tutalım (sonraki adımlarda lazım olabilir)
        this.idList = metrics.idList;
        this.ids = this.ids || {};
        this.ids.minID = metrics.minID;
        this.ids.maxID = metrics.maxID;
        this.ids.randomID = metrics.randomID;
        this.ids.nonExistingID = metrics.nonExistingID;

        // İstenen varName'e göre ilgili değeri seç
        const metricMap: Record<string, number[] | number> = {
            idList: metrics.idList,
            minID: metrics.minID,
            maxID: metrics.maxID,
            randomID: metrics.randomID,
            nonExistingID: metrics.nonExistingID,
            // Yazım hatası ihtimaline karşı alias (isterseniz silebilirsiniz):
            nonExtensionsID: metrics.nonExistingID,
        };

        if (!(varName in metricMap)) {
            throw new Error(
                `Desteklenmeyen hedef degisken: '${varName}'. Gecerli degerler: ${Object.keys(
                    metricMap
                ).join(", ")}`
            );
        }

        const selectedValue = metricMap[varName];

        // Dinamik olarak World üzerinde de sakla (örn. this.maxID, this.minID, this.randomID...)
        (this as any)[varName] = selectedValue;

        console.log(`${varName}:`, selectedValue);

});
Given(/^print (\w+) (\w+) (\w+) (\w+)$/,
    async function (
        this: CustomWorld,
        key1: string,
        key2: string,
        key3: string,
        key4: string
    ) {
        const scopeIDs: Record<string, number | undefined> = {
            [key1]: resolveScopeValue(this, key1),
            [key2]: resolveScopeValue(this, key2),
            [key3]: resolveScopeValue(this, key3),
            [key4]: resolveScopeValue(this, key4),
        };

        this.scopeIDs = scopeIDs;
        console.table(scopeIDs);

});
Given(/^response data has field "([^"]*)"$/, async function (this: CustomWorld, jsonPath: string) {
    if (!this.response) {
        throw new Error("Henuz bir response alinmadi.");
    }

    const body = await this.response.json();
    const target = body?.data ?? body;

    expect(target).toHaveProperty(jsonPath);

    const value = getByJsonPath(target, jsonPath);
    console.log(`"${jsonPath}" alani mevcut:`, value);

});

Given(/^match response body "([^"]*)" equals variable (\w+)$/, async function (this: CustomWorld, jsonPath: string, idType: string) {
    if (!this.response) {
        throw new Error("Henuz bir response alinmadi.");
    }

    const expectedValue = resolveScopeValue(this, idType);
    if (expectedValue === undefined) {
        throw new Error(
            `"${idType}" degeri world icinde tanimli degil. Once ilgili adimi calistirin.`
        );
    }

    const body = await this.response.json();
    const actualValue = getByJsonPath(body, jsonPath);

    // Her iki tarafi da Number'a cevir, string/number farkini yut
    expect(Number(actualValue)).toBe(Number(expectedValue));

    console.log(
        `"${idType}": ${expectedValue} ile responseBody "${jsonPath}": ${actualValue} degerleri esit.`
    );

});
Given(/^match response body "([^"]*)" equals (\d+)$/, async function (this: CustomWorld, jsonPath: string, rawExpected: string) {
    if (!this.response) {
        throw new Error("Henuz bir response alinmadi.");
    }

    const expectedValue = Number(rawExpected);
    const body = await this.response.json();

    // Önce doğrudan body üzerinde ara; bulunamazsa body.data altında ara
    let actualValue = getByJsonPath(body, jsonPath);
    if (actualValue === undefined && body && typeof body === "object" && "data" in body) {
        actualValue = getByJsonPath((body as any).data, jsonPath);
    }

    expect(actualValue).toBe(expectedValue);

});
Then(
    /^verify field "([^"]*)" is ("[^"]*"|null|-?\d+(?:\.\d+)?|true|false|\w+)$/,
    async function (this: CustomWorld, jsonPath: string, rawExpected: string) {
        if (!this.response) {
            throw new Error("Henuz bir response alinmadi.");
        }

        const body = await this.response.json();

        // Önce doğrudan path'te ara; bulunamazsa body.data altında ara
        let actualValue = getByJsonPath(body, jsonPath);
        if (actualValue === undefined && body && typeof body === "object" && "data" in body) {
            actualValue = getByJsonPath((body as any).data, jsonPath);
        }

        if (rawExpected === "null") {
            expect(actualValue).toBeNull();
            return;
        }

        if (rawExpected === "true" || rawExpected === "false") {
            expect(actualValue).toBe(rawExpected === "true");
            return;
        }

        if (/^-?\d+(?:\.\d+)?$/.test(rawExpected)) {
            expect(Number(actualValue)).toBe(Number(rawExpected));
            return;
        }

        // Tırnaklı ("en") veya tırnaksız (en) string
        const expectedString = /^"[^"]*"$/.test(rawExpected)
            ? rawExpected.slice(1, -1)
            : rawExpected;

        expect(actualValue).toBe(expectedString);
    }
);
Given(/^body "([^"]*)"$/, async function (this: CustomWorld, bodyType: string) {
    const body = TestData[bodyType];

    if (!body) {
        throw new Error(
            `Bilinmeyen body tipi: "${bodyType}". Mevcutlar: ${Object.keys(TestData).join(", ")}`
        );
    }

    // Her senaryoda temiz kopya al, referans paylasma
    this.requestBody = JSON.parse(JSON.stringify(body));
    console.log(`"${bodyType}" body hazirlandi:`, this.requestBody);

});
Given(/^print "([^"]*)"$/,   async function (this: CustomWorld, fieldName: string) {
    if (!this.response) {
        throw new Error("Henuz bir response alinmadi.");
    }

    const body = await this.response.json();

    // Response'taki alani dinamik oku
    const rawValue = body[fieldName];

    if (rawValue === undefined) {
        throw new Error(
            `Response body icinde "${fieldName}" alani bulunamadi. Mevcut alanlar: ${Object.keys(body).join(", ")}`
        );
    }

    // Delete string donduruyor, normalize et
    const value = Number(rawValue);

    if (Number.isNaN(value)) {
        throw new Error(`"${fieldName}" degeri sayisal degil: ${rawValue}`);
    }

    // Hangi ID tipine yazilacagini fieldName'den cikar
    const idType = mapFieldToIdType(fieldName);

    if (idType) {
        this.ids[idType] = value;
    } else {
        console.warn(`"${fieldName}" icin ID tipi eslesmedi, sadece loglandi.`);
    }

    console.log(`${fieldName}:`, value);

});
//  * match addedID == updatedID
Given(/^match (\w+) == (\w+)$/, async function (this: CustomWorld, idType1: string, idType2: string) {
    const actualKey = mapFieldToIdType(idType1);
    const expectedKey = mapFieldToIdType(idType2);

    const actualValue = actualKey ? this.ids[actualKey] : resolveScopeValue(this, idType1);
    const expectedValue = expectedKey ? this.ids[expectedKey] : resolveScopeValue(this, idType2);

    if (actualValue === undefined) {
        throw new Error(`"${idType1}" degeri world icinde tanimli degil. Once ilgili adimi calistirin.`);
    }

    if (expectedValue === undefined) {
        throw new Error(`"${idType2}" degeri world icinde tanimli degil. Once ilgili adimi calistirin.`);
    }

    expect(actualValue).toBe(expectedValue);
    console.log(`${idType1} (${actualValue}) == ${idType2} (${expectedValue}) dogrulandi.`);
});
// * print addedID updatedID
Given(/^print (\w+) (\w+)$/, async function (this: CustomWorld, scopeID1: string, scopeID2: string) {
    const scopeKey1 = mapFieldToIdType(scopeID1);
    const scopeKey2 = mapFieldToIdType(scopeID2);

    const value1 = scopeKey1 ? this.ids[scopeKey1] : resolveScopeValue(this, scopeID1);
    const value2 = scopeKey2 ? this.ids[scopeKey2] : resolveScopeValue(this, scopeID2);

    if (value1 === undefined) {
        throw new Error(`"${scopeID1}" degeri world icinde tanimli degil. Once ilgili adimi calistirin.`);
    }

    if (value2 === undefined) {
        throw new Error(`"${scopeID2}" degeri world icinde tanimli degil. Once ilgili adimi calistirin.`);
    }

    const scopeIDs: Record<string, number> = {
        [scopeID1]: value1,
        [scopeID2]: value2,
    };

    this.scopeIDs = scopeIDs;
    console.table(scopeIDs);
});
Given(/^print (\w+) (\w+) (\w+)$/, async function (this: CustomWorld, scopeID1: string, scopeID2: string, scopeID3: string)   {
    const scopeKey1 = mapFieldToIdType(scopeID1);
    const scopeKey2 = mapFieldToIdType(scopeID2);
    const scopeKey3 = mapFieldToIdType(scopeID3);

    const value1 = scopeKey1 ? this.ids[scopeKey1] : resolveScopeValue(this, scopeID1);
    const value2 = scopeKey2 ? this.ids[scopeKey2] : resolveScopeValue(this, scopeID2);
    const value3 = scopeKey3 ? this.ids[scopeKey3] : resolveScopeValue(this, scopeID3);

    if (value1 === undefined) {
        throw new Error(`"${scopeID1}" degeri world icinde tanimli degil. Once ilgili adimi calistirin.`);
    }

    if (value2 === undefined) {
        throw new Error(`"${scopeID2}" degeri world icinde tanimli degil. Once ilgili adimi calistirin.`);
    }

    if (value3 === undefined) {
        throw new Error(`"${scopeID2}" degeri world icinde tanimli degil. Once ilgili adimi calistirin.`);
    }

    const scopeIDs: Record<string, number> = {
        [scopeID1]: value1,
        [scopeID2]: value2,
        [scopeID3]: value3,
    };
    this.scopeIDs = scopeIDs;
    console.table(scopeIDs);





});
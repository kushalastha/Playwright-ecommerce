import { API } from './constants';

/**
 * Thin wrapper around automationexercise.com's REST API.
 *
 * NOTE: the API almost always answers with HTTP 200 and puts the real result in the
 * JSON body's `responseCode` field, so callers should assert on `body.responseCode`.
 *
 * Every method resolves to `{ status, body }`.
 */
export class ApiHelper {
    /** @param {import('@playwright/test').APIRequestContext} request */
    constructor(request) {
        this.request = request;
    }

    /** Maps a generated user (see utils/dataGenerator.js) to the API's form fields. */
    static toAccountForm(user) {
        return {
            name: user.name,
            email: user.email,
            password: user.password,
            title: user.title,
            birth_date: user.birthDay,
            birth_month: user.birthMonth,
            birth_year: user.birthYear,
            firstname: user.firstName,
            lastname: user.lastName,
            company: user.company,
            address1: user.address,
            address2: user.address2,
            country: user.country,
            zipcode: user.zipcode,
            state: user.state,
            city: user.city,
            mobile_number: user.mobileNumber,
        };
    }

    async _send(method, url, options = {}) {
        const response = await this.request.fetch(url, { method, ...options });
        const text = await response.text();
        try {
            return { status: response.status(), body: JSON.parse(text) };
        } catch {
            // e.g. the site's "This website is under heavy load (queue full)" HTML page
            throw new Error(`${method} ${url} returned non-JSON (HTTP ${response.status()}): ${text.slice(0, 200)}`);
        }
    }

    // Products & brands
    getProductsList() { return this._send('GET', API.productsList); }
    postProductsList() { return this._send('POST', API.productsList); }
    getBrandsList() { return this._send('GET', API.brandsList); }
    putBrandsList() { return this._send('PUT', API.brandsList); }

    /** @param {string} [term] Omit to send the request without the `search_product` parameter. */
    searchProduct(term) {
        return this._send('POST', API.searchProduct, term === undefined ? {} : { form: { search_product: term } });
    }

    // Accounts
    /** @param {{ email?: string, password?: string }} credentials */
    verifyLogin(credentials) { return this._send('POST', API.verifyLogin, { form: credentials }); }
    deleteVerifyLogin() { return this._send('DELETE', API.verifyLogin); }
    createAccount(user) { return this._send('POST', API.createAccount, { form: ApiHelper.toAccountForm(user) }); }
    updateAccount(user) { return this._send('PUT', API.updateAccount, { form: ApiHelper.toAccountForm(user) }); }
    deleteAccount(email, password) { return this._send('DELETE', API.deleteAccount, { form: { email, password } }); }
    getUserDetailByEmail(email) { return this._send('GET', API.getUserDetailByEmail, { params: { email } }); }
}

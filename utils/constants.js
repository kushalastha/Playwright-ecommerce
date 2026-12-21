/** Application routes, relative to `baseURL` in playwright.config.js. */
export const ROUTES = {
    home: '/',
    products: '/products',
    cart: '/view_cart',
    login: '/login',
    signup: '/signup',
    checkout: '/checkout',
    payment: '/payment',
    contactUs: '/contact_us',
    testCases: '/test_cases',
    productDetails: (id) => `/product_details/${id}`,
};

/** REST endpoints documented at https://automationexercise.com/api_list */
export const API = {
    productsList: '/api/productsList',
    brandsList: '/api/brandsList',
    searchProduct: '/api/searchProduct',
    verifyLogin: '/api/verifyLogin',
    createAccount: '/api/createAccount',
    deleteAccount: '/api/deleteAccount',
    updateAccount: '/api/updateAccount',
    getUserDetailByEmail: '/api/getUserDetailByEmail',
};

/** Messages returned in the `message` field of API responses. */
export const API_MESSAGES = {
    methodNotSupported: 'This request method is not supported.',
    searchParamMissing: 'Bad request, search_product parameter is missing in POST request.',
    loginParamMissing: 'Bad request, email or password parameter is missing in POST request.',
    userExists: 'User exists!',
    userNotFound: 'User not found!',
    userCreated: 'User created!',
    userUpdated: 'User updated!',
    accountDeleted: 'Account deleted!',
};

/** Text shown in the UI. */
export const UI_MESSAGES = {
    loginError: 'Your email or password is incorrect!',
    emailAlreadyExists: 'Email Address already exist!',
    contactSuccess: 'Success! Your details have been submitted successfully.',
    subscribed: 'You have been successfully subscribed!',
    reviewThanks: 'Thank you for your review.',
    orderConfirmed: 'Congratulations! Your order has been confirmed!',
    heroText: 'Full-Fledged practice website for Automation Engineers',
};

/** Converts a price label such as "Rs. 1,500" to a number (1500). */
export function parsePrice(label) {
    const match = label.match(/\d[\d,]*(\.\d+)?/);
    if (!match) throw new Error(`No price found in "${label}"`);
    return Number(match[0].replace(/,/g, ''));
}

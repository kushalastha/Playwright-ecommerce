import { faker } from '@faker-js/faker';

/**
 * @typedef {Object} User
 * @property {'Mr'|'Mrs'} title
 * @property {string} name
 * @property {string} email
 * @property {string} password
 * @property {string} birthDay    Day of month as shown in the dropdown, e.g. '10'
 * @property {string} birthMonth  Month name as shown in the dropdown, e.g. 'May'
 * @property {string} birthYear   e.g. '1990'
 * @property {boolean} newsletter
 * @property {boolean} specialOffers
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} company
 * @property {string} address
 * @property {string} address2
 * @property {string} country     Must be one of the options in the site's Country dropdown
 * @property {string} state
 * @property {string} city
 * @property {string} zipcode
 * @property {string} mobileNumber
 */

// Options available in automationexercise.com's Country dropdown.
const COUNTRIES = ['India', 'United States', 'Canada', 'Australia', 'Israel', 'New Zealand', 'Singapore'];

/**
 * Builds a random, unique user for registration tests.
 * @param {Partial<User>} [overrides] Fields to force to specific values.
 * @returns {User}
 */
export function generateUser(overrides = {}) {
    const sex = faker.helpers.arrayElement(['male', 'female']);
    const firstName = faker.person.firstName(sex);
    const lastName = faker.person.lastName();
    const birthDate = faker.date.birthdate({ mode: 'age', min: 18, max: 65 });

    return {
        title: sex === 'female' ? 'Mrs' : 'Mr',
        name: `${firstName} ${lastName}`,
        // Timestamp + random suffix keeps emails unique across parallel workers.
        email: `qa.${Date.now()}.${faker.string.alphanumeric(6).toLowerCase()}@example.com`,
        password: faker.internet.password({ length: 12 }),
        birthDay: String(birthDate.getDate()),
        birthMonth: birthDate.toLocaleString('en-US', { month: 'long' }),
        birthYear: String(birthDate.getFullYear()),
        newsletter: true,
        specialOffers: true,
        firstName,
        lastName,
        company: faker.company.name(),
        address: faker.location.streetAddress(),
        address2: faker.location.secondaryAddress(),
        country: faker.helpers.arrayElement(COUNTRIES),
        state: faker.location.state(),
        city: faker.location.city(),
        zipcode: faker.location.zipCode('#####'),
        mobileNumber: faker.string.numeric(10),
        ...overrides,
    };
}

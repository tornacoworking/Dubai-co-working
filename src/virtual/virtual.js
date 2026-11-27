/**
 * Virtual Office routes helper.
 * Only the home page exists in the Dubai project for now, so this just builds the
 * future URL (/virtual-office/<area>) and the list of areas that will get a page later.
 */
import { slugify } from '../common/slug.js';

export const virtualOfficeCities = [];

export const virtualOfficePath = (cityName) => `/virtual-office/${slugify(cityName)}`;

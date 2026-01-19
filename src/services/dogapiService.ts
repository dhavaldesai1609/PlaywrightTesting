import { APIRequestContext, expect } from '@playwright/test';
import { APIResponseValidator, APIRequestBuilder } from '../helpers/apiValidation';

/**
 * Dog API Service
 * Provides reusable methods for Dog API endpoints
 */
export class DogAPIService {
  private builder: APIRequestBuilder;
  private baseUrl = 'https://dog.ceo/api';

  constructor(request: APIRequestContext) {
    this.builder = new APIRequestBuilder(request);
  }

  /**
   * Get all dog breeds with sub-breeds
   */
  async getAllBreeds() {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/breeds/list/all`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /breeds/list/all');
    expect(data.status).toBe('success');

    const breeds = Object.keys(data.message);
    APIResponseValidator.validateArrayNotEmpty(breeds, 'dog breeds');

    return { breeds, totalBreeds: breeds.length, breedDetails: data.message };
  }

  /**
   * Get images for a specific breed
   */
  async getBreedImages(breed: string) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/breed/${breed}/images`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200);
    expect(data.status).toBe('success');
    APIResponseValidator.validateArrayNotEmpty(data.message, `images for ${breed}`);

    this.validateImageUrls(data.message);

    return { imageCount: data.message.length, images: data.message };
  }

  /**
   * Get images for a sub-breed
   */
  async getSubBreedImages(breed: string, subBreed: string) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/breed/${breed}/${subBreed}/images`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200);
    expect(data.status).toBe('success');
    APIResponseValidator.validateArrayNotEmpty(data.message, `${subBreed} ${breed} images`);

    this.validateImageUrls(data.message);

    return { imageCount: data.message.length, images: data.message };
  }

  /**
   * Get sub-breeds for a breed
   */
  async getSubBreeds(breed: string) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/breed/${breed}/list`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200);
    expect(data.status).toBe('success');

    data.message.forEach((subBreed: any) => {
      expect(typeof subBreed).toBe('string');
      expect(subBreed.length).toBeGreaterThan(0);
    });

    return { subBreeds: data.message, count: data.message.length };
  }

  /**
   * Get random images from a breed
   */
  async getRandomBreedImages(breed: string, count: number = 3) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/breed/${breed}/images/random/${count}`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200);
    expect(data.status).toBe('success');
    expect(Array.isArray(data.message)).toBeTruthy();
    expect(data.message.length).toBe(count);

    this.validateImageUrls(data.message);

    return { imageCount: count, images: data.message };
  }

  /**
   * Get single random dog image
   */
  async getRandomImage() {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/breeds/image/random`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200);
    expect(data.status).toBe('success');
    expect(typeof data.message).toBe('string');

    this.validateImageUrl(data.message);

    return data.message;
  }

  /**
   * Get multiple random images
   */
  async getMultipleRandomImages(count: number = 5) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/images/random/${count}`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200);
    expect(data.status).toBe('success');
    expect(Array.isArray(data.message)).toBeTruthy();
    expect(data.message.length).toBe(count);

    this.validateImageUrls(data.message);

    return { imageCount: count, images: data.message };
  }

  /**
   * Validate image URL format
   */
  private validateImageUrl(url: string) {
    expect(url).toMatch(/https:\/\/.*\.(jpg|jpeg|png|gif)$/i);
  }

  /**
   * Validate array of image URLs
   */
  private validateImageUrls(urls: string[]) {
    APIResponseValidator.validateArrayItems(
      urls,
      (url: string) => url.includes('https://') && /\.(jpg|jpeg|png|gif)$/i.test(url),
      'for valid image URLs'
    );
  }

  /**
   * Breed discovery workflow
   */
  async discoverBreeds() {
    const { breeds } = await this.getAllBreeds();
    const sampleBreeds = breeds.slice(0, 3);
    const breedDetails: Record<string, any> = {};

    for (const breed of sampleBreeds) {
      const subBreedsData = await this.getSubBreeds(breed);
      const imagesData = await this.getBreedImages(breed);

      breedDetails[breed] = {
        subBreeds: subBreedsData.count,
        images: imagesData.imageCount
      };
    }

    return breedDetails;
  }

  /**
   * Verify breed exists and is accessible
   */
  async verifyBreedExists(breed: string) {
    try {
      const { imageCount } = await this.getBreedImages(breed);
      return imageCount > 0;
    } catch {
      return false;
    }
  }
}

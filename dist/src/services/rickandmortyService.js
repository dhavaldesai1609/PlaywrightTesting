import { APIResponseValidator, APIRequestBuilder } from '../helpers/apiValidation';
import rickandmortySchemas from '@contracts/rickandmorty.schema.json';
import { validateWithSchema } from '../helpers/schema';
/**
 * Rick and Morty API Service
 * Provides reusable methods for Rick and Morty API endpoints
 */
export class RickAndMortyService {
    constructor(request) {
        this.baseUrl = 'https://rickandmortyapi.com/api';
        this.builder = new APIRequestBuilder(request);
    }
    /**
     * Get paginated list of characters
     */
    async getCharacters(page = 1) {
        const { response, data } = await this.builder.getAndValidate(`${this.baseUrl}/character?page=${page}`);
        APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /character');
        APIResponseValidator.validatePaginationMetadata(data.info);
        APIResponseValidator.validateArrayNotEmpty(data.results, 'characters');
        return data;
    }
    /**
     * Get single character by ID
     */
    async getCharacterById(characterId) {
        const { response, data } = await this.builder.getAndValidate(`${this.baseUrl}/character/${characterId}`);
        APIResponseValidator.validateStatusCode(response.status(), 200, `GET /character/${characterId}`);
        validateWithSchema(rickandmortySchemas.character, data);
        return data;
    }
    /**
     * Search characters by name
     */
    async searchCharactersByName(name) {
        const { response, data } = await this.builder.getAndValidate(`${this.baseUrl}/character?name=${name}`);
        APIResponseValidator.validateStatusCode(response.status(), 200);
        APIResponseValidator.validateArrayNotEmpty(data.results, `characters with "${name}"`);
        data.results.forEach((character) => {
            validateWithSchema(rickandmortySchemas.character, character);
        });
        return data.results;
    }
    /**
     * Filter characters by status
     */
    async getCharactersByStatus(status) {
        const { response, data } = await this.builder.getAndValidate(`${this.baseUrl}/character?status=${status}`);
        APIResponseValidator.validateStatusCode(response.status(), 200);
        APIResponseValidator.validateArrayNotEmpty(data.results, `${status} characters`);
        data.results.forEach((character) => {
            validateWithSchema(rickandmortySchemas.character, character);
        });
        return data.results;
    }
    /**
     * Get all locations
     */
    async getLocations(page = 1) {
        const { response, data } = await this.builder.getAndValidate(`${this.baseUrl}/location?page=${page}`);
        APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /location');
        APIResponseValidator.validatePaginationMetadata(data.info);
        APIResponseValidator.validateArrayNotEmpty(data.results, 'locations');
        return data;
    }
    /**
     * Get all episodes
     */
    async getEpisodes(page = 1) {
        const { response, data } = await this.builder.getAndValidate(`${this.baseUrl}/episode?page=${page}`);
        APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /episode');
        APIResponseValidator.validatePaginationMetadata(data.info);
        APIResponseValidator.validateArrayNotEmpty(data.results, 'episodes');
        return data;
    }
    /**
     * Validate character has nested objects
     */
    async validateCharacterStructure(character) {
        APIResponseValidator.validateRequiredFields(character, ['id', 'name', 'status', 'species']);
        APIResponseValidator.validateNestedStructure(character, 'origin.name', 'string');
        APIResponseValidator.validateNestedStructure(character, 'location.url', 'string');
        // Validate episodes array
        if (character.episode) {
            APIResponseValidator.validateArrayNotEmpty(character.episode, 'episodes');
        }
    }
    /**
     * Get characters aggregated by species
     */
    async getCharactersBySpecies() {
        const charactersData = await this.getCharacters(1);
        const charactersBySpecies = {};
        charactersData.results.forEach((character) => {
            const species = character.species;
            charactersBySpecies[species] = (charactersBySpecies[species] || 0) + 1;
        });
        return charactersBySpecies;
    }
}

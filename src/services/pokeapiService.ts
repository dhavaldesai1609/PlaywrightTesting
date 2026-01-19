import { APIRequestContext } from '@playwright/test';
import { APIResponseValidator, APIRequestBuilder } from '../helpers/apiValidation';
import pokeapiSchemas from '@contracts/pokeapi.schema.json';
import { validateWithSchema } from '../helpers/schema';

/**
 * PokéAPI Service
 * Provides reusable methods for PokéAPI endpoints
 */
export class PokéAPIService {
  private builder: APIRequestBuilder;
  private baseUrl = 'https://pokeapi.co/api/v2';

  constructor(request: APIRequestContext) {
    this.builder = new APIRequestBuilder(request);
  }

  /**
   * Get paginated list of Pokémon
   */
  async getPokémonList(limit: number = 20, offset: number = 0) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200, 'GET /pokemon');
    APIResponseValidator.validatePaginationMetadata(data);
    APIResponseValidator.validateArrayNotEmpty(data.results, 'Pokémon');

    return data;
  }

  /**
   * Get single Pokémon by ID
   */
  async getPokémonById(pokémonId: number) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/pokemon/${pokémonId}`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200, `GET /pokemon/${pokémonId}`);
    validateWithSchema(pokeapiSchemas.pokemon, data);

    return data;
  }

  /**
   * Get type information with Pokémon list
   */
  async getTypeById(typeId: number) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/type/${typeId}`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200, `GET /type/${typeId}`);
    APIResponseValidator.validateArrayNotEmpty(data.pokemon, `Pokémon with type ${data.name}`);

    return data;
  }

  /**
   * Get ability information
   */
  async getAbilityById(abilityId: number) {
    const { response, data } = await this.builder.getAndValidate(
      `${this.baseUrl}/ability/${abilityId}`
    );

    APIResponseValidator.validateStatusCode(response.status(), 200, `GET /ability/${abilityId}`);
    APIResponseValidator.validateArrayNotEmpty(data.pokemon, `Pokémon with ability ${data.name}`);

    return data;
  }

  /**
   * Validate Pokémon has required nested structures
   */
  async validatePokémonStructure(pokémon: any) {
    APIResponseValidator.validateRequiredFields(pokémon, ['id', 'name', 'height', 'weight']);

    // Validate types
    const types = pokémon.types;
    APIResponseValidator.validateArrayNotEmpty(types, 'types');
    types.forEach((typeObj: any) => {
      APIResponseValidator.validateRequiredFields(typeObj, ['type']);
    });

    // Validate abilities
    const abilities = pokémon.abilities;
    APIResponseValidator.validateArrayNotEmpty(abilities, 'abilities');
    abilities.forEach((abilityObj: any) => {
      APIResponseValidator.validateRequiredFields(abilityObj, ['ability', 'is_hidden']);
    });

    // Validate stats
    const stats = pokémon.stats;
    APIResponseValidator.validateArrayNotEmpty(stats, 'stats');
  }

  /**
   * Get Pokémon by type with comparison
   */
  async getPokémonByType(typeId: number, limit: number = 3) {
    const typeData = await this.getTypeById(typeId);
    const pokémonList = typeData.pokemon.slice(0, limit);

    const pokémonDetails: Record<string, any> = {};

    for (const entry of pokémonList) {
      const pokémonId = entry.pokemon.url.replace(/\/$/, '').split('/').pop();
      const pokémonData = await this.getPokémonById(pokémonId);
      const hpStat = pokémonData.stats.find((s: any) => s.stat.name === 'hp');
      pokémonDetails[pokémonData.name] = { hp: hpStat.base_stat, weight: pokémonData.weight };
    }

    return pokémonDetails;
  }
}

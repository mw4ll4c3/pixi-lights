import { LightShader, LightShaderOptions } from '../light/LightShader';


/**
 * Options for creating an {@link AmbientLightShader}.
 * Extends {@link LightShaderOptions}.
 */export interface ambientLightShaderOptions
extends Omit<LightShaderOptions, 'fragment' >
{
    // nothing to add
}

/**
 * Applies flat light to an area.
 * @param { AmbientLightOptions }
 * Basic <@link LightOptions>.
 */
export class AmbientLightShader extends LightShader
{
    constructor(options: ambientLightShaderOptions = {} )
    {
        super({
            ...options
        });
    }

}

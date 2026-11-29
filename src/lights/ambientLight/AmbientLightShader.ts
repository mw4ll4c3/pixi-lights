import { LightShader, LightShaderOptions } from '../light/LightShader';


/**
 * Options for creating an {@link AmbientLightShader}.
 *
 * Extends {@link LightShaderOptions}.
 */export interface AmbientLightShaderOptions
extends Omit<LightShaderOptions, 'fragment'>
{
    // nothing to add
}

/**
 * Used to apply flat light.
 *
 * @param { AmbientLightOptions } options
 * The initial {@link LightOptions}.
 */
export class AmbientLightShader extends LightShader
{
    /**
     * Creates an {@link AmbientLightShader}.
     *
     * @param {AmbientLightShaderOptions} options
     * The initial {@link AmbientLightShaderOptions}.
     */
    constructor(options: AmbientLightShaderOptions = {} )
    {
        super({
            ...options
        });
    }

}

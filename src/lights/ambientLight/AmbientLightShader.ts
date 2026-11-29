import { LightShader, LightShaderOptions } from '../light/LightShader';


/**
 * Options for creating an {@link AmbientLightShader}.
 *
 * Extends {@link LightShaderOptions}.
 */
export interface AmbientLightShaderOptions extends Omit<
    LightShaderOptions,
    'falloff' | 'fragment'
>
{
    // nothing to add
}

/**
 * A shader for an {@link AmbientLight}.
 *
 * Extends {@link LightShader}.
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

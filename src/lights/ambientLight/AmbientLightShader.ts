
import { LightShader, LightShaderOptions } from '../light/LightShader';

export interface ambientLightShaderOptions
extends Omit<LightShaderOptions, 'fragment' >
{
    // nothing to add
}
/**
 * Ambient Lights fill the viewport with flat light.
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

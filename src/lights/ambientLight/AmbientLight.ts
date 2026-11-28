import { Light } from '../light/Light';
import type { LightOptions } from '../light/Light';
import { AmbientLightShader } from './AmbientLightShader';

/**
 * Options for creating an AmbientLight instance.
 */
export interface AmbientLightOptions extends Omit<
    LightOptions,
    'falloff' | 'lightHeight' | 'shader'
> {
    /** nothing to add */
}

/**
 * Applies flat light to an area.
 * @param { AmbientLightOptions }
 * Basic light options.
 */
export class AmbientLight extends Light
{
    constructor(options: AmbientLightOptions = {})
    {
        // TODO shader
        super({
            ...options,
            shader: new AmbientLightShader(),
        });
    }
}

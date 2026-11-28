import { Light } from '../light/Light';
import type { LightOptions } from '../light/Light';
import { AmbientLightShader } from './AmbientLightShader';

/**
 * Options for creating an AmbientLight instance.
 */
export interface AmbientLightOptions extends Omit<
    LightOptions,
    'falloff' | 'lightHeight' | 'vertices' | 'indices' | 'shader'
> {
    /** nothing to add */
}

/**
 * Ambient light: lights the entire screen flatly.
 * Drawn using a full-screen quad.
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

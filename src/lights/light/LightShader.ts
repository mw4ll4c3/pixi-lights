import { GlProgram, Texture, Shader, TextureSource, UniformGroup } from 'pixi.js';
import type { UniformDataSet } from '../../types/UniformDataSet';
import defaultVert from './light.vert.glsl';
import defaultFrag from './light.frag.glsl';

/**
 * Options for creating a {@link LightShader}.
 */
export interface LightShaderOptions
{
    /**
     * The vertex shader code.
     *
     * @default {@link defaultVert} from ./light.vert.glsl
     */
    vertex?: string;

    /**
     * The fragment shader code.
     *
     * @default {@link defaultFrag}  from ./light.frag.glsl
     */
    fragment?: string;

    /**
     * A flag to flip the Y-axis when using FBOs.
     *
     * @default false
     */
    flipY?: boolean;

    // flag for Viewport Quad
    /**
     * Flag for using the Viewport Quad.
     *
     * @default false
     */
    useViewportQuad?: boolean;

    /**
     * The diffuse map.
     *
     * @default {@link Texture.WHITE.source}
     */
    // textures rendered from previous passes
    diffuse?: TextureSource;

    /**
     * The normal map.
     *
     * @default {@link Texture.WHITE.source}
     */
    normal?: TextureSource;

    /**
     * The brightness of the light.
     *
     * @default 0.8
     */
    brightness?: number;

    /**
     * The {@link Light}'s attenuation; how fades with distance.
     *
     * Values in order: [constant, linear, quadratic].
     *
     * @default [0.75, 3, 20]
     */
    falloff?: ArrayLike<number>;

    /**
     * The light's height above the viewport surface.
     *
     * @default 0.8
     */
    lightHeight?: number;

    /**
     * Additional uniforms for the {@link LightShader}.
     */
    extraUniforms?: UniformDataSet;
}

/**
 * A base {@link Shader} class for lights.
 *
 * @extends Shader
 */
export class LightShader extends Shader
{
    /**
     * Creates a {@link LightShader}.
     *
     * @param {LightShaderOptions} options
     * The initial {@link LightShaderOptions}.
     */
    constructor(options: LightShaderOptions = {})
    {
        const {
            // shaders
            vertex = defaultVert,
            fragment = defaultFrag,
            // flag for flipped FBOs
            flipY = false,
            // flag for Viewport Quad
            useViewportQuad = false,
            // textures rendered from previous passes
            diffuse = Texture.WHITE.source,
            normal = Texture.WHITE.source,
            // light properties
            brightness = 0.8,
            falloff = [0.75, 3, 20],
            lightHeight = 0.075,
            // additional uniforms TODO splat?
            extraUniforms = {},
        } = options;

        const uniforms = new UniformGroup({
            // size of the renderer viewport, per CSS
            uViewSize: { value: new Float32Array(2), type: 'vec2<f32>' },
            // size of the renderer viewport, in pixels
            uViewPixels: { value: new Float32Array(2), type: 'vec2<f32>' },

            uFlipY: { value: flipY ? 1 : 0, type: 'i32' },
            uUseViewportQuad: { value: useViewportQuad ? 1 : 0, type: 'i32' },
            uBrightness: { value: brightness, type: 'f32' },
            uLightFalloff: { value: falloff, type: 'vec3<f32>' },
            uLightHeight: { value: lightHeight, type: 'f32' },
            ...extraUniforms,
        });

        super({
            glProgram: GlProgram.from({
                vertex: vertex,
                fragment: fragment,
            }),
            resources: {
                uniforms,
                uDiffuse: diffuse,
                uNormal: normal,
            },
        });
    }

}

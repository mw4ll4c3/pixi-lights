import { GlProgram, Texture, Shader, TextureSource, UniformGroup } from 'pixi.js';
import type { UniformData } from 'pixi.js';
import defaultVert from './light.vert.glsl';
import defaultFrag from './light.frag.glsl';

/**
 * Options for creating a {@link LightShader}.
 */
export interface LightShaderOptions
{
    /**
     * The vertex shader code for this {@link LightShader}.
     *
     * @default contents of ./light.vert.glsl
     */
    vertex?: string;
    fragment?: string;
    // flag for flipped FBOs
    flipY?: boolean;
    // flag for Viewport Quad
    useViewportQuad?: boolean;
    // textures rendered from previous passes
    diffuse?: TextureSource;
    normal?: TextureSource;
    // light properties
    brightness?: number;
    falloff?: ArrayLike<number>;
    lightHeight?: number;
    // additional uniforms TODO splat?
    extraUniforms?: Record<string, UniformData>;
}

/**
 * Basic LightShader
 */
export class LightShader extends Shader
{
    /**
     * Creates a {@link LightShader}.
     *
     * @param {LightShaderOptions} options
     * The initial {@link LightShaderOptions}.
     */
    constructor(options: LightShaderOptions)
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
            extraUniforms,
        } = options;

        const uniforms = new UniformGroup({
            // size of the renderer viewport, per CSS
            uViewSize: { value: new Float32Array(2), type: 'vec2<f32>' },
            // size of the renderer viewport, in pixels
            uViewPixels: { value: new Float32Array(2), type: 'vec2<f32>' },
            // flag for flipped FBOs
            uFlipY: { value: flipY ? 1 : 0, type: 'i32' },
            // flag for Viewport Quad
            uUseViewportQuad: { value: useViewportQuad ? 1 : 0, type: 'i32' },
            // light properties
            uBrightness: { value: brightness, type: 'f32' },
            uLightFalloff: { value: falloff, type: 'vec3<f32>' },
            uLightHeight: { value: lightHeight, type: 'f32' },
            // additional uniforms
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

    static defaultVertexSrc: string = vert;
    static defaultFragSrc: string = frag;
}

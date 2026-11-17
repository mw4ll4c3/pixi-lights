#version 300 es

in vec2 aPosition;

uniform bool uUseViewportQuad;
uniform mat3 uTransformMatrix;
uniform mat3 uProjectionMatrix;

out vec2 vScreenUV;

void main(void) {
    if (uUseViewportQuad) {
        gl_Position = vec4((uProjectionMatrix * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
    }
    else
    {
        gl_Position = vec4((uProjectionMatrix * uTransformMatrix * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
    }

    vScreenUV = gl_Position.xy * 0.5 + 0.5;
}
precision highp float;

// common uniforms
uniform sampler2D uSampler;
uniform sampler2D uNormalSampler;

uniform mat3 translationMatrix;

uniform vec2 uViewPixels;   // size of the viewport, in pixels
uniform vec2 uViewSize;     // size of the viewport, in CSS

uniform vec4 uColor;   // light color, alpha channel used for intensity.
uniform float uBrightness;
uniform vec3 uLightFalloff; // light attenuation coefficients (constant, linear, quadratic)
uniform float uLightHeight; // light height above the viewport
uniform float uFlipY;             // whether we use renderTexture, FBO is flipped

uniform float uLightRadius; // the radius of the light

out vec4 fragColor;

void main()
{
    // compute vertex position
    vec2 texCoord = gl_FragCoord.xy / uViewPixels;
    // Adjust for potential Y-flip when using FBOs. // TODO is this still true?
    texCoord.y = (1.0 - texCoord.y) * uFlipY + texCoord.y * (1.0 - uFlipY);

    // load normals
    vec4 normalColor = texture(uNormalSampler, texCoord);
    normalColor.g = 1.0 - normalColor.g; // Green layer is flipped Y coords.
    // bail out early when normal has no data
    if (normalColor.a == 0.0) discard;

    // get pixel position of the light
    vec2 lightPosition = translationMatrix[2].xy / uViewSize;

    // compute the vector of the light
    vec3 lightVector = vec3(lightPosition - texCoord, uLightHeight);

    // correct for aspect ratio
    lightVector.x *= uViewSize.x / uViewSize.y;

    // compute Distance
    float D = length(lightVector);

    // bail out early when pixel outside of light sphere
    if (D > uLightRadius) discard;

    // normalize vectors
    vec3 N = normalize(normalColor.xyz * 2.0 - 1.0);
    vec3 L = normalize(lightVector);

    // pre-multiply light color with intensity
    // then perform "N dot L" to determine our diffuse
    vec3 diffuse = uColor.rgb * uBrightness * max(dot(N, L), 0.0);

    // calculate attenuation
    float attenuation = 1.0 / (
        uLightFalloff.x + (uLightFalloff.y * D) + (uLightFalloff.z * D * D)
    );

    // final combination
    vec3 intensity = diffuse * attenuation;
    vec4 diffuseColor = texture2D(uSampler, texCoord);
    vec3 finalColor = diffuseColor.rgb * intensity;

    fragColor = vec4(finalColor, diffuseColor.a);
}

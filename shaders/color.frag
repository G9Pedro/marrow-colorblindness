#version 450

// Mixes the colours of the picture with one 3x3 matrix.
// From upstream's colorblindness_color_shift.fsh (MIT, Cech12).

layout(set = 0, binding = 1) uniform sampler2D u1;

layout(push_constant) uniform Push {
    vec4 red;
    vec4 green;
    vec4 blue;
} pc;

layout(location = 0) in vec2 vUv;
layout(location = 0) out vec4 outColor;

void main() {
    vec3 c = textureLod(u1, vUv, 0.).rgb;
    outColor = vec4(dot(c, pc.red.rgb), dot(c, pc.green.rgb), dot(c, pc.blue.rgb), 1.);
}

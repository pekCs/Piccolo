#version 310 es

precision highp float;

#extension GL_GOOGLE_include_directive : enable

#include "constants.h"

layout(input_attachment_index = 0, set = 0, binding = 0) uniform highp subpassInput in_color;

layout(set = 0, binding = 1) uniform sampler2D color_grading_lut_texture_sampler;

layout(location = 0) out highp vec4 out_color;

void main()
{
    highp ivec2 lut_tex_size = textureSize(color_grading_lut_texture_sampler, 0);
    highp float _COLORS      = float(lut_tex_size.y);

    highp vec4 color       = subpassLoad(in_color).rgba;
    
    // texture(color_grading_lut_texture_sampler, uv)
    vec2 uv = vec2(0.0);
    uv.y = (floor(color.b * (_COLORS - 1.0)) + 0.5) / _COLORS;
    uv.x = (color.r * (_COLORS - 1.0) + 0.5 + (floor(color.g * (_COLORS - 1.0)) * _COLORS)) / (_COLORS * _COLORS);

    highp vec4 lut_color = texture(color_grading_lut_texture_sampler, uv);
    out_color = lut_color;
}

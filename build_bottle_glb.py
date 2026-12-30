import bpy
import math
import os
from mathutils import Vector

# Reset scene completely
bpy.ops.wm.read_factory_settings(use_empty=True)

scene = bpy.context.scene
out_glb = r"D:\ChromaLuxe_3D_Site\public\models\chroma_bottle.glb"
os.makedirs(os.path.dirname(out_glb), exist_ok=True)

def create_octagonal_profile(radius, height, bevel_amt=0.04, chamfer_corner=0.14):
    """Create a sleek octagonal luxury flacon cross-section in XY."""
    pts = []
    for i in range(8):
        angle = math.radians(i * 45 + 22.5)
        pts.append((math.cos(angle) * radius, math.sin(angle) * radius))
    return pts

def make_prism_stack(name, rings, smooth=False):
    """Build a closed manifold mesh from stacked XY rings [(z, scale_x, scale_y, roundness, segs)]."""
    verts = []
    faces = []
    segs = 16  # 8 flat luxury facets with subtle chamfered corners!
    
    for z, rx, ry, corner_round in rings:
        for i in range(8):
            a0 = math.radians(i * 45 + 22.5)
            a_next = math.radians(((i + 1) % 8) * 45 + 22.5)
            # Corner A and slight inset toward next edge for crisp luxury chamfer
            p0 = Vector((math.cos(a0) * rx, math.sin(a0) * ry))
            p1 = Vector((math.cos(a_next) * rx, math.sin(a_next) * ry))
            a_prev = math.radians(((i - 1) % 8) * 45 + 22.5)
            pm = Vector((math.cos(a_prev) * rx, math.sin(a_prev) * ry))
            v_in = p0.lerp(pm, corner_round)
            v_out = p0.lerp(p1, corner_round)
            verts.append((v_in.x, v_in.y, z))
            verts.append((v_out.x, v_out.y, z))
    
    num_rings = len(rings)
    for r in range(num_rings - 1):
        for s in range(segs):
            s_next = (s + 1) % segs
            i0 = r * segs + s
            i1 = r * segs + s_next
            i2 = (r + 1) * segs + s_next
            i3 = (r + 1) * segs + s
            faces.append((i0, i1, i2, i3))
    
    # Bottom cap
    b_center_idx = len(verts)
    verts.append((0.0, 0.0, rings[0][0]))
    for s in range(segs):
        s_next = (s + 1) % segs
        faces.append((b_center_idx, s_next, s))
    
    # Top cap
    t_center_idx = len(verts)
    top_start = (num_rings - 1) * segs
    verts.append((0.0, 0.0, rings[-1][0]))
    for s in range(segs):
        s_next = (s + 1) % segs
        faces.append((t_center_idx, top_start + s, top_start + s_next))
    
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    
    # Smooth shading only on rounded bevels / keep facet sharpness
    for poly in mesh.polygons:
        poly.use_smooth = smooth
    
    # Recalculate normals
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode='OBJECT')
    obj.select_set(False)
    return obj

def make_material(name, base_color=(1,1,1,1), metallic=0.0, roughness=0.2, transmission=0.0, ior=1.5):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Transmission Weight" in bsdf.inputs:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    bsdf.inputs["IOR"].default_value = ior
    return mat

# 1. Outer Crystal Glass Flacon (Faceted heavy-base luxury square/octagonal silhouette)
glass_rings = [
    (0.00, 0.50, 0.36, 0.14),
    (0.04, 0.56, 0.42, 0.14),
    (0.16, 0.58, 0.44, 0.13),
    (1.22, 0.58, 0.44, 0.13),
    (1.36, 0.54, 0.41, 0.15),
    (1.46, 0.41, 0.32, 0.20),
    (1.52, 0.25, 0.25, 0.24),
    (1.58, 0.22, 0.22, 0.24),
]
glass_obj = make_prism_stack("CrystalGlassOuter", glass_rings, smooth=True)
glass_mat = make_material("CrystalGlassMat", base_color=(0.98, 0.99, 1.0, 1.0), metallic=0.0, roughness=0.03, transmission=1.0, ior=1.54)
glass_obj.data.materials.append(glass_mat)

# Add Bevel modifier for razor-sharp specular facet glints
bev = glass_obj.modifiers.new("Bevel", 'BEVEL')
bev.width = 0.015
bev.segments = 2
bev.angle_limit = math.radians(24)

# 2. Inner Lacquer Liquid Mesh (thick luxury base gap = true heavy crystal bottom!)
liquid_rings = [
    (0.24, 0.44, 0.31, 0.15),
    (0.29, 0.49, 0.35, 0.14),
    (1.12, 0.49, 0.35, 0.14),
    (1.21, 0.44, 0.31, 0.16),
    (1.23, 0.35, 0.24, 0.20),
]
liquid_obj = make_prism_stack("LacquerLiquid", liquid_rings, smooth=True)
liquid_mat = make_material("LacquerLiquidMat", base_color=(0.76, 0.03, 0.29, 1.0), metallic=0.18, roughness=0.06, transmission=0.0, ior=1.52)
liquid_obj.data.materials.append(liquid_mat)

# 3. Glass Neck Cylinder
bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.205, depth=0.30, location=(0, 0, 1.66))
neck_obj = bpy.context.active_object
neck_obj.name = "GlassNeck"
bpy.ops.object.shade_smooth()
neck_obj.data.materials.append(glass_mat)

# 4. Brushed Champagne Gold Collar Ring
bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.245, depth=0.16, location=(0, 0, 1.62))
collar_obj = bpy.context.active_object
collar_obj.name = "GoldCollar"
bpy.ops.object.shade_smooth()
gold_bev = collar_obj.modifiers.new("Bevel", 'BEVEL')
gold_bev.width = 0.012
gold_bev.segments = 3
gold_mat = make_material("ChampagneGoldMat", base_color=(0.82, 0.68, 0.38, 1.0), metallic=1.0, roughness=0.22)
collar_obj.data.materials.append(gold_mat)

# Fine Gold Accent Trim Ring (bottom of cap)
bpy.ops.mesh.primitive_torus_add(major_radius=0.238, minor_radius=0.014, major_segments=64, minor_segments=16, location=(0, 0, 1.705))
trim_obj = bpy.context.active_object
trim_obj.name = "GoldTrimRing"
bpy.ops.object.shade_smooth()
trim_obj.data.materials.append(gold_mat)

# 5. Sleek Matte-Black Octagonal Sculpted Cap (with slight taper and soft top bevel)
cap_rings = [
    (1.71, 0.255, 0.255, 0.16),
    (1.74, 0.268, 0.268, 0.16),
    (2.68, 0.252, 0.252, 0.16),
    (2.74, 0.228, 0.228, 0.18),
    (2.76, 0.190, 0.190, 0.22),
]
cap_obj = make_prism_stack("SculptedCap", cap_rings, smooth=True)
cap_mat = make_material("MatteBlackCapMat", base_color=(0.04, 0.04, 0.05, 1.0), metallic=0.12, roughness=0.34)
cap_obj.data.materials.append(cap_mat)
cap_bev = cap_obj.modifiers.new("Bevel", 'BEVEL')
cap_bev.width = 0.012
cap_bev.segments = 2
cap_bev.angle_limit = math.radians(24)

# Gold emblem medallion inset on top of cap
bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.13, depth=0.018, location=(0, 0, 2.758))
med_obj = bpy.context.active_object
med_obj.name = "CapGoldMedallion"
bpy.ops.object.shade_smooth()
med_obj.data.materials.append(gold_mat)

# 6. Inner Brush Wand & Bristles (visible when cap opens in 3D!)
bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.032, depth=1.08, location=(0, 0, 1.18))
wand_obj = bpy.context.active_object
wand_obj.name = "BrushWand"
wand_obj.data.materials.append(cap_mat)

bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.068, radius2=0.034, depth=0.30, location=(0, 0, 0.56))
bristle_obj = bpy.context.active_object
bristle_obj.name = "BrushBristles"
bristle_mat = make_material("BristlesMat", base_color=(0.76, 0.03, 0.29, 1.0), metallic=0.08, roughness=0.12)
bristle_obj.data.materials.append(bristle_mat)

# 7. Front Label Plane (clean UV-mapped plane floating 0.004m outside front face for dynamic JS texture!)
bpy.ops.mesh.primitive_plane_add(size=1.0, location=(0, -0.452, 0.78), rotation=(math.radians(90), 0, 0))
label_obj = bpy.context.active_object
label_obj.name = "BottleLabel"
label_obj.scale = (0.58, 0.62, 1.0)
bpy.ops.object.transform_apply(scale=True)
label_mat = make_material("LabelMat", base_color=(0.06, 0.06, 0.09, 0.92), metallic=0.2, roughness=0.28)
label_obj.data.materials.append(label_mat)

# 8. Sculpted Wet Lacquer Drop (for animated drip state in Three.js)
bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20, radius=0.055, location=(0, 0, 0.34))
drop_obj = bpy.context.active_object
drop_obj.name = "LacquerDrop"
drop_obj.scale = (0.85, 0.85, 1.35)
bpy.ops.object.transform_apply(scale=True)
bpy.ops.object.shade_smooth()
drop_obj.data.materials.append(liquid_mat)

# Export modifiers applied cleanly as GLB
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(
    filepath=out_glb,
    export_format='GLB',
    use_selection=True,
    export_apply=True,
    export_materials='EXPORT',
    export_yup=True,
)
print(f"EXPORTED GLB: {out_glb} ({os.path.getsize(out_glb)} bytes)")

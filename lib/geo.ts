import * as THREE from "three";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection } from "geojson";

/** Convert lat/lng degrees to a 3D vector on a sphere of given radius */
export function latLngToVector3(
  lat: number,
  lng: number,
  radius: number
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

/** Project a [lng, lat] coordinate ring onto a sphere surface */
function ringToPoints(ring: number[][], radius: number): THREE.Vector3[] {
  return ring.map(([lng, lat]) => latLngToVector3(lat, lng, radius));
}

/** Build Three.js BufferGeometry lines for all country borders */
export function buildBorderLines(
  topology: Topology,
  radius: number
): THREE.BufferGeometry {
  const countries = feature(
    topology,
    topology.objects.countries as GeometryCollection
  ) as unknown as FeatureCollection;

  const positions: number[] = [];

  for (const f of countries.features) {
    const geom = f.geometry;
    if (!geom) continue;

    const rings: number[][][] = [];

    if (geom.type === "Polygon") {
      rings.push(...(geom.coordinates as number[][][]));
    } else if (geom.type === "MultiPolygon") {
      for (const poly of geom.coordinates as number[][][][]) rings.push(...poly);
    }

    for (const ring of rings) {
      const pts = ringToPoints(ring, radius);
      for (let i = 0; i < pts.length - 1; i++) {
        positions.push(pts[i].x, pts[i].y, pts[i].z);
        positions.push(pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return geo;
}

/** Build filled land mesh using triangulated polygons */
export function buildLandMesh(
  topology: Topology,
  radius: number
): THREE.BufferGeometry {
  const land = feature(
    topology,
    topology.objects.land as GeometryCollection
  ) as unknown as FeatureCollection;

  const positions: number[] = [];
  const indices: number[] = [];

  for (const f of land.features) {
    const geom = f.geometry;
    if (!geom) continue;

    const polys: number[][][][] = [];
    if (geom.type === "Polygon") {
      polys.push(geom.coordinates as unknown as number[][][]);
    } else if (geom.type === "MultiPolygon") {
      for (const poly of geom.coordinates as unknown as number[][][][]) {
        polys.push(poly);
      }
    }

    for (const poly of polys) {
      const outer = poly[0];
      if (!outer || outer.length < 3) continue;

      const base = positions.length / 3;
      const pts = ringToPoints(outer, radius * 1.001);

      for (const p of pts) {
        positions.push(p.x, p.y, p.z);
      }
      for (let i = 1; i < pts.length - 1; i++) {
        indices.push(base, base + i, base + i + 1);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

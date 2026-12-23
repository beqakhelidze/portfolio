import { CatmullRomCurve3, Vector3 } from "three";
import { destinations, type DestinationId } from "@/data/portfolio";

export const ROAD_POINTS = [
  new Vector3(0, 0, 22),
  new Vector3(3.2, 0, 12),
  new Vector3(-2.4, 0, 2),
  new Vector3(3.6, 0, -10),
  new Vector3(-3.1, 0, -22),
  new Vector3(2.8, 0, -34),
  new Vector3(-1.6, 0, -46),
  new Vector3(3.4, 0, -58),
  new Vector3(-2.6, 0, -70),
  new Vector3(1.8, 0, -82),
  new Vector3(0, 0, -94),
];

export const roadCurve = new CatmullRomCurve3(ROAD_POINTS, false, "catmullrom", 0.35);

export function pointOnRoad(t: number, lateral = 0) {
  const clamped = Math.min(1, Math.max(0, t));
  const point = roadCurve.getPointAt(clamped);
  const tangent = roadCurve.getTangentAt(clamped).normalize();
  const side = new Vector3(-tangent.z, 0, tangent.x).normalize();
  return point.add(side.multiplyScalar(lateral));
}

export function tangentOnRoad(t: number) {
  return roadCurve.getTangentAt(Math.min(1, Math.max(0, t))).normalize();
}

export function destinationOffset(id: DestinationId) {
  switch (id) {
    case "daxi":
      return 6.4;
    case "vrex":
      return -6.6;
    case "haxelo":
      return 7.1;
    case "philosophy":
      return -6.2;
    case "technology":
      return 6.5;
    case "contests":
      return -6.3;
    case "contact":
      return 5.8;
    default:
      return 0;
  }
}

export function destinationWorldPosition(id: DestinationId) {
  const destination = destinations.find((item) => item.id === id);
  const t = destination?.t ?? 0;
  return pointOnRoad(t, destinationOffset(id));
}

export function destinationIndex(id: DestinationId) {
  return destinations.findIndex((item) => item.id === id);
}

export function isLongTrip(from: DestinationId, to: DestinationId) {
  return Math.abs(destinationIndex(to) - destinationIndex(from)) >= 3;
}

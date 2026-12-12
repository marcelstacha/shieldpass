import { describe, expect, it } from "vitest";
import { getLockCount, getRandomInt } from "./utils";
//[40, 72, 128, 192, 256];
describe("getLockCount", () => {
   it("gibt 0 zurück bei weniger als 40", () => {
      expect(getLockCount(39)).toBe(0);
   });
   it("gibt 1 zurück bei genau 40", () => {
      expect(getLockCount(40)).toBe(1);
   });
   it("gibt 1 zurück bei über 40 und unter 72", () => {
      expect(getLockCount(41)).toBe(1);
   });
   it("gibt 2 zurück bei genau 72", () => {
      expect(getLockCount(72)).toBe(2);
   });
   it("gibt 3 zurück bei genau 128", () => {
      expect(getLockCount(128)).toBe(3);
   });
   it("gibt 4 zurück bei genau 192", () => {
      expect(getLockCount(192)).toBe(4);
   });
   it("gibt 4 zurück bei über 192 und unter 256", () => {
      expect(getLockCount(255)).toBe(4);
   });
   it("gibt 5 zurück bei genau 256", () => {
      expect(getLockCount(256)).toBe(5);
   });
   it("gibt 5 zurück bei über 256", () => {
      expect(getLockCount(257)).toBe(5);
   });
   it("gibt 5 zurück bei weit über 256", () => {
      expect(getLockCount(5000)).toBe(5);
   });
   it("gibt 5 zurück bei unendlich", () => {
      expect(getLockCount(Infinity)).toBe(5);
   });
   it("gibt 0 zurück bei minus unendlich", () => {
      expect(getLockCount(-Infinity)).toBe(0);
   });
});

describe("getRandomInt", () => {
   it("liegt immer zwischen 0 und unter max", () => {
      const max = 7;

      for (let i = 0; i < 1000; i++) {
         const value = getRandomInt(max);
         expect(value).toBeGreaterThanOrEqual(0);
         expect(value).toBeLessThan(max);
         expect(Number.isInteger(value)).toBe(true);
      }
   });
});

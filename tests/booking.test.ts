import assert from "node:assert/strict";
import { test } from "node:test";
import { getTodayDate, validateBooking } from "../src/lib/booking";
import type { BookingRequest } from "../src/types/booking";
import type { Service } from "../src/types/service";

const service: Service = {
  id: "manicure",
  name: "Manicure de prueba",
  category: "nails",
  description: "Servicio de prueba",
  price: 100,
  duration: 30,
  image: { src: "/image.webp", alt: "Manicure" },
  featured: false,
  available: true,
};

function errorsFor(preferredDate: string, instant = "2027-01-01T15:00:00Z") {
  const request: BookingRequest = {
    name: "Ana QA",
    serviceId: service.id,
    preferredDate,
    preferredTime: "any",
    notes: "",
  };
  return validateBooking(request, [service], new Date(instant));
}

for (const invalid of [
  "2027-02-29", "2027-02-30", "2027-04-31", "2027-00-10", "2027-13-01",
  "2027-12-00", "2027-12-32", "2027-2-03", "0000-01-01", "2100-02-29",
]) {
  test(`rechaza la fecha inexistente ${invalid}`, () => {
    assert.equal(errorsFor(invalid).preferredDate, "Selecciona una fecha válida.");
  });
}

test("acepta el 29 de febrero en años bisiestos, incluido el año 2000", () => {
  assert.deepEqual(errorsFor("2028-02-29"), {});
  assert.deepEqual(errorsFor("2000-02-29", "2000-02-28T15:00:00Z"), {});
});

test("rechaza fechas anteriores al día del estudio y domingos", () => {
  assert.equal(errorsFor("2026-12-31").preferredDate, "La fecha no puede ser anterior a hoy.");
  assert.equal(errorsFor("2027-01-03").preferredDate, "El estudio permanece cerrado los domingos.");
  assert.deepEqual(errorsFor("2027-01-01"), {});
});

test("la medianoche del estudio cambia simultáneamente el mínimo y la validación", () => {
  const beforeMidnight = "2026-12-15T05:59:59Z";
  const afterMidnight = "2026-12-15T06:00:00Z";

  assert.equal(getTodayDate(new Date(beforeMidnight)), "2026-12-14");
  assert.deepEqual(errorsFor("2026-12-14", beforeMidnight), {});
  assert.equal(getTodayDate(new Date(afterMidnight)), "2026-12-15");
  assert.equal(errorsFor("2026-12-14", afterMidnight).preferredDate, "La fecha no puede ser anterior a hoy.");
});

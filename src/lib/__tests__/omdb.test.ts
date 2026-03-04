import { validateImdbId, parseRating, parseCast } from "@/lib/omdb";

describe("validateImdbId", () => {
  it("accepts valid 7-digit IMDb IDs", () => {
    expect(validateImdbId("tt0133093")).toBe(true);
    expect(validateImdbId("tt0468569")).toBe(true);
  });

  it("accepts valid 8-digit IMDb IDs", () => {
    expect(validateImdbId("tt12345678")).toBe(true);
  });

  it("rejects IDs without tt prefix", () => {
    expect(validateImdbId("0133093")).toBe(false);
    expect(validateImdbId("ab0133093")).toBe(false);
  });

  it("rejects IDs with too few digits", () => {
    expect(validateImdbId("tt01234")).toBe(false); // 5 digits
    expect(validateImdbId("tt012345")).toBe(false); // 6 digits
  });

  it("rejects IDs with too many digits", () => {
    expect(validateImdbId("tt012345678")).toBe(false); // 9 digits
  });

  it("rejects empty strings", () => {
    expect(validateImdbId("")).toBe(false);
  });

  it("rejects IDs with non-digit characters after tt", () => {
    expect(validateImdbId("tt013abc9")).toBe(false);
  });
});

describe("parseRating", () => {
  it("parses valid rating strings", () => {
    expect(parseRating("8.7")).toBe(8.7);
    expect(parseRating("10")).toBe(10);
    expect(parseRating("0.0")).toBe(0);
  });

  it("returns null for N/A", () => {
    expect(parseRating("N/A")).toBeNull();
  });

  it("returns null for empty strings", () => {
    expect(parseRating("")).toBeNull();
  });
});

describe("parseCast", () => {
  it("splits comma-separated actor list", () => {
    const result = parseCast("Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss");
    expect(result).toEqual(["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"]);
  });

  it("trims whitespace from actor names", () => {
    const result = parseCast("  Tom Hanks ,  Robin Wright  ");
    expect(result).toEqual(["Tom Hanks", "Robin Wright"]);
  });

  it("handles single actor", () => {
    expect(parseCast("Tom Hanks")).toEqual(["Tom Hanks"]);
  });

  it("filters empty strings", () => {
    const result = parseCast("Tom Hanks,,Robin Wright");
    expect(result).toEqual(["Tom Hanks", "Robin Wright"]);
  });
});

export class Variant {
  // Checks if at least one value in the sections object is truthy (Error Validation)
  static hasAtLeastOne(sections: { [key: string]: any }): boolean {
    return Object.values(sections).some(Boolean);
  }
  // Checks if all values in the object are empty objects (Error Validation)
  static isEmptyErrorObject(obj: Record<string, any>): boolean {
    for (const value of Object.values(obj)) {
      if (Object.keys(value).length > 0) {
        return false;
      }
    }
    return true;
  }

  // checks deep equality between two variables (numbers, strings, booleans, plain objects) eg:cart duplicatess
  static isEqual(a: any, b: any): boolean {
    if (typeof a !== typeof b) return false;
    if (typeof a === "object" && a !== null && b !== null) {
      const aKeys = Object.keys(a);
      const bKeys = Object.keys(b);
      if (aKeys.length !== bKeys.length) return false;
      return aKeys.every((key) => this.isEqual(a[key], b[key]));
    }
    return a === b;
  }
}

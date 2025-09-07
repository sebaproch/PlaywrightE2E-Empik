export default class PriceUtils {
  static parsePrice(priceText: string): number {
    return parseFloat(priceText.replace(',', '.').replace(/[^\d.]/g, ''));
  }

  static getMin(prices: number[]): number {
    return Math.min(...prices);
  }

  static getMax(prices: number[]): number {
    return Math.max(...prices);
  }

  static getDifference(prices: number[]): number {
    return this.getMax(prices) - this.getMin(prices);
  }
}

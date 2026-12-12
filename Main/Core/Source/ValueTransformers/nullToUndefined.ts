export default function nullToUndefined<BasicType>(targetValue: BasicType | null): BasicType | undefined {

  /* eslint-disable-next-line no-void --
   * "no-undefined" vs. "no-void" conflict while need return undefined and implicit one is safer. */
  return targetValue === null ? void 0 : targetValue;

}

export function removeAllElementsFromArray<ArrayElement>(targetArray: Array<ArrayElement>): Array<ArrayElement> {
  return targetArray.splice(0, targetArray.length);
}


export default removeAllElementsFromArray;

